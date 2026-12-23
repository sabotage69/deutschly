// Deutschly app: boot, Telegram Mini App glue, session flow, cloud sync.
(function () {
  'use strict';

  window.__errors = [];
  window.onerror = function (msg, src, line, col, err) {
    window.__errors.push(String(msg) + ' @' + (src || '?') + ':' + line);
  };

  const App = {
    tg: null,
    cloudTimer: null,
    cloudLoaded: false,

    boot() {
      ST.load();
      applyCourse(ST.state.lang || 'de'); // activate saved course before first render
      // Retroactively apply the "completed repetition solves its unit" rule to
      // review lessons finished BEFORE that rule existed (idempotent).
      ST.migrateReviewUnits();
      // Streak freezes (2026-12): a held freeze bridges one fully-missed day
      // automatically; an unsaveable long streak raises the repair offer on home.
      const fz = ST.checkFreeze();
      if (fz && fz.used) {
        setTimeout(() => SCR.toast(t('toastFreezeUsed')), 500);
        this.awardBadges(1600);
      } else if (fz && fz.broken) {
        this.awardBadges(800); // banner shows; badges still worth a check
      }
      TTS.init();
      this.initTelegram();

      // default name from Telegram
      if (!ST.state.name) {
        const u = this.tg && this.tg.initDataUnsafe && this.tg.initDataUnsafe.user;
        if (u && u.first_name) ST.state.name = u.first_name;
      }

      SCR.show('learn');

      // cloud load (async) -> if newer, adopt and re-render
      this.cloudLoad().then(adopted => {
        if (adopted) {
          ST.load(); // reload merged state from localStorage (cloudLoad wrote it)
          applyCourse(ST.state.lang || 'de');
          ST.migrateReviewUnits(); // adopted state may predate the review-solves-unit rule
          const fz2 = ST.checkFreeze(); // adopted state may carry a fresh gap
          if (fz2 && fz2.used) setTimeout(() => SCR.toast(t('toastFreezeUsed')), 1300);
          SCR.show(SCR.tab);
          SCR.toast(t('toastCloudLoaded'));
        }
      });

      // Unlock the WebAudio context on taps (mobile/Telegram requirement) so
      // grading sounds can play immediately. NOT one-shot: iOS/Telegram can
      // interrupt the context later (e.g. after TTS playback); any subsequent
      // tap resumes it again. ensure() is idempotent and cheap. Also unlock
      // HTMLAudio (muted silent clip) so auto-played clips are never refused
      // by the webview autoplay policy — that was the "sometimes I need to
      // click for it to play" symptom.
      document.addEventListener('pointerdown', function () {
        if (window.SFX) SFX.ensure();
        if (window.TTS) TTS.unlock();
      });

      // test/debug hook
      window.__dl = {
        state: () => ST.state,
        session: () => EX.current,
        errors: window.__errors,
        startLesson: id => {
          const entry = window.LESSON_ORDER.find(e => e.lesson.id === id);
          if (entry) this.startLesson(entry);
        },
        startPractice: kind => this.startPractice(kind),
        show: s => SCR.show(s),
        setLang: lang => this.setLang(lang),
        preloadStats: () => (window.PRELOAD ? PRELOAD.stats() : null)
      };
    },

    // ---------- course language ----------
    // Switch the active course (German <-> Spanish): rebuild DATA + indexes,
    // re-pick the TTS voice, persist, and re-render the home screen.
    setLang(lang) {
      if (!window.COURSES || !COURSES[lang]) return;
      if ((ST.state.lang || 'de') === lang) return;
      if (EX.current) return; // never switch mid-lesson
      ST.state.lang = lang;
      ST.save();
      applyCourse(lang);
      TTS.setLang();
      SCR.show('learn');
      SCR.toast(t('langSwitched', { lang: (window.DATA && window.DATA.uiNameEn) || '' }));
    },

    // ---------- Telegram ----------
    initTelegram() {
      try {
        const tg = window.Telegram && window.Telegram.WebApp;
        if (!tg) return;
        this.tg = tg;
        tg.ready();
        tg.expand();
        try { tg.setHeaderColor('#58cc02'); } catch (e) {}
        try { tg.setBackgroundColor('#58cc02'); } catch (e) {}
        const applyTheme = () => {
          const scheme = (tg.colorScheme === 'dark') ? 'dark' : 'light';
          document.documentElement.setAttribute('data-theme', scheme);
        };
        applyTheme();
        if (tg.onEvent) tg.onEvent('themeChanged', applyTheme);
        // back button handling
        if (tg.BackButton) {
          tg.BackButton.onClick(() => this.onTelegramBack());
        }
      } catch (e) { console.warn('telegram init failed', e); }
    },

    syncBackButton(screen) {
      if (!this.tg || !this.tg.BackButton) return;
      try {
        if (screen === 'play' || screen === 'settings') this.tg.BackButton.show();
        else this.tg.BackButton.hide();
      } catch (e) {}
    },

    onTelegramBack() {
      if (EX.current) { this.confirmQuit(); return; }
      if (SCR.tab === 'settings') { SCR.show('profile'); return; }
      if (SCR.tab !== 'learn') { SCR.show('learn'); return; }
      // let Telegram close the app on home
      try { this.tg.close(); } catch (e) {}
    },

    // ---------- cloud sync (Telegram CloudStorage, best effort) ----------
    scheduleCloudSave() {
      if (!this.tg || !this.tg.CloudStorage) return;
      clearTimeout(this.cloudTimer);
      this.cloudTimer = setTimeout(() => this.cloudSave(), 2500);
    },
    cloudSave() {
      if (!this.tg || !this.tg.CloudStorage) return;
      try {
        this.tg.CloudStorage.setItem('deutschly', JSON.stringify({ ts: Date.now(), state: ST.state }), () => {});
      } catch (e) {}
    },
    cloudLoad() {
      return new Promise(resolve => {
        if (!this.tg || !this.tg.CloudStorage || this.cloudLoaded) return resolve(false);
        this.cloudLoaded = true;
        try {
          this.tg.CloudStorage.getItem('deutschly', (err, val) => {
            try {
              if (err || !val) return resolve(false);
              const data = JSON.parse(val);
              if (!data || !data.state || typeof data.ts !== 'number') return resolve(false);
              const localTs = ST.state._ts || ST.state.createdAt || 0;
              if (data.ts > localTs) {
                localStorage.setItem('deutschly.v1', JSON.stringify(data.state));
                return resolve(true);
              }
            } catch (e) { resolve(false); }
          });
        } catch (e) { resolve(false); }
      });
    },

    // ---------- sessions ----------
    startLesson(entry) {
      const session = buildLessonSession(entry);
      if (!session || !session.items.length) { SCR.toast(t('lessonEmpty')); return; }
      // Lazy-load every clip this lesson can speak, in play order, so the
      // first 🔊 tap (and every auto-play) is instant. Non-blocking.
      if (window.PRELOAD) PRELOAD.preloadSession(session);
      this.mountPlay(session, {
        onGrade: (key, ok) => ST.srsGrade(key, ok),
        onQuit: () => this.confirmQuit(),
        onFinish: sum => this.finishLesson(sum, entry)
      });
    },

    startPractice(kind) {
      const session = buildPracticeSession(kind);
      if (!session) { SCR.toast(t('nothingToPractice')); return; }
      if (window.PRELOAD) PRELOAD.preloadSession(session);
      this.mountPlay(session, {
        onGrade: (key, ok) => ST.srsGrade(key, ok),
        onMatchWrong: () => {},
        onQuit: () => this.confirmQuit(),
        onFinish: sum => this.finishPractice(sum)
      });
    },

    mountPlay(session, handlers) {
      SCR.hideTabs();
      this.syncBackButton('play');
      const app = $('#app');
      app.innerHTML = '<div id="play" class="play"></div>';
      EX.start(session, handlers);
    },

    confirmQuit() {
      SCR.closeSheet();
      const back = document.createElement('div');
      back.className = 'backdrop'; back.id = 'sheet-back';
      back.onclick = () => SCR.closeSheet();
      const sheet = document.createElement('div');
      sheet.className = 'sheet'; sheet.id = 'sheet';
      sheet.innerHTML =
        '<div class="sheet-grip"></div>' +
        '<h2>' + t('quitTitle') + '</h2>' +
        '<p class="sheet-sub">' + t('quitSub') + '</p>' +
        '<button class="btn btn-red" id="quit-yes">' + t('quitYes') + '</button>' +
        '<button class="btn btn-white" id="quit-no" style="margin-top:10px">' + t('quitNo') + '</button>';
      document.body.appendChild(back);
      document.body.appendChild(sheet);
      $('#quit-yes').onclick = () => {
        SCR.closeSheet();
        EX.abort();
        SCR.show('learn');
      };
      $('#quit-no').onclick = () => SCR.closeSheet();
    },

    finishLesson(sum, entry) {
      const xp = 10 + (sum.mistakes === 0 ? 5 : 0);
      ST.addXp(xp);
      const tr = ST.touchStreak();
      if (entry && entry.lesson && sum.mistakes === 0) {
        ST.state.perfects = (ST.state.perfects || 0) + 1; // flawless-five badge
      }
      if (entry && entry.lesson) {
        if (entry.lesson.review && entry.unit) {
          // A completed repetition/review lesson fully solves the unit:
          // every lesson inside it counts as done.
          for (const l of entry.unit.lessons) ST.completeLesson(l.id);
        } else {
          ST.completeLesson(entry.lesson.id);
        }
        // Belt & braces: re-apply the retroactive "review solves its unit"
        // rule right away, so any state where a review is done but parts of
        // its unit aren't marked (stale bundle completed it, interrupted
        // save, cloud merge) heals immediately instead of waiting for boot.
        ST.migrateReviewUnits();
      }
      ST.save();
      if (tr && tr.freezeAwarded) setTimeout(() => SCR.toast(t('toastFreezeEarned')), 1500);
      this.awardBadges(1900);
      this.showResults(sum, xp);
    },

    finishPractice(sum) {
      const xp = Math.min(25, sum.correct); // 1 XP per correct answer, capped
      if (xp > 0) {
        ST.addXp(xp);
        const tr = ST.touchStreak();
        ST.save();
        if (tr && tr.freezeAwarded) setTimeout(() => SCR.toast(t('toastFreezeEarned')), 1500);
        this.awardBadges(1900);
      }
      this.showResults(sum, xp);
    },

    showResults(sum, xp) {
      const app = $('#app');
      app.innerHTML = SCR.resultsHtml(sum, xp);
      SCR.renderTabs('');
      this.syncBackButton('');
      // Duolingo-style celebration: fanfare for lessons, short chime for practice.
      setTimeout(() => SFX.play(sum.mode === 'lesson' ? 'fanfare' : 'win'), 250);
      $('#res-ok').onclick = () => SCR.show('learn');
      // streak feedback toast after a beat
      setTimeout(() => {
        if (ST.state.streak.count > 0) SCR.toast(t('toastStreak', { n: ST.state.streak.count }));
      }, 600);
    },

    // ---------- retention (2026-12): badges, stories, streak repair ----------
    // Evaluate achievements and toast the freshest one (extras counted).
    awardBadges(delay) {
      const fresh = window.BADGES ? BADGES.evaluate() : [];
      if (!fresh.length) return;
      setTimeout(() => {
        SCR.toast('🏆 ' + t('badgeUnlocked', { name: fresh[0].title }) +
          (fresh.length > 1 ? ' (+' + (fresh.length - 1) + ' more)' : ''));
      }, delay || 900);
    },

    // First read of a unit story: +15 XP once per course+unit. Re-reads are
    // free practice but earn nothing (the ✓ on the 📚 button shows it happened).
    completeStory(unitId) {
      const key = (ST.state.lang || 'de') + ':' + unitId;
      if (ST.state.stories[key]) return false;
      ST.state.stories[key] = Date.now();
      ST.addXp(15);
      const tr = ST.touchStreak();
      ST.save();
      SCR.toast(t('storyXpToast'));
      if (tr && tr.freezeAwarded) setTimeout(() => SCR.toast(t('toastFreezeEarned')), 1500);
      this.awardBadges(1800);
      return true;
    },

    // One-tap streak repair from the home banner (broken streak >= 5 days).
    repairStreak() {
      const n = ST.state.streakRepair;
      if (!n) return false;
      ST.repairStreak();
      SCR.toast(t('toastRepaired', { n: Math.max(n, ST.state.streak.count) }));
      this.awardBadges(1400);
      SCR.show('learn');
      return true;
    },

  };

  window.App = App;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => App.boot());
  else App.boot();
})();
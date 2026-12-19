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
      TTS.init();
      this.initTelegram();
      ST.tickHearts();

      // default name from Telegram
      if (!ST.state.name) {
        const u = this.tg && this.tg.initDataUnsafe && this.tg.initDataUnsafe.user;
        if (u && u.first_name) ST.state.name = u.first_name;
      }

      SCR.show('learn');
      this.startClock();

      // cloud load (async) -> if newer, adopt and re-render
      this.cloudLoad().then(adopted => {
        if (adopted) {
          ST.load(); // reload merged state from localStorage (cloudLoad wrote it)
          SCR.show(SCR.tab);
          SCR.toast('Fortschritt von einem anderen Gerät geladen ✓');
        }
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
        show: s => SCR.show(s)
      };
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
      if (!session || !session.items.length) { SCR.toast('Diese Lektion ist leer.'); return; }
      this.mountPlay(session, {
        onGrade: (key, ok) => ST.srsGrade(key, ok),
        onWrong: () => {
          const alive = ST.loseHeart();
          if (!alive) return 'stop';
          return undefined;
        },
        onQuit: () => this.confirmQuit(),
        onFinish: sum => this.finishLesson(sum, entry)
      });
    },

    startPractice(kind) {
      const session = buildPracticeSession(kind);
      if (!session) { SCR.toast('Momentan nichts zu üben — mach zuerst eine Lektion!'); return; }
      let earnedHearts = 0, correctRun = 0;
      this.mountPlay(session, {
        onGrade: (key, ok) => ST.srsGrade(key, ok),
        onWrong: () => undefined, // practice costs no hearts
        onMatchWrong: () => {},
        onPracticeCorrect: () => {
          correctRun++;
          if (correctRun % 5 === 0 && ST.gainHeart()) {
            earnedHearts++;
            SCR.toast('❤️ +1 Herz zurückerlangt!');
          }
        },
        onQuit: () => this.confirmQuit(),
        onFinish: sum => {
          sum.earnedHearts = earnedHearts;
          this.finishPractice(sum);
        }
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
        '<h2>Wirklich beenden?</h2>' +
        '<p class="sheet-sub">Dein Fortschritt in dieser Übung geht verloren.</p>' +
        '<button class="btn btn-red" id="quit-yes">Beenden</button>' +
        '<button class="btn btn-white" id="quit-no" style="margin-top:10px">Weiter üben</button>';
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
      if (sum.outOfHearts) {
        this.showOutOfHearts();
        return;
      }
      const xp = 10 + (sum.mistakes === 0 ? 5 : 0);
      ST.addXp(xp);
      ST.touchStreak();
      if (entry && entry.lesson && !entry.lesson.review) ST.completeLesson(entry.lesson.id);
      else if (entry) ST.completeLesson(entry.lesson.id); // review lessons also count as done
      ST.save();
      this.showResults(sum, xp);
    },

    finishPractice(sum) {
      const xp = Math.min(25, sum.correct); // 1 XP per correct answer, capped
      if (xp > 0) {
        ST.addXp(xp);
        ST.touchStreak();
        ST.save();
      }
      this.showResults(sum, xp);
    },

    showResults(sum, xp) {
      const app = $('#app');
      app.innerHTML = SCR.resultsHtml(sum, xp);
      SCR.renderTabs('');
      this.syncBackButton('');
      $('#res-ok').onclick = () => SCR.show('learn');
      // streak feedback toast after a beat
      setTimeout(() => {
        if (ST.state.streak.count > 0) SCR.toast('🔥 ' + ST.state.streak.count + ' Tage-Serie!');
      }, 600);
    },

    showOutOfHearts() {
      const app = $('#app');
      app.innerHTML = SCR.outOfHeartsHtml();
      SCR.renderTabs('');
      this.syncBackButton('');
      const timer = $('#ooh-timer');
      const iv = setInterval(() => {
        if (!document.body.contains(timer)) { clearInterval(iv); return; }
        timer.textContent = utils.fmtMin(ST.nextHeartIn());
        ST.tickHearts();
        if (ST.state.hearts.n >= ST.MAX_HEARTS) { clearInterval(iv); }
      }, 1000);
      $('#ooh-practice').onclick = () => { clearInterval(iv); this.startPractice('due'); if (!EX.current) this.startPractice('all'); };
      $('#ooh-home').onclick = () => { clearInterval(iv); SCR.show('learn'); };
    },

    // ---------- clocks ----------
    startClock() {
      setInterval(() => {
        if (ST.tickHearts()) {
          const el = $('#top-hearts');
          if (el) el.innerHTML = heartsHtml(ST.state.hearts.n);
        }
      }, 30000);
    }
  };

  window.App = App;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => App.boot());
  else App.boot();
})();
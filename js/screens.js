// Deutschly screens & navigation.
(function () {
  'use strict';

  const SCR = {
    tab: 'learn',

    icons: {
      learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>',
      league: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"/></svg>',
      profile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>'
    },

    show(name) {
      this.tab = name;
      const app = $('#app');
      TTS.stop();
      if (name === 'learn') { app.innerHTML = this.homeHtml(); this.wireHome(); }
      else if (name === 'train') { app.innerHTML = this.trainHtml(); this.wireTrain(); }
      else if (name === 'league') { app.innerHTML = this.leagueHtml(); }
      else if (name === 'profile') { app.innerHTML = this.profileHtml(); this.wireProfile(); }
      else if (name === 'settings') { app.innerHTML = this.settingsHtml(); this.wireSettings(); }
      else if (name === 'play') { /* rendered by EX into #app */ }
      this.renderTabs(name);
      if (window.App) App.syncBackButton(name);
    },

    renderTabs(active) {
      let bar = $('#tabbar');
      if (!bar) {
        bar = document.createElement('nav');
        bar.id = 'tabbar';
        bar.className = 'tabbar';
        document.body.appendChild(bar);
      }
      bar.style.display = 'flex';
      const tabs = [
        ['learn', t('tabLearn'), this.icons.learn],
        ['train', t('tabTrain'), this.icons.train],
        ['league', t('tabLeague'), this.icons.league],
        ['profile', t('tabProfile'), this.icons.profile]
      ];
      bar.innerHTML = tabs.map(([id, label, ic]) =>
        '<button class="tab' + (active === id ? ' active' : '') + '" data-tab="' + id + '">' + ic + '<span>' + label + '</span></button>').join('');
      $all('.tab', bar).forEach(b => {
        b.onclick = () => {
          if (EX.current) return; // don't navigate mid-lesson
          this.show(b.dataset.tab);
        };
      });
    },

    hideTabs() { const bar = $('#tabbar'); if (bar) bar.style.display = 'none'; },

    // ---------- HOME (path) ----------
    homeHtml() {
      const st = ST.state;
      const open = ST.firstOpenLesson();
      const pct = st.goal ? Math.min(100, Math.round(100 * ST.xpToday() / st.goal)) : 0;
      // Units the learner manually expanded (persist across re-renders in
      // this session so a tap-to-expand survives tab switches).
      this._expandedUnits = this._expandedUnits || new Set();
      // Levels the learner manually expanded — same persistence story (they
      // became collapsible 2026-12: "allow to collapse completed levels the
      // same way units can be collapsed").
      this._expandedLevels = this._expandedLevels || new Set();

      // Per-level completion tallies: a level is collapsible only when EVERY
      // unit of it is fully done (mirrors the unit rule — partial progress
      // must stay visible).
      const lvlStats = {};
      for (const u of DATA.units) {
        if (!u.level) continue;
        const ls = lvlStats[u.level] = lvlStats[u.level] || { units: 0, done: 0 };
        ls.units++;
        const dc = u.lessons.filter(l => ST.isDone(l.id)).length;
        if (u.lessons.length > 0 && dc === u.lessons.length) ls.done++;
      }

      let unitsHtml = '';
      let lastLevel = null;
      let gHtml = '';    // unit cards buffered for the level group being built
      let gBanner = '';  // banner (name + desc) of that group
      // Close the open level group: completed levels render as a collapsible
      // section (banner header + chevron + progress chip), others stay plain.
      const flushGroup = () => {
        if (lastLevel == null) return;
        const ls = lvlStats[lastLevel];
        const allDone = !!(ls && ls.units > 0 && ls.done === ls.units);
        const collapsed = allDone && !this._expandedLevels.has(lastLevel);
        let bannerHtml;
        if (allDone) {
          const chev = '<span class="unit-chev">' + (collapsed ? '▸' : '▾') + '</span>';
          bannerHtml = '<div class="level-banner level-head" data-lvl="' + esc(lastLevel) + '">' + gBanner +
            '<div class="lb-meta"><span class="unit-prog">' + ls.done + '/' + ls.units + ' units ✓</span>' + chev + '</div></div>';
        } else {
          bannerHtml = '<div class="level-banner">' + gBanner + '</div>';
        }
        unitsHtml += '<section class="level-group' + (collapsed ? ' collapsed' : '') + '" data-level="' + esc(lastLevel) + '"' +
          (allDone ? ' data-collapsible="1"' : '') + '>' + bannerHtml + gHtml + '</section>';
        gHtml = ''; gBanner = ''; lastLevel = null;
      };
      for (const u of DATA.units) {
        if (u.level && u.level !== lastLevel) {
          flushGroup();
          lastLevel = u.level;
          const lvl = u.level === 'B2'
            ? { name: t('lvlB2Name'), desc: t('lvlB2Desc') }
            : u.level === 'B1'
              ? { name: t('lvlB1Name'), desc: t('lvlB1Desc') }
              : u.level === 'A2'
                ? { name: t('lvlA2Name'), desc: t('lvlA2Desc') }
                : { name: t('lvlA1Name'), desc: t('lvlA1Desc') };
          gBanner =
            '<div class="lb-name">' + esc(lvl.name) + '</div>' +
            '<div class="lb-desc">' + esc(lvl.desc) + '</div>';
        }
        const doneCount = u.lessons.filter(l => ST.isDone(l.id)).length;
        const nodes = u.lessons.map((l, i) => {
          const entry = { unit: u, lesson: l };
          const unlocked = ST.isUnlocked(entry);
          const done = ST.isDone(l.id);
          const isNext = open && open.lesson.id === l.id;
          const offsets = [0, -52, 0, 52];
          const off = offsets[i % 4];
          const cls = done ? 'done' : (unlocked ? (isNext ? 'next' : 'open') : 'locked');
          const icon = done ? '✓' : (unlocked ? (l.review ? '🔁' : '📖') : '🔒');
          return '<div class="node-row" style="transform:translateX(' + off + 'px)">' +
            (isNext ? '<div class="start-bub">' + esc(t('startBub')) + '</div>' : '') +
            '<button class="node ' + cls + '" data-lesson="' + l.id + '" style="--uc:' + u.color + '">' + icon + '</button>' +
            '<div class="node-label">' + esc(l.title) + '</div></div>';
        }).join('');
        const sKey = (st.lang || 'de') + ':' + u.id;
        const sRead = !!(st.stories && st.stories[sKey]);
        const storyBtn = u.story
          ? '<button class="story-btn' + (sRead ? ' read' : '') + '" data-story="' + esc(u.id) + '" title="' + esc(t('storyTitle')) + '">📚' + (sRead ? '✓' : '') + '</button>'
          : '';
        // Completed units COLLAPSE into a compact card (user request
        // 2026-12: "collapse the completed units into smaller cards for
        // faster scrolling") — the lesson list is tap-to-expand. Partially
        // done units always stay open (their remaining nodes are the point).
        const unitDone = u.lessons.length > 0 && doneCount === u.lessons.length;
        const collapsed = unitDone && !this._expandedUnits.has(u.id);
        const chev = unitDone ? '<span class="unit-chev">' + (collapsed ? '▸' : '▾') + '</span>' : '';
        const unitHtml =
          '<section class="unit' + (collapsed ? ' collapsed' : '') + '" style="--uc:' + u.color + '"' + (unitDone ? ' data-collapsible="1"' : '') + '>' +
          '<header class="unit-head" data-unit="' + esc(u.id) + '"><div><h2>' + u.emoji + ' ' + esc(u.title) + '</h2><p>' + esc(u.subtitle) + '</p></div>' +
          '<div class="unit-head-right">' + storyBtn +
          '<div class="unit-prog">' + doneCount + '/' + u.lessons.length + '</div>' + chev + '</div>' +
          '<div class="hold-bar"></div></header>' +
          '<div class="nodes">' + nodes + '</div></section>';
        if (u.level) gHtml += unitHtml;
        else { flushGroup(); unitsHtml += unitHtml; } // level-less unit (safety): never inside a group
      }
      flushGroup();

      const curLang = st.lang || 'de';
      const langSel =
        '<div class="langsel" id="langsel" role="group" aria-label="Language">' +
        ['de', 'es'].map(l =>
          '<button class="langbtn' + (curLang === l ? ' on' : '') + '" data-lang="' + l + '" ' +
          'title="' + (l === 'de' ? 'Deutsch' : 'Español') + '" aria-pressed="' + (curLang === l) + '">' +
          (l === 'de' ? '🇩🇪' : '🇪🇸') + '</button>').join('') +
        '</div>';

      const repairHtml = st.streakRepair
        ? '<div class="repair-banner"><b>🔧 ' + esc(t('repairTitle', { n: st.streakRepair })) + '</b>' +
        '<p>' + esc(t('repairSub')) + '</p>' +
        '<div class="repair-row">' +
        '<button class="btn btn-small btn-green" id="repair-yes">' + esc(t('repairBtn')) + '</button>' +
        '<button class="btn btn-small btn-white" id="repair-no">' + esc(t('repairNo')) + '</button>' +
        '</div></div>'
        : '';

      return '' +
        '<div class="topbar">' +
        '<div class="brand">🦜 <b>Deutschly</b></div>' +
        langSel +
        '<div class="topstats">' +
        '<span class="stat" title="Daily goal">🎯 ' + ST.xpToday() + '/' + st.goal + '</span>' +
        '<span class="stat streak" title="Streak">🔥 ' + (st.streak.count || 0) + '</span>' +
        ((st.freezes || 0) > 0 ? '<span class="stat freeze" title="' + esc(t('freezeStat')) + '">❄️ ' + st.freezes + '</span>' : '') +
        '</div></div>' +
        '<div class="wrap">' + repairHtml + unitsHtml +
        '<p class="foot-note">' + esc(t('footNote')) + '</p>' +
        '</div>';
    },

    wireHome() {
      const ls = $('#langsel');
      if (ls) $all('.langbtn', ls).forEach(b => {
        b.onclick = () => { if (window.App) App.setLang(b.dataset.lang); };
      });
      // Unit stories (2026-12): 📚 button opens the reader overlay.
      $all('.story-btn').forEach(b => {
        b.onclick = () => {
          const u = DATA.units.find(x => x.id === b.dataset.story);
          if (u) this.openStory(u);
        };
      });
      // Streak-repair banner (2026-12).
      const rY = $('#repair-yes'), rN = $('#repair-no');
      if (rY) rY.onclick = () => { if (window.App) App.repairStreak(); };
      if (rN) rN.onclick = () => { ST.dismissRepair(); this.show('learn'); };
      // Hold a unit title for 5 seconds → mark the whole unit solved (user
      // request 2026-12). The .hold-bar CSS animation shows progress; lifting,
      // moving >12px or scrolling away cancels. Buttons inside the header keep
      // their own taps (📚 story).
      $all('.unit-head').forEach(head => {
        let timer = null, sx = 0, sy = 0;
        const cancelHold = () => {
          if (timer) { clearTimeout(timer); timer = null; }
          head.classList.remove('holding');
        };
        head.addEventListener('pointerdown', e => {
          if (e.target.closest('button') || timer) return;
          sx = e.clientX; sy = e.clientY;
          head.classList.add('holding');
          timer = setTimeout(() => {
            timer = null;
            head.classList.remove('holding');
            head._solvedByHold = true; // suppress the tap-toggle click after a solved hold
            this.solveUnit(head.dataset.unit);
          }, 5000);
        });
        head.addEventListener('pointermove', e => {
          if (timer && (Math.abs(e.clientX - sx) > 12 || Math.abs(e.clientY - sy) > 12)) cancelHold();
        });
        ['pointerup', 'pointercancel', 'pointerleave'].forEach(ev => head.addEventListener(ev, cancelHold));
        head.addEventListener('contextmenu', e => {
          if (head.classList.contains('holding')) { e.preventDefault(); cancelHold(); }
        });
      });
      // Completed units collapse into compact cards (user request 2026-12):
      // tapping the header expands/collapses the lesson list. The hold-to-solve
      // gesture and the 📚 story button keep their own behavior (buttons are
      // excluded here; a header that just solved-by-hold skips its toggle).
      $all('.unit[data-collapsible="1"] .unit-head').forEach(head => {
        head.addEventListener('click', e => {
          if (e.target.closest('button')) return;
          if (head._solvedByHold) { head._solvedByHold = false; return; }
          const sec = head.closest('.unit');
          const nowCollapsed = !sec.classList.contains('collapsed');
          sec.classList.toggle('collapsed', nowCollapsed);
          if (nowCollapsed) this._expandedUnits.delete(head.dataset.unit);
          else this._expandedUnits.add(head.dataset.unit);
          const chev = $('.unit-chev', head);
          if (chev) chev.textContent = nowCollapsed ? '▸' : '▾';
        });
      });
      // Completed LEVELS collapse the same way completed units do (user request
      // 2026-12): tapping the level banner folds/unfolds every unit of that
      // level. Only fully-done levels get data-collapsible (homeHtml), and the
      // hold-to-solve gesture lives on .unit-head only — no conflict here.
      this._expandedLevels = this._expandedLevels || new Set();
      $all('.level-group[data-collapsible="1"] .level-banner').forEach(banner => {
        banner.addEventListener('click', () => {
          const grp = banner.closest('.level-group');
          if (!grp) return;
          const nowCollapsed = !grp.classList.contains('collapsed');
          grp.classList.toggle('collapsed', nowCollapsed);
          const lvl = banner.dataset.lvl;
          if (nowCollapsed) this._expandedLevels.delete(lvl);
          else this._expandedLevels.add(lvl);
          const chev = $('.unit-chev', banner);
          if (chev) chev.textContent = nowCollapsed ? '▸' : '▾';
        });
      });
      $all('.node').forEach(n => {
        n.onclick = () => {
          const id = n.dataset.lesson;
          const entry = window.LESSON_ORDER.find(e => e.lesson.id === id);
          if (!entry) return;
          this.openSheet(entry);
        };
      });
      // Always open the path centered on the current progress spot: the first
      // unfinished lesson (right after the last completed one). Everything
      // done → scroll to the end. Manual centering with retries — layout can
      // settle late in the Telegram webview (fonts/emoji), and a single early
      // scrollIntoView can land on the wrong spot ("app not centered around
      // the last completed lesson").
      const open = ST.firstOpenLesson();
      const centerOn = () => {
        const target = open
          ? document.querySelector('.node[data-lesson="' + open.lesson.id + '"]')
          : null;
        if (!target) { window.scrollTo(0, document.body.scrollHeight); return; }
        const r = target.getBoundingClientRect();
        const vh = window.innerHeight || document.documentElement.clientHeight || 0;
        const y = (window.pageYOffset || document.documentElement.scrollTop || 0) +
          r.top + r.height / 2 - vh / 2;
        window.scrollTo(0, Math.max(0, y));
      };
      requestAnimationFrame(centerOn);
      setTimeout(centerOn, 80);
      setTimeout(centerOn, 350);
      // One more late retry: Telegram webviews can settle slowly (fonts,
      // emoji metrics, CloudStorage re-render) and a missed centering reads
      // as "the app doesn't focus where I left off".
      setTimeout(centerOn, 1000);
    },

    // Hold-unit-title shortcut (2026-12 user request): mark every lesson of a
    // unit solved at once — "I already know this" skip. No XP is awarded; it
    // only sets the completion marks (review propagation included), then the
    // path re-renders so ✓ states and progress counters update everywhere.
    solveUnit(unitId) {
      const u = (window.DATA && DATA.units || []).find(x => x.id === unitId);
      if (!u) return;
      let fresh = 0;
      for (const l of u.lessons) { if (!ST.isDone(l.id)) fresh++; ST.completeLesson(l.id); }
      ST.migrateReviewUnits();
      ST.save();
      SFX.play(fresh ? 'correct' : 'tap');
      this.toast(t(fresh ? 'unitSolved' : 'unitAlreadySolved', { title: u.title }));
      if (window.App && App.awardBadges) App.awardBadges(900);
      this.show('learn');
    },

    // ---------- UNIT STORY (2026-12) ----------
    // A short reading per unit: every sentence taps to hear + reveal its
    // translation, "Play story" narrates sequentially, Done awards +15 XP once.
    openStory(unit) {
      const story = unit.story;
      if (!story) return;
      this.closeStory();
      this._storyStop = false;
      const st = ST.state;
      const read = !!(st.stories && st.stories[(st.lang || 'de') + ':' + unit.id]);
      const back = document.createElement('div');
      back.className = 'backdrop'; back.id = 'story-back';
      back.onclick = () => this.closeStory();
      const view = document.createElement('div');
      view.className = 'story-view'; view.id = 'story-view';
      view.innerHTML =
        '<div class="story-top"><button class="icon-btn" id="story-close" aria-label="Close">✕</button>' +
        '<div class="story-headings"><h2>' + unit.emoji + ' ' + esc(story.title) + '</h2>' +
        '<p>' + esc(story.titleEn) + '</p></div></div>' +
        '<div class="story-tools">' +
        '<button class="btn btn-small btn-blue" id="story-play">▶ ' + esc(t('storyPlay')) + '</button>' +
        (read ? '<span class="story-read-badge">✓ ' + esc(t('storyRead')) + '</span>' : '') +
        '</div>' +
        '<p class="story-hint">' + esc(t('storyHint')) + '</p>' +
        '<div class="story-body">' + story.sentences.map((s, i) =>
          '<div class="story-sent" data-i="' + i + '">' + CAST.badge(s.t) + '<span class="story-t">' + esc(s.t) + '</span>' +
          '<span class="story-en" hidden>' + esc(s.en) + '</span></div>').join('') + '</div>' +
        '<button class="btn btn-green" id="story-done" style="margin-top:18px">✓ ' +
        esc(read ? t('storyDoneAgain') : t('storyDone')) + '</button>';
      document.body.appendChild(back);
      document.body.appendChild(view);
      $all('.story-sent', view).forEach(el => {
        el.onclick = () => {
          SFX.play('tap');
          const s = story.sentences[parseInt(el.dataset.i, 10)];
          if (s) TTS.speak(s.t);
          const en = $('.story-en', el);
          if (en) en.hidden = !en.hidden;
        };
      });
      $('#story-close', view).onclick = () => this.closeStory();
      $('#story-play', view).onclick = () => this.playStory(story);
      $('#story-done', view).onclick = () => {
        if (window.App) App.completeStory(unit.id);
        this.closeStory();
        this.show('learn'); // re-render home: ✓ on the button, badge toasts
      };
    },

    closeStory() {
      this._storyStop = true;
      TTS.stop();
      try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
      const b = $('#story-back'), v = $('#story-view');
      if (b) b.remove(); if (v) v.remove();
    },

    // Sequential narration: sentence clips in order with a short pause, the
    // current sentence highlighted. English translations are never spoken.
    playStory(story) {
      if (!ST.state.settings.sound) return; // sound off = silent reader
      const self = this;
      this._storyStop = false;
      TTS.stop();
      try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
      const btn = $('#story-play');
      const resetBtn = () => {
        if (!btn) return;
        btn.innerHTML = '▶ ' + esc(t('storyPlay'));
        btn.onclick = () => self.playStory(story);
      };
      if (btn) {
        btn.innerHTML = '⏹ ' + esc(t('storyStop'));
        btn.onclick = () => {
          self._storyStop = true;
          TTS.stop();
          try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch (e) {}
          resetBtn();
          $all('.story-sent').forEach(el => el.classList.remove('speaking'));
        };
      }
      const texts = story.sentences.map(s => s.t);
      let i = 0;
      const step = () => {
        if (self._storyStop) return;
        if (i >= texts.length) { resetBtn(); $all('.story-sent').forEach(el => el.classList.remove('speaking')); return; }
        const txt = texts[i];
        $all('.story-sent').forEach((el, j) => el.classList.toggle('speaking', j === i));
        i++;
        const url = TTS.fileUrl(txt);
        if (url) {
          try {
            const a = new Audio(url);
            a.playbackRate = ST.state.settings.rate || 1;
            TTS.currentAudio = a;
            a.onended = () => setTimeout(step, 300);
            a.onerror = () => self._storySpeak(txt, step);
            const p = a.play();
            if (p && p.catch) p.catch(() => self._storySpeak(txt, step));
            return;
          } catch (e) { /* fall through to Web Speech */ }
        }
        self._storySpeak(txt, step);
      };
      step();
    },

    // Web Speech fallback chain-step (TTS._speakWeb has no completion callback).
    _storySpeak(txt, cb) {
      try {
        if (!('speechSynthesis' in window)) { setTimeout(cb, 400); return; }
        const u = new SpeechSynthesisUtterance(txt);
        u.lang = (window.DATA && DATA.speechLang) || 'de-DE';
        u.rate = ST.state.settings.rate || 1;
        const voice = TTS.voice;
        if (voice) u.voice = voice;
        u.onend = () => setTimeout(cb, 300);
        u.onerror = () => setTimeout(cb, 200);
        speechSynthesis.cancel();
        speechSynthesis.speak(u);
      } catch (e) { setTimeout(cb, 400); }
    },

    openSheet(entry) {
      const { unit, lesson } = entry;
      this.closeSheet();
      const back = document.createElement('div');
      back.className = 'backdrop'; back.id = 'sheet-back';
      back.onclick = () => this.closeSheet();
      const words = lesson.words || [];
      const chips = words.slice(0, 8).map(w =>
        '<span class="chip">' + (w.art ? '<i class="chip-art">' + w.art + '</i> ' : '') + esc(w.de) + ' · ' + esc(w.en) + '</span>').join('');
      const sheet = document.createElement('div');
      sheet.className = 'sheet'; sheet.id = 'sheet';
      sheet.innerHTML =
        '<div class="sheet-grip"></div>' +
        '<h2>' + (lesson.review ? '🔁 ' : '📖 ') + esc(lesson.title) + '</h2>' +
        '<p class="sheet-sub">' + unit.emoji + ' ' + esc(unit.title) + (lesson.review ? ' ' + esc(t('sheetReview')) : ' · ' + esc(t('sheetNewWords', { n: words.length }))) + '</p>' +
        (chips ? '<div class="chips">' + chips + '</div>' : '') +
        (unit.grammar && !lesson.review ? '<div class="tip"><b>💡 ' + esc(unit.grammar.title) + '</b><p>' + esc(unit.grammar.text) + '</p></div>' : '') +
        '<button class="btn btn-green" id="sheet-start">' + esc(t('btnLetsGo')) + '</button>' +
        '<button class="btn btn-ghost" id="sheet-close">' + esc(t('btnLater')) + '</button>';
      document.body.appendChild(back);
      document.body.appendChild(sheet);
      $('#sheet-start').onclick = () => { this.closeSheet(); App.startLesson(entry); };
      $('#sheet-close').onclick = () => this.closeSheet();
    },

    closeSheet() {
      const b = $('#sheet-back'), s = $('#sheet');
      if (b) b.remove(); if (s) s.remove();
    },

    // ---------- TRAIN ----------
    trainHtml() {
      const due = ST.dueWords().length;
      const mist = ST.mistakeCount ? ST.mistakeCount() : 0;
      const learned = ST.learnedCount();
      const total = Object.keys(window.WORD_INDEX).length;
      return '' +
        '<div class="topbar"><div class="brand">🔁 <b>' + esc(t('tabTrain')) + '</b></div></div>' +
        '<div class="wrap">' +
        '<p class="lead">' + esc(t('trainLead')) + '</p>' +
        '<div class="train-card" id="t-due"><div class="train-ic" style="background:#ff4b4b">⏰</div>' +
        '<div class="train-tx"><b>' + esc(t('trainDueTitle')) + '</b><p>' + esc(due ? t('trainDueCount', { n: due }) : t('trainDueNone')) + '</p></div>' +
        '<button class="btn btn-small ' + (due ? 'btn-green' : 'btn-white') + '" ' + (due ? '' : 'disabled') + '>' + esc(t('btnStart')) + '</button></div>' +
        // Mistake bank (2026-12): every word answered wrong anywhere is kept
        // here until it is answered right again — drill exactly those words.
        '<div class="train-card" id="t-mist"><div class="train-ic" style="background:#e84393">📕</div>' +
        '<div class="train-tx"><b>' + esc(t('trainMistTitle')) + '</b><p>' + esc(mist ? t('trainMistCount', { n: mist }) : t('trainMistNone')) + '</p></div>' +
        '<button class="btn btn-small ' + (mist ? 'btn-green' : 'btn-white') + '" ' + (mist ? '' : 'disabled') + '>' + esc(t('btnStart')) + '</button></div>' +
        '<div class="train-card" id="t-listen"><div class="train-ic" style="background:#1cb0f6">🎧</div>' +
        '<div class="train-tx"><b>' + esc(t('trainListenTitle')) + '</b><p>' + esc(learned ? t('trainListenSub1') : t('trainListenSub2')) + '</p></div>' +
        '<button class="btn btn-small ' + (learned ? 'btn-green' : 'btn-white') + '" ' + (learned ? '' : 'disabled') + '>' + esc(t('btnStart')) + '</button></div>' +
        '<div class="train-card" id="t-all"><div class="train-ic" style="background:#ce82ff">🎲</div>' +
        '<div class="train-tx"><b>' + esc(t('trainAllTitle')) + '</b><p>' + esc(t('trainAllSub', { a: learned, b: total })) + '</p></div>' +
        '<button class="btn btn-small ' + (learned ? 'btn-green' : 'btn-white') + '" ' + (learned ? '' : 'disabled') + '>' + esc(t('btnStart')) + '</button></div>' +
        '<div class="train-card" id="t-flash"><div class="train-ic" style="background:#ffa41b">🃏</div>' +
        '<div class="train-tx"><b>' + esc(t('trainFlashTitle')) + '</b><p>' + esc(learned ? t('trainFlashSub') : t('trainListenSub2')) + '</p></div>' +
        '<button class="btn btn-small ' + (learned ? 'btn-green' : 'btn-white') + '" ' + (learned ? '' : 'disabled') + '>' + esc(t('btnStart')) + '</button></div>' +
        '</div>';
    },

    wireTrain() {
      const go = kind => { if (EX.current) return; App.startPractice(kind); };
      const d = $('#t-due'), mk = $('#t-mist'), l = $('#t-listen'), a = $('#t-all'), f = $('#t-flash');
      if (d) d.onclick = e => { if (!e.target.disabled) go('due'); };
      if (mk) mk.onclick = e => { if (!e.target.disabled) go('mistakes'); };
      if (l) l.onclick = e => { if (!e.target.disabled) go('listen'); };
      if (a) a.onclick = e => { if (!e.target.disabled) go('all'); };
      if (f) f.onclick = e => { if (!e.target.disabled) go('flash'); };
    },

    // ---------- LEAGUE ----------
    leagueHtml() {
      const lg = ST.league();
      const medals = ['🥇', '🥈', '🥉'];
      const rows = lg.rows.map((r, i) =>
        '<div class="lrow' + (r.me ? ' me' : '') + '">' +
        '<span class="rank">' + (medals[i] || (i + 1)) + '</span>' +
        '<span class="lname">' + esc(r.name) + (r.me ? ' ' + esc(t('leagueMe')) : '') + '</span>' +
        '<span class="xp">💪 ' + r.xp + ' XP</span></div>').join('');
      return '' +
        '<div class="topbar"><div class="brand">🏆 <b>' + esc(t('tabLeague')) + '</b></div><span class="stat">' + esc(lg.week) + '</span></div>' +
        '<div class="wrap">' +
        '<p class="lead">' + esc(t('leagueLead')) + '</p>' +
        '<div class="league-box">' + rows + '</div>' +
        '</div>';
    },

    // ---------- PROFILE ----------
    profileHtml() {
      const st = ST.state;
      const initial = (st.name || '?').trim().charAt(0).toUpperCase() || '?';
      const acc = ST.accuracy();
      const lg = ST.league();
      // Achievements (2026-12): earned badges light up, locked ones show greyed.
      let badgesHtml = '';
      if (window.BADGES && BADGES.list) {
        const earned = (st.badges && Object.keys(st.badges).length) || 0;
        badgesHtml =
          '<div class="sec-head">🏆 ' + esc(t('badgesTitle')) +
          '<span class="sec-count">' + earned + '/' + BADGES.list.length + '</span></div>' +
          '<div class="badge-grid">' + BADGES.list.map(b => {
            const got = !!(st.badges && st.badges[b.id]);
            return '<div class="badge' + (got ? '' : ' locked') + '" title="' + esc(b.desc) + '">' +
              '<span class="badge-ic">' + b.icon + '</span><b>' + esc(b.title) + '</b>' +
              '<span class="badge-d">' + esc(b.desc) + '</span></div>';
          }).join('') + '</div>';
      }
      return '' +
        '<div class="topbar"><div class="brand">👤 <b>' + esc(t('tabProfile')) + '</b></div></div>' +
        '<div class="wrap">' +
        '<div class="avatar">' + esc(initial) + '</div>' +
        '<div class="name-row"><input id="pname" class="ainput" value="' + esc(st.name) + '" placeholder="' + esc(t('phYourName')) + '" maxlength="24"><button class="btn btn-small btn-blue" id="psave">OK</button></div>' +
        '<div class="grid2">' +
        tile('🔥', st.streak.count || 0, t('tileStreak')) +
        tile('🏅', st.streak.best || 0, t('tileBest')) +
        tile('💪', st.xp.total, t('tileXp')) +
        tile('📚', ST.learnedCount(), t('tileWords')) +
        tile('🎯', acc === null ? '–' : acc + '%', t('tileAcc')) +
        tile('🏆', '#' + lg.myRank, t('tileRank')) +
        tile('❄️', st.freezes || 0, t('tileFreezes')) +
        '</div>' +
        '<div class="sec-head">🎙️ ' + esc(t('castTitle')) + '</div>' +
        '<div class="cast">' + Object.keys(CAST.list).map(id =>
          '<button class="cast-card" data-who="' + id + '">' + CAST.face(id) +
          '<span><b>' + CAST.name(id) + ', ' + CAST.list[id].age + '</b><span class="badge-d">' + esc(CAST.list[id].bio) + '</span></span></button>').join('') + '</div>' +
        badgesHtml +
        '<button class="btn btn-white" id="go-settings" style="margin-top:18px">' + esc(t('btnSettings')) + '</button>' +
        '</div>';
      function tile(ic, val, label) {
        return '<div class="tilestat"><div class="ts-ic">' + ic + '</div><b>' + val + '</b><span>' + label + '</span></div>';
      }
    },

    wireProfile() {
      const save = $('#psave');
      if (save) save.onclick = () => {
        ST.state.name = $('#pname').value.trim();
        ST.save();
        this.toast(t('toastSaved'));
      };
      $all('.cast-card').forEach(c => {
        c.onclick = () => TTS.speak(CAST.list[c.dataset.who].intro[DATA.lang]);
      });
      const gs = $('#go-settings');
      if (gs) gs.onclick = () => this.show('settings');
    },

    // ---------- SETTINGS ----------
    settingsHtml() {
      const s = ST.state.settings;
      const goals = [10, 20, 50, 100];
      return '' +
        '<div class="topbar"><button class="icon-btn" id="set-back">←</button><div class="brand"><b>' + esc(t('settingsTitle')) + '</b></div></div>' +
        '<div class="wrap">' +
        '<div class="set-row"><div><b>' + esc(t('setSound')) + '</b><p>' + esc(t('setSoundSub')) + '</p></div><div class="sw' + (s.sound ? ' on' : '') + '" id="sw-sound"><i></i></div></div>' +
        '<div class="set-row col"><div><b>' + esc(t('setRate')) + '</b><p id="rate-val">' + s.rate.toFixed(2) + '×</p></div>' +
        '<input type="range" id="rate" min="0.6" max="1.3" step="0.05" value="' + s.rate + '"></div>' +
        '<div class="set-row"><div><b>' + esc(t('setHaptics')) + '</b><p>' + esc(t('setHapticsSub')) + '</p></div><div class="sw' + (s.haptics ? ' on' : '') + '" id="sw-hap"><i></i></div></div>' +
        '<div class="set-row col"><div><b>' + esc(t('setGoal')) + '</b></div><div class="chips">' +
        goals.map(g => '<button class="chip chip-btn' + (ST.state.goal === g ? ' on' : '') + '" data-goal="' + g + '">' + g + ' XP</button>').join('') +
        '</div></div>' +
        '<div class="set-row"><div><b>' + esc(t('setReset')) + '</b><p>' + esc(t('setResetSub')) + '</p></div><button class="btn btn-small btn-red" id="reset">' + esc(t('btnReset')) + '</button></div>' +
        '<div class="tip" style="margin-top:20px"><b>🦜 Deutschly</b><p>' + esc(t('aboutText')) + '</p></div>' +
        '</div>';
    },

    wireSettings() {
      const back = $('#set-back');
      if (back) back.onclick = () => this.show('profile');
      const swSound = $('#sw-sound');
      if (swSound) swSound.onclick = () => {
        ST.state.settings.sound = !ST.state.settings.sound; ST.save();
        swSound.classList.toggle('on', ST.state.settings.sound);
        if (ST.state.settings.sound) TTS.speak(t('testSound'));
      };
      const swHap = $('#sw-hap');
      if (swHap) swHap.onclick = () => {
        ST.state.settings.haptics = !ST.state.settings.haptics; ST.save();
        swHap.classList.toggle('on', ST.state.settings.haptics);
      };
      const rate = $('#rate');
      if (rate) rate.oninput = () => {
        ST.state.settings.rate = parseFloat(rate.value);
        $('#rate-val').textContent = ST.state.settings.rate.toFixed(2) + '×';
        ST.save();
      };
      if (rate) rate.onchange = () => TTS.speak(t('testRate'));
      $all('.chip-btn').forEach(c => {
        c.onclick = () => {
          ST.state.goal = parseInt(c.dataset.goal, 10); ST.save();
          $all('.chip-btn').forEach(x => x.classList.toggle('on', x === c));
        };
      });
      const reset = $('#reset');
      if (reset) {
        let armed = false;
        reset.onclick = () => {
          if (!armed) {
            armed = true; reset.textContent = t('resetConfirm');
            setTimeout(() => { armed = false; reset.textContent = t('btnReset'); }, 4000);
            return;
          }
          ST.reset();
          this.toast(t('toastReset'));
          this.show('learn');
        };
      }
    },

    // ---------- RESULTS ----------
    resultsHtml(sum, xpEarned) {
      return '' +
        '<div class="res">' +
        '<div class="res-mascot">🦜</div>' +
        '<h1>' + (sum.mode === 'lesson' ? esc(t('resLesson')) : esc(t('resPractice'))) + '</h1>' +
        '<div class="xpchip">💪 +' + xpEarned + ' XP</div>' +
        '<div class="statrow">' +
        '<div class="statbox"><b>' + sum.acc + '%</b><span>' + esc(t('statAcc')) + '</span></div>' +
        '<div class="statbox"><b>' + utils.fmtMin(sum.durS * 1000) + '</b><span>' + esc(t('statTime')) + '</span></div>' +
        '<div class="statbox"><b>🔥 ' + (ST.state.streak.count || 0) + '</b><span>' + esc(t('statStreak')) + '</span></div>' +
        '</div>' +
        (sum.bankSaved ? '<p class="res-bank">📕 ' + esc(t(sum.bankSaved === 1 ? 'resBankNote1' : 'resBankNote', { n: sum.bankSaved })) + '</p>' : '') +
        '<button class="btn btn-green" id="res-ok">' + esc(t('btnContinue')) + '</button>' +
        '</div>';
    },

    toast(msg) {
      const old = $('#toast'); if (old) old.remove();
      const t = document.createElement('div');
      t.id = 'toast'; t.className = 'toast'; t.textContent = msg;
      document.body.appendChild(t);
      setTimeout(() => t.remove(), 2600);
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  window.SCR = SCR;
})();
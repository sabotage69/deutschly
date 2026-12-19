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
        ['learn', 'Lernen', this.icons.learn],
        ['train', 'Üben', this.icons.train],
        ['league', 'Liga', this.icons.league],
        ['profile', 'Profil', this.icons.profile]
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

      let unitsHtml = '';
      let lastLevel = null;
      for (const u of DATA.units) {
        if (u.level && u.level !== lastLevel) {
          lastLevel = u.level;
          const lvl = u.level === 'A2'
            ? { name: 'Niveau A2', desc: 'Fortgeschritten Anfänger · Perfekt, Modalverben, Nebensätze' }
            : { name: 'Niveau A1', desc: 'Anfänger · Die Grundlagen' };
          unitsHtml +=
            '<div class="level-banner"><div class="lb-name">' + esc(lvl.name) + '</div>' +
            '<div class="lb-desc">' + esc(lvl.desc) + '</div></div>';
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
            (isNext ? '<div class="start-bub">START</div>' : '') +
            '<button class="node ' + cls + '" data-lesson="' + l.id + '" style="--uc:' + u.color + '">' + icon + '</button>' +
            '<div class="node-label">' + esc(l.title) + '</div></div>';
        }).join('');
        unitsHtml +=
          '<section class="unit" style="--uc:' + u.color + '">' +
          '<header class="unit-head"><div><h2>' + u.emoji + ' ' + esc(u.title) + '</h2><p>' + esc(u.subtitle) + '</p></div>' +
          '<div class="unit-prog">' + doneCount + '/' + u.lessons.length + '</div></header>' +
          '<div class="nodes">' + nodes + '</div></section>';
      }

      return '' +
        '<div class="topbar">' +
        '<div class="brand">🦜 <b>Deutschly</b></div>' +
        '<div class="topstats">' +
        '<span class="stat" title="Tagesziel">🎯 ' + ST.xpToday() + '/' + st.goal + '</span>' +
        '<span class="stat streak" title="Serie">🔥 ' + (st.streak.count || 0) + '</span>' +
        '<span class="stat hearts-stat" id="top-hearts" title="Herzen">' + heartsHtml(st.hearts.n) + '</span>' +
        '</div></div>' +
        '<div class="wrap">' + unitsHtml +
        '<p class="foot-note">Keine Ads. Keine Popups. Kein Konto. Nur Deutsch. 🎉</p>' +
        '</div>';
    },

    wireHome() {
      $all('.node').forEach(n => {
        n.onclick = () => {
          const id = n.dataset.lesson;
          const entry = window.LESSON_ORDER.find(e => e.lesson.id === id);
          if (!entry) return;
          if (!ST.isUnlocked(entry)) { this.toast('Mache zuerst die vorherige Lektion! 🔒'); return; }
          this.openSheet(entry);
        };
      });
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
        '<p class="sheet-sub">' + unit.emoji + ' ' + esc(unit.title) + (lesson.review ? ' · wiederhole Gelerntes' : ' · ' + words.length + ' neue Wörter') + '</p>' +
        (chips ? '<div class="chips">' + chips + '</div>' : '') +
        (unit.grammar && !lesson.review ? '<div class="tip"><b>💡 ' + esc(unit.grammar.title) + '</b><p>' + esc(unit.grammar.text) + '</p></div>' : '') +
        '<button class="btn btn-green" id="sheet-start">Los geht\'s</button>' +
        '<button class="btn btn-ghost" id="sheet-close">Später</button>';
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
      const learned = ST.learnedCount();
      const total = Object.keys(window.WORD_INDEX).length;
      return '' +
        '<div class="topbar"><div class="brand">🔁 <b>Üben</b></div></div>' +
        '<div class="wrap">' +
        '<p class="lead">Trainiere ohne Herzen verloren zu gehen. Für jede 5 richtige Antworten gibt es ein ❤️ zurück.</p>' +
        '<div class="train-card" id="t-due"><div class="train-ic" style="background:#ff4b4b">⏰</div>' +
        '<div class="train-tx"><b>Wiederholung</b><p>' + (due ? due + ' Wörter sind fällig' : 'Nichts fällig — stark!') + '</p></div>' +
        '<button class="btn btn-small ' + (due ? 'btn-green' : 'btn-white') + '" ' + (due ? '' : 'disabled') + '>Start</button></div>' +
        '<div class="train-card" id="t-listen"><div class="train-ic" style="background:#1cb0f6">🎧</div>' +
        '<div class="train-tx"><b>Hören & verstehen</b><p>' + (learned ? 'Training für deine Ohren' : 'Lerne erst ein paar Wörter') + '</p></div>' +
        '<button class="btn btn-small ' + (learned ? 'btn-green' : 'btn-white') + '" ' + (learned ? '' : 'disabled') + '>Start</button></div>' +
        '<div class="train-card" id="t-all"><div class="train-ic" style="background:#ce82ff">🎲</div>' +
        '<div class="train-tx"><b>Alles gemischt</b><p>' + learned + ' von ' + total + ' Wörtern gemeistert</p></div>' +
        '<button class="btn btn-small ' + (learned ? 'btn-green' : 'btn-white') + '" ' + (learned ? '' : 'disabled') + '>Start</button></div>' +
        '</div>';
    },

    wireTrain() {
      const go = kind => { if (EX.current) return; App.startPractice(kind); };
      const d = $('#t-due'), l = $('#t-listen'), a = $('#t-all');
      if (d) d.onclick = e => { if (!e.target.disabled) go('due'); };
      if (l) l.onclick = e => { if (!e.target.disabled) go('listen'); };
      if (a) a.onclick = e => { if (!e.target.disabled) go('all'); };
    },

    // ---------- LEAGUE ----------
    leagueHtml() {
      const lg = ST.league();
      const medals = ['🥇', '🥈', '🥉'];
      const rows = lg.rows.map((r, i) =>
        '<div class="lrow' + (r.me ? ' me' : '') + '">' +
        '<span class="rank">' + (medals[i] || (i + 1)) + '</span>' +
        '<span class="lname">' + esc(r.name) + (r.me ? ' (du)' : '') + '</span>' +
        '<span class="xp">💪 ' + r.xp + ' XP</span></div>').join('');
      return '' +
        '<div class="topbar"><div class="brand">🏆 <b>Liga</b></div><span class="stat">' + esc(lg.week) + '</span></div>' +
        '<div class="wrap">' +
        '<p class="lead">Wöchentliche XP. Die oberen 3 steigen auf. (Gegner sind simuliert — lern einfach fleißig weiter!)</p>' +
        '<div class="league-box">' + rows + '</div>' +
        '</div>';
    },

    // ---------- PROFILE ----------
    profileHtml() {
      const st = ST.state;
      const initial = (st.name || '?').trim().charAt(0).toUpperCase() || '?';
      const acc = ST.accuracy();
      const lg = ST.league();
      return '' +
        '<div class="topbar"><div class="brand">👤 <b>Profil</b></div></div>' +
        '<div class="wrap">' +
        '<div class="avatar">' + esc(initial) + '</div>' +
        '<div class="name-row"><input id="pname" class="ainput" value="' + esc(st.name) + '" placeholder="Dein Name" maxlength="24"><button class="btn btn-small btn-blue" id="psave">OK</button></div>' +
        '<div class="grid2">' +
        tile('🔥', st.streak.count || 0, 'Tage-Serie') +
        tile('🏅', st.streak.best || 0, 'Beste Serie') +
        tile('💪', st.xp.total, 'XP gesamt') +
        tile('📚', ST.learnedCount(), 'Wörter gelernt') +
        tile('🎯', acc === null ? '–' : acc + '%', 'Genauigkeit') +
        tile('🏆', '#' + lg.myRank, 'Liga-Platz') +
        '</div>' +
        '<button class="btn btn-white" id="go-settings" style="margin-top:18px">⚙️ Einstellungen</button>' +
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
        this.toast('Gespeichert ✓');
      };
      const gs = $('#go-settings');
      if (gs) gs.onclick = () => this.show('settings');
    },

    // ---------- SETTINGS ----------
    settingsHtml() {
      const s = ST.state.settings;
      const goals = [10, 20, 50, 100];
      return '' +
        '<div class="topbar"><button class="icon-btn" id="set-back">←</button><div class="brand"><b>Einstellungen</b></div></div>' +
        '<div class="wrap">' +
        '<div class="set-row"><div><b>🔊 Ton & Sprache</b><p>Deutsche Aussprache (TTS)</p></div><div class="sw' + (s.sound ? ' on' : '') + '" id="sw-sound"><i></i></div></div>' +
        '<div class="set-row col"><div><b>Sprechgeschwindigkeit</b><p id="rate-val">' + s.rate.toFixed(2) + '×</p></div>' +
        '<input type="range" id="rate" min="0.6" max="1.3" step="0.05" value="' + s.rate + '"></div>' +
        '<div class="set-row"><div><b>📳 Haptik</b><p>Vibration bei Antworten (in Telegram)</p></div><div class="sw' + (s.haptics ? ' on' : '') + '" id="sw-hap"><i></i></div></div>' +
        '<div class="set-row col"><div><b>🎯 Tägliches XP-Ziel</b></div><div class="chips">' +
        goals.map(g => '<button class="chip chip-btn' + (ST.state.goal === g ? ' on' : '') + '" data-goal="' + g + '">' + g + ' XP</button>').join('') +
        '</div></div>' +
        '<div class="set-row"><div><b>🔄 Fortschritt zurücksetzen</b><p>Löscht XP, Serie und alle Wörter</p></div><button class="btn btn-small btn-red" id="reset">Zurücksetzen</button></div>' +
        '<div class="tip" style="margin-top:20px"><b>🦜 Deutschly</b><p>Eine Duolingo-artige App für Deutsch — ohne Ads, ohne Popups, ohne Konto. Deine Daten bleiben auf diesem Gerät (optional synchronisiert mit Telegram Cloud Storage).</p></div>' +
        '</div>';
    },

    wireSettings() {
      const back = $('#set-back');
      if (back) back.onclick = () => this.show('profile');
      const swSound = $('#sw-sound');
      if (swSound) swSound.onclick = () => {
        ST.state.settings.sound = !ST.state.settings.sound; ST.save();
        swSound.classList.toggle('on', ST.state.settings.sound);
        if (ST.state.settings.sound) TTS.speak('Hallo!');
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
      if (rate) rate.onchange = () => TTS.speak('Das ist eine Testgeschwindigkeit.');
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
            armed = true; reset.textContent = 'Wirklich? Tippe nochmal';
            setTimeout(() => { armed = false; reset.textContent = 'Zurücksetzen'; }, 4000);
            return;
          }
          ST.reset();
          this.toast('Alles zurückgesetzt.');
          this.show('learn');
        };
      }
    },

    // ---------- RESULTS ----------
    resultsHtml(sum, xpEarned) {
      const heartsLeft = ST.state.hearts.n;
      return '' +
        '<div class="res">' +
        '<div class="res-mascot">🦜</div>' +
        '<h1>' + (sum.mode === 'lesson' ? 'Lektion geschafft!' : 'Training geschafft!') + '</h1>' +
        '<div class="xpchip">💪 +' + xpEarned + ' XP</div>' +
        '<div class="statrow">' +
        '<div class="statbox"><b>' + sum.acc + '%</b><span>Genauigkeit</span></div>' +
        '<div class="statbox"><b>' + utils.fmtMin(sum.durS * 1000) + '</b><span>Zeit</span></div>' +
        '<div class="statbox"><b>' + heartsHtml(heartsLeft) + '</b><span>Herzen</span></div>' +
        '</div>' +
        '<button class="btn btn-green" id="res-ok">Weiter</button>' +
        '</div>';
    },

    outOfHeartsHtml() {
      return '' +
        '<div class="res">' +
        '<div class="res-mascot">💔</div>' +
        '<h1>Keine Herzen mehr!</h1>' +
        '<p class="lead" style="text-align:center">Nächstes Herz in <b id="ooh-timer">' + utils.fmtMin(ST.nextHeartIn()) + '</b>.<br>Oder übe jetzt, um Herzen zu verdienen.</p>' +
        '<button class="btn btn-green" id="ooh-practice">🔁 Für Herzen üben</button>' +
        '<button class="btn btn-white" id="ooh-home" style="margin-top:10px">Zurück zur Übersicht</button>' +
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
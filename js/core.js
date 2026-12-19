// Deutschly core: state, storage, streaks, hearts, XP, SRS, TTS, utils.
(function () {
  'use strict';

  const KEY = '***';
  const REGEN_MS = 30 * 60 * 1000; // 1 heart per 30 min
  const MAX_HEARTS = 5;

  // ---------- utils ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.from((root || document).querySelectorAll(sel)); }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function dateKey(d) {
    const x = d ? new Date(d) : new Date();
    return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0');
  }
  function todayKey() { return dateKey(new Date()); }
  function yesterdayKey() { return dateKey(Date.now() - 86400000); }
  function weekKeys() {
    const now = new Date();
    const dow = (now.getDay() + 6) % 7; // Monday=0
    const monday = new Date(now); monday.setDate(now.getDate() - dow);
    const keys = [];
    for (let i = 0; i < 7; i++) { const d = new Date(monday); d.setDate(monday.getDate() + i); keys.push(dateKey(d)); }
    return keys;
  }
  function isoWeek(d) {
    const x = new Date(d || Date.now());
    const day = (x.getDay() + 6) % 7;
    x.setDate(x.getDate() - day + 3);
    const firstThursday = new Date(x.getFullYear(), 0, 4);
    const fday = (firstThursday.getDay() + 6) % 7;
    firstThursday.setDate(firstThursday.getDate() - fday + 3);
    const week = 1 + Math.round((x - firstThursday) / (7 * 86400000));
    return x.getFullYear() + '-W' + String(week).padStart(2, '0');
  }
  function hashStr(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return Math.abs(h);
  }
  function normDe(s) {
    return String(s).toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/[.,!?;:„“"'´`–—]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function normEq(a, b) { return normDe(a) === normDe(b); }
  function fmtMin(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  // ---------- state ----------
  function defaultState() {
    return {
      v: 1,
      name: '',
      createdAt: Date.now(),
      _ts: Date.now(),
      xp: { total: 0, byDate: {} },
      streak: { count: 0, last: null, best: 0 },
      hearts: { n: MAX_HEARTS, regenAt: 0 },
      goal: 20,
      lessons: {},
      srs: {},
      settings: { sound: true, rate: 0.95, haptics: true }
    };
  }

  const ST = {
    state: defaultState(),
    MAX_HEARTS,

    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          this.state = Object.assign(defaultState(), parsed);
          this.state.settings = Object.assign(defaultState().settings, parsed.settings || {});
          this.state.xp = Object.assign({ total: 0, byDate: {} }, parsed.xp || {});
          this.state.streak = Object.assign({ count: 0, last: null, best: 0 }, parsed.streak || {});
          this.state.hearts = Object.assign({ n: MAX_HEARTS, regenAt: 0 }, parsed.hearts || {});
        }
      } catch (e) { console.warn('state load failed', e); this.state = defaultState(); }
      return this.state;
    },
    save() {
      this.state._ts = Date.now();
      try { localStorage.setItem(KEY, JSON.stringify(this.state)); } catch (e) { /* full/blocked */ }
      if (window.App && App.scheduleCloudSave) App.scheduleCloudSave();
    },
    reset() { this.state = defaultState(); this.save(); },

    // hearts
    tickHearts() {
      const h = this.state.hearts; const now = Date.now();
      let changed = false;
      if (h.n < MAX_HEARTS) {
        if (!h.regenAt || h.regenAt <= now) {
          if (!h.regenAt) h.regenAt = now + REGEN_MS;
          while (h.n < MAX_HEARTS && now >= h.regenAt) { h.n++; h.regenAt += REGEN_MS; changed = true; }
          if (h.n >= MAX_HEARTS) h.regenAt = 0;
        }
      } else h.regenAt = 0;
      if (changed) this.save();
      return changed;
    },
    nextHeartIn() {
      const h = this.state.hearts;
      if (h.n >= MAX_HEARTS) return 0;
      if (!h.regenAt) return REGEN_MS;
      return Math.max(0, h.regenAt - Date.now());
    },
    loseHeart() {
      const h = this.state.hearts;
      if (h.n <= 0) return false;
      h.n--;
      if (!h.regenAt) h.regenAt = Date.now() + REGEN_MS;
      this.save();
      return h.n > 0; // false => out of hearts
    },
    gainHeart() {
      const h = this.state.hearts;
      if (h.n < MAX_HEARTS) { h.n++; if (h.n >= MAX_HEARTS) h.regenAt = 0; this.save(); return true; }
      return false;
    },

    // xp & streak
    addXp(n) {
      this.state.xp.total += n;
      const t = todayKey();
      this.state.xp.byDate[t] = (this.state.xp.byDate[t] || 0) + n;
    },
    xpToday() { return this.state.xp.byDate[todayKey()] || 0; },
    xpWeek() {
      const keys = weekKeys(); let sum = 0;
      for (const k of keys) sum += this.state.xp.byDate[k] || 0;
      return sum;
    },
    touchStreak() {
      const s = this.state.streak; const t = todayKey();
      if (s.last === t) return false;
      s.count = (s.last === yesterdayKey()) ? s.count + 1 : 1;
      s.best = Math.max(s.best || 0, s.count);
      s.last = t;
      return true;
    },

    // lessons
    isDone(id) { return !!this.state.lessons[id]; },
    completeLesson(id) { this.state.lessons[id] = { ts: Date.now() }; },
    firstOpenLesson() {
      for (const entry of window.LESSON_ORDER) {
        if (!this.isDone(entry.lesson.id)) return entry;
      }
      return null;
    },
    isUnlocked(entry) {
      const order = window.LESSON_ORDER;
      const i = order.findIndex(e => e.lesson.id === entry.lesson.id);
      if (i <= 0) return true;
      return this.isDone(order[i - 1].lesson.id);
    },

    // SRS (SM-2 lite)
    srsGet(key) {
      if (!this.state.srs[key]) this.state.srs[key] = { e: 2.5, i: 0, due: 0, c: 0, w: 0, first: Date.now() };
      return this.state.srs[key];
    },
    srsGrade(key, ok) {
      const r = this.srsGet(key);
      if (ok) {
        r.c++;
        r.i = r.i ? Math.max(1, Math.round(r.i * r.e)) : 1;
        r.due = Date.now() + r.i * 86400000;
        r.e = Math.min(2.8, r.e + 0.05);
      } else {
        r.w++;
        r.i = 0;
        r.due = Date.now() + 20 * 60000;
        r.e = Math.max(1.3, r.e - 0.2);
      }
      this.save();
    },
    dueWords() {
      const now = Date.now();
      return Object.entries(this.state.srs)
        .filter(([k, r]) => r.due && r.due <= now && (r.c + r.w) > 0)
        .sort((a, b) => a[1].due - b[1].due)
        .map(([k]) => k);
    },
    learnedWords() {
      return Object.entries(this.state.srs).filter(([k, r]) => r.c > 0).map(([k]) => k);
    },
    learnedCount() { return this.learnedWords().length; },
    accuracy() {
      let c = 0, w = 0;
      for (const r of Object.values(this.state.srs)) { c += r.c; w += r.w; }
      return (c + w) ? Math.round(100 * c / (c + w)) : null;
    },

    // league (simulated opponents, transparently labeled in UI)
    league() {
      const week = isoWeek();
      const names = ['Lena', 'Max', 'Sofia', 'Ben', 'Aylin', 'Marco', 'Eva', 'Tom', 'Mira', 'Paul'];
      const bots = names.map(n => ({ name: n, xp: 40 + hashStr(week + '|' + n) % 220, me: false }));
      const me = { name: this.state.name || 'Du', xp: this.xpWeek(), me: true };
      const all = bots.concat([me]).sort((a, b) => b.xp - a.xp);
      return { week, rows: all, myRank: all.findIndex(r => r.me) + 1 };
    }
  };

  // ---------- TTS ----------
  // Prefers pre-rendered Voicebox (Hannah) audio from js/audio-map.js;
  // falls back to the device Web Speech API for anything not pre-rendered.
  const TTS = {
    voice: null,
    ready: ('speechSynthesis' in window),
    currentAudio: null,
    lastSource: null, // 'voicebox' | 'web' — for debugging/tests
    init() {
      if (!this.ready) return;
      const pick = () => {
        const vs = speechSynthesis.getVoices();
        this.voice = vs.find(v => v.lang && v.lang.toLowerCase().startsWith('de')) || null;
      };
      pick();
      speechSynthesis.onvoiceschanged = pick;
    },
    fileUrl(text) {
      try {
        if (window.AUDIO_MAP) return window.AUDIO_MAP[utils.normDe(text)] || null;
      } catch (e) { /* ignore */ }
      return null;
    },
    speak(text) {
      if (!ST.state.settings.sound || !text) return;
      const url = this.fileUrl(text);
      if (url) {
        try {
          if (this.currentAudio) { this.currentAudio.pause(); this.currentAudio = null; }
          const a = new Audio(url);
          a.playbackRate = ST.state.settings.rate || 1;
          this.currentAudio = a;
          this.lastSource = 'voicebox';
          const p = a.play();
          if (p && p.catch) p.catch(() => {});
          return;
        } catch (e) { /* fall through to Web Speech */ }
      }
      this.lastSource = 'web';
      if (!this.ready) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'de-DE';
        if (this.voice) u.voice = this.voice;
        u.rate = ST.state.settings.rate || 1;
        speechSynthesis.speak(u);
      } catch (e) { /* ignore */ }
    },
    stop() {
      if (this.currentAudio) {
        try { this.currentAudio.pause(); this.currentAudio = null; } catch (e) { /* ignore */ }
      }
      if (this.ready) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    }
  };

  window.$ = $; window.$all = $all;
  window.utils = { shuffle, dateKey, todayKey, yesterdayKey, weekKeys, isoWeek, hashStr, normDe, normEq, fmtMin };
  window.ST = ST;
  window.TTS = TTS;
})();
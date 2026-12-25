// Deutschly core: state, storage, streaks, XP, SRS, TTS, utils.
(function () {
  'use strict';

  const KEY = '***';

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
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
      .replace(/[.,!?;:„“”'´`–—¿¡]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  // Clip key in js/audio-map.js. Unlike normDe it keeps accents and is scoped
  // by course: "está" and "esta" sound different, and so does "5" in German
  // and Spanish. Mirrored in tools/extract_texts.js.
  function audioKey(text, lang) {
    return lang + ':' + String(text).toLowerCase()
      .replace(/[‘’]/g, "'")
      .replace(/[.,!?;:„“”"'´`–—¿¡]/g, '')
      .replace(/\s+/g, ' ').trim();
  }
  function normEq(a, b) { return normDe(a) === normDe(b); }

  // Diacritic-FOLDING normalization: umlauts/accents collapse to their base
  // letter (ä→a, ö→o, ü→u, ß→ss). Used for "near hit" spelling tolerance:
  // an answer written without umlauts ("grun" for "grün") matches the folded
  // form and is accepted with a note showing the correct spelling.
  function stripAccents(s) {
    return String(s).toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 'ss')
      .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
      .replace(/[.,!?;:„“”'´`–—¿¡]/g, '')
      .replace(/\s+/g, ' ').trim();
  }

  // Optimal String Alignment distance (Damerau-Levenshtein: transpositions
  // count as one edit). Used to auto-accept small typos.
  function osaDist(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const d = [];
    for (let i = 0; i <= m; i++) { d[i] = new Array(n + 1); d[i][0] = i; }
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + cost);
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
          d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
      }
    }
    return d[m][n];
  }
  // Typo tolerance: near-exact answers count as correct (and get mentioned).
  function typoInfo(user, answer) {
    const u = normDe(user), a = normDe(answer);
    if (!u) return { exact: false, typo: false, dist: Infinity, tol: 0 };
    if (u === a) return { exact: true, typo: false, dist: 0, tol: 0 };
    const len = Math.max(u.length, a.length);
    const tol = len <= 5 ? 1 : len <= 12 ? 2 : 3;
    const dist = osaDist(u, a);
    return { exact: false, typo: dist <= tol, dist, tol };
  }

  // Word-level "slight miss" detection for multi-word answers:
  // exactly one word missing, one word extra, or the same words in a
  // different order (misplaced). Returns null when it's a real mistake.
  function _normToks(toks) { return (toks || []).map(normDe); }
  function _findRaw(raws, normed) {
    for (let i = 0; i < raws.length; i++) if (normDe(raws[i]) === normed) return raws[i];
    return normed;
  }
  function _insertPos(u, a, word) {
    // Greedy prefix alignment: how far do user tokens and answer tokens
    // agree before the missing word breaks the flow?
    let i = 0, j = 0;
    while (j < u.length && i < a.length) {
      if (u[j] === a[i]) { j++; i++; }
      else if (a[i] === word) { i++; }
      else break;
    }
    return j;
  }
  function wordNear(userTokens, answerTokens) {
    const u = _normToks(userTokens), a = _normToks(answerTokens);
    if (!u.length || !a.length || u.join(' ') === a.join(' ')) return null;
    const cnt = arr => { const o = {}; for (const w of arr) o[w] = (o[w] || 0) + 1; return o; };
    const cu = cnt(u), ca = cnt(a);
    const missing = [], extra = [];
    const keys = Object.keys(ca);
    for (const k of Object.keys(cu)) if (!(k in ca)) keys.push(k);
    for (const k of keys) {
      const d = (ca[k] || 0) - (cu[k] || 0);
      if (d > 0) for (let i = 0; i < d; i++) missing.push(k);
      else if (d < 0) for (let i = 0; i < -d; i++) extra.push(k);
    }
    let i = 0;
    while (i < u.length && i < a.length && u[i] === a[i]) i++;
    if (!missing.length && !extra.length) {
      // same words, wrong order -> misplaced word(s), point at the first gap
      if (i >= Math.min(u.length, a.length)) return null;
      return { type: 'move', at: i, got: userTokens[i], want: answerTokens[i] };
    }
    if (missing.length === 1 && !extra.length) {
      return { type: 'missing', word: missing[0], raw: _findRaw(answerTokens, missing[0]), at: _insertPos(u, a, missing[0]) };
    }
    if (extra.length === 1 && !missing.length) {
      const at = Math.max(0, u.indexOf(extra[0]));
      return { type: 'extra', word: extra[0], raw: _findRaw(userTokens, extra[0]), at };
    }
    return null; // more than one word off -> a real mistake
  }
  // ---------- semantic (meaning-level) matching for translations ----------
  // Translation tasks accept SEMANTICALLY correct answers, not just exact
  // ones: "Hello, how are you?" ~ "Hi! How are you?". Token overlap with
  // per-token typo tolerance + synonym groups + contraction expansion + light
  // suffix stripping; a few whole-phrase equivalences for short answers.
  const EN_SYN_GROUPS = [
    ['hi', 'hello'],
    ['thanks', 'thank', 'thanx'],
    ['yes', 'yeah'],
    ['no', 'nope'],
    ['bye', 'goodbye'],
    ['fine', 'good', 'okay', 'ok', 'alright'],
    ['sorry', 'apologies']
  ];
  const EN_SYN_ID = {};
  EN_SYN_GROUPS.forEach((g, gi) => g.forEach(w => { EN_SYN_ID[w] = 'g' + gi; }));
  const EN_FUNC = new Set(['the', 'a', 'an', 'is', 'are', 'am', 'was', 'were', 'be', 'been',
    'to', 'of', 'and', 'or', 'in', 'on', 'at', 'it', 'its', 'this', 'that', 'these', 'those',
    'my', 'your', 'his', 'her', 'their', 'our', 'i', 'you', 'he', 'she', 'we', 'they',
    'me', 'him', 'us', 'them', 'do', 'does', 'did', 'done', 'have', 'has', 'had',
    'so', 'too', 'very', 'also', 'from', 'with', 'for', 'what', 'where', 'when', 'how',
    'who', 'why', 'there', 'here', 'up', 'down', 'out', 'off', 'then', 'than', 'just', 'now']);
  const EN_PHRASE_EQ = [
    ['and you', ['what about you', 'how about you']],
    ['no problem', ['no worries', 'that is okay', 'its okay', 'no issues']]
  ];
  function _semExpand(s) {
    return String(s).replace(/[\u2018\u2019]/g, "'")
      .replace(/(\w)'m\b/g, '$1 am').replace(/(\w)'re\b/g, '$1 are')
      .replace(/(\w)'s\b/g, '$1 is').replace(/(\w)'ll\b/g, '$1 will')
      .replace(/(\w)'ve\b/g, '$1 have');
  }
  function _semStem(w) {
    for (const suf of ['ing', 'es', 'ed', 's']) {
      if (w.endsWith(suf) && w.length - suf.length >= 3) return w.slice(0, w.length - suf.length);
    }
    return w;
  }
  function _semTol(w) { return w.length <= 3 ? 1 : w.length <= 7 ? 2 : 3; }
  function _semMatch(a, u) {
    // same synonym group -> always equal; otherwise small edit distance
    if (EN_SYN_ID[a] && EN_SYN_ID[a] === EN_SYN_ID[u]) return 0;
    const tol = _semTol(a);
    let d = osaDist(a, u);
    if (d > tol) { const ds = osaDist(_semStem(a), _semStem(u)); if (ds < d) d = ds; }
    return d <= tol ? d : Infinity;
  }
  function semanticNear(userText, answerText) {
    const norm = s => normDe(_semExpand(s));
    const au = norm(answerText), uu = norm(userText);
    if (!au || !uu) return false;
    // whole-phrase equivalences for short answers
    for (const [main, alts] of EN_PHRASE_EQ) {
      if (au === main && alts.indexOf(uu) >= 0) return true;
      if (uu === main && alts.indexOf(au) >= 0) return true;
    }
    const a = au.split(/\s+/), u = uu.split(/\s+/);
    if (!a.length || !u.length) return false;
    const used = new Array(u.length).fill(false);
    let matched = 0;
    for (const atok of a) {
      let bestI = -1, bestD = Infinity;
      for (let i = 0; i < u.length; i++) {
        if (used[i]) continue;
        const d = _semMatch(atok, u[i]);
        if (d < bestD) { bestD = d; bestI = i; }
      }
      if (bestI >= 0 && bestD < Infinity) { used[bestI] = true; matched++; }
    }
    if (matched / a.length < 0.7) return false;
    // leftover user words: at most ONE non-function word may be extra
    let extraContent = 0;
    for (let i = 0; i < u.length; i++) {
      if (used[i]) continue;
      const w = u[i];
      if (!EN_FUNC.has(w) && !EN_FUNC.has(_semStem(w))) extraContent++;
    }
    return extraContent <= 1;
  }

  function fmtMin(ms) {
    const s = Math.max(0, Math.ceil(ms / 1000));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }

  // ---------- state ----------
  function defaultState() {
    return {
      v: 2, // v2 (2026-12): lessons re-chunked into shorter ones — old per-lesson
            // completion marks no longer match the content, so they get cleared once
      name: '',
      lang: 'de',           // active course: 'de' | 'es'
      createdAt: Date.now(),
      _ts: Date.now(),
      xp: { total: 0, byDate: {} },
      streak: { count: 0, last: null, best: 0 },
      freezes: 2,           // streak freezes (2026-12): auto-consume a missed day;
                            // +1 earned every 7-day streak milestone, max 3 held
      repairsUsed: 0,       // how many streak repairs were used (badge tracking)
      freezeUsed: 0,        // how many freezes were consumed (badge tracking)
      streakRepair: null,   // offered repair amount (broken streak >= 5 days)
      repairDismissedFor: 0,// repair offer already dismissed for this count
      badges: {},           // achievement id -> timestamp (2026-12)
      stories: {},          // "lang:unitId" -> timestamp of first completion (2026-12)
      perfects: 0,          // flawless lessons completed (2026-12, badge tracking)
      goal: 20,
      lessons: {},
      srs: {},
      mistakes: {},          // key -> {n,ts} MISTAKE BANK (2026-12): words answered
                             // wrong are remembered until answered right again
      settings: { sound: true, rate: 0.95, haptics: true }
    };
  }

  const ST = {
    state: defaultState(),

    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          this.state = Object.assign(defaultState(), parsed);
          if ((this.state.v || 1) < 2) { this.state.lessons = {}; this.state.v = 2; } // re-chunked lessons: reset completion marks (XP/streak/SRS survive)
          this.state.settings = Object.assign(defaultState().settings, parsed.settings || {});
          this.state.xp = Object.assign({ total: 0, byDate: {} }, parsed.xp || {});
          this.state.streak = Object.assign({ count: 0, last: null, best: 0 }, parsed.streak || {});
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
      if (s.last === t) return { changed: false, freezeAwarded: false };
      s.count = (s.last === yesterdayKey()) ? s.count + 1 : 1;
      s.best = Math.max(s.best || 0, s.count);
      s.last = t;
      // Freeze award (2026-12): +1 freeze at every new 7-day milestone, max 3 held.
      let freezeAwarded = false;
      if (s.count > 0 && s.count % 7 === 0 && (this.state.freezes || 0) < 3) {
        this.state.freezes = (this.state.freezes || 0) + 1;
        freezeAwarded = true;
      }
      return { changed: true, freezeAwarded };
    },

    // Parse a 'YYYY-MM-DD' key as a LOCAL date (new Date('...') would be UTC).
    _keyDate(k) {
      const p = String(k).split('-').map(Number);
      return new Date(p[0], (p[1] || 1) - 1, p[2] || 1);
    },

    // Streak freezes (2026-12): called on boot (and after a cloud adopt).
    // If the last practice day is not today/yesterday, bridge the gap with
    // held freezes — one freeze advances `streak.last` by one calendar day.
    // When freezes run out and days are still missed, the streak is broken:
    // a lost streak of >= 5 days raises a one-time repair offer instead.
    checkFreeze() {
      const st = this.state; const s = st.streak;
      if (!s || !s.last || !s.count) return null;
      if (s.last === todayKey()) return null;
      // Count missed days strictly between the last practice day and today.
      let missed = 0;
      const d = this._keyDate(s.last);
      const tk = todayKey();
      while (true) {
        d.setDate(d.getDate() + 1);
        if (utils.dateKey(d) === tk) break;
        missed++;
      }
      if (missed <= 0) return null; // alive (last === yesterday)
      // A freeze only bridges a FULLY coverable gap — never consume one for a
      // streak that would die anyway.
      if (missed <= (st.freezes || 0)) {
        st.freezes = (st.freezes || 0) - missed;
        st.freezeUsed = (st.freezeUsed || 0) + missed;
        s.last = yesterdayKey(); // gap closed — streak continues from yesterday
        this.save();
        return { used: missed };
      }
      // No freezes left: the streak is broken → offer a repair once for losses
      // of >= 5 days (unless that exact offer was already dismissed).
      if (s.count >= 5 && !st.streakRepair && st.repairDismissedFor !== s.count) {
        st.streakRepair = s.count;
        this.save();
        return { broken: true, offer: s.count };
      }
      return null;
    },

    // Restore a broken streak (>= 5 days) via the home banner. One-tap: the
    // count comes back and `last` becomes yesterday, so today's practice
    // continues from there.
    repairStreak() {
      const st = this.state; const n = st.streakRepair;
      if (!n) return false;
      st.streak.count = Math.max(st.streak.count || 0, n);
      st.streak.best = Math.max(st.streak.best || 0, n);
      st.streak.last = yesterdayKey();
      st.repairsUsed = (st.repairsUsed || 0) + 1;
      st.streakRepair = null;
      this.save();
      return true;
    },

    dismissRepair() {
      const st = this.state;
      if (!st.streakRepair) return;
      st.repairDismissedFor = st.streakRepair; // don't re-offer the same streak
      st.streakRepair = null;
      this.save();
    },

    // lessons
    isDone(id) { return !!this.state.lessons[id]; },
    completeLesson(id) { this.state.lessons[id] = { ts: Date.now() }; },
    // Retroactive fix for the "a completed repetition solves its whole unit"
    // rule: review lessons completed BEFORE that rule existed only marked
    // themselves done. Backfill on every boot (idempotent + cheap): any
    // completed review lesson also marks its unit's other lessons done.
    migrateReviewUnits() {
      let changed = false;
      for (const lang in (window.COURSES || {})) {
        const course = window.COURSES[lang];
        for (const u of (course.units || [])) {
          for (const l of (u.lessons || [])) {
            if (!l.review) continue;
            const rec = this.state.lessons[l.id];
            if (!rec) continue;
            for (const pl of u.lessons) {
              if (!this.state.lessons[pl.id]) {
                this.state.lessons[pl.id] = { ts: rec.ts };
                changed = true;
              }
            }
          }
        }
      }
      if (changed) this.save();
      return changed;
    },
    firstOpenLesson() {
      for (const entry of window.LESSON_ORDER) {
        if (!this.isDone(entry.lesson.id)) return entry;
      }
      return null;
    },
    isUnlocked(entry) {
      return true; // no lockouts: every unit and lesson is open at all times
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
        this.noteRight(key); // mistake bank: a right answer graduates the word
      } else {
        r.w++;
        r.i = 0;
        r.due = Date.now() + 20 * 60000;
        r.e = Math.max(1.3, r.e - 0.2);
        this.noteWrong(key); // mistake bank: remember the miss (2026-12)
      }
      this.save();
    },

    // ----- mistake bank (2026-12) ---------------------------------------
    // Words answered wrong are remembered here (key -> {n,ts}) until a right
    // answer clears them. Keys are SRS keys, scoped to the active course like
    // dueWords()/learnedWords(); exercises.js resolves them via wordsByKey().
    // Feeds the Mistake-bank practice card on the Train tab. Match exercises
    // call noteWrong/noteRight directly (bank-only, no SRS side effects).
    noteWrong(key) {
      if (!key) return;
      const mk = this.state.mistakes || (this.state.mistakes = {});
      const m = mk[key] || (mk[key] = { n: 0, ts: 0 });
      m.n++; m.ts = Date.now();
    },
    mistakeCount() {
      return this.mistakeWords().length;
    },
    mistakeWords() {
      const keys = Object.entries(this.state.mistakes || {})
        .filter(([k, m]) => m && m.n > 0)
        // most-missed first, then most recent miss
        .sort((a, b) => (b[1].n - a[1].n) || (b[1].ts - a[1].ts))
        .map(([k]) => k);
      return window.srsKeysForLang ? srsKeysForLang(keys) : keys; // current course only
    },
    noteRight(key) {
      // a correct answer on a banked word clears it — getting it right once
      // is the graduation signal (SRS keeps scheduling it anyway)
      if (this.state.mistakes && this.state.mistakes[key]) delete this.state.mistakes[key];
    },
    dueWords() {
      const now = Date.now();
      const keys = Object.entries(this.state.srs)
        .filter(([k, r]) => r.due && r.due <= now && (r.c + r.w) > 0)
        .sort((a, b) => a[1].due - b[1].due)
        .map(([k]) => k);
      return window.srsKeysForLang ? srsKeysForLang(keys) : keys; // current course only
    },
    learnedWords() {
      const keys = Object.entries(this.state.srs).filter(([, r]) => r.c > 0).map(([k]) => k);
      return window.srsKeysForLang ? srsKeysForLang(keys) : keys; // current course only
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
      const me = { name: this.state.name || 'You', xp: this.xpWeek(), me: true };
      const all = bots.concat([me]).sort((a, b) => b.xp - a.xp);
      return { week, rows: all, myRank: all.findIndex(r => r.me) + 1 };
    }
  };

  // ---------- TTS ----------
  // Prefers pre-rendered Voicebox clips from js/audio-map.js; clips for the
  // current session are kept ready by js/preload.js (PRELOAD), so playback
  // starts instantly. Falls back to a direct fetch of the clip, then to the
  // device Web Speech API for anything not pre-rendered.
  const TTS = {
    voice: null,
    ready: ('speechSynthesis' in window),
    currentAudio: null,
    lastSource: null, // 'voicebox' | 'web' — for debugging/tests
    init() {
      if (!this.ready) return;
      const pick = () => {
        // Web Speech voice matching the ACTIVE course language (de / es)
        const lang = ((window.DATA && window.DATA.lang) || ST.state.lang || 'de').toLowerCase();
        const vs = speechSynthesis.getVoices();
        this.voice = vs.find(v => v.lang && v.lang.toLowerCase().startsWith(lang)) || null;
      };
      pick();
      speechSynthesis.onvoiceschanged = pick;
    },
    // Re-pick the fallback voice after a course/language switch.
    setLang() {
      this.stop();
      this.init();
    },
    fileUrl(text) {
      try {
        const name = window.AUDIO_MAP[utils.audioKey(text, window.DATA.lang)];
        return name ? 'audio/' + name + '.mp3' : null;
      } catch (e) { return null; }
    },
    // Play a clip straight from its URL (legacy path / fallback when the
    // preloaded element isn't available or its play() was rejected).
    // onFail runs if the browser refuses playback (autoplay policy) so the
    // caller can fall through to Web Speech instead of going silent.
    // `rate` optionally overrides the user's default speed (slow-playback button).
    _playUrlText(url, onFail, rate) {
      if (!url) return false;
      try {
        if (this.currentAudio) { this.currentAudio.pause(); this.currentAudio = null; }
        const a = new Audio(url);
        a.playbackRate = rate || ST.state.settings.rate || 1;
        this.currentAudio = a;
        this.lastSource = 'voicebox';
        const p = a.play();
        if (p && p.catch) p.catch(() => { this.currentAudio = null; if (onFail) onFail(); });
        return true;
      } catch (e) { if (onFail) onFail(); return false; }
    },
    // Web Speech fallback. `lang` optionally overrides the course language
    // (English prompt clips read with an English voice, not the German one).
    // `rate` optionally overrides the user's default speed (slow playback).
    _speakWeb(text, lang, rate) {
      this.lastSource = 'web';
      if (!this.ready) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const code = (lang || (window.DATA && window.DATA.speechLang) || 'de-DE');
        u.lang = code;
        if (lang) {
          const vs = speechSynthesis.getVoices();
          const match = vs.find(v => v.lang && v.lang.toLowerCase().startsWith(lang.toLowerCase()));
          if (match) u.voice = match;
        } else if (this.voice) u.voice = this.voice;
        u.rate = rate || ST.state.settings.rate || 1;
        speechSynthesis.speak(u);
      } catch (e) { /* ignore */ }
    },
    // `rate` (optional) overrides the configured speed — used by the 🐢
    // slow-playback button. Slow = 65% of the normal rate, never above it.
    speak(text, lang, rate) {
      if (!ST.state.settings.sound || !text) return;
      const base = ST.state.settings.rate || 1;
      const eff = rate ? Math.min(base, rate * base) : base;
      const url = this.fileUrl(text);
      const webFallback = () => this._speakWeb(text, lang, eff);
      // Instant path: session-preloaded blob element (js/preload.js).
      const cached = window.PRELOAD ? PRELOAD.get(text) : null;
      if (cached) {
        try {
          if (this.currentAudio && this.currentAudio !== cached) this.currentAudio.pause();
          this.currentAudio = cached;
          this.lastSource = 'voicebox';
          try { cached.currentTime = 0; } catch (e) { /* not seekable yet */ }
          cached.playbackRate = eff;
          const p = cached.play();
          if (p && p.catch) p.catch(() => {
            // Preloaded element refused (e.g. autoplay policy): retry the
            // direct URL, then Web Speech — never end in silence.
            this.currentAudio = null;
            if (url) this._playUrlText(url, webFallback, eff); else webFallback();
          });
          return;
        } catch (e) { /* fall through to direct URL */ }
      }
      if (this._playUrlText(url, webFallback, eff)) return;
      webFallback();
    },
    stop() {
      if (this.currentAudio) {
        try { this.currentAudio.pause(); this.currentAudio = null; } catch (e) { /* ignore */ }
      }
      if (this.ready) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
    },
    // Unlock HTMLAudio playback on iOS/Telegram webviews: the FIRST gesture-
    // initiated play() (even a muted silent clip) lifts the autoplay policy
    // for later programmatic plays. Called from the app's pointerdown hook.
    _unlockEl: null,
    unlock() {
      try {
        if (!this._unlockEl) {
          this._unlockEl = new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');
          this._unlockEl.muted = true;
        }
        const p = this._unlockEl.play();
        if (p && p.catch) p.catch(() => {});
      } catch (e) { /* ignore */ }
    }
  };

  window.$ = $; window.$all = $all;
  window.utils = { shuffle, dateKey, todayKey, yesterdayKey, weekKeys, isoWeek, hashStr, normDe, audioKey, normEq, stripAccents, fmtMin, osaDist, typoInfo, wordNear, semanticNear };
  window.ST = ST;
  window.TTS = TTS;
})();
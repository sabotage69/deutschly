// Deutschly audio preloader (lazy loading):
// when a lesson/practice session is selected, every clip that session can
// speak is fetched in play order and kept ready as a blob-backed Audio
// element, so clicking 🔊 (or an auto-play item) starts instantly — no
// per-click network fetch + MP3 decode. Anything not cached (yet) simply
// falls back to TTS's normal URL path, so nothing ever breaks.
(function () {
  'use strict';

  const MAX_ENTRIES = 300;   // LRU cap (~4 MB of clips; full course is ~10 MB)
  const CONCURRENCY = 3;     // parallel fetches, dispatched in lesson order

  const PRELOAD = {
    cache: new Map(),   // normKey -> { el: HTMLAudioElement, url: objectURL, ts }
    failed: new Set(),  // keys whose fetch failed once (TTS falls back to URL/Web Speech)
    queue: [],          // pending jobs in play order: { key, url }
    loading: new Set(), // keys being fetched right now
    active: 0,

    // Every text a session can speak, in the order it will be needed:
    // card words first (intro cards), then each exercise's prompt + feedback clip.
    textsForSession(session) {
      const out = [], seen = new Set();
      const add = t => {
        if (!t) return;
        const k = utils.audioKey(t, window.DATA.lang);
        if (!k || seen.has(k)) return;
        seen.add(k);
        out.push(t);
      };
      for (const item of (session && session.items) || []) {
        if (item.kind === 'card' && item.word) {
          add((item.word.art ? item.word.art + ' ' : '') + item.word.de);
        }
        // Word-bank tiles: every tile word must be preloaded so tapping a
        // tile to build the sentence plays its sound with ZERO delay.
        if (item.tokens) for (const tok of item.tokens) add(tok);
        // Flashcard stacks: every card's reveal clip must be ready too.
        if (item.kind === 'flash' && item.words) for (const w of item.words) add((w.art ? w.art + ' ' : '') + w.de);
        add(item.speak);
        add(item.autoPrompt);
        add(item.feedbackSpeak);
      }
      return out;
    },

    // Queue a session's clips (only ones with a pre-rendered file that we
    // haven't cached or failed yet). Returns how many were queued.
    preloadSession(session) {
      if (!window.AUDIO_MAP) return 0;
      const texts = this.textsForSession(session).filter(t => TTS.fileUrl(t));
      const todo = texts.filter(t => {
        const k = utils.audioKey(t, window.DATA.lang);
        return !this.cache.has(k) && !this.failed.has(k);
      });
      if (!todo.length) return 0;
      for (const t of todo) this.queue.push({ key: utils.audioKey(t, window.DATA.lang), url: TTS.fileUrl(t) });
      this._pump();
      return todo.length;
    },

    // Cached player element for a text, or null (caller falls back).
    get(text) {
      const hit = this.cache.get(utils.audioKey(text, window.DATA.lang));
      if (!hit) return null;
      hit.ts = Date.now(); // LRU touch
      return hit.el;
    },

    _pump() {
      while (this.active < CONCURRENCY && this.queue.length) {
        const job = this.queue.shift();
        if (this.cache.has(job.key) || this.loading.has(job.key)) continue; // queued twice
        this.loading.add(job.key);
        this.active++;
        this._load(job);
      }
    },

    async _load(job) {
      try {
        const res = await fetch(job.url);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const el = new Audio(url);
        el.preload = 'auto';
        // decode/buffer immediately so later .play() is instant
        try { el.load(); } catch (e) { /* ignore */ }
        this.cache.set(job.key, { el, url, ts: Date.now() });
        this._evict();
      } catch (e) {
        this.failed.add(job.key); // graceful: TTS uses the direct-URL / Web Speech path
      } finally {
        this.active--;
        this.loading.delete(job.key);
        this._pump();
      }
    },

    _evict() {
      while (this.cache.size > MAX_ENTRIES) {
        let oldestKey = null, oldestTs = Infinity;
        for (const [k, v] of this.cache) {
          if (v.ts < oldestTs) { oldestTs = v.ts; oldestKey = k; }
        }
        if (oldestKey === null) break;
        const hit = this.cache.get(oldestKey);
        try { hit.el.pause(); } catch (e) { /* ignore */ }
        try { URL.revokeObjectURL(hit.url); } catch (e) { /* ignore */ }
        this.cache.delete(oldestKey);
      }
    },

    stats() {
      return { cached: this.cache.size, failed: this.failed.size, queued: this.queue.length, active: this.active };
    },

    clear() {
      for (const hit of this.cache.values()) {
        try { hit.el.pause(); } catch (e) { /* ignore */ }
        try { URL.revokeObjectURL(hit.url); } catch (e) { /* ignore */ }
      }
      this.cache.clear();
      this.queue.length = 0;
    }
  };

  window.PRELOAD = PRELOAD;
})();
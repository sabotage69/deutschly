// Deutschly sound effects: tiny cute sounds synthesized with the Web Audio
// API — no audio files, works offline. All of it follows the 🔊 Ton setting.
//   correct  – bright "ding-di!" when an answer is right
//   wrong    – soft, gentle "oya~" (discouraging but never harsh)
//   near     – playful "boing + up-blip" for a slight miss / try again
//   fanfare  – Duolingo-style celebration when a lesson is completed
//   win      – shorter victory chime for practice sessions
(function () {
  'use strict';

  const SFX = {
    ctx: null,
    master: null,

    enabled() {
      try { return !!ST.state.settings.sound; } catch (e) { return true; }
    },

    // Lazily create/resume the AudioContext. Must be called from (or near)
    // a user gesture on iOS/Telegram webviews — grading taps qualify.
    // iOS can park the context in 'interrupted' after mic capture / TTS and
    // resume() may never bring it back; a freshly built context is the only
    // reliable recovery, so ensure() rebuilds in that state (2026-12 user
    // report: completion sounds missing / level dropping after speaking).
    ensure() {
      if (this.held || !this.enabled()) return null;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!this.ctx) this._build(AC);
      else if (this.ctx.state === 'interrupted') this._rebuild(AC);
      if (this.ctx && this.ctx.state !== 'running') {
        try { const p = this.ctx.resume(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* ignore */ }
      }
      return this.ctx;
    },

    _build(AC) {
      try {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.5;
        // Gentle lowpass so nothing gets shrill — keeps it "cute".
        const lp = this.ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 5200;
        this.master.connect(lp);
        lp.connect(this.ctx.destination);
      } catch (e) { this.ctx = null; this.master = null; }
    },

    _rebuild(AC) {
      try { if (this.ctx && this.ctx.close) this.ctx.close(); } catch (e) { /* ignore */ }
      this.ctx = null; this.master = null;
      this._build(AC);
    },

    // Pause the context while playback volume is restored (see AudioSession in
    // exercises.js); taps must not resume it, hence the flag in ensure().
    held: false,
    hold() {
      this.held = true;
      return this.ctx ? this.ctx.suspend().catch(() => {}) : Promise.resolve();
    },
    release() {
      this.held = false;
      this.ensure();
    },

    // One enveloped oscillator note. opts: {f, t(start offset s), d(dur s),
    // type, g(gain), glide(target freq), vib(vibrato depth Hz)}
    tone(opts) {
      const ctx = this.ctx;
      if (!ctx || !this.master) return;
      try {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = opts.type || 'sine';
        const t0 = ctx.currentTime + (opts.t || 0);
        const d = opts.d || 0.15;
        o.frequency.setValueAtTime(opts.f, t0);
        if (opts.glide) o.frequency.exponentialRampToValueAtTime(Math.max(1, opts.glide), t0 + d);
        const peak = opts.g == null ? 0.2 : opts.g;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(peak, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
        o.connect(g);
        g.connect(this.master);
        if (opts.vib) {
          const lfo = ctx.createOscillator(), lg = ctx.createGain();
          lfo.frequency.value = opts.vibRate || 7;
          lg.gain.value = opts.vib;
          lfo.connect(lg); lg.connect(o.frequency);
          lfo.start(t0); lfo.stop(t0 + d + 0.05);
        }
        o.start(t0);
        o.stop(t0 + d + 0.05);
      } catch (e) { /* never let sound break the app */ }
    },

    play(name) {
      if (!this.enabled()) return;
      const ctx = this.ensure();
      if (!ctx) return;
      try {
        const fn = this['_' + name];
        if (fn) fn.call(this);
      } catch (e) { /* ignore */ }
    },

    // Ultra-soft "tik" pop for taps & selections — quiet on purpose, with a
    // tiny pitch variation each time so rapid taps feel organic, not robotic.
    _tap() {
      const f = 600 + Math.random() * 140;
      this.tone({ f, t: 0, d: 0.045, type: 'sine', g: 0.07 });
      this.tone({ f: f * 2, t: 0, d: 0.03, type: 'sine', g: 0.02 }); // faint sparkle overtone
    },

    // Bright, happy two-note "ding-di!" + sparkle.
    _correct() {
      this.tone({ f: 784.0, t: 0.00, d: 0.12, type: 'triangle', g: 0.22 });          // G5
      this.tone({ f: 1046.5, t: 0.09, d: 0.18, type: 'triangle', g: 0.22 });         // C6
      this.tone({ f: 1568.0, t: 0.17, d: 0.22, type: 'sine', g: 0.09 });             // G6 sparkle
    },

    // Soft descending "oya~" — sympathetic, not punishing.
    _wrong() {
      this.tone({ f: 392.0, t: 0.00, d: 0.18, type: 'sine', g: 0.20 });              // G4
      this.tone({ f: 311.1, t: 0.16, d: 0.28, type: 'sine', g: 0.17 });              // Eb4
      this.tone({ f: 233.1, t: 0.34, d: 0.34, type: 'sine', g: 0.11, glide: 208 });  // Bb3 droop
    },

    // Satisfying bright "pop-chime!" for locking a CORRECT pair in Matching
    // (user 2026-12: match sounds were barely audible — deliberately loud,
    // well above the tap tick, still under the lowpass so it never shrills).
    _pair() {
      this.tone({ f: 659.3, t: 0.00, d: 0.09, type: 'triangle', g: 0.38 });   // E5 pop
      this.tone({ f: 987.8, t: 0.05, d: 0.13, type: 'triangle', g: 0.34 });   // B5
      this.tone({ f: 1318.5, t: 0.11, d: 0.18, type: 'sine', g: 0.20 });      // E6 chime
      this.tone({ f: 1975.5, t: 0.15, d: 0.16, type: 'sine', g: 0.08 });      // B6 shimmer
    },

    // Soft surprised "oh?!" for a WRONG pair in Matching — a gentle two-step
    // rise-fall, quiet enough to stay friendly but distinct from the tap tick
    // and from the full 'wrong' answer sound (user 2026-12).
    _oops() {
      this.tone({ f: 493.9, t: 0.00, d: 0.11, type: 'sine', g: 0.13, glide: 587.3 }); // hmm, up (B4→D5)
      this.tone({ f: 587.3, t: 0.10, d: 0.09, type: 'sine', g: 0.12 });               // held "oh?"
      this.tone({ f: 440.0, t: 0.19, d: 0.20, type: 'sine', g: 0.10, glide: 392.0 }); // soft fall (A4→G4)
    },

    // Playful "hm? boing!" wobble followed by an encouraging up-blip —
    // for answers that almost made it (try again).
    _near() {
      this.tone({ f: 520, t: 0.00, d: 0.14, type: 'sine', g: 0.17, glide: 392 });    // hmm, down
      this.tone({ f: 392, t: 0.13, d: 0.12, type: 'sine', g: 0.14, glide: 523 });    // boing, up
      this.tone({ f: 659.3, t: 0.28, d: 0.14, type: 'triangle', g: 0.15 });          // E5 "du schaffst das!"
    },

    // Lesson-completed fanfare: da-da-da-DAAAH + sparkle run + warm chord.
    _fanfare() {
      const seq = [
        { f: 523.25, t: 0.00, d: 0.13 },   // C5
        { f: 659.25, t: 0.13, d: 0.13 },   // E5
        { f: 783.99, t: 0.26, d: 0.13 },   // G5
        { f: 1046.5, t: 0.39, d: 0.50 }    // C6 — the big hold
      ];
      for (const n of seq) {
        this.tone({ f: n.f, t: n.t, d: n.d, type: 'sawtooth', g: 0.10 });
        this.tone({ f: n.f / 2, t: n.t, d: n.d, type: 'triangle', g: 0.09 });
      }
      this.tone({ f: 1046.5, t: 0.39, d: 0.50, type: 'sine', g: 0.12, vib: 6 });     // vibrato on the hold
      const spark = [1318.5, 1568.0, 2093.0, 2637.0];                                // E6 G6 C7 E7
      spark.forEach((f, i) => this.tone({ f, t: 0.62 + i * 0.07, d: 0.16, type: 'sine', g: 0.07 }));
      // Warm final chord (C major, soft).
      [1046.5, 1318.5, 1568.0].forEach(f => this.tone({ f, t: 0.95, d: 0.65, type: 'triangle', g: 0.09 }));
    },

    // Short victory chime (practice sessions).
    _win() {
      this.tone({ f: 659.3, t: 0.00, d: 0.12, type: 'triangle', g: 0.20 });          // E5
      this.tone({ f: 880.0, t: 0.10, d: 0.24, type: 'triangle', g: 0.20 });          // A5
      this.tone({ f: 1318.5, t: 0.22, d: 0.20, type: 'sine', g: 0.08 });             // E6 sparkle
    }
  };

  window.SFX = SFX;
})();
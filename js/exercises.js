// Deutschly exercises: session building + rendering + grading.
(function () {
  'use strict';

  const MAX_HINT_TRIES = 2; // how many "try again" hints a slight miss may get before it counts as wrong

  function praise() { const a = t('PRAISE'); return a[Math.floor(Math.random() * a.length)]; }
  function fixLabel() { const a = t('FIX'); return a[Math.floor(Math.random() * a.length)]; }

  function wordLabel(w) { return (w.art ? w.art + ' ' : '') + w.de; }
  // English name of the active target language, for task instructions
  // ("Write in German", "Say the word in Spanish", …). Instructions are
  // ALWAYS English — see I18N.en.
  function langName() { return (window.DATA && window.DATA.uiNameEn) || 'the target language'; }
  // SRS keys are namespaced per course language (German = legacy unprefixed).
  function srsKey(word) { return ((window.DATA && DATA.srsPrefix) || '') + word; }

  function distractors(word, pool, n, field) {
    const out = [];
    const sameUnit = pool.filter(w => w.de !== word.de && window.WORD_INDEX[w.de] &&
      window.WORD_INDEX[w.de].unit.id === window.WORD_INDEX[word.de].unit.id && w[field] && w[field] !== word[field]);
    const rest = pool.filter(w => sameUnit.indexOf(w) < 0 && w.de !== word.de && w[field] && w[field] !== word[field]);
    const picked = utils.shuffle(sameUnit).slice(0, n);
    for (const w of utils.shuffle(rest)) { if (picked.length >= n) break; picked.push(w); }
    return picked;
  }

  // ---------- item builders ----------
  // AUDIO RULE: nothing may ever be spoken in English — voice clips and TTS
  // output are TARGET-LANGUAGE ONLY. So items whose target-language clip would
  // spoil the answer (choice EN→DE, type, bank, speak-word) get NO auto-play
  // prompt at all (they open silent; the learner reads the English prompt).
  function itemChoiceEnDe(w, pool) {
    const ds = distractors(w, pool, 3, 'de');
    if (ds.length < 3) return null;
    const options = utils.shuffle([w.de].concat(ds.map(x => x.de)));
    return { kind: 'choice', prompt: w.en, sub: t('subChoiceEnDe', { lang: langName() }), answer: w.de, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), wordKey: srsKey(w.de), graded: true };
  }
  function itemChoiceDeEn(w, pool) {
    const es = distractors(w, pool, 3, 'en');
    if (es.length < 3) return null;
    const options = utils.shuffle([w.en].concat(es.map(x => x.en)));
    return { kind: 'choice', prompt: wordLabel(w), sub: t('subWhatMeans'), answer: w.en, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: srsKey(w.de), graded: true };
  }
  function itemListen(w, pool, mode) {
    // mode 'en': hear target -> pick English. mode 'de': hear target -> pick target (dictation-like).
    if (mode === 'de') {
      const ds = distractors(w, pool, 3, 'de');
      if (ds.length < 3) return null;
      const options = utils.shuffle([w.de].concat(ds.map(x => x.de)));
      return { kind: 'listen', prompt: t('qWhatYouHear'), sub: t('listenSub'), answer: w.de, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: srsKey(w.de), graded: true };
    }
    const es = distractors(w, pool, 3, 'en');
    if (es.length < 3) return null;
    const options = utils.shuffle([w.en].concat(es.map(x => x.en)));
    return { kind: 'listen', prompt: t('listenPickMeaning'), sub: '', answer: w.en, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: srsKey(w.de), graded: true };
  }
  function itemHearType(w) {
    // Dictation: the audio says the FULL label ("der Apfel"), so the expected
    // writing includes the article for German nouns (same rule as itemType).
    const ax = articleExpect(w);
    return { kind: 'hearType', prompt: t('qWriteWhatYouHear'), sub: t('subWriteInLang', { lang: langName() }), answer: ax ? wordLabel(w) : w.de, bareAnswer: ax ? ax.bare : null, artInfo: ax, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: srsKey(w.de), graded: true };
  }
  // Listening: hear a WHOLE sentence in the target language, type its
  // English translation. Audio autoplays; grading accepts SEMANTICALLY
  // correct translations (utils.semanticNear) on top of the exact/typo
  // tolerance pipeline. Feedback speech is always the target-language clip.
  function itemListenTrans(s) {
    return { kind: 'listenTrans', prompt: t('qListenTranslate'), sub: t('subTranslateEn'), answer: s.en, speak: s.de, feedbackSpeak: s.de, autoSpeak: true, graded: true };
  }
  // Speaking exercises (Web Speech recognition):
  //  mode 'word'   — prompt is the English meaning, learner SAYS the target word.
  //  mode 'repeat' — the target sentence is shown + played, learner repeats it.
  function itemSpeakWord(w) {
    return { kind: 'speak', mode: 'word', prompt: w.en, sub: t('speakSubWord', { lang: langName() }), answer: w.de, feedbackSpeak: wordLabel(w), wordKey: srsKey(w.de), graded: true };
  }
  function itemSpeakSent(s) {
    return { kind: 'speak', mode: 'repeat', prompt: t('qSpeak'), sub: t('speakRepeatSub'), answer: s.de, speak: s.de, feedbackSpeak: s.de, autoSpeak: true, graded: true };
  }
  // Sentences from the units the given words belong to (for practice modes).
  function sentencesFromWords(words) {
    const out = [], seenUnit = new Set();
    for (const w of words || []) {
      const ref = window.WORD_INDEX[w.de];
      if (ref && ref.unit && !seenUnit.has(ref.unit.id)) { seenUnit.add(ref.unit.id); }
    }
    for (const u of ((window.DATA && DATA.units) || [])) {
      if (!seenUnit.has(u.id)) continue;
      for (const l of u.lessons) if (l.sentences) out.push(...l.sentences);
    }
    return utils.shuffle(out);
  }
  function itemType(w) {
    // German nouns are expected WITH their article (der/die/das …): writing
    // just the noun gets a hint showing the article and asks for a rewrite.
    const ax = articleExpect(w);
    return { kind: 'type', prompt: w.en, sub: t('subWriteInLang', { lang: langName() }), answer: ax ? wordLabel(w) : w.de, bareAnswer: ax ? ax.bare : null, artInfo: ax, feedbackSpeak: wordLabel(w), wordKey: srsKey(w.de), graded: true };
  }
  // German-only: type exercises expect the article for nouns that have one.
  function articleExpect(w) {
    return ((window.DATA && DATA.lang) === 'de' && w.art) ? { art: w.art, bare: w.de } : null;
  }
  // ---------- number words (speech recognition fix) ----------
  // Web Speech recognition often transcribes spoken numbers as DIGITS ("25"
  // instead of "fünfundzwanzig") or vice versa, so spoken answers get graded
  // wrong. expandDigits() rewrites every standalone digit token into its word
  // form (course language); grading compares both raw and expanded variants.
  const DE_ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
  const DE_TEENS = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
  const DE_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
  function deNum(n) {
    if (n < 13) return DE_ONES[n];
    if (n < 20) return DE_TEENS[n - 10];
    const t = Math.floor(n / 10), o = n % 10;
    if (!o) return DE_TENS[t];
    return (o === 1 ? 'ein' : DE_ONES[o]) + 'und' + DE_TENS[t];
    // note: "einund"/"zweiund..." — recognized forms may vary in spelling;
    // the relaxed typo tolerance below covers small deviations.
  }
  function deFull(n) {
    if (n < 100) return deNum(n);
    if (n < 1000) {
      const h = Math.floor(n / 100), r = n % 100;
      return (h === 1 ? 'einhundert' : DE_ONES[h] + 'hundert') + (r ? deNum(r) : '');
    }
    return String(n);
  }
  const ES_ONES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince'];
  const ES_TENS = ['', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta', 'sesenta', 'setenta', 'ochenta', 'noventa'];
  const ES_H = ['', '', 'doscientos', 'trescientos', 'cuatrocientos', 'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos'];
  function esNum(n) {
    if (n <= 15) return ES_ONES[n];
    if (n < 20) return ['dieciséis', 'diecisiete', 'dieciocho', 'diecinueve'][n - 16];
    if (n < 30) { const o = n - 20; return o ? 'veinti' + ES_ONES[o] : 'veinte'; }
    const t = Math.floor(n / 10), o = n % 10;
    return ES_TENS[t] + (o ? ' y ' + ES_ONES[o] : '');
  }
  function esFull(n) {
    if (n < 100) return esNum(n);
    if (n === 100) return 'cien';
    if (n < 200) { const r = n - 100; return 'ciento' + (r ? ' ' + esNum(r) : ''); }
    if (n < 1000) { const h = Math.floor(n / 100), r = n % 100; return ES_H[h] + (r ? ' ' + esNum(r) : ''); }
    return String(n);
  }
  function expandDigits(text, lang) {
    return String(text).replace(/\d+/g, m => {
      const n = parseInt(m, 10);
      if (n > 999) return m;
      return lang === 'es' ? esFull(n) : deFull(n);
    });
  }

  const ART_WORDS = ['der', 'die', 'das', 'den', 'dem', 'des', 'ein', 'eine', 'einen', 'einem', 'einer', 'kein', 'keine'];
  function stripLeadingArticle(s) {
    const toks = String(s).trim().split(/\s+/);
    if (toks.length > 1 && ART_WORDS.indexOf(utils.normDe(toks[0])) >= 0) return toks.slice(1).join(' ');
    return String(s).trim();
  }
  function itemGender(w) {
    const arts = (window.DATA && DATA.articles) || ['der', 'die', 'das'];
    if (!w.art || arts.indexOf(w.art) < 0) return null; // e.g. plural 'los/las' — not a gender drill
    const options = utils.shuffle(arts.slice());
    return { kind: 'gender', prompt: t('qGender'), sub: w.de, answer: w.art, options, word: w.de, speak: wordLabel(w), autoPrompt: w.de, feedbackSpeak: wordLabel(w), wordKey: srsKey(w.de), graded: true };
  }
  function itemMatch(words) {
    const pairs = utils.shuffle(words).slice(0, 5);
    if (pairs.length < 4) return null;
    return { kind: 'match', prompt: t('qMatch'), sub: t('matchSub', { lang: langName() }), pairs: pairs.map(w => ({ de: wordLabel(w), en: w.en })), graded: true };
  }
  function itemBank(s, pool) {
    const words = s.de.split(' ');
    // Add 2-3 words that do NOT belong in the sentence, so the learner has
    // to think about which tiles actually fit. Distractors come from the
    // unit's word pool; words already in the sentence are excluded.
    const seen = new Set(words.map(w => utils.normDe(w)));
    const cands = [];
    for (const w of (pool || [])) {
      // sentence tiles are single space-separated chunks — keep distractors
      // single words too, so the extra-word hint logic stays one-token precise
      if (!w || !w.de || /\s/.test(w.de.trim())) continue;
      const n = utils.normDe(w.de);
      if (seen.has(n)) continue;
      seen.add(n);
      cands.push(w);
    }
    const nExtra = Math.min(cands.length, 2 + (Math.random() < 0.5 ? 1 : 0));
    const extras = utils.shuffle(cands).slice(0, nExtra).map(w => w.de);
    const tokens = utils.shuffle(words.concat(extras));
    // No auto-play prompt: the English sentence would be spoken in English
    // (forbidden) and the German one would give the answer away. Tiles speak
    // their word on tap instead (preloaded → zero delay).
    return { kind: 'bank', prompt: s.en, sub: t('bankSub'), answer: s.de, feedbackSpeak: s.de, tokens, speak: s.de, graded: true };
  }

  // Sentence exercises for one lesson sentence: build it (word bank), then
  // translate it (listen + type English), then say it out loud. Used by
  // buildLessonSession to put freshly learned words into a sentence STRAIGHT AWAY.
  function addSentenceExercises(seq, s, pool) {
    const b = itemBank(s, pool); if (b) seq.push(b);
    const lt = itemListenTrans(s); if (lt) seq.push(lt);
    const sp = itemSpeakSent(s); if (sp) seq.push(sp);
  }

  // ---------- session builders ----------
  function buildLessonSession(entry) {
    const { unit, lesson } = entry;
    const unitWords = [];
    for (const l of unit.lessons) if (l.words) unitWords.push(...l.words);
    const pool = unitWords.filter(w => window.WORD_INDEX[w.de]);
    let words, sentences;

    if (lesson.review) {
      // review: mix of unit words, prioritize SRS-due ones
      const due = new Set(ST.dueWords());
      const dueInUnit = unitWords.filter(w => due.has(srsKey(w.de)));
      const rest = unitWords.filter(w => !due.has(srsKey(w.de)));
      words = utils.shuffle(dueInUnit.concat(utils.shuffle(rest))).slice(0, 12);
      sentences = [];
      for (const l of unit.lessons) if (l.sentences) sentences.push(...l.sentences);
      sentences = utils.shuffle(sentences).slice(0, 2);
    } else {
      words = lesson.words || [];
      sentences = (lesson.sentences || []).slice(0, 2);
    }

    // INTERLEAVED order (user decision 2026-12): learn a word, drill it, and
    // use the learned words in a sentence IMMEDIATELY — no more "all intro
    // cards, then all word drills, then sentences at the very end". Every 2nd
    // word (new lessons) / 3rd word (repetition lessons) the next lesson
    // sentence goes into play right after that word's drill.
    const seq = [];
    const sentsLeft = sentences.slice();
    const drillFor = (w, i) => {
      const k = i % 4;
      let it = null;
      if (k === 0) it = itemChoiceEnDe(w, pool);
      else if (k === 1) it = itemListen(w, pool, 'en');
      else if (k === 2) it = itemType(w);
      else it = itemChoiceDeEn(w, pool);
      if (!it) it = itemChoiceEnDe(w, pool) || itemChoiceDeEn(w, pool);
      return it;
    };

    words.forEach((w, i) => {
      if (!lesson.review) seq.push({ kind: 'card', word: w, graded: false });
      const it = drillFor(w, i);
      if (it) seq.push(it);
      const g = itemGender(w);
      if (g && i % 2 === 0) seq.push(g);
      const batch = lesson.review ? 3 : 2;
      if (sentsLeft.length && (i + 1) % batch === 0) addSentenceExercises(seq, sentsLeft.shift(), pool);
    });
    // any leftover sentence (odd tail) goes at the end
    while (sentsLeft.length) addSentenceExercises(seq, sentsLeft.shift(), pool);

    // matching exercise lands roughly in the middle of the lesson
    const m = itemMatch(words.length >= 4 ? words : pool);
    if (m) seq.splice(Math.min(seq.length, Math.max(2, Math.floor(seq.length * 0.45))), 0, m);

    return {
      mode: 'lesson', entry, label: (lesson.review ? t('labelReview') + ': ' : '') + lesson.title,
      unitId: unit.id, lessonId: lesson.id, words: words, items: seq
    };
  }

  function wordsByKey(keys) {
    const p = (window.DATA && DATA.srsPrefix) || '';
    const out = [];
    for (const k of keys) {
      const kk = (p && k.indexOf(p) === 0) ? k.slice(p.length) : k;
      const ref = window.WORD_INDEX[kk];
      if (!ref) continue;
      const w = ref.lesson.words.find(x => x.de === kk);
      if (w) out.push(w);
    }
    return out;
  }

  function buildPracticeSession(kind) {
    // kind: 'due' | 'listen' | 'all'
    let words = [];
    let label = '';
    if (kind === 'due') {
      words = wordsByKey(ST.dueWords().slice(0, 16));
      label = t('practiceDueLabel', { n: words.length });
    } else if (kind === 'listen') {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 12);
      label = t('practiceListenLabel');
    } else {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 14);
      label = t('practiceMixedLabel');
    }
    const pool = words.length ? words : Object.values(window.WORD_INDEX).map(x => x.lesson.words[0]);
    const items = [];
    if (kind === 'listen') {
      words.forEach((w, i) => {
        const it = (i % 3 === 2) ? itemHearType(w) : itemListen(w, pool, i % 3 === 1 ? 'de' : 'en');
        if (it) items.push(it);
      });
      // whole-sentence listening: hear a sentence from the learned units,
      // type its English translation
      sentencesFromWords(words).slice(0, 4).forEach(s => {
        const it = itemListenTrans(s); if (it) items.push(it);
      });
    } else {
      words.forEach((w, i) => {
        const k = i % 5;
        let it = null;
        if (k === 0) it = itemChoiceEnDe(w, pool);
        else if (k === 1) it = itemListen(w, pool, 'en');
        else if (k === 2) it = itemType(w);
        else if (k === 3) it = itemChoiceDeEn(w, pool);
        else it = itemGender(w) || itemChoiceEnDe(w, pool);
        if (it) items.push(it);
      });
      const m = itemMatch(words);
      if (m) items.splice(Math.min(3, items.length), 0, m);
      if (kind === 'all') {
        // speaking practice: say a couple of words + repeat one full sentence
        utils.shuffle(words).slice(0, 2).forEach(w => {
          const it = itemSpeakWord(w); if (it) items.push(it);
        });
        const sents = sentencesFromWords(words);
        if (sents.length) { const sp = itemSpeakSent(sents[0]); if (sp) items.push(sp); }
      }
      if (kind === 'due' && items.length < 4) {
        // fallback: nothing due but session requested
        return null;
      }
    }
    if (!items.length) return null;
    return { mode: 'practice', kind, label, items, words };
  }

  // ---------- runtime ----------
  const EX = {
    current: null, // active session runtime
    container: null,

    start(session, handlers) {
      this.stopSpeaking();
      const rt = {
        session, handlers, idx: 0, correct: 0, mistakes: 0, answered: 0,
        startTs: Date.now(), stopAfterFeedback: false, finished: false
      };
      this.current = rt;
      this.container = $('#play');
      this.render();
    },

    abort() { this.current = null; this.stopSpeaking(); },
    stopSpeaking() { TTS.stop(); },

    progress() {
      const rt = this.current; if (!rt) return 0;
      const total = rt.session.items.length;
      return total ? Math.round(100 * rt.idx / total) : 0;
    },

    render() {
      const rt = this.current;
      const s = rt.session;
      const item = s.items[rt.idx];
      const c = this.container;
      c.innerHTML = '';
      window.__dlCurrent = null;

      // header
      const head = document.createElement('div');
      head.className = 'play-head';
      head.innerHTML =
        '<button class="icon-btn" id="play-quit" aria-label="Beenden">✕</button>' +
        '<div class="prog"><i style="width:' + this.progress() + '%"></i></div>' +
        (s.mode === 'lesson'
          ? '<div class="hearts-mini">📖</div>'
          : '<div class="hearts-mini">🔁</div>');
      c.appendChild(head);
      $('#play-quit', c).onclick = () => { if (rt.handlers.onQuit) rt.handlers.onQuit(); };

      const body = document.createElement('div');
      body.className = 'play-body';
      c.appendChild(body);

      const fb = document.createElement('div');
      fb.className = 'fb';
      fb.id = 'fb';
      c.appendChild(fb);

      const self = this;
      window.__dlCurrent = { kind: item.kind, graded: !!item.graded, answer: item.answer, options: item.options, pairs: item.pairs, tokens: item.tokens ? item.tokens.map(t => t) : null, answerWords: item.kind === 'bank' ? item.answer.split(' ') : null };

      const next = () => {
        rt.idx++;
        if (rt.idx >= s.items.length) self.finish();
        else self.render();
      };
      rt.next = next;

      if (item.kind === 'card') this.renderCard(body, item, next);
      else if (item.kind === 'choice') this.renderChoice(body, item, next);
      else if (item.kind === 'listen') this.renderListen(body, item, next);
      else if (item.kind === 'type' || item.kind === 'hearType' || item.kind === 'listenTrans') this.renderType(body, item, next);
      else if (item.kind === 'gender') this.renderGender(body, item, next);
      else if (item.kind === 'match') this.renderMatch(body, item, next);
      else if (item.kind === 'bank') this.renderBank(body, item, next);
      else if (item.kind === 'speak') this.renderSpeak(body, item, next);

      // Autoplay: intro cards + autoSpeak items play the TARGET-LANGUAGE
      // stimulus, and gender drills play the bare noun (never reveals the
      // article). Audio is strictly target-language — English is never voiced
      // (user decision 2026-12), so answer-spoiling items (choice EN→DE,
      // type, bank, speak-word) open SILENTLY instead of reading the English
      // prompt aloud.
      let autoText = null;
      if (item.kind === 'card' && item.word) autoText = wordLabel(item.word);
      else if (item.autoSpeak && item.speak) autoText = item.speak;
      else if (item.autoPrompt) autoText = item.autoPrompt;
      if (autoText) {
        setTimeout(() => {
          const rt2 = self.current;
          if (rt2 && rt2.session === s && s.items[rt2.idx] === item) TTS.speak(autoText);
        }, 300);
      }
    },

    // ----- graders -----
    grade(ok, wordKey, opts) {
      const rt = this.current;
      if (!rt) return; // session quit while a delayed grade was pending
      const item = rt.session.items[rt.idx];
      rt.answered++;
      if (ok) rt.correct++;
      else rt.mistakes++;

      if (wordKey && rt.handlers.onGrade) rt.handlers.onGrade(wordKey, ok);

      SFX.play(ok ? 'correct' : 'wrong');
      this.showFeedback(ok, item, opts || {});
      haptic(ok);
    },

    showFeedback(ok, item, opts) {
      opts = opts || {};
      const rt = this.current;
      const fb = $('#fb', this.container);
      fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
      let html = '';
      if (ok) {
        html += '<h3>' + praise() + '</h3>';
        if (opts.typo && opts.userText) {
          // Mention the typo so the learner sees what happened — it still counts.
          html += '<p class="fb-note">' + esc(t('fbTypo', { u: opts.userText, a: item.answer })) + '</p>';
        } else if (opts.spelling && opts.userText) {
          // Umlaut/accent-free answer: accepted as a near hit, show the
          // correct spelling (English note — explanations are always English).
          html += '<p class="fb-note">' + esc(t('fbSpelling', { u: opts.userText, a: item.answer })) + '</p>';
        } else if (opts.semantic) {
          // Semantically-correct translation: accepted, show the usual wording.
          html += '<p class="fb-note">' + esc(t('fbSemantic', { a: item.answer })) + '</p>';
        }
        if (opts.self) {
          html += '<p class="fb-note">' + esc(t('fbSelfGrade')) + '</p>';
        } else if (opts.retryFixed) {
          html += '<p class="fb-note">' + esc(t('fbRetryFixed')) + '</p>';
        }
      } else {
        let ans = item.answer;
        if (item.kind === 'bank') ans = item.answer;
        if (item.kind === 'gender') ans = item.answer + ' ' + item.word;
        html += '<h3>' + esc(fixLabel()) + '</h3><p>' + esc(ans) + '</p>';
        if (opts.heard) {
          html += '<p class="fb-note">' + esc(t('fbHeard', { u: opts.heard })) + '</p>';
        }
      }
      html += '<button class="btn ' + (ok ? 'btn-green' : 'btn-red') + ' fb-continue">' + esc(t('btnContinue')) + '</button>';
      fb.innerHTML = html;
      const btn = $('.fb-continue', fb);
      btn.onclick = () => {
        fb.className = 'fb';
        if (rt.stopAfterFeedback) { rt.stopAfterFeedback = false; this.finish(); }
        else rt.next();
      };
      const fbSpeak = item.feedbackSpeak || item.answer;
      if (!ok && fbSpeak) setTimeout(() => TTS.speak(String(fbSpeak)), 350);
    },

    finish() {
      const rt = this.current;
      if (!rt || rt.finished) return;
      rt.finished = true;
      const gradedTotal = rt.answered;
      const summary = {
        mode: rt.session.mode, kind: rt.session.kind, lessonId: rt.session.lessonId,
        correct: rt.correct, mistakes: rt.mistakes, answered: gradedTotal,
        acc: gradedTotal ? Math.round(100 * rt.correct / gradedTotal) : 100,
        durS: Math.round((Date.now() - rt.startTs) / 1000)
      };
      this.current = null;
      window.__dlCurrent = null;
      this.stopSpeaking();
      if (rt.handlers.onFinish) rt.handlers.onFinish(summary);
    },

    // ----- renderers -----
    promptHtml(item, withSpeak) {
      let h = '<div class="q">' + esc(item.prompt) + '</div>';
      if (item.sub) h += '<div class="q-sub">' + esc(item.sub) + '</div>';
      if (withSpeak && item.speak) {
        // 🔊 replays the stimulus, 🐢 plays it back slower (65% rate).
        h += '<div class="speak-row">' +
          '<button class="speak-btn" id="q-speak" aria-label="Abspielen">🔊</button>' +
          '<button class="speak-btn speak-slow" id="q-slow" aria-label="Langsam abspielen">🐢</button>' +
          '</div>';
      }
      return h;
    },

    wireSpeak(body, item) {
      const b = $('#q-speak', body);
      if (b) b.onclick = () => TTS.speak(item.speak);
      const s = $('#q-slow', body);
      if (s) s.onclick = () => TTS.speak(item.speak, null, 0.65);
      // Autoplay is handled centrally in render() for cards + autoSpeak items;
      // this only wires the manual replay buttons.
    },

    renderCard(body, item, next) {
      const w = item.word;
      body.innerHTML =
        '<div class="card-big">' +
        '<div class="card-emoji">' + (w.art ? articleEmoji(w.art) : '💬') + '</div>' +
        '<div class="card-word">' + (w.art ? '<span class="card-art">' + w.art + '</span> ' : '') + esc(w.de) + '</div>' +
        '<div class="card-en">' + esc(w.en) + '</div>' +
        '<button class="speak-btn card-speak" id="q-speak">🔊</button>' +
        '</div>' +
        '<button class="btn btn-green card-next" style="margin-top:34px">' + esc(t('cardUnderstood')) + '</button>';
      $('#q-speak', body).onclick = () => TTS.speak(wordLabel(w));
      $('.card-next', body).onclick = next;
    },

    renderChoice(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, true) +
        '<div class="choices">' + item.options.map(o =>
          '<button class="choice" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
      this.wireSpeak(body, item);
      $all('.choice', body).forEach(btn => {
        btn.onclick = () => {
          if (body.dataset.locked) return;
          SFX.play('tap');
          body.dataset.locked = '1';
          const ok = btn.dataset.v === item.answer;
          $all('.choice', body).forEach(b => {
            if (b.dataset.v === item.answer) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
            b.disabled = true;
          });
          setTimeout(() => self.grade(ok, item.wordKey), 350);
        };
      });
    },

    renderListen(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, true) +
        '<div class="choices">' + item.options.map(o =>
          '<button class="choice" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
      this.wireSpeak(body, item);
      $all('.choice', body).forEach(btn => {
        btn.onclick = () => {
          if (body.dataset.locked) return;
          SFX.play('tap');
          body.dataset.locked = '1';
          const ok = btn.dataset.v === item.answer;
          $all('.choice', body).forEach(b => {
            if (b.dataset.v === item.answer) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
            b.disabled = true;
          });
          setTimeout(() => self.grade(ok, item.wordKey), 350);
        };
      });
    },

    // Hint markup for a slight miss: friendly message + preview of the
    // learner's own words with the problem spot highlighted.
    nearHintHtml(nm, userTokens) {
      let text = '';
      if (nm.type === 'missing') text = t('hintMissing', { w: esc(nm.raw) });
      else if (nm.type === 'extra') text = t('hintExtra', { w: esc(nm.raw) });
      else text = t('hintMove', { want: esc(nm.want), got: esc(nm.got) });
      const toks = userTokens.slice();
      const parts = [];
      for (let i = 0; i < toks.length; i++) {
        if (nm.type === 'missing' && i === nm.at) {
          parts.push('<span class="w-ins">＋ „' + esc(nm.raw) + '“</span>');
        }
        let cls = '';
        if ((nm.type === 'move' || nm.type === 'extra') && i === nm.at) cls = ' class="w-mark"';
        parts.push('<span' + cls + '>' + esc(toks[i]) + '</span>');
      }
      if (nm.type === 'missing' && nm.at >= toks.length) {
        parts.push('<span class="w-ins">＋ „' + esc(nm.raw) + '“</span>');
      }
      return '<div class="retry-hint">' + text + '</div>' +
        '<div class="ans-preview">' + parts.join(' ') + '</div>';
    },

    renderType(body, item, next) {
      const self = this;
      const isTrans = item.kind === 'listenTrans';
      // hearType AND listenTrans both get the 🔊/🐢 replay row — for
      // listenTrans the German stimulus never spoils the English answer.
      body.innerHTML = this.promptHtml(item, item.kind === 'hearType' || isTrans) +
        '<input class="ainput" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(isTrans ? t('phTranslate') : t('phWrite', { lang: langName() })) + '">' +
        (isTrans ? '' :
        '<div class="umlauts">' +
        ((window.DATA && DATA.chars) || ['ä', 'ö', 'ü', 'ß']).map(ch => '<button class="tile umlaut" data-ch="' + ch + '">' + ch + '</button>').join('') +
        '<button class="tile umlaut" data-ch="⌫">⌫</button>' +
        '</div>') +
        '<div class="retry-box" id="retry" hidden></div>' +
        '<button class="btn btn-green" id="check" style="margin-top:16px">' + esc(t('btnCheck')) + '</button>';
      this.wireSpeak(body, item);
      const input = $('#ans', body);
      const retryBox = $('#retry', body);
      input.focus();
      $all('.umlaut', body).forEach(b => {
        b.onclick = () => {
          SFX.play('tap');
          const ch = b.dataset.ch;
          if (ch === '⌫') input.value = input.value.slice(0, -1);
          else input.value += ch;
          input.focus();
        };
      });

      let tries = 0;

      const pass = (v, opts) => {
        body.dataset.locked = '1';
        retryBox.hidden = true;
        input.classList.remove('input-warn');
        input.classList.add('input-ok');
        input.disabled = true;
        if (tries > 0) opts.retryFixed = true;
        setTimeout(() => self.grade(true, item.wordKey, opts), 300);
      };

      const fail = () => {
        body.dataset.locked = '1';
        retryBox.hidden = true;
        input.classList.remove('input-warn');
        input.classList.add('input-bad');
        input.disabled = true;
        setTimeout(() => self.grade(false, item.wordKey), 300);
      };

      const check = () => {
        if (body.dataset.locked) return;
        const v = input.value.trim();
        if (!v) return;
        const hint = (text) => {
          tries++;
          SFX.play('near');
          input.classList.add('input-warn');
          retryBox.innerHTML = '<div class="retry-hint">' + text + '</div>';
          retryBox.hidden = false;
          input.focus();
        };
        // 0a) German noun written WITHOUT its article -> accept as a near hit,
        // show the correct article and ask for a rewrite with it. (Tolerates
        // umlaut-expansion slips too: "fruehstuck" still counts as "the noun,
        // just missing the article".)
        if (item.artInfo && tries < MAX_HINT_TRIES &&
            ART_WORDS.indexOf(utils.normDe(v.split(/\s+/)[0])) < 0 &&
            (utils.normEq(v, item.bareAnswer) || utils.typoInfo(v, item.bareAnswer).typo)) {
          hint(esc(t('hintArticle', { a: esc(item.answer) })));
          return;
        }
        // 0b) wrong article in front of the right noun ("den Apfel" for "der
        // Apfel") -> show the correct form and ask for a rewrite. (Without
        // this, the typo tolerance below could wave a wrong article through.)
        if (item.artInfo && tries < MAX_HINT_TRIES) {
          const toks = v.split(/\s+/);
          if (toks.length > 1 && ART_WORDS.indexOf(utils.normDe(toks[0])) >= 0 &&
              utils.normEq(toks.slice(1).join(' '), item.bareAnswer) &&
              utils.normDe(toks[0]) !== utils.normDe(item.artInfo.art)) {
            hint(esc(t('hintWrongArt', { a: esc(item.answer) })));
            return;
          }
        }
        // 1) exact (case/punctuation/umlaut-spelling insensitive)
        if (utils.normEq(v, item.answer)) return pass(v, {});
        // 1.5) umlaut/accent-free near hit ("grun" for "grün", "strasse" for
        // "straße") -> accept as correct, but show the right spelling.
        if (utils.stripAccents(v) === utils.stripAccents(String(item.answer))) {
          return pass(v, { spelling: true, userText: v });
        }
        // 2) small typo -> auto-accept, but mention it
        const ti = utils.typoInfo(v, item.answer);
        if (ti.typo) return pass(v, { typo: true, userText: v });
        // 2.5) TRANSLATION LENIENCE (listenTrans): semantically correct is
        // enough — different wording/word order/synonyms still count ("Hello,
        // how are you?" for "Hi! How are you?"). Exactness is NOT required.
        if (isTrans && utils.semanticNear(v, item.answer)) return pass(v, { semantic: true, userText: v });
        // 3) slight miss (one word missing / extra / misplaced) -> try again
        const nm = utils.wordNear(v.split(/\s+/), String(item.answer).split(' '));
        if (nm && tries < MAX_HINT_TRIES) {
          tries++;
          SFX.play('near');
          input.classList.add('input-warn');
          retryBox.innerHTML = this.nearHintHtml(nm, v.split(/\s+/));
          retryBox.hidden = false;
          input.focus();
          return;
        }
        // 4) real mistake (or hints exhausted)
        fail();
      };

      $('#check', body).onclick = check;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    },

    // ----- speaking exercises (Web Speech recognition) -----
    // mode 'word':   English prompt -> learner says the target word.
    // mode 'repeat': target sentence shown + played -> learner repeats it.
    // Grading mirrors renderType (exact / umlaut-fold / relaxed typo / near
    // hints, spoken leading article tolerated). If recognition is missing,
    // denied or hears nothing, fall back to listen-and-repeat self-grading.
    renderSpeak(body, item, next) {
      const self = this;
      const repeat = item.mode === 'repeat';
      let h = '';
      if (repeat) {
        h += '<div class="q">' + esc(item.prompt) + '</div>' +
          '<div class="q-sub">' + esc(item.sub || '') + '</div>' +
          '<div class="speak-target">' + esc(item.answer) + '</div>' +
          '<div class="speak-row">' +
          '<button class="speak-btn" id="q-speak" aria-label="Abspielen">🔊</button>' +
          '<button class="speak-btn speak-slow" id="q-slow" aria-label="Langsam abspielen">🐢</button>' +
          '</div>';
      } else {
        h += this.promptHtml(item, false); // no 🔊 here: the clip would give away the answer
      }
      h += '<div class="speak-zone">' +
        '<button class="mic-btn" id="mic" aria-label="Sprechen">🎤</button>' +
        '<div class="mic-status" id="micStatus">' + esc(t('micTap')) + '</div>' +
        '<div class="mic-heard" id="micHeard"></div>' +
        '</div>' +
        '<div class="retry-box" id="retry" hidden></div>';
      body.innerHTML = h;

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const micBtn = $('#mic', body), statusEl = $('#micStatus', body),
        heardEl = $('#micHeard', body), retryBox = $('#retry', body);
      if (repeat) {
        const b = $('#q-speak', body); if (b) b.onclick = () => TTS.speak(item.speak);
        const sb = $('#q-slow', body); if (sb) sb.onclick = () => TTS.speak(item.speak, null, 0.65);
      }

      let finished = false, tries = 0, noCatch = 0, rec = null;

      const unlockMic = () => {
        finished = true;
        body.dataset.locked = '1';
        micBtn.classList.remove('recording');
        micBtn.disabled = true;
      };
      const finishOk = opts => { unlockMic(); setTimeout(() => self.grade(true, item.wordKey || null, opts || {}), 300); };
      const finishBad = heard => { unlockMic(); setTimeout(() => self.grade(false, item.wordKey || null, { heard: heard }), 300); };

      const selfFallback = () => {
        if (finished) return;
        finished = true;
        micBtn.classList.remove('recording');
        micBtn.disabled = true;
        statusEl.textContent = '';
        retryBox.innerHTML = '<div class="retry-hint">' + esc(t('speakNoMic')) + '</div>' +
          '<button class="btn btn-green" id="selfgrade" style="margin-top:10px;width:100%">' + esc(t('btnSelfGrade')) + '</button>';
        retryBox.hidden = false;
        $('#selfgrade', retryBox).onclick = () => {
          if (body.dataset.locked) return;
          body.dataset.locked = '1';
          setTimeout(() => self.grade(true, item.wordKey || null, { self: true }), 250);
        };
      };

      const gradeSpoken = txt => {
        if (finished) return;
        const nlang = (window.DATA && DATA.lang) || 'de';
        const target = String(item.answer);
        const targetX = expandDigits(target, nlang); // digits <-> words both ways
        const trimmed = txt.trim();
        const stripped = stripLeadingArticle(trimmed); // "der Apfel" ~ "Apfel"
        const heard = [stripped, trimmed];
        // Recognition may render spoken numbers as digits ("25") or words
        // ("fünfundzwanzig") — compare every heard variant against both the
        // raw and the digit-expanded target.
        const variants = [];
        for (const c of heard) {
          if (variants.indexOf(c) < 0) variants.push(c);
          const x = expandDigits(c, nlang);
          if (x !== c && variants.indexOf(x) < 0) variants.push(x);
        }
        heardEl.classList.add('heard-ok');
        for (const c of variants) {
          if (utils.normEq(c, target) || utils.normEq(c, targetX)) return finishOk({});
        }
        for (const c of variants) {
          if (utils.stripAccents(c) === utils.stripAccents(target) ||
              utils.stripAccents(c) === utils.stripAccents(targetX)) {
            return finishOk({ spelling: true, userText: trimmed });
          }
        }
        // relaxed typo tolerance — recognition adds noise on top of typos
        let best = null;
        for (const c of variants) {
          const ti = utils.typoInfo(c, target);
          if (!best || ti.dist < best.dist) best = ti;
          const tx = utils.typoInfo(c, targetX);
          if (tx.dist < best.dist) best = tx;
        }
        if (best && best.dist <= best.tol + 1) return finishOk({ typo: true, userText: trimmed });
        // misheard? give the mic another go (up to MAX_HINT_TRIES), then fail
        if (tries < MAX_HINT_TRIES) {
          tries++;
          SFX.play('near');
          statusEl.textContent = t('micNoCatch');
          const nm = utils.wordNear(variants[0].split(/\s+/), target.split(' '));
          if (nm) { retryBox.innerHTML = self.nearHintHtml(nm, variants[0].split(/\s+/)); retryBox.hidden = false; }
          return;
        }
        finishBad(trimmed);
      };

      const startRec = () => {
        if (finished || body.dataset.locked) return;
        if (!SR) { selfFallback(); return; }
        TTS.stop(); // never listen while a clip is still playing
        try { if (rec) rec.abort(); } catch (e) { /* ignore */ }
        heardEl.textContent = '';
        heardEl.classList.remove('heard-ok');
        retryBox.hidden = true;
        statusEl.textContent = t('micListening');
        micBtn.classList.add('recording');
        let finalTxt = '';
        let recObj;
        try { recObj = new SR(); } catch (e) { micBtn.classList.remove('recording'); selfFallback(); return; }
        rec = recObj;
        recObj.lang = (window.DATA && DATA.speechLang) || 'de-DE';
        recObj.interimResults = true;
        recObj.maxAlternatives = 1;
        recObj.continuous = false;
        recObj.onresult = ev => {
          let interim = '';
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (r.isFinal) finalTxt += r[0].transcript + ' ';
            else interim += r[0].transcript;
          }
          heardEl.textContent = (finalTxt + interim).trim();
        };
        recObj.onerror = ev => {
          micBtn.classList.remove('recording');
          if (ev && (ev.error === 'not-allowed' || ev.error === 'service-not-allowed')) selfFallback();
        };
        recObj.onend = () => {
          micBtn.classList.remove('recording');
          if (finished) return;
          const txt = (finalTxt || heardEl.textContent || '').trim();
          if (!txt) {
            noCatch++;
            if (noCatch >= 2) selfFallback();
            else statusEl.textContent = t('micNoCatch');
            return;
          }
          gradeSpoken(txt);
        };
        try { recObj.start(); } catch (e) { micBtn.classList.remove('recording'); selfFallback(); }
      };

      micBtn.onclick = startRec;
    },

    renderGender(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, false) +
        '<div class="gender-word" id="gw">___ <span>' + esc(item.word) + '</span></div>' +
        '<div class="grid3">' + item.options.map(o =>
          '<button class="choice gender-opt" data-v="' + o + '">' + o + '</button>').join('') + '</div>';
      this.wireSpeak(body, item);
      $all('.gender-opt', body).forEach(btn => {
        btn.onclick = () => {
          if (body.dataset.locked) return;
          SFX.play('tap');
          body.dataset.locked = '1';
          const ok = btn.dataset.v === item.answer;
          $all('.gender-opt', body).forEach(b => {
            if (b.dataset.v === item.answer) b.classList.add('ok');
            else if (b === btn && !ok) b.classList.add('bad');
            b.disabled = true;
          });
          $('#gw', body).innerHTML = '<span class="card-art">' + item.answer + '</span> <span>' + esc(item.word) + '</span>';
          setTimeout(() => self.grade(ok, item.wordKey), 400);
        };
      });
    },

    renderMatch(body, item, next) {
      const self = this;
      const left = utils.shuffle(item.pairs);
      const right = utils.shuffle(item.pairs);
      body.innerHTML = this.promptHtml(item, false) +
        '<div class="match">' +
        '<div class="match-col">' + left.map((p, i) =>
          '<button class="mcell" data-side="de" data-val="' + esc(p.de) + '" data-i="' + i + '">' + esc(p.de) + '</button>').join('') + '</div>' +
        '<div class="match-col">' + right.map((p, i) =>
          '<button class="mcell" data-side="en" data-val="' + esc(p.en) + '" data-i="' + i + '">' + esc(p.en) + '</button>').join('') + '</div>' +
        '</div>';
      let selDe = null, matched = 0, wrongOnce = false;
      $all('.mcell', body).forEach(cell => {
        cell.onclick = () => {
          if (cell.classList.contains('done')) return;
          SFX.play('tap');
          if (cell.dataset.side === 'de') {
            if (selDe) selDe.classList.remove('sel');
            selDe = cell; cell.classList.add('sel');
          } else {
            if (!selDe) return;
            const deVal = selDe.dataset.val, enVal = cell.dataset.val;
            const pair = item.pairs.find(p => p.de === deVal && p.en === enVal);
            if (pair) {
              selDe.classList.remove('sel');
              selDe.classList.add('done'); cell.classList.add('done');
              selDe = null; matched++;
              if (matched === item.pairs.length) {
                if (!wrongOnce) { /* clean match: count as correct, no penalty */ }
                setTimeout(() => { self.grade(true, null); }, 350);
              }
            } else {
              cell.classList.add('bad'); selDe.classList.add('bad');
              const a = selDe, b = cell;
              wrongOnce = true;
              setTimeout(() => { a.classList.remove('bad', 'sel'); b.classList.remove('bad'); }, 450);
              selDe = null;
              self.mistakes++;
              if (self.current && self.current.handlers.onMatchWrong) self.current.handlers.onMatchWrong();
              SFX.play('near');
              haptic(false);
            }
          }
        };
      });
    },

    renderBank(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, false) +
        '<div class="retry-box" id="retry" hidden></div>' +
        '<div class="bank-ans" id="bang"></div>' +
        '<div class="bank" id="btiles">' + item.tokens.map((t, i) =>
          '<button class="tile" data-i="' + i + '">' + esc(t) + '</button>').join('') + '</div>' +
        '<button class="btn btn-green" id="check" style="margin-top:16px">' + esc(t('btnCheck')) + '</button>';
      const bang = $('#bang', body);
      const retryBox = $('#retry', body);
      const chosen = [];
      let tries = 0;

      // Placed tiles: TAP removes them, DRAG repositions them inside the
      // answer row (so a wrong order can be fixed without rebuilding the
      // whole sentence). Pointer-event based → works with mouse + touch.
      const wirePlaced = (t, srcTile) => {
        let startXY = null, dragging = false, rect0 = null, offX = 0, offY = 0;
        t.addEventListener('pointerdown', e => {
          if (body.dataset.locked) return;
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          e.preventDefault();
          startXY = [e.clientX, e.clientY];
          dragging = false;
          rect0 = t.getBoundingClientRect();
          offX = startXY[0] - rect0.left;
          offY = startXY[1] - rect0.top;
          try { t.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
        });
        t.addEventListener('pointermove', e => {
          if (!startXY) return;
          const dx = e.clientX - startXY[0], dy = e.clientY - startXY[1];
          if (!dragging) {
            if (Math.abs(dx) + Math.abs(dy) < 10) return; // below threshold = tap
            dragging = true;
            SFX.play('tap');
            t.classList.add('dragging');
            t.style.width = rect0.width + 'px';
            t.style.position = 'fixed';
            t.style.margin = '0';
            t.style.zIndex = '60';
          }
          t.style.left = (e.clientX - offX) + 'px';
          t.style.top = (e.clientY - offY) + 'px';
          // Live-reorder: count sibling tiles whose center comes before the
          // pointer in reading order (row-major, tolerance = tile height).
          const sibs = Array.from(bang.children).filter(x => x !== t);
          const h = rect0.height || 44, tol = h * 0.6;
          let idx = sibs.length;
          for (let i = 0; i < sibs.length; i++) {
            const r = sibs[i].getBoundingClientRect();
            const cy = r.top + r.height / 2, cx = r.left + r.width / 2;
            const before = cy < e.clientY - tol ||
              (Math.abs(cy - e.clientY) <= tol && cx < e.clientX);
            if (before) idx = i + 1; else break;
          }
          bang.insertBefore(t, sibs[idx] || null);
        });
        const up = () => {
          if (!startXY) return;
          const wasDragging = dragging;
          startXY = null; dragging = false;
          t.classList.remove('dragging');
          t.style.position = ''; t.style.left = ''; t.style.top = '';
          t.style.width = ''; t.style.zIndex = ''; t.style.margin = '';
          if (!wasDragging) {
            // tap = remove from the sentence (original behavior)
            srcTile.classList.remove('used');
            srcTile.classList.remove('tile-hint');
            t.remove();
            const ix = chosen.indexOf(t); if (ix >= 0) chosen.splice(ix, 1);
            return;
          }
          // keep `chosen` in sync with the (possibly reordered) DOM
          chosen.length = 0;
          Array.from(bang.children).forEach(x => chosen.push(x));
        };
        t.addEventListener('pointerup', up);
        t.addEventListener('pointercancel', up);
      };

      $all('#btiles .tile', body).forEach(tile => {
        tile.onclick = () => {
          if (tile.classList.contains('used') || body.dataset.locked) return;
          SFX.play('tap'); // soft pop as the word is added to the sentence
          TTS.speak(tile.textContent); // reinforce: hear every selected word
          tile.classList.add('used');
          tile.classList.remove('tile-hint');
          const t = document.createElement('button');
          t.className = 'tile placed';
          t.textContent = tile.textContent;
          wirePlaced(t, tile);
          bang.appendChild(t);
          chosen.push(t);
        };
      });

      const clearHints = () => {
        retryBox.hidden = true;
        $all('.tile', body).forEach(t => t.classList.remove('tile-hint'));
      };

      const check = () => {
        if (body.dataset.locked) return;
        const val = chosen.map(t => t.textContent).join(' ');
        if (!val) return;
        // The bank contains 2-3 extra words that don't fit, so "all tiles"
        // is no longer the goal — every word of the SENTENCE must be placed.
        const ansToks = String(item.answer).split(' ');
        if (chosen.length < ansToks.length) { SCR.toast(t('bankAllWords')); return; }
        // exact -> correct
        if (utils.normEq(val, item.answer)) {
          body.dataset.locked = '1';
          clearHints();
          setTimeout(() => self.grade(true, null, tries > 0 ? { retryFixed: true } : {}), 250);
          return;
        }
        // slight miss (one word missing / extra / misplaced) -> try again + highlight
        let nm = utils.wordNear(val.split(' '), item.answer.split(' '));
        if (!nm && tries < MAX_HINT_TRIES) {
          // multiple distractor tiles placed at once: if every answer word is
          // present, point at the first superfluous tile instead of failing.
          const uToks = val.split(' '), aToks = ansToks;
          const cnt = arr => { const o = {}; for (const w of arr) { const k = utils.normDe(w); o[k] = (o[k] || 0) + 1; } return o; };
          const cu = cnt(uToks), ca = cnt(aToks);
          let allPresent = true;
          for (const k in ca) if ((cu[k] || 0) < ca[k]) { allPresent = false; break; }
          if (allPresent) {
            const allow = Object.assign({}, ca);
            for (let i = 0; i < uToks.length; i++) {
              const n = utils.normDe(uToks[i]);
              if (allow[n]) allow[n]--;
              else { nm = { type: 'extra', word: n, raw: uToks[i], at: i }; break; }
            }
          }
        }
        if (nm && tries < MAX_HINT_TRIES) {
          tries++;
          SFX.play('near');
          clearHints();
          const placed = $all('#bang .tile', body);
          let text = '';
          if (nm.type === 'move') {
            text = t('bankHintMove', { want: esc(nm.want), got: esc(nm.got) });
            if (placed[nm.at]) placed[nm.at].classList.add('tile-hint');
          } else if (nm.type === 'missing') {
            if (nm.at >= placed.length) {
              text = t('bankHintMissingEnd', { w: esc(nm.raw) });
            } else {
              text = t('bankHintMissing', { w: esc(nm.raw) });
              placed[nm.at].classList.add('tile-hint');
            }
          } else { // extra
            text = t('bankHintExtra', { w: esc(nm.raw) });
            let ix = -1;
            for (let k = 0; k < chosen.length; k++) if (utils.normDe(chosen[k].textContent) === nm.word) { ix = k; break; }
            if (placed[ix >= 0 ? ix : 0]) placed[ix >= 0 ? ix : 0].classList.add('tile-hint');
          }
          // pulse the unused bank tile that holds the word they still need
          const want = nm.type === 'extra' ? null : (nm.word || nm.want);
          if (want) {
            const src = $all('#btiles .tile', body).find(t =>
              !t.classList.contains('used') && utils.normDe(t.textContent) === utils.normDe(want));
            if (src) src.classList.add('tile-hint');
          }
          retryBox.innerHTML = '<div class="retry-hint">' + text + '</div>';
          retryBox.hidden = false;
          return;
        }
        // real mistake (or hints exhausted)
        body.dataset.locked = '1';
        clearHints();
        setTimeout(() => self.grade(false, null), 250);
      };
      $('#check', body).onclick = check;
    }
  };

  function articleEmoji(art) {
    const m = (window.DATA && DATA.artEmoji) || {};
    return m[art] || '💬';
  }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function haptic(ok) {
    try {
      if (!ST.state.settings.haptics) return;
      const tg = window.Telegram && window.Telegram.WebApp;
      if (tg && tg.HapticFeedback) tg.HapticFeedback.notificationOccurred(ok ? 'success' : 'error');
    } catch (e) { /* ignore */ }
  }

  window.EX = EX;
  window.buildLessonSession = buildLessonSession;
  window.buildPracticeSession = buildPracticeSession;
})();
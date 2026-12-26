// Deutschly exercises: session building + rendering + grading.
(function () {
  'use strict';

  const MAX_HINT_TRIES = 2; // how many "try again" hints a slight miss may get before it counts as wrong

  // ---- iOS audio session around mic capture ----
  // Capture needs 'play-and-record', where everything plays quietly. During
  // capture leave SFX running and the type alone: pausing SFX or going back to
  // 'auto' lets iOS shut the session down, and later captures hear nothing.
  // Volume is restored after the recognizer's 'end' event: a running
  // AudioContext keeps iOS in the quiet mode, so pause SFX, switch to
  // 'playback', resume SFX. Feedback sounds queue behind that via after().
  const AudioSession = {
    active: false, // from capture start until playback level is restored
    rec: null,
    timer: null,
    queue: [],
    setType(type) {
      try { if (navigator.audioSession) navigator.audioSession.type = type; } catch (e) { /* unsupported */ }
    },
    enter(rec) {
      clearTimeout(this.timer);
      this.timer = null;
      this.queue = [];
      this.rec = rec;
      this.active = true;
      SFX.release(); // a restore may be halfway
      this.setType('play-and-record');
      rec.addEventListener('end', () => { if (this.rec === rec) this.restoreIn(150); });
    },
    // Call once the capture was told to stop; the timeout covers engines that never fire 'end'.
    exit() { if (this.active && !this.timer) this.restoreIn(2000); },
    after(cb) {
      if (!this.active) { cb(); return; }
      this.queue.push(cb);
      this.exit();
    },
    restoreIn(ms) {
      clearTimeout(this.timer);
      const timer = this.timer = setTimeout(() => {
        const finish = () => {
          if (this.timer !== timer) return; // done, or a new capture took over
          this.timer = null;
          this.active = false;
          // WebKit ignores setting the value it already has; 'auto' first forces a real switch.
          this.setType('auto');
          this.setType('playback');
          SFX.release();
          this.queue.splice(0).forEach(cb => cb());
        };
        SFX.hold().then(finish);
        setTimeout(finish, 300); // suspend() may never settle on an interrupted context
      }, ms);
    }
  };
  // The SpeechRecognition currently capturing (if any). Item transitions and
  // session abort release it, so the mic never stays hot between exercises
  // and the audio session can never get stuck in play-and-record.
  let liveRec = null;
  function releaseMic() {
    if (liveRec) { try { liveRec.stop(); } catch (e) { /* ignore */ } liveRec = null; }
    AudioSession.queue = []; // feedback of an item that is gone
    AudioSession.exit();
  }

  // ---- typing focus + soft-keyboard guard ----
  // Mobile webviews (iOS/Telegram) only raise the soft keyboard when an input
  // gains focus from INSIDE a user gesture; a programmatic focus() (timer,
  // re-render) places the caret but not the keyboard. So every typing exercise
  // focuses its input on each card AND keeps a guard armed: the next tap on
  // the play surface that is not on a control re-focuses the input inside the
  // gesture, popping the keyboard up; taps never take focus off the input, so
  // an open keyboard stays open. Disarmed centrally by render/finish/abort.
  let kbdGuard = null;
  let fullH = window.innerHeight; // height without keyboard (some webviews shrink innerHeight too)
  window.addEventListener('resize', () => { fullH = Math.max(fullH, window.innerHeight); });
  function keyboardOpen() {
    const vv = window.visualViewport;
    return !!vv && vv.height < fullH - 120;
  }
  function disarmKbdGuard() {
    if (!kbdGuard) return;
    kbdGuard.el.removeEventListener('click', kbdGuard.fn, true);
    kbdGuard.el.removeEventListener('mousedown', kbdGuard.keep, true);
    kbdGuard = null;
  }
  function armKeyboardGuard(container, getInput) {
    disarmKbdGuard();
    if (!container) return;
    const fn = ev => {
      const input = getInput();
      if (!input || !input.isConnected || input.disabled) return;
      // Never fight the exercise's own buttons (mic, Check, choices, replay…).
      const tg = ev.target;
      if (tg && tg.closest && tg.closest('button,input,textarea,select,a,label')) return;
      if (!input.getClientRects().length) return; // hidden (e.g. flash summary)
      // Already focused by a timer but no keyboard: focus() alone is a no-op.
      if (document.activeElement === input && !keyboardOpen()) input.blur();
      input.focus({ preventScroll: true });
    };
    const keep = ev => { if (ev.target !== getInput()) ev.preventDefault(); };
    container.addEventListener('click', fn, true);
    container.addEventListener('mousedown', keep, true);
    kbdGuard = { el: container, fn: fn, keep: keep };
  }
  // Flashcards follow a correct answer by timer, where iOS refuses to open the
  // keyboard but does keep an open one when focus moves between inputs. So the
  // tap that answers the item before them focuses this invisible input, and
  // renderFlash takes the focus over from it.
  let kbdKeeper = null;
  function mountKbdKeeper(container) {
    kbdKeeper = document.createElement('input');
    kbdKeeper.className = 'kbd-keeper';
    kbdKeeper.tabIndex = -1;
    kbdKeeper.setAttribute('aria-hidden', 'true');
    kbdKeeper.autocapitalize = 'off';
    kbdKeeper.autocomplete = 'off';
    container.after(kbdKeeper); // leaves the page together with the play screen
    const hold = () => {
      const rt = EX.current;
      const upcoming = rt && rt.session.items[rt.idx + 1];
      const body = $('.play-body', container);
      if (upcoming && upcoming.kind === 'flash' && body && body.dataset.locked && !$('.bad, .input-bad', body)) {
        kbdKeeper.focus({ preventScroll: true });
      }
    };
    // touchend: a dragged word-bank tile can finish the answer without a click.
    ['click', 'touchend', 'keydown'].forEach(type => container.addEventListener(type, hold));
  }
  // A spoken answer ends without a tap, so flashcards go before speaking items.
  function flashBeforeSpeak(items) {
    for (let i = 1; i < items.length; i++) {
      if (items[i].kind !== 'flash') continue;
      let j = i;
      while (j > 0 && items[j - 1].kind === 'speak') j--;
      if (j < i) items.splice(j, 0, items.splice(i, 1)[0]);
    }
    return items;
  }
  function focusTyping(input) {
    if (!input) return;
    const doFocus = () => {
      if (!input.isConnected) return;
      try { input.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    };
    doFocus();
    // Some webviews drop focus while the DOM settles — retry once, but never
    // steal focus back from a control the learner already touched.
    setTimeout(() => {
      const ae = document.activeElement;
      if (ae && ae !== document.body && ae.closest &&
          ae.closest('button,input,textarea,select,a,label')) return;
      doFocus();
    }, 80);
  }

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
  function itemConj(w, precomputed) {
    // Conjugation drill (2026-12): "er — sprechen" → type "sprichst".
    // Reuses the 'type' renderer/grader wholesale (typo tolerance, umlaut
    // folding, retry hints); grades the LEMMA's SRS card so form practice
    // strengthens the word itself. Nouns (art) are never conjugated.
    if (!w || w.art || !window.CONJ) return null;
    const lang = (window.DATA && DATA.lang) || 'de';
    const f = precomputed || CONJ.forms(lang, w.de);
    if (!f) return null;
    const row = f.rows[Math.floor(Math.random() * f.rows.length)];
    return {
      kind: 'type',
      prompt: row.p + ' — ' + w.de,
      sub: t('conjSub', { lang: langName() }),
      answer: row.f,
      speak: w.de, // 🔊 replays the infinitive — never spoils the answer
      feedbackSpeak: row.f, // hear the correct form after a miss
      wordKey: srsKey(w.de),
      graded: true
    };
  }

  // Pick conjugation-drill candidates from a word list: simple forms first
  // (no prefix/reflexive/phrase machinery), random order. Returns [{w, f}].
  function conjCandidates(words) {
    if (!window.CONJ || !words || !words.length) return [];
    const lang = (window.DATA && DATA.lang) || 'de';
    const out = [];
    for (const w of words) {
      if (!w || w.art) continue;
      const f = CONJ.forms(lang, w.de);
      if (f) out.push({ w, f });
    }
    const simple = out.filter(c => c.f.simple);
    return utils.shuffle(simple.length ? simple : out);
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
    return { kind: 'listenTrans', prompt: t('qListenTranslate'), sub: t('subTranslateEn'), answer: s.en, sentKey: utils.normDe(s.de), speak: s.de, feedbackSpeak: s.de, autoSpeak: true, graded: true };
  }
  // Speaking exercises (Web Speech recognition):
  //  mode 'word'   — prompt is the English meaning, learner SAYS the target word.
  //  mode 'repeat' — the target sentence is shown + played, learner repeats it.
  function itemSpeakWord(w) {
    return { kind: 'speak', mode: 'word', prompt: w.en, sub: t('speakSubWord', { lang: langName() }), answer: w.de, feedbackSpeak: wordLabel(w), wordKey: srsKey(w.de), graded: true };
  }
  function itemSpeakSent(s) {
    return { kind: 'speak', mode: 'repeat', prompt: t('qSpeak'), sub: t('speakRepeatSub'), answer: s.de, sentKey: utils.normDe(s.de), speak: s.de, feedbackSpeak: s.de, autoSpeak: true, graded: true };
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

  // ---------- curriculum vocabulary gate (2026-12 user report) ----------
  // Learners hit sentence words they had never been taught and got STUCK on
  // word-bank items ("words I never saw before, couldn't build a sentence").
  // Two guarantees:
  //   1. tools/vocab_audit.js lints the course data — every sentence word must
  //      be taught by that point (run it after content edits; keep its matcher
  //      in sync with the one below).
  //   2. At runtime, a sentence containing UNTEUGHT content words builds its
  //      word bank WITHOUT distractors: every tile belongs to the answer, so
  //      elimination + the English prompt always solve it. Combined with the
  //      bank's "I don't know — show answer" escape, no exercise can dead-end.
  // Matching is inflection-tolerant (utils.normDe folds umlauts/accents):
  //   - glue list: pronouns/articles/prepositions/conjunctions/question words
  //     + irregular sein/haben/modal/copula forms (never block a learner)
  //   - regular conjugations via stem stripping (geht~gehen, hablo~hablar)
  //   - German participles (gemacht~machen, angerufen~rufen) via ge-…-(e)t/en
  //     cores + a curated irregular map
  //   - tokens that also appear in the sentence's ENGLISH translation (names,
  //     cognates, digits) — directly mappable when building
  const VOCAB_GLUE = {
    de: new Set(('ich du er sie es wir ihr man mich mir dir dich uns euch ihn ihm ' +
      'der die das den dem des ein eine einen einem einer eines kein keine ' +
      'mein meine meinen meine deine deinen dein seine ihr euer ' +
      'und oder aber auch nicht nur schon noch sehr viel viele mehr wenig ' +
      'im in am an auf aus bei durch fuer in nach neben von vor zu um hinter ueber unter zwischen ' +
      'was wer wo woher wohin wann warum wie als wenn weil dass damit ' +
      'hier da jetzt heute morgen gestern abend mittag nacht immer nie oft manchmal ' +
      'bitte danke ja nein okay gut gerne alles nichts jemand niemand ' +
      'ob so doch mal wieder zur zum vom ans ins ums deshalb daher mit ab ' +
      'ihnen ihren ihrem ihrer deiner deines ' +
      'bin bist ist sind seid war waren warst waret seien sei ' +
      'habe hast hat haben hatte hattet habe ' +
      'kann kannst koennen musst muesst muessen will willst wollen wirst ' +
      'soll sollst sollen darf darfst duerfen mag magst moegen moechte moechtest ' +
      'wuerde wuerdest wuerden wurde wurden wird werde sein haben ' +
      'weiss weisst wissen tue tst tut tun ' +
      'einmal bisschen '
    ).split(/\s+/)),
    es: new Set(('yo tu el la lo los las un una unos unas este esta estos estas ese esa eso ' +
      'me te le les nos os se su sus mi tus ' +
      'y o e pero sino tambien no si como que ' +
      'en por para con sin sobre bajo entre hacia de del a al ' +
      'donde cuando quien quienes cual cuales porque pues entonces despues antes durante ' +
      'aqui alli ahora ayer hoy siempre nunca jamas ' +
      'muy mas menos todo toda todos todas mucho mucha muchos muchas poco poca ' +
      'cada algun ninguna otro otra otros otras mismo misma ' +
      'nada alguien nadie algo solo solamente tan usted nosotros vosotros ella ello ' +
      'contigo ' +
      'soy eres es somos son era eran fui fue fueron ' +
      'estoy estas esta estamos estan estuve estuvo este estes este ' +
      'tengo tienes tiene tenemos tienen tenia tenias tuvo ' +
      'hay ha han he hemos haya hubo ' +
      'puedo puedes puede podemos pueden podia puedo ' +
      'quiero quiere queremos quieren queria quisiera ' +
      'hago hace hacemos hacen hice hiciste hizo ' +
      'digo dice decimos dicen dije dijo ' +
      'voy va vas vamos van ibas veo ves ve vemos ven ' +
      'vengo viene vienen vengo ' +
      'doy da damos dan ' +
      'sea sean fuera fuese tuviera tuviese pudiera podria couldrias ' +
      'ser estar haber ' +
      'ya demasiado ir domingo fuimos a menudo ' +
      'conmigo ojala estuviste encima ' // 2026-12: preterite form, interjection, position adverb (glue is normDe-folded: no accents!)
    ).split(/\s+/))
  };
  // Curated German irregular participles the generic ge-…-(e)t/en rule misses.
  const DE_PART = {
    gemacht: 'machen', geschlafen: 'schlafen', gegangen: 'gehen', geschrieben: 'schreiben',
    angerufen: 'rufen', bestanden: 'bestehen', unterschrieben: 'unterschreiben',
    gesprochen: 'sprechen', gesehen: 'sehen', genommen: 'nehmen', gefahren: 'fahren',
    geblieben: 'bleiben', gewesen: 'sein', gehabt: 'haben', gelesen: 'lesen',
    gefunden: 'finden', gekommen: 'kommen', getan: 'tun', geworden: 'werden',
    eingekauft: 'einkaufen', aufgestanden: 'aufstehen', geantwortet: 'antworten',
    mitgenommen: 'mitnehmen', gegessen: 'essen', getrunken: 'trinken',
    gehoert: 'hoeren', aufgeraeumt: 'aufraeumen'
  };
  const DE_SEP_PREFIX = /^(an|auf|ein|aus|bei|mit|nach|vor|zu|um|ab|da|weg|wieder|fest|zurueck|los|mit)/;
  // stem variants of a word for inflection-tolerant matching (lang-aware)
  function vocStems(w, lang) {
    const out = new Set([w]);
    let x = w;
    const re = lang === 'es'
      ? /(amos|imos|aban|ieron|aran|eria|rias|ase|iese|ando|iend|ado|ido|ada|ida|as|es|os|a|e|o|an|en|y)$/
      : /(est|en|er|es|e|st|t|n)$/;
    for (let pass = 0; pass < 2; pass++) {
      const m = x.match(re);
      if (!m || x.length - m[1].length < 3) break;
      x = x.slice(0, x.length - m[1].length);
      out.add(x);
    }
    return out;
  }
  // all stem variants of a taught CARD (infinitive → also bare root; ES
  // infinitives/reflexives lose their -ar/-er/-ir/-se ending too)
  function vocCardStems(card, lang) {
    const out = vocStems(card, lang);
    if (lang === 'es') {
      const m = card.match(/^(.+(?:ar|er|ir))(?:se|me|te|se)?$/);
      if (m && m[1].length >= 3) { out.add(m[1]); out.add(m[1].slice(0, -2)); }
    } else {
      const m = card.match(DE_SEP_PREFIX);
      if (m && card.length > m[1].length + 2) out.add(card.slice(m[1].length)); // anrufen→rufen
    }
    return out;
  }
  // Is token `t` (already normDe-folded) explained by the cumulative cards?
  function vocTokenKnown(t, cardStemSet, lang, enTokens) {
    if (!t) return true;
    if (VOCAB_GLUE[lang].has(t)) return true;
    if (/^\d+$/.test(t)) return true; // bare digits (number lessons teach them aloud anyway)
    if (enTokens && enTokens.has(t)) return true; // name/cognate visible in the EN prompt
    // candidate stems for the token: plain inflection strips + participle cores
    const ts = [];
    vocStems(t, lang).forEach(s => ts.push(s));
    if (lang === 'de') {
      const part = DE_PART[t];
      if (part) vocCardStems(part, lang).forEach(s => ts.push(s));
      const pm = t.match(DE_SEP_PREFIX);           // angerufen → gerufen
      if (pm && t.length > pm[1].length + 3) ts.push(t.slice(pm[1].length));
      const gm = t.match(/^ge?(.+?)(?:et|en|t|e)$/); // gemacht → mach, geschlafen → schlaf
      if (gm && /^ge/.test(t) && gm[1].length >= 3) ts.push(gm[1]);
    }
    for (const s of ts) {
      if (s.length >= 3 && cardStemSet.has(s)) return true;
    }
    // inflection tolerance: shared core within a small edit distance, or one
    // side being the other's stem+ending (geht~gehen handled above; here e.g.
    // geschrieben~schreiben, sprichst~sprechen)
    for (const cs2 of cardStemSet) {
      if (cs2.length < 4) continue;
      for (const s of ts) {
        if (s.length < 3) continue;
        if (cs2.endsWith(s) || s.endsWith(cs2)) return true;
        if (Math.abs(cs2.length - s.length) <= 2 && osaNear(cs2, s)) return true;
      }
    }
    return false;
  }
  function osaNear(a, b) {
    // small-string Damerau distance ≤ 2 (osaDist is O(n·m), strings are short)
    try { return utils.osaDist(a, b) <= 2; } catch (e) { return false; }
  }
  // cumulative taught-word stems up to AND INCLUDING the given lesson, from the
  // active course's lesson order (rebuilds automatically on applyCourse).
  function cumulativeVocab(lessonId) {
    const lang = (window.DATA && DATA.lang) || 'de';
    const order = window.LESSON_ORDER || [];
    let idx = order.length - 1;
    for (let i = 0; i < order.length; i++) {
      if (order[i].lesson && order[i].lesson.id === lessonId) { idx = i; break; }
    }
    const cardStemSet = new Set();
    for (let i = 0; i <= idx && i < order.length; i++) {
      const ls = order[i].lesson;
      if (!ls || !ls.words) continue; // review lessons introduce nothing
      for (const w of ls.words) {
        const n = utils.normDe(w.de);
        vocCardStems(n, lang).forEach(s => { if (s && s.length >= 2) cardStemSet.add(s); });
        n.split(/\s+/).forEach(tk => { if (tk.length >= 2) cardStemSet.add(tk); });
      }
    }
    return { lang: lang, cards: cardStemSet };
  }
  function sentenceVocabOk(s, vocab) {
    if (!vocab) return true;
    const enTokens = new Set(String(s.en || '').split(/\s+/).filter(Boolean).map(x => utils.normDe(x)).filter(Boolean));
    return String(s.de || '').split(/\s+/).every(tokRaw => {
      const t = utils.normDe(tokRaw);
      return !t || vocTokenKnown(t, vocab.cards, vocab.lang, enTokens);
    });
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
    // key: the SRS key per pair — wrong pairings feed the mistake bank,
    // correct ones graduate it (2026-12)
    return { kind: 'match', prompt: t('qMatch'), sub: t('matchSub', { lang: langName() }), pairs: pairs.map(w => ({ de: wordLabel(w), en: w.en, key: srsKey(w.de) })), graded: true };
  }
  function itemBank(s, pool, vocab) {
    const words = s.de.split(' ');
    // Curriculum gate: if the sentence contains content words that are NOT yet
    // taught (cumulative cards up to this lesson), drop the distractors — every
    // tile then belongs to the answer, so the exercise stays solvable for a
    // learner who has never seen some of the words (2026-12 user report).
    const plain = vocab ? !sentenceVocabOk(s, vocab) : false;
    // Add 2-3 words that do NOT belong in the sentence, so the learner has
    // to think about which tiles actually fit. Distractors come from the
    // unit's word pool; words already in the sentence are excluded.
    const seen = new Set(words.map(w => utils.normDe(w)));
    const cands = [];
    if (!plain) {
      for (const w of (pool || [])) {
        // sentence tiles are single space-separated chunks — keep distractors
        // single words too, so the extra-word hint logic stays one-token precise
        if (!w || !w.de || /\s/.test(w.de.trim())) continue;
        const n = utils.normDe(w.de);
        if (seen.has(n)) continue;
        seen.add(n);
        cands.push(w);
      }
    }
    const nExtra = plain ? 0 : Math.min(cands.length, 2 + (Math.random() < 0.5 ? 1 : 0));
    const extras = utils.shuffle(cands).slice(0, nExtra).map(w => w.de);
    const tokens = utils.shuffle(words.concat(extras));
    // No auto-play prompt: the English sentence would be spoken in English
    // (forbidden) and the German one would give the answer away. Tiles speak
    // their word on tap instead (preloaded → zero delay).
    return { kind: 'bank', prompt: s.en, sub: plain ? t('bankSubPlain') : t('bankSub'), plainBank: plain, answer: s.de, sentKey: utils.normDe(s.de), feedbackSpeak: s.de, tokens, speak: s.de, graded: true };
  }

  // ---------- New Duolingo exercise types (added 2026-12) ----------
  // Cloze "Complete the sentence" (Duolingo's fill-in-the-blank): one content
  // word of a target sentence is blanked out; the learner picks it from four
  // target-language words. Opens SILENT (a clip would give the answer away);
  // feedback speaks the full sentence. If the blanked word is course vocab,
  // the item grades against that word's SRS key.
  const CLOZE_SKIP = /^(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|ich|du|er|sie|es|wir|ihr|man|und|oder|aber|auch|nicht|kein|keine|ist|sind|war|waren|hat|haben|hast|habt|hatten|hatte|wird|werden|wurde|fur|ohne|mit|auf|von|zu|im|in|am|an|aus|bei|nach|um|dass|weil|wenn|als|nur|schon|noch|mehr|sehr|bitte|ja|nein|heute|morgen|gestern|hier|da|wie|was|wer|wo|wann|warum|alle|alles|mein|meine|dein|deine|dich|mir|dir|uns|euch|dieser|diese|dieses|mal|doch|denn|so|el|la|los|las|un|una|unos|unas|y|o|pero|sino|tambien|no|si|como|que|de|del|en|por|para|con|sin|su|sus|mi|tu|yo|ella|nosotros|vosotros|este|esta|estos|estas|ese|esa|muy|mas|menos|todo|toda|todos|todas|mucho|poco|ahora|ayer|hoy|aqui|alli|quien|quienes|donde|cuando|cual|cuales|hay|ser|soy|eres|es|somos|son|estar|estoy|esta|estan|ha|han|he|hemos|fue|era|va|vas|vamos|voy|puede|quiero|quiere|debe|tiene|tengo|tienes|te|me|nos|lo|le|les|se|ya|todavia|aun|cada)$/i;
  function itemCloze(s, pool, vocab, requireKnown) {
    if (!s || !s.de) return null;
    const strip = x => String(x).replace(/[.,!?;:\u201E\u201C"'»«\u2026\u2013\u2014¿¡]/g, '');
    const toks = String(s.de).trim().split(/\s+/);
    const freq = {};
    for (const tk of toks) { const nn = utils.normDe(strip(tk)); freq[nn] = (freq[nn] || 0) + 1; }
    const cands = [];
    toks.forEach((tok, i) => {
      const c = utils.normDe(strip(tok));
      // Blank only content-like words that occur ONCE — a twice-occurring word
      // would show its own answer in the remaining sentence.
      if (c.length >= 4 && /[a-z\xe4\xf6\xfc\xdf\xf1\xe1\xe9\xed\xf3\xfa]/i.test(c) && !CLOZE_SKIP.test(c) && freq[c] === 1) cands.push(i);
    });
    if (!cands.length) return null;
    // Curriculum gate: prefer blanking a word the learner was ALREADY taught —
    // an untaught answer word cannot be solved from knowledge, only guessed.
    let pick = cands;
    if (vocab) {
      const enToks = new Set(String(s.en || '').split(/\s+/).filter(Boolean)
        .map(x => utils.normDe(x)).filter(Boolean));
      const kc = cands.filter(i =>
        vocTokenKnown(utils.normDe(strip(toks[i])), vocab.cards, vocab.lang, enToks));
      if (requireKnown) {
        if (!kc.length) return null; // caller falls back to the lenient pass
        pick = kc;
      } else if (kc.length && Math.random() < 0.75) {
        pick = kc;
      }
    }
    const at = pick[(Math.random() * pick.length) | 0];
    const answer = strip(toks[at]);
    const na = utils.normDe(answer);
    // SRS hook: blanked word is course vocab (raw or by normalization)?
    let wordKey = window.WORD_INDEX && window.WORD_INDEX[answer] ? srsKey(answer) : null;
    if (!wordKey) for (const w of (pool || [])) if (w && utils.normDe(w.de) === na) { wordKey = srsKey(w.de); break; }
    // Alternative answers (user request 2026-12: "if multiple options are
    // possible, both should be accepted, not just one"): a sentence may list
    // other words that ALSO complete it in `clozeAlts`. Keyed by the blanked
    // word, so the alts only apply when THIS run blanks exactly that word;
    // alts that never end up among the offered options are simply inert.
    let alts = null;
    if (s.clozeAlts) {
      for (const k in s.clozeAlts) {
        if (utils.normDe(k) === na) { alts = s.clozeAlts[k].map(x => utils.normDe(x)); break; }
      }
    }
    const seen = new Set();
    toks.forEach(tk => seen.add(utils.normDe(strip(tk))));
    const opts = [];
    for (const w of utils.shuffle((pool || []).slice())) {
      if (!w || !w.de || /\s/.test(w.de.trim())) continue;
      const n = utils.normDe(w.de);
      if (n === na || seen.has(n)) continue;
      seen.add(n); opts.push(w.de);
      if (opts.length >= 3) break;
    }
    if (opts.length < 3) return null;
    return {
      kind: 'cloze', prompt: t('qCloze'), sub: t('subCloze'), sentKey: utils.normDe(s.de),
      parts: toks, at: at, answer: answer, options: utils.shuffle([answer].concat(opts)),
      alts: alts, feedbackSpeak: s.de, wordKey: wordKey, graded: true
    };
  }
  // Sentence listening comprehension (Duolingo "listen and choose"): hear a
  // full target sentence, pick its correct English translation from four.
  // Distractors are other real sentences from the same unit.
  function itemListenSent(s, others) {
    if (!s) return null;
    const cand = (others || []).filter(x => x && x !== s && utils.normDe(x.en) !== utils.normDe(s.en));
    if (cand.length < 3) return null;
    const ds = utils.shuffle(cand).slice(0, 3);
    return {
      kind: 'listenSent', prompt: t('qListenSent'), sub: '', sentKey: utils.normDe(s.de),
      answer: s.en, options: utils.shuffle([s.en].concat(ds.map(x => x.en))),
      speak: s.de, feedbackSpeak: s.de, autoSpeak: true, graded: true
    };
  }
  // Flashcards (Duolingo's Nov-2025 active-recall exercise): a stack of five
  // cards shows the English word; the learner SAYS or TYPES the translation.
  // Correct -> card clears; wrong -> it flips, reveals + speaks the answer and
  // goes to the back of the stack. Three correct answers pass the stack.
  // Each word grades its own SRS card (first-try recall = true, a word still
  // wrong after its second attempt = false); the item itself is ungraded
  // practice, like intro cards.
  function itemFlash(words) {
    const list = utils.shuffle((words || []).filter(w => w && w.de)).slice(0, 5);
    if (list.length < 4) return null;
    return { kind: 'flash', prompt: t('flashTitle'), sub: t('flashSub', { lang: langName() }), words: list, graded: false };
  }

  // Sentence exercises for one lesson sentence: build it (word bank), then
  // translate it (listen + type English), then say it out loud. Used by
  // buildLessonSession to put freshly learned words into a sentence STRAIGHT AWAY.
  function addSentenceExercises(seq, s, pool, vocab) {
    const b = itemBank(s, pool, vocab); if (b) seq.push(b);
    const lt = itemListenTrans(s); if (lt) seq.push(lt);
    const sp = itemSpeakSent(s); if (sp) seq.push(sp);
  }

  // ---------- Same-sentence spreading (user request 2026-12) ----------
  // One sentence can show up in several exercise forms (word bank, translate,
  // repeat, cloze, listening MC), all carrying the same `sentKey`. Rebuild the
  // list so other exercises come between them. Sentence items only ever move
  // LATER, so a sentence never jumps ahead of the cards that teach its words.
  function spreadSameSentence(items) {
    let out;
    // Widest spacing that works for the whole list: 3 exercises between, 2, or 1.
    for (let gap = 3, stuck = true; gap > 0 && stuck; gap--) {
      const rest = items.slice();
      out = [];
      stuck = false;
      while (rest.length) {
        const prev = out[out.length - 1];
        const at = rest.findIndex(it => {
          if (it.kind === 'flash' && prev && prev.kind === 'speak') return false; // see flashBeforeSpeak
          if (!it.sentKey) return true;
          if (prev && prev.kind === 'card') return false; // a new word is drilled right away
          return !out.slice(-gap).some(x => x.sentKey === it.sentKey);
        });
        if (at < 0) stuck = true;
        out.push(rest.splice(Math.max(at, 0), 1)[0]);
      }
    }
    items.splice(0, items.length, ...out);
    return items;
  }

  // ---------- session builders ----------
  function buildLessonSession(entry) {
    const { unit, lesson } = entry;
    const unitWords = [];
    for (const l of unit.lessons) if (l.words) unitWords.push(...l.words);
    const pool = unitWords.filter(w => window.WORD_INDEX[w.de]);
    // cumulative taught-word set up to this lesson — gates the word bank and
    // cloze so untaught words can never make an exercise unsolvable
    const vocab = cumulativeVocab(lesson.id);
    let words, sentences;

    if (lesson.review) {
      // review: mix of unit words, prioritize SRS-due ones
      const due = new Set(ST.dueWords());
      const dueInUnit = unitWords.filter(w => due.has(srsKey(w.de)));
      const rest = unitWords.filter(w => !due.has(srsKey(w.de)));
      words = utils.shuffle(dueInUnit.concat(utils.shuffle(rest))).slice(0, 9); // shorter sessions (2026-12)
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
      if (g && i % 3 === 0) seq.push(g); // every 3rd word (was every 2nd — shorter sessions, 2026-12)
      const batch = lesson.review ? 3 : 2;
      if (sentsLeft.length && (i + 1) % batch === 0) addSentenceExercises(seq, sentsLeft.shift(), pool, vocab);
    });
    // any leftover sentence (odd tail) goes at the end
    while (sentsLeft.length) addSentenceExercises(seq, sentsLeft.shift(), pool, vocab);

    // Conjugation drill (2026-12): ONE form drill per lesson from this
    // lesson's verbs — deepens every word card session without inflating the
    // (deliberately shortened) lesson size by more than one item.
    {
      const cands = conjCandidates(words);
      if (cands.length) {
        const it = itemConj(cands[0].w, cands[0].f);
        if (it) seq.push(it);
      }
    }

    // New Duolingo-style exercises (2026-12): a cloze drawn from this lesson's
    // sentences plus a five-card Flashcards stack (Duolingo's Nov-2025
    // active-recall format) later in the session. Shorter sessions (2026-12):
    // the separate sentence-listening MC was dropped — word banks and
    // speak-sentence already exercise each sentence by ear.
    // Cloze prefers sentences NOT already exercised above, so one sentence no
    // longer dominates the lesson in three different forms.
    if (sentences.length) {
      const unitSents = [];
      for (const l of unit.lessons) if (l.sentences) unitSents.push(...l.sentences);
      const usedKeys = new Set();
      for (const it of seq) if (it.sentKey) usedKeys.add(it.sentKey);
      const fresh = utils.shuffle(unitSents.concat(sentences).filter(s =>
        s && s.de && !usedKeys.has(utils.normDe(s.de))));
      // Cloze: fresh sentences first, then everything else, until one yields
      // a blankable content word — early units have chatty short sentences
      // ("¿Y tú?", "Yo también.") with none, and a single random pick would
      // silently skip the exercise there. TWO passes (curriculum gate): pass 1
      // only blanks a word taught by now (solvable from knowledge); pass 2 is
      // the lenient fallback that preserves the every-lesson-has-cloze invariant.
      let cz = null;
      const czOrder = fresh.concat(utils.shuffle(sentences.slice().concat(unitSents)));
      for (const s of czOrder) {
        cz = itemCloze(s, pool, vocab, true);
        if (cz) break;
      }
      if (!cz) {
        for (const s of czOrder) {
          cz = itemCloze(s, pool, vocab, false);
          if (cz) break;
        }
      }
      if (cz) seq.push(cz);
    }
    const fl = itemFlash(words);
    if (fl) seq.splice(Math.min(seq.length, Math.max(3, Math.floor(seq.length * 0.72))), 0, fl);

    // matching exercise lands roughly in the middle of the lesson
    const m = itemMatch(words.length >= 4 ? words : pool);
    if (m) seq.splice(Math.min(seq.length, Math.max(2, Math.floor(seq.length * 0.45))), 0, m);

    // last: keep exercises on the SAME sentence apart
    spreadSameSentence(seq);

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
    // kind: 'due' | 'listen' | 'all' | 'flash' | 'mistakes'
    let words = [];
    let label = '';
    if (kind === 'flash') {
      // Duolingo-style flashcard stacks from learned words (active recall).
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 15);
      label = t('trainFlashTitle');
      const fitems = [];
      for (let i = 0; i < words.length; i += 5) {
        const it = itemFlash(words.slice(i, i + 5)); if (it) fitems.push(it);
      }
      if (!fitems.length) return null;
      return { mode: 'practice', kind: 'flash', label, items: fitems, words };
    }
    if (kind === 'mistakes') {
      // Mistake-bank review (2026-12): drill exactly the words the learner got
      // wrong, most-missed first. A correct answer anywhere graduates them out
      // (ST.noteRight via srsGrade).
      words = wordsByKey(ST.mistakeWords().slice(0, 16));
      label = t('practiceMistakesLabel', { n: words.length });
    } else if (kind === 'due') {
      words = wordsByKey(ST.dueWords().slice(0, 16));
      label = t('practiceDueLabel', { n: words.length });
    } else if (kind === 'listen') {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 12);
      label = t('practiceListenLabel');
    } else {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 14);
      label = t('practiceMixedLabel');
    }
    let pool = words.length ? words : Object.values(window.WORD_INDEX).map(x => x.lesson.words[0]);
    if (kind === 'mistakes') {
      // Distractors come from the learned pool so even a short mistake list
      // still builds full choice/listen exercises (distractors() needs 3).
      // Early on (little learned) top up with lesson-head words from anywhere
      // so a 1-2 word bank doesn't produce an empty session.
      pool = utils.shuffle(words.concat(wordsByKey(ST.learnedWords())));
      if (pool.length < 6) {
        const extra = utils.shuffle(Object.values(window.WORD_INDEX).map(x => x.lesson.words[0]))
          .filter(w => !pool.some(p => p.de === w.de));
        pool = pool.concat(extra);
      }
      pool = pool.slice(0, 24);
    }
    const items = [];
    if (kind === 'listen') {
      words.forEach((w, i) => {
        const it = (i % 3 === 2) ? itemHearType(w) : itemListen(w, pool, i % 3 === 1 ? 'de' : 'en');
        if (it) items.push(it);
      });
      // whole-sentence listening: hear a sentence from the learned units,
      // type its English translation; plus one listen-and-choose MC
      const sAll = sentencesFromWords(words);
      sAll.slice(0, 4).forEach(s => {
        const it = itemListenTrans(s); if (it) items.push(it);
      });
      const lsm = itemListenSent(sAll[0], sAll.slice(1)); if (lsm) items.push(lsm);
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
        // one conjugation drill from the mixed pool (2026-12)
        const cc = conjCandidates(words);
        if (cc.length) { const ci = itemConj(cc[0].w, cc[0].f); if (ci) items.push(ci); }
        // speaking practice: say a couple of words + repeat one full sentence
        utils.shuffle(words).slice(0, 2).forEach(w => {
          const it = itemSpeakWord(w); if (it) items.push(it);
        });
        const sents = sentencesFromWords(words);
        if (sents.length) { const sp = itemSpeakSent(sents[0]); if (sp) items.push(sp); }
        // finish with a flashcard stack: active recall of the mixed words
        const fl = itemFlash(words); if (fl) items.push(fl);
      }
      if (kind === 'due' && items.length < 4) {
        // fallback: nothing due but session requested
        return null;
      }
    }
    if (!items.length) return null;
    spreadSameSentence(items); // no same-sentence exercises back-to-back here either
    return { mode: 'practice', kind, label, items, words };
  }

  // ---------- "Can't listen / can't speak now" ----------
  // Leaves out the exercises that need ears or a voice for a while, in this
  // session and in new ones. Everything else can be done in silence.
  const PAUSE_MS = 15 * 60 * 1000;
  function needOf(item) {
    if (item.kind === 'speak') return 'speak';
    return /^(listen|hearType|listenTrans|listenSent)$/.test(item.kind) ? 'listen' : null;
  }
  const isPaused = need => ((ST.state.paused || {})[need] || 0) > Date.now();
  function dropPaused(items) {
    const left = items.filter(it => !isPaused(needOf(it)));
    // the dropped ones may have kept exercises on the same sentence apart
    return left.length < items.length ? flashBeforeSpeak(spreadSameSentence(left)) : items;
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
      // Choosing listening practice means listening is possible again.
      if (session.kind === 'listen' && isPaused('listen')) { delete ST.state.paused.listen; ST.save(); }
      session.items = flashBeforeSpeak(dropPaused(session.items));
      mountKbdKeeper(this.container);
      this.render();
    },

    // The learner can't listen or speak right now: no mistake, just move on.
    pause(need) {
      const rt = this.current, items = rt.session.items;
      ST.state.paused = Object.assign({}, ST.state.paused, { [need]: Date.now() + PAUSE_MS });
      ST.save();
      this.stopSpeaking();
      SCR.toast(t(need === 'listen' ? 'pausedListen' : 'pausedSpeak'));
      rt.session.items = items.slice(0, rt.idx).concat(dropPaused(items.slice(rt.idx)));
      if (rt.idx < rt.session.items.length) this.render();
      else if (rt.answered) this.finish();
      else { this.abort(); SCR.show('learn'); } // nothing done, nothing to celebrate
    },

    abort() { releaseMic(); disarmKbdGuard(); const rt = this.current; if (rt) { if (rt.autoNext) clearTimeout(rt.autoNext); if (rt.flashCleanup) rt.flashCleanup(); } this.current = null; this.stopSpeaking(); },
    stopSpeaking() { TTS.stop(); },

    progress() {
      const rt = this.current; if (!rt) return 0;
      const total = rt.session.items.length;
      return total ? Math.round(100 * rt.idx / total) : 0;
    },

    render() {
      const rt = this.current;
      // Leaving the previous item: cancel any pending auto-continue and tear
      // down the flashcard keyboard-stable layout if it was active.
      if (rt.autoNext) { clearTimeout(rt.autoNext); rt.autoNext = null; }
      if (rt.flashCleanup) { rt.flashCleanup(); rt.flashCleanup = null; }
      releaseMic(); // any capture left over from the previous item is released
      disarmKbdGuard(); // the keyboard guard dies with the item it guarded
      const s = rt.session;
      const item = s.items[rt.idx];
      const c = this.container;
      c.innerHTML = '';
      window.__dlCurrent = null;

      // header
      const head = document.createElement('div');
      head.className = 'play-head';
      head.innerHTML =
        '<button class="icon-btn" id="play-quit" aria-label="Quit">✕</button>' +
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
      else if (item.kind === 'cloze') this.renderCloze(body, item, next);
      else if (item.kind === 'listenSent') this.renderListen(body, item, next); // same choice UI, sentence options
      else if (item.kind === 'flash') this.renderFlash(body, item, next);

      const need = needOf(item);
      if (need) {
        const cant = document.createElement('button');
        cant.className = 'btn btn-ghost';
        cant.id = 'cant';
        cant.style.marginTop = '18px';
        cant.textContent = t(need === 'listen' ? 'btnCantListen' : 'btnCantSpeak');
        cant.onclick = () => { if (!body.dataset.locked) self.pause(need); }; // locked: already answered
        body.appendChild(cant);
      }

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
          if (rt2 && rt2.session === s && s.items[rt2.idx] === item && !liveRec) AudioSession.after(() => TTS.speak(autoText));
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
      else {
        rt.mistakes++;
        this.bankNote(rt, wordKey); // remember for the results-screen note
      }

      if (wordKey && rt.handlers.onGrade) rt.handlers.onGrade(wordKey, ok);

      if (!ok) kbdKeeper.blur(); // the keyboard would cover Continue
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
        if (opts.revealed) {
          html += '<p class="fb-note">' + esc(t('fbRevealed')) + '</p>';
        }
        if (opts.heard) {
          html += '<p class="fb-note">' + esc(t('fbHeard', { u: opts.heard })) + '</p>';
        }
      }
      html += '<button class="btn ' + (ok ? 'btn-green' : 'btn-red') + ' fb-continue">' + esc(t('btnContinue')) + '</button>';
      fb.innerHTML = html;
      const btn = $('.fb-continue', fb);
      btn.onclick = () => {
        if (rt.autoNext) { clearTimeout(rt.autoNext); rt.autoNext = null; }
        fb.className = 'fb';
        if (rt.stopAfterFeedback) { rt.stopAfterFeedback = false; this.finish(); }
        else rt.next();
      };
      // Auto-advance 1 s after a CORRECT answer so clean runs keep their
      // tempo without a tap per question (user request 2026-12). Wrong
      // answers always wait for the learner (they need to read the fix);
      // tapping Continue manually cancels the timer.
      if (ok) {
        rt.autoNext = setTimeout(() => {
          rt.autoNext = null;
          if (fb.classList.contains('show') && this.current === rt && !rt.finished) btn.click();
        }, 1000);
      }
      const fbSpeak = item.feedbackSpeak || item.answer;
      if (!ok && fbSpeak) setTimeout(() => TTS.speak(String(fbSpeak)), 350);
    },

    // Mistake-bank note for the results screen (2026-12): words missed in THIS
    // session, so the summary can tell the learner they were saved for review.
    // The bank itself is fed centrally by ST.srsGrade; this only tracks what
    // crossed this session's desk.
    bankNote(rt, key) {
      if (!rt || !key) return;
      (rt.bankMissed || (rt.bankMissed = {}))[key] = 1;
    },

    finish() {
      const rt = this.current;
      if (!rt || rt.finished) return;
      rt.finished = true;
      if (rt.autoNext) { clearTimeout(rt.autoNext); rt.autoNext = null; }
      if (rt.flashCleanup) { rt.flashCleanup(); rt.flashCleanup = null; }
      disarmKbdGuard();
      const gradedTotal = rt.answered;
      // Words missed here that are STILL waiting in the mistake bank (a later
      // right answer in this same session graduates them back out).
      let bankSaved = 0;
      if (rt.bankMissed && ST.state.mistakes) {
        for (const k in rt.bankMissed) if (ST.state.mistakes[k]) bankSaved++;
      }
      const summary = {
        mode: rt.session.mode, kind: rt.session.kind, lessonId: rt.session.lessonId,
        correct: rt.correct, mistakes: rt.mistakes, answered: gradedTotal,
        acc: gradedTotal ? Math.round(100 * rt.correct / gradedTotal) : 100,
        durS: Math.round((Date.now() - rt.startTs) / 1000),
        bankSaved: bankSaved
      };
      this.current = null;
      window.__dlCurrent = null;
      this.stopSpeaking();
      if (rt.handlers.onFinish) rt.handlers.onFinish(summary);
    },

    // ----- renderers -----
    promptHtml(item, withSpeak) {
      let h = '<div class="q">' + esc(item.prompt) + '</div>';
      if (withSpeak && item.speak) h += CAST.badge(item.speak);
      if (item.sub) h += '<div class="q-sub">' + esc(item.sub) + '</div>';
      if (withSpeak && item.speak) {
        // 🔊 replays the stimulus, 🐢 plays it back slower (65% rate).
        h += '<div class="speak-row">' +
          '<button class="speak-btn" id="q-speak" aria-label="Play">🔊</button>' +
          '<button class="speak-btn speak-slow" id="q-slow" aria-label="Play slowly">🐢</button>' +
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
      // Verb cards get a "show forms" expander (2026-12): the full present
      // paradigm, every form tappable for its own audio clip. Noun cards
      // (art) and verbs the engine declines are skipped silently.
      const conj = (!w.art && window.CONJ) ? CONJ.forms((window.DATA && DATA.lang) || 'de', w.de) : null;
      body.innerHTML =
        '<div class="card-big">' +
        '<div class="card-emoji">' + (w.art ? articleEmoji(w.art) : '💬') + '</div>' +
        '<div class="card-word">' + (w.art ? '<span class="card-art">' + w.art + '</span> ' : '') + esc(w.de) + '</div>' +
        '<div class="card-en">' + esc(w.en) + '</div>' +
        '<button class="speak-btn card-speak" id="q-speak">🔊</button>' +
        '</div>' +
        (conj ?
          '<button class="btn btn-ghost conj-toggle" id="conj-toggle">🔤 ' + esc(t('conjFormsBtn')) + '</button>' +
          '<div class="conj-table" id="conj-table" hidden></div>' : '') +
        '<button class="btn btn-green card-next" style="margin-top:34px">' + esc(t('cardUnderstood')) + '</button>';
      $('#q-speak', body).onclick = () => TTS.speak(wordLabel(w));
      if (conj) {
        $('#conj-toggle', body).onclick = () => {
          SFX.play('tap');
          const tb = $('#conj-table', body);
          if (!tb.hidden) { tb.hidden = true; return; }
          tb.innerHTML = conj.rows.map(r =>
            '<div class="conj-row"><span class="conj-p">' + esc(r.p) + '</span>' +
            '<button class="conj-f" data-f="' + esc(r.f) + '">' + esc(r.f) + ' 🔊</button></div>').join('');
          tb.hidden = false;
          $all('.conj-f', tb).forEach(b => { b.onclick = () => TTS.speak(b.dataset.f); });
        };
      }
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
      // Every typing exercise opens with its field focused; the guard re-focuses
      // it on the next touch so the soft keyboard comes up even when this render
      // happened outside a user gesture (timer auto-continue, iOS webview rules).
      focusTyping(input);
      armKeyboardGuard(this.container, () => $('#ans', body));
      $all('.umlaut', body).forEach(b => {
        b.onclick = () => {
          SFX.play('tap');
          const ch = b.dataset.ch;
          if (ch === '⌫') input.value = input.value.slice(0, -1);
          else input.value += ch;
          input.focus({ preventScroll: true });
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
          input.focus({ preventScroll: true });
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
          input.focus({ preventScroll: true });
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
          CAST.badge(item.speak) +
          '<div class="speak-target">' + esc(item.answer) + '</div>' +
          '<div class="speak-row">' +
          '<button class="speak-btn" id="q-speak" aria-label="Play">🔊</button>' +
          '<button class="speak-btn speak-slow" id="q-slow" aria-label="Play slowly">🐢</button>' +
          '</div>';
      } else {
        h += this.promptHtml(item, false); // no 🔊 here: the clip would give away the answer
      }
      h += '<div class="speak-zone">' +
        '<button class="mic-btn" id="mic" aria-label="Speak">🎤</button>' +
        '<div class="mic-status" id="micStatus">' + esc(t('micTap')) + '</div>' +
        '<div class="mic-heard" id="micHeard"></div>' +
        '</div>' +
        '<div class="retry-box" id="retry" hidden></div>';
      body.innerHTML = h;

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const micBtn = $('#mic', body), statusEl = $('#micStatus', body),
        heardEl = $('#micHeard', body), retryBox = $('#retry', body);
      if (repeat) {
        // No playback while the mic is listening: it would lock iOS in call mode.
        const say = rate => { if (!stopFn) AudioSession.after(() => TTS.speak(item.speak, null, rate)); };
        $('#q-speak', body).onclick = () => say();
        $('#q-slow', body).onclick = () => say(0.65);
      }

      let finished = false, tries = 0, noCatch = 0, rec = null, wdTimer = null, micErr = 'silent';
      // While a recording is live, stopFn points at "tap the mic again = stop
      // & grade NOW" (user request 2026-12: the mic button itself replaces
      // the old separate Done button). Null whenever no capture is running.
      let stopFn = null;
      const stopWatchdog = () => { if (wdTimer) { clearInterval(wdTimer); wdTimer = null; } };

      const unlockMic = () => {
        finished = true;
        stopFn = null;
        stopWatchdog();
        try { if (rec) rec.stop(); } catch (e) { /* release the mic */ }
        body.dataset.locked = '1';
        micBtn.classList.remove('recording');
        micBtn.disabled = true;
      };
      const finishOk = opts => { unlockMic(); AudioSession.after(() => self.grade(true, item.wordKey || null, opts || {})); };
      const finishBad = heard => { unlockMic(); AudioSession.after(() => self.grade(false, item.wordKey || null, { heard: heard })); };

      const selfFallback = () => {
        if (finished) return;
        finished = true;
        stopFn = null;
        stopWatchdog();
        micBtn.classList.remove('recording');
        micBtn.disabled = true;
        statusEl.textContent = '';
        retryBox.innerHTML = '<div class="retry-hint">' + esc(t('speakNoMic')) + ' <small>[' + esc(micErr + ', ' + ((navigator.userAgent.match(/(?:OS |Version\/)[\d_.]+/g) || []).join(' '))) + ']</small></div>' +
          '<button class="btn btn-green" id="selfgrade" style="margin-top:10px;width:100%">' + esc(t('btnSelfGrade')) + '</button>';
        retryBox.hidden = false;
        $('#selfgrade', retryBox).onclick = () => {
          if (body.dataset.locked) return;
          body.dataset.locked = '1';
          setTimeout(() => self.grade(true, item.wordKey || null, { self: true }), 250);
        };
      };

      const gradeSpoken = txt => {
        if (finished || !body.isConnected) return; // skipped while the mic was live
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
          AudioSession.after(() => SFX.play('near'));
          statusEl.textContent = t('micNoCatch');
          const nm = utils.wordNear(variants[0].split(/\s+/), target.split(' '));
          if (nm) { retryBox.innerHTML = self.nearHintHtml(nm, variants[0].split(/\s+/)); retryBox.hidden = false; }
          return;
        }
        finishBad(trimmed);
      };

      const startRec = () => {
        if (finished || body.dataset.locked) return;
        if (!SR) { micErr = 'unsupported'; selfFallback(); return; }
        TTS.stop(); // never listen while a clip is still playing
        stopWatchdog();
        try { if (rec) rec.abort(); } catch (e) { /* ignore */ }
        heardEl.textContent = '';
        heardEl.classList.remove('heard-ok');
        retryBox.hidden = true;
        statusEl.textContent = t('micListening');
        micBtn.classList.add('recording');
        let finalTxt = '', interimTxt = '', gradedOnce = false;
        let lastTs = Date.now();
        const t0 = Date.now();
        let recObj;
        try { recObj = new SR(); } catch (e) { micBtn.classList.remove('recording'); releaseMic(); selfFallback(); return; }
        rec = recObj;
        liveRec = recObj; // EX.render/abort release this if the item goes away mid-capture
        AudioSession.enter(recObj);
        recObj.lang = (window.DATA && DATA.speechLang) || 'de-DE';
        recObj.interimResults = true;
        recObj.maxAlternatives = 1;
        recObj.continuous = false;
        recObj.onresult = ev => {
          let interim = '';
          let gotFinal = false;
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (r.isFinal) { finalTxt += r[0].transcript + ' '; gotFinal = true; }
            else interim += r[0].transcript;
          }
          interimTxt = interim;
          heardEl.textContent = (finalTxt + interim).trim();
          lastTs = Date.now();
          // Grade the moment a FINAL result lands — do not wait for the
          // browser's end-of-speech timeout (user: "quicker speech
          // recognition finish"). The mic stops itself; onend stays a no-op.
          if (gotFinal && !gradedOnce && !finished) {
            gradedOnce = true;
            stopFn = null;
            stopWatchdog();
            try { recObj.stop(); } catch (e) { /* ignore */ }
            gradeSpoken((finalTxt + ' ' + interim).trim());
          }
        };
        recObj.onerror = ev => {
          if (ev && ev.error) micErr = ev.error;
          micBtn.classList.remove('recording');
          stopFn = null;
          liveRec = null;
          AudioSession.exit();
          stopWatchdog();
          if (ev && (ev.error === 'not-allowed' || ev.error === 'service-not-allowed')) selfFallback();
        };
        recObj.onend = () => {
          micBtn.classList.remove('recording');
          stopFn = null;
          liveRec = null;
          AudioSession.exit();
          stopWatchdog();
          if (finished || gradedOnce) return;
          const txt = (finalTxt || interimTxt || heardEl.textContent || '').trim();
          if (!txt) {
            noCatch++;
            if (noCatch >= 2) selfFallback();
            else statusEl.textContent = t('micNoCatch');
            return;
          }
          gradedOnce = true;
          gradeSpoken(txt);
        };
        // Watchdog: recognition engines can sit on "Listening…" for seconds
        // after speech ends — or never emit a final result at all. The moment
        // things go quiet with text in hand, grade NOW from what was heard
        // (user: "accept the answer immediately"); silent recordings cap at 7 s.
        wdTimer = setInterval(() => {
          if (finished) { stopWatchdog(); return; }
          const silent = Date.now() - lastTs;
          const hasText = !!(finalTxt || interimTxt);
          if (hasText && silent > 900) {
            stopWatchdog();
            if (!gradedOnce && !finished) {
              gradedOnce = true;
              stopFn = null;
              try { recObj.stop(); } catch (e) { /* ignore */ }
              gradeSpoken((finalTxt + ' ' + interimTxt).trim());
            }
          } else if (!hasText && Date.now() - t0 > 7000) {
            stopWatchdog();
            try { recObj.stop(); } catch (e) { /* ignore */ }
          }
        }, 200);
        try { recObj.start(); } catch (e) { micErr = e.name; micBtn.classList.remove('recording'); releaseMic(); selfFallback(); }
        // Tap-the-mic-again = stop & grade immediately with what was heard.
        // Empty input is left to onend's "didn't catch" path (single count).
        stopFn = () => {
          if (finished || body.dataset.locked) return;
          stopFn = null;
          stopWatchdog();
          try { recObj.stop(); } catch (e) { /* ignore */ }
          const txt = (finalTxt + ' ' + interimTxt).trim();
          if (!txt) return; // onend reports "nothing heard" and owns the retry count
          gradedOnce = true;
          gradeSpoken(txt);
        };
      };

      // The mic button is the whole control set (user request 2026-12): tap
      // to start listening, tap again to stop & grade — no separate Done
      // button anymore.
      micBtn.onclick = () => { if (stopFn) stopFn(); else startRec(); };
    },

    // ----- Cloze "Complete the sentence" (Duolingo fill-in-the-blank) -----
    // Target sentence with one word blanked; pick the missing word from four
    // target-language options. Silent at open; the blank fills in on answer
    // and feedback speaks the full sentence.
    renderCloze(body, item, next) {
      const self = this;
      const partsHtml = item.parts.map((p, i) =>
        i === item.at ? '<span class="cloze-blank" id="clozeBlank">______</span>' : esc(p)
      ).join(' ');
      // Accepted answers: the sentence's word PLUS any curated alternatives
      // that also complete it (user request 2026-12: "if multiple options are
      // possible, both should be accepted, not just one"). normEq comparison
      // keeps case/punctuation/umlaut-spelling tolerance.
      const accList = [item.answer].concat(item.alts || []);
      const accepted = v => accList.some(a => utils.normEq(v, a));
      body.innerHTML =
        '<div class="q">' + esc(item.prompt) + '</div>' +
        (item.sub ? '<div class="q-sub">' + esc(item.sub) + '</div>' : '') +
        '<div class="cloze-sentence">' + partsHtml + '</div>' +
        '<div class="choices">' + item.options.map(o =>
          '<button class="choice" data-v="' + esc(o) + '">' + esc(o) + '</button>').join('') + '</div>';
      $all('.choice', body).forEach(btn => {
        btn.onclick = () => {
          if (body.dataset.locked) return;
          SFX.play('tap');
          body.dataset.locked = '1';
          const v = btn.dataset.v;
          const ok = accepted(v);
          const blank = $('#clozeBlank', body);
          // The blank fills with the learner's OWN word when accepted (an alt
          // completes the sentence just as validly); a wrong pick shows the
          // sentence's real word.
          if (blank) { blank.textContent = ok ? v : item.answer; blank.classList.add(ok ? 'ok' : 'bad'); }
          $all('.choice', body).forEach(b => {
            if (accepted(b.dataset.v)) b.classList.add('ok'); // every valid completion lights up green
            else if (b === btn && !ok) b.classList.add('bad');
            b.disabled = true;
          });
          setTimeout(() => self.grade(ok, item.wordKey || null), 400);
        };
      });
    },

    // ----- Flashcards (Duolingo's Nov-2025 active-recall stack) -----
    // Five cards show the English word; the learner SAYS or TYPES the target
    // translation. Correct -> the card clears. Wrong -> it flips to reveal +
    // speak the answer, then goes to the back of the stack (one more attempt).
    // Three correct answers end the stack with a summary. Each word grades its
    // own SRS card (first-try recall = true; still wrong after the second
    // attempt = false). The item itself is ungraded practice.
    renderFlash(body, item, next) {
      const self = this;
      const rt = this.current;
      // Keyboard-stable screen (user complaints 2026-12: "opening the keyboard
      // moves the screen, twice" → bottom-pinned cluster; then "bring the block
      // with text field and microphone button to the top, so that it does not
      // move at all when keyboard is opened"). The flash item renders into a
      // FIXED, non-scrolling flex column (.play.flash-mode) with the
      // mic/status/input cluster TOP-anchored right under the prompt: the iOS
      // keyboard only covers the bottom, and top-anchored content cannot shift
      // when visualViewport shrinks — unlike a bottom-pinned row, which rode
      // the shrinking viewport upward. The card zone takes the remaining space.
      // On webviews that OVERLAY the keyboard instead of resizing (iOS),
      // visualViewport reports the real visible height — keep the box glued to
      // it while the item is alive.
      self.container.classList.add('flash-mode');
      const aliveFlash = () => self.current === rt && rt.session.items[rt.idx] === item;
      const vv = window.visualViewport;
      const fitBox = () => {
        if (!aliveFlash()) return; // flashCleanup removes the listeners
        if (vv && vv.height) self.container.style.height = vv.height + 'px';
      };
      rt.flashCleanup = () => {
        if (vv) { vv.removeEventListener('resize', fitBox); vv.removeEventListener('scroll', fitBox); }
        self.container.classList.remove('flash-mode');
        self.container.style.height = '';
      };
      if (vv) { vv.addEventListener('resize', fitBox); vv.addEventListener('scroll', fitBox); }
      fitBox();
      const stack = item.words.map(w => ({ w: w, tries: 0 }));
      const total = stack.length;
      let cleared = 0, locked = false, rec = null, flashWd = null;
      // Tap-the-mic-again = stop & grade (replaces the old Done button,
      // user request 2026-12). Set while a recording is live, else null.
      let flashStop = null;

      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      // Prompt → controls cluster → progress → card zone. The cluster is built
      // ONCE and persists across the cards of this item (showCard only resets
      // it), so nothing below the keyboard line ever re-renders or shifts.
      body.innerHTML =
        '<div class="q">' + esc(item.prompt) + '</div>' +
        '<div class="q-sub">' + esc(item.sub || '') + '</div>' +
        '<div class="flash-controls" id="flashControls">' +
        (SR ? '<div class="speak-row"><button class="mic-btn" id="flashMic" aria-label="Speak">\uD83C\uDFA4</button></div>' : '') +
        '<div class="mic-status" id="flashStatus">' + esc(SR ? t('flashSay') : t('flashTypeOnly')) + '</div>' +
        '<div class="flash-type-row">' +
        '<input class="ainput" id="flashInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="' + esc(t('phWrite', { lang: langName() })) + '">' +
        '<button class="btn btn-green btn-small" id="flashCheck">' + esc(t('btnCheck')) + '</button>' +
        '</div></div>' +
        '<div class="flash-progress" id="flashProg"></div>' +
        '<div class="flash-zone" id="flashZone"></div>';
      const zone = $('#flashZone', body), prog = $('#flashProg', body);
      const ctl = $('#flashControls', body);
      const input = $('#flashInput', body);
      const statusEl = $('#flashStatus', body);

      const alive = () => self.current === rt && rt.session.items[rt.idx] === item;
      const stopFlashWatchdog = () => { if (flashWd) { clearInterval(flashWd); flashWd = null; } };
      const stopRec = () => {
        stopFlashWatchdog();
        flashStop = null;
        liveRec = null;
        AudioSession.exit();
        try { if (rec) rec.abort(); } catch (e) { /* ignore */ }
        rec = null;
      };

      const drawProg = () => {
        prog.textContent = stack.length + (stack.length === 1 ? ' card left' : ' cards left') + '  ·  ' + cleared + '/3 \u2713';
      };

      const finishStack = () => {
        stopRec();
        locked = true;
        // Summary screen: fold the controls away (also drops focus, closing an
        // open keyboard) so only the celebration + Continue remain.
        ctl.style.display = 'none';
        try { input.blur(); } catch (e) { /* ignore */ }
        zone.innerHTML =
          '<div class="flash-summary">' +
          '<div class="card-emoji">\uD83C\uDCCF</div>' +
          '<h3 style="margin:10px 0 4px">' + esc(praise()) + '</h3>' +
          '<p>' + esc(t('flashSummary', { n: cleared, m: total })) + '</p>' +
          '<button class="btn btn-green" id="flashNext" style="margin-top:16px;width:100%">' + esc(t('btnContinue')) + '</button>' +
          '</div>';
        $('#flashNext', zone).onclick = () => { if (alive()) next(); };
      };

      const answerFlash = txt => {
        if (locked || !stack.length) return;
        locked = true;
        stopRec();
        const card = stack[0];
        const w = card.w;
        const label = wordLabel(w);
        const trimmed = String(txt).trim();
        const variants = [];
        for (const v of [trimmed, stripLeadingArticle(trimmed)]) if (v && variants.indexOf(v) < 0) variants.push(v);
        let ok = false;
        for (const v of variants) {
          if (utils.normEq(v, label) || utils.normEq(v, w.de)) { ok = true; break; }
        }
        if (!ok) for (const v of variants) {
          if (utils.stripAccents(v) === utils.stripAccents(label) || utils.stripAccents(v) === utils.stripAccents(w.de)) { ok = true; break; }
        }
        if (!ok) for (const v of variants) {
          if (utils.typoInfo(v, label).typo || utils.typoInfo(v, w.de).typo) { ok = true; break; }
        }
        const cardEl = $('#flashCard', body);
        AudioSession.after(() => SFX.play(ok ? 'correct' : 'wrong'));
        haptic(ok);
        if (ok) {
          // First-try recall strengthens the SRS card (a requeued win stays neutral).
          if (card.tries === 0 && rt.handlers.onGrade) rt.handlers.onGrade(srsKey(w.de), true);
          cleared++;
          if (cardEl) cardEl.classList.add('flash-ok');
          stack.shift();
          setTimeout(() => { if (alive()) showCard(); }, 450);
        } else {
          // Flip: reveal the answer, speak it (target language only), and send
          // the card to the back of the stack — or retire it after 2 misses.
          const front = $('#flashFront', body), back = $('#flashBack', body);
          if (front) front.hidden = true;
          if (back) {
            back.hidden = false;
            back.innerHTML = '<div class="flash-de">' + esc(label) + '</div>' +
              '<button class="speak-btn" id="flashReplay" aria-label="Play">\uD83D\uDD0A</button>';
            const rp = $('#flashReplay', body);
            if (rp) rp.onclick = () => TTS.speak(label);
          }
          if (cardEl) cardEl.classList.add('flash-bad');
          const statusEl = $('#flashStatus', body);
          if (statusEl) statusEl.textContent = t('flashMissed');
          setTimeout(() => AudioSession.after(() => { if (alive()) TTS.speak(label); }), 400);
          if (card.tries >= 1) {
            if (rt.handlers.onGrade) rt.handlers.onGrade(srsKey(w.de), false);
            self.bankNote(rt, srsKey(w.de)); // count toward the results-screen note
            stack.shift();
          } else {
            card.tries = 1;
            stack.push(stack.shift());
          }
          setTimeout(() => { if (alive()) showCard(); }, 1900);
        }
      };

      const startRec = () => {
        if (locked || !alive() || !SR) return;
        TTS.stop(); // never listen while a clip is still playing
        stopFlashWatchdog();
        try { if (rec) rec.abort(); } catch (e) { /* ignore */ }
        const statusEl = $('#flashStatus', body);
        let finalTxt = '', interimTxt = '', noCatch = 0, ro, gradedOnce = false;
        let lastTs = Date.now();
        const t0 = Date.now();
        try { ro = new SR(); } catch (e) { return; }
        rec = ro;
        liveRec = ro; // released by stopRec / EX.render / EX.abort
        AudioSession.enter(ro);
        ro.lang = (window.DATA && DATA.speechLang) || 'de-DE';
        ro.interimResults = true;
        ro.maxAlternatives = 1;
        ro.continuous = false;
        const finishWith = txt => {
          if (gradedOnce || locked || !alive()) return;
          gradedOnce = true;
          flashStop = null;
          stopFlashWatchdog();
          try { ro.stop(); } catch (e) { /* ignore */ }
          answerFlash(txt);
        };
        ro.onresult = ev => {
          let interim = '';
          let gotFinal = false;
          for (let i = ev.resultIndex; i < ev.results.length; i++) {
            const r = ev.results[i];
            if (r.isFinal) { finalTxt += r[0].transcript + ' '; gotFinal = true; }
            else interim += r[0].transcript;
          }
          interimTxt = interim;
          lastTs = Date.now();
          if (statusEl) statusEl.textContent = (finalTxt + interim).trim() || t('micListening');
          // grade finals immediately — no waiting for end-of-speech detection
          if (gotFinal) finishWith((finalTxt + ' ' + interim).trim());
        };
        ro.onerror = ev => {
          flashStop = null;
          liveRec = null;
          AudioSession.exit();
          stopFlashWatchdog();
          if (statusEl && ev && (ev.error === 'not-allowed' || ev.error === 'service-not-allowed')) statusEl.textContent = t('speakNoMic');
        };
        ro.onend = () => {
          flashStop = null;
          liveRec = null;
          AudioSession.exit();
          stopFlashWatchdog();
          if (locked || !alive() || gradedOnce) return;
          const txt = (finalTxt || interimTxt).trim();
          if (!txt) {
            noCatch++;
            if (statusEl) statusEl.textContent = noCatch >= 2 ? t('speakNoMic') : t('micNoCatch');
            return;
          }
          finishWith(txt);
        };
        // watchdog: the moment speech goes quiet with text in hand, grade the
        // card NOW instead of waiting for the engine's end-of-speech timeout
        // (user: "accept the answer immediately"); silent recordings cap at 7 s
        flashWd = setInterval(() => {
          if (locked || !alive()) { stopFlashWatchdog(); return; }
          const silent = Date.now() - lastTs;
          const hasText = !!(finalTxt || interimTxt);
          if (hasText && silent > 900) {
            stopFlashWatchdog();
            finishWith((finalTxt + ' ' + interimTxt).trim());
          } else if (!hasText && Date.now() - t0 > 7000) {
            stopFlashWatchdog();
            try { ro.stop(); } catch (e) { /* ignore */ }
          }
        }, 200);
        try { ro.start(); } catch (e) { /* ignore */ }
        // Tap-the-mic-again = stop & grade with what was heard so far. Empty
        // input is left to onend's "didn't catch" path (single no-catch count).
        flashStop = () => {
          if (locked || !alive()) return;
          flashStop = null;
          stopFlashWatchdog();
          const txt = (finalTxt + ' ' + interimTxt).trim();
          try { ro.stop(); } catch (e) { /* ignore */ }
          if (!txt) return; // onend reports "nothing heard"
          finishWith(txt);
        };
      };

      const showCard = () => {
        if (!alive()) return;
        if (cleared >= 3 || !stack.length) { finishStack(); return; }
        stopRec();
        locked = false;
        const w = stack[0].w;
        zone.innerHTML =
          '<div class="flash-card" id="flashCard">' +
          '<div class="flash-front" id="flashFront"><div class="flash-en">' + esc(w.en) + '</div></div>' +
          '<div class="flash-back" id="flashBack" hidden></div>' +
          '</div>';
        // Reset the persistent TOP controls for the next card (they live
        // outside #flashZone now, so only their contents change).
        input.value = '';
        statusEl.textContent = SR ? t('flashSay') : t('flashTypeOnly');
        drawProg();
        // Every new card re-focuses the field; the item-level guard (armed
        // below) re-opens the keyboard on the next touch if the webview
        // refused the programmatic focus.
        focusTyping(input);
      };

      // Top controls are wired ONCE for the whole item — they persist across
      // cards (layout note at the top of renderFlash).
      const submit = () => {
        const v = input.value.trim();
        if (v && !locked) answerFlash(v);
      };
      $('#flashCheck', body).onclick = submit;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
      const micBtn = $('#flashMic', body);
      // tap = start; tap again while listening = stop & grade immediately
      if (micBtn) micBtn.onclick = () => { if (flashStop) flashStop(); else startRec(); };

      // Keyboard guard for the whole stack: after every card the field is
      // re-focused, and if the webview kept the keyboard closed (focus from a
      // timer isn't a user gesture on iOS), the next touch away from the
      // controls re-focuses inside the gesture and raises it. finishStack's
      // summary hides the cluster, and the guard's visibility check then
      // stands down until Continue starts the next item.
      armKeyboardGuard(this.container, () => input);

      showCard();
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
              // Mistake bank (2026-12): a correct pairing graduates the word
              // out of the bank (bank-only — match never touches SRS itself).
              if (pair.key && ST.state.mistakes && ST.state.mistakes[pair.key]) {
                ST.noteRight(pair.key);
                ST.save();
              }
              // Loud, satisfying "pop-chime" the moment a pair locks in
              // (user 2026-12: match sounds were barely audible).
              SFX.play('pair');
              if (matched === item.pairs.length) {
                body.dataset.locked = '1';
                if (!wrongOnce) { /* clean match: count as correct, no penalty */ }
                setTimeout(() => { self.grade(true, null); }, 350);
              }
            } else {
              cell.classList.add('bad'); selDe.classList.add('bad');
              const a = selDe, b = cell;
              const badDeVal = a.dataset.val; // capture before clearing selDe
              wrongOnce = true;
              setTimeout(() => { a.classList.remove('bad', 'sel'); b.classList.remove('bad'); }, 450);
              selDe = null;
              self.mistakes++;
              // Mistake bank (2026-12): remember the word behind the wrongly
              // picked German cell so it shows up for review later.
              const badPair = item.pairs.find(p => p.de === badDeVal);
              if (badPair && badPair.key) {
                ST.noteWrong(badPair.key);
                ST.save();
                self.bankNote(self.current, badPair.key);
              }
              if (self.current && self.current.handlers.onMatchWrong) self.current.handlers.onMatchWrong();
              // Soft surprised "oh?!" — gentle, distinct from the full wrong
              // answer sound (user 2026-12).
              SFX.play('oops');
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
        '<button class="btn btn-green" id="check" style="margin-top:16px">' + esc(t('btnCheck')) + '</button>' +
        '<button class="btn btn-ghost btn-small" id="dontKnow" style="margin-top:10px">' + esc(t('bankDontKnow')) + '</button>';
      const bang = $('#bang', body);
      const retryBox = $('#retry', body);
      const chosen = [];
      let tries = 0;
      // Set once `check` exists: fires the auto-accept below whenever the
      // placed arrangement changes (tile tap or drag-reorder).
      let autoHook = null;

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
          // Re-inserting restarts the wiggle animation, so only on a new slot.
          const nextTile = sibs[idx] || null;
          if (t.nextSibling !== nextTile) bang.insertBefore(t, nextTile);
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
          if (autoHook) autoHook(); // drag may have completed the sentence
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
          if (autoHook) autoHook(); // first-try correct spelling accepts instantly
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
      // Auto-accept (user request 2026-12): when the placed tiles spell the
      // sentence EXACTLY, grade immediately — no Check press needed. Covers
      // the first-try case and drag-to-fix alike; check() still applies its
      // usual retryFixed note when a hint came before.
      autoHook = () => {
        if (body.dataset.locked || !chosen.length) return;
        const val = chosen.map(x => x.textContent).join(' ');
        if (val && utils.normEq(val, item.answer)) check();
      };
      // Escape hatch (user request 2026-12): never get stuck waiting for the
      // "right" words. Shows the correct sentence in the answer row, then
      // grades as a miss so the feedback panel teaches it and Continue moves on.
      $('#dontKnow', body).onclick = () => {
        if (body.dataset.locked) return;
        body.dataset.locked = '1';
        clearHints();
        const bangEl = $('#bang', body);
        bangEl.innerHTML = '';
        String(item.answer).split(' ').forEach(w => {
          const d = document.createElement('span');
          d.className = 'tile placed revealed';
          d.textContent = w;
          bangEl.appendChild(d);
        });
        chosen.length = 0;
        setTimeout(() => self.grade(false, null, { revealed: true }), 250);
      };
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
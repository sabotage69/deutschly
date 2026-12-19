// Deutschly exercises: session building + rendering + grading.
(function () {
  'use strict';

  const PRAISE = ['Sehr gut! 🎉', 'Richtig! 👍', 'Exzellent! ✨', 'Genau! 🎯', 'Starke Arbeit! 💪', 'Perfekt! 🌟'];
  const FIX = ['Richtig ist:', 'Fast! Richtig ist:', 'Die Lösung:'];

  function wordLabel(w) { return (w.art ? w.art + ' ' : '') + w.de; }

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
  function itemChoiceEnDe(w, pool) {
    const ds = distractors(w, pool, 3, 'de');
    if (ds.length < 3) return null;
    const options = utils.shuffle([w.de].concat(ds.map(x => x.de)));
    return { kind: 'choice', prompt: w.en, sub: 'Wähle die deutsche Übersetzung', answer: w.de, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), wordKey: w.de, graded: true };
  }
  function itemChoiceDeEn(w, pool) {
    const es = distractors(w, pool, 3, 'en');
    if (es.length < 3) return null;
    const options = utils.shuffle([w.en].concat(es.map(x => x.en)));
    return { kind: 'choice', prompt: wordLabel(w), sub: 'Was bedeutet das?', answer: w.en, options, speak: wordLabel(w), feedbackSpeak: w.en, wordKey: w.de, graded: true };
  }
  function itemListen(w, pool, mode) {
    // mode 'en': hear German -> pick English. mode 'de': hear German -> pick German (dictation-like).
    if (mode === 'de') {
      const ds = distractors(w, pool, 3, 'de');
      if (ds.length < 3) return null;
      const options = utils.shuffle([w.de].concat(ds.map(x => x.de)));
      return { kind: 'listen', prompt: 'Was hörst du?', sub: 'Hör zu und wähle', answer: w.de, options, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: w.de, graded: true };
    }
    const es = distractors(w, pool, 3, 'en');
    if (es.length < 3) return null;
    const options = utils.shuffle([w.en].concat(es.map(x => x.en)));
    return { kind: 'listen', prompt: 'Hör zu und wähle die Bedeutung', sub: '', answer: w.en, options, speak: wordLabel(w), feedbackSpeak: w.en, autoSpeak: true, wordKey: w.de, graded: true };
  }
  function itemHearType(w) {
    return { kind: 'hearType', prompt: 'Schreib, was du hörst', sub: '', answer: w.de, speak: wordLabel(w), feedbackSpeak: wordLabel(w), autoSpeak: true, wordKey: w.de, graded: true };
  }
  function itemType(w) {
    return { kind: 'type', prompt: w.en, sub: 'Schreib auf Deutsch', answer: w.de, feedbackSpeak: wordLabel(w), wordKey: w.de, graded: true };
  }
  function itemGender(w) {
    if (!w.art) return null;
    const options = utils.shuffle(['der', 'die', 'das']);
    return { kind: 'gender', prompt: 'der, die oder das …?', sub: w.de, answer: w.art, options, word: w.de, speak: wordLabel(w), feedbackSpeak: wordLabel(w), wordKey: w.de, graded: true };
  }
  function itemMatch(words) {
    const pairs = utils.shuffle(words).slice(0, 5);
    if (pairs.length < 4) return null;
    return { kind: 'match', prompt: 'Paire die Wörter', sub: 'Tippe erst Deutsch, dann Englisch', pairs: pairs.map(w => ({ de: wordLabel(w), en: w.en })), graded: true };
  }
  function itemBank(s) {
    const tokens = utils.shuffle(s.de.split(' '));
    return { kind: 'bank', prompt: s.en, sub: 'Setze den Satz', answer: s.de, feedbackSpeak: s.de, tokens, speak: s.de, graded: true };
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
      const dueInUnit = unitWords.filter(w => due.has(w.de));
      const rest = unitWords.filter(w => !due.has(w.de));
      words = utils.shuffle(dueInUnit.concat(utils.shuffle(rest))).slice(0, 12);
      sentences = [];
      for (const l of unit.lessons) if (l.sentences) sentences.push(...l.sentences);
      sentences = utils.shuffle(sentences).slice(0, 2);
    } else {
      words = lesson.words || [];
      sentences = (lesson.sentences || []).slice(0, 2);
    }

    const items = [];
    if (!lesson.review) {
      for (const w of words) items.push({ kind: 'card', word: w, graded: false });
    }
    const graded = [];
    words.forEach((w, i) => {
      const k = i % 4;
      let it = null;
      if (k === 0) it = itemChoiceEnDe(w, pool);
      else if (k === 1) it = itemListen(w, pool, 'en');
      else if (k === 2) it = itemType(w);
      else it = itemChoiceDeEn(w, pool);
      if (!it) it = itemChoiceEnDe(w, pool) || itemChoiceDeEn(w, pool);
      if (it) graded.push(it);
      const g = itemGender(w);
      if (g && i % 2 === 0) graded.push(g);
    });
    const m = itemMatch(words.length >= 4 ? words : pool);
    if (m) graded.splice(Math.min(3, graded.length), 0, m);
    for (const s of sentences) { const b = itemBank(s); if (b) graded.push(b); }

    const head = items.length ? items : [];
    const tail = head.concat(utils.shuffle(graded));
    return {
      mode: 'lesson', entry, label: (lesson.review ? 'Wiederholung: ' : '') + lesson.title,
      unitId: unit.id, lessonId: lesson.id, words: words, items: tail
    };
  }

  function wordsByKey(keys) {
    const out = [];
    for (const k of keys) {
      const ref = window.WORD_INDEX[k];
      if (!ref) continue;
      const w = ref.lesson.words.find(x => x.de === k);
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
      label = 'Wiederholung (' + words.length + ' fällig)';
    } else if (kind === 'listen') {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 12);
      label = 'Hören & verstehen';
    } else {
      words = utils.shuffle(wordsByKey(ST.learnedWords())).slice(0, 14);
      label = 'Alles gemischt';
    }
    const pool = words.length ? words : Object.values(window.WORD_INDEX).map(x => x.lesson.words[0]);
    const items = [];
    if (kind === 'listen') {
      words.forEach((w, i) => {
        const it = (i % 3 === 2) ? itemHearType(w) : itemListen(w, pool, i % 3 === 1 ? 'de' : 'en');
        if (it) items.push(it);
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
        startTs: Date.now(), stopAfterFeedback: false, heartEarned: 0, finished: false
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
          ? '<div class="hearts-mini">' + heartsHtml(ST.state.hearts.n) + '</div>'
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
      else if (item.kind === 'type' || item.kind === 'hearType') this.renderType(body, item, next);
      else if (item.kind === 'gender') this.renderGender(body, item, next);
      else if (item.kind === 'match') this.renderMatch(body, item, next);
      else if (item.kind === 'bank') this.renderBank(body, item, next);
    },

    // ----- graders -----
    grade(ok, wordKey) {
      const rt = this.current;
      const item = rt.session.items[rt.idx];
      rt.answered++;
      if (ok) rt.correct++;
      else rt.mistakes++;

      if (wordKey && rt.handlers.onGrade) rt.handlers.onGrade(wordKey, ok);

      if (!ok) {
        if (rt.handlers.onWrong) {
          const res = rt.handlers.onWrong();
          if (res === 'stop') rt.stopAfterFeedback = true;
        }
        if (rt.session.mode === 'lesson') this.updateHeartMini();
      }
      if (rt.session.mode === 'practice' && ok && rt.handlers.onPracticeCorrect) {
        rt.handlers.onPracticeCorrect();
      }
      this.showFeedback(ok, item);
      haptic(ok);
    },

    showFeedback(ok, item) {
      const rt = this.current;
      const fb = $('#fb', this.container);
      fb.className = 'fb show ' + (ok ? 'ok' : 'bad');
      let html = '';
      if (ok) {
        html += '<h3>' + PRAISE[Math.floor(Math.random() * PRAISE.length)] + '</h3>';
      } else {
        let ans = item.answer;
        if (item.kind === 'bank') ans = item.answer;
        if (item.kind === 'gender') ans = item.answer + ' ' + item.word;
        html += '<h3>' + FIX[Math.floor(Math.random() * FIX.length)] + '</h3><p>' + esc(ans) + '</p>';
      }
      html += '<button class="btn ' + (ok ? 'btn-green' : 'btn-red') + ' fb-continue">Weiter</button>';
      fb.innerHTML = html;
      const btn = $('.fb-continue', fb);
      btn.onclick = () => {
        fb.className = 'fb';
        if (rt.stopAfterFeedback) { rt.stopAfterFeedback = false; this.finish(true); }
        else rt.next();
      };
      const fbSpeak = item.feedbackSpeak || item.answer;
      if (!ok && fbSpeak) setTimeout(() => TTS.speak(String(fbSpeak)), 350);
    },

    finish(outOfHearts) {
      const rt = this.current;
      if (!rt || rt.finished) return;
      rt.finished = true;
      const gradedTotal = rt.answered;
      const summary = {
        mode: rt.session.mode, kind: rt.session.kind, lessonId: rt.session.lessonId,
        correct: rt.correct, mistakes: rt.mistakes, answered: gradedTotal,
        acc: gradedTotal ? Math.round(100 * rt.correct / gradedTotal) : 100,
        durS: Math.round((Date.now() - rt.startTs) / 1000),
        outOfHearts: !!outOfHearts
      };
      this.current = null;
      window.__dlCurrent = null;
      this.stopSpeaking();
      if (rt.handlers.onFinish) rt.handlers.onFinish(summary);
    },

    updateHeartMini() {
      const el = $('.hearts-mini', this.container);
      if (el) el.innerHTML = heartsHtml(ST.state.hearts.n);
    },

    // ----- renderers -----
    promptHtml(item, withSpeak) {
      let h = '<div class="q">' + esc(item.prompt) + '</div>';
      if (item.sub) h += '<div class="q-sub">' + esc(item.sub) + '</div>';
      if (withSpeak && item.speak) {
        h += '<button class="speak-btn" id="q-speak" aria-label="Abspielen">🔊</button>';
      }
      return h;
    },

    wireSpeak(body, item) {
      const b = $('#q-speak', body);
      if (b) b.onclick = () => TTS.speak(item.speak);
      if (item.autoSpeak) setTimeout(() => TTS.speak(item.speak), 250);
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
        '<button class="btn btn-green card-next" style="margin-top:34px">Verstanden</button>';
      $('#q-speak', body).onclick = () => TTS.speak(wordLabel(w));
      $('.card-next', body).onclick = next;
      setTimeout(() => TTS.speak(wordLabel(w)), 200);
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

    renderType(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, item.kind === 'hearType') +
        '<input class="ainput" id="ans" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tippe auf Deutsch…">' +
        '<div class="umlauts">' +
        ['ä', 'ö', 'ü', 'ß', 'Ä', 'Ö', 'Ü'].map(ch => '<button class="tile umlaut" data-ch="' + ch + '">' + ch + '</button>').join('') +
        '<button class="tile umlaut" data-ch="⌫">⌫</button>' +
        '</div>' +
        '<button class="btn btn-green" id="check" style="margin-top:16px">Prüfen</button>';
      this.wireSpeak(body, item);
      const input = $('#ans', body);
      input.focus();
      $all('.umlaut', body).forEach(b => {
        b.onclick = () => {
          const ch = b.dataset.ch;
          if (ch === '⌫') input.value = input.value.slice(0, -1);
          else input.value += ch;
          input.focus();
        };
      });
      const check = () => {
        if (body.dataset.locked) return;
        const v = input.value.trim();
        if (!v) return;
        body.dataset.locked = '1';
        const ok = utils.normEq(v, item.answer);
        input.classList.add(ok ? 'input-ok' : 'input-bad');
        input.disabled = true;
        setTimeout(() => self.grade(ok, item.wordKey), 300);
      };
      $('#check', body).onclick = check;
      input.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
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
              haptic(false);
            }
          }
        };
      });
    },

    renderBank(body, item, next) {
      const self = this;
      body.innerHTML = this.promptHtml(item, false) +
        '<div class="bank-ans" id="bang"></div>' +
        '<div class="bank" id="btiles">' + item.tokens.map((t, i) =>
          '<button class="tile" data-i="' + i + '">' + esc(t) + '</button>').join('') + '</div>' +
        '<button class="btn btn-green" id="check" style="margin-top:16px">Prüfen</button>';
      const bang = $('#bang', body);
      const chosen = [];
      $all('#btiles .tile', body).forEach(tile => {
        tile.onclick = () => {
          if (tile.classList.contains('used') || body.dataset.locked) return;
          tile.classList.add('used');
          const t = document.createElement('button');
          t.className = 'tile placed';
          t.textContent = tile.textContent;
          t.onclick = () => {
            if (body.dataset.locked) return;
            tile.classList.remove('used');
            t.remove();
            const ix = chosen.indexOf(t); if (ix >= 0) chosen.splice(ix, 1);
          };
          bang.appendChild(t);
          chosen.push(t);
        };
      });
      const check = () => {
        if (body.dataset.locked) return;
        const val = chosen.map(t => t.textContent).join(' ');
        if (!val) return;
        body.dataset.locked = '1';
        const ok = utils.normEq(val, item.answer);
        setTimeout(() => self.grade(ok, null), 250);
      };
      $('#check', body).onclick = check;
    }
  };

  function heartsHtml(n) {
    let h = '';
    for (let i = 0; i < ST.MAX_HEARTS; i++) h += '<span class="' + (i < n ? 'hp full' : 'hp empty') + '">♥</span>';
    return h;
  }
  function articleEmoji(art) {
    return art === 'der' ? '👦' : art === 'die' ? '👧' : '🧒';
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
  window.heartsHtml = heartsHtml;
})();
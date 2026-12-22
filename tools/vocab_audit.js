// Curriculum audit: every CONTENT word in every lesson sentence must be
// taught (word cards up to AND INCLUDING that lesson) or be explainable glue.
// Mirrors the runtime gate in js/exercises.js (cumulativeVocab / vocTokenKnown
// / sentenceVocabOk) — KEEP THE TWO IN SYNC; when you touch the matcher there,
// copy it here. Inflection-tolerant matching: function-word glue lists,
// regular conjugation stems (geht~gehen, hablo~hablar), German participles
// (gemacht~machen, angerufen~rufen), irregular sein/haben/modal forms, and
// tokens that also appear in the sentence's ENGLISH translation (names,
// cognates, digits).
// Sentences feed the word-bank / listen-and-translate / repeat exercises: an
// untaught content word there blocks the learner ("words I never saw before",
// 2026-12 user report). The runtime now degrades such banks to no-distractor
// mode, but the DATA should still be fixed — this tool is the backlog list.
// Run: node tools/vocab_audit.js [--json out.json]   Exit 1 = violations.
const fs = require('fs'), path = require('path');
global.window = {};
const root = path.join(__dirname, '..');
eval(fs.readFileSync(path.join(root, 'js/data.js'), 'utf8'));
eval(fs.readFileSync(path.join(root, 'js/data-es.js'), 'utf8'));

// ---- utils.normDe (core.js copy) ----
function normDe(s) {
  return String(s).toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\u00e4/g, 'ae').replace(/\u00f6/g, 'oe').replace(/\u00fc/g, 'ue').replace(/\u00df/g, 'ss')
    .replace(/\u00e1/g, 'a').replace(/\u00e9/g, 'e').replace(/\u00ed/g, 'i').replace(/\u00f3/g, 'o').replace(/\u00fa/g, 'u')
    .replace(/[.,!?;:\u201E\u201C"'´`–—¿¡]/g, '')
    .replace(/\s+/g, ' ').trim();
}
// ---- utils.osaDist (core.js copy) ----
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

// ---- matcher (js/exercises.js copy — keep in sync) ----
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
function vocCardStems(card, lang) {
  const out = vocStems(card, lang);
  if (lang === 'es') {
    const m = card.match(/^(.+(?:ar|er|ir))(?:se|me|te|se)?$/);
    if (m && m[1].length >= 3) { out.add(m[1]); out.add(m[1].slice(0, -2)); }
  } else {
    const m = card.match(DE_SEP_PREFIX);
    if (m && card.length > m[1].length + 2) out.add(card.slice(m[1].length));
  }
  return out;
}
function osaNear(a, b) {
  try { return osaDist(a, b) <= 2; } catch (e) { return false; }
}
function vocTokenKnown(t, cardStemSet, lang, enTokens) {
  if (!t) return true;
  if (VOCAB_GLUE[lang].has(t)) return true;
  if (/^\d+$/.test(t)) return true;
  if (enTokens && enTokens.has(t)) return true;
  const ts = [];
  vocStems(t, lang).forEach(s => ts.push(s));
  if (lang === 'de') {
    const part = DE_PART[t];
    if (part) vocCardStems(part, lang).forEach(s => ts.push(s));
    const pm = t.match(DE_SEP_PREFIX);
    if (pm && t.length > pm[1].length + 3) ts.push(t.slice(pm[1].length));
    const gm = t.match(/^ge?(.+?)(?:et|en|t|e)$/);
    if (gm && /^ge/.test(t) && gm[1].length >= 3) ts.push(gm[1]);
  }
  for (const s of ts) {
    if (s.length >= 3 && cardStemSet.has(s)) return true;
  }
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

// ---- audit walk (mirrors cumulativeVocab + sentenceVocabOk) ----
const args = process.argv.slice(2);
const jsonOut = args.includes('--json') ? args[args.indexOf('--json') + 1] : null;
const report = [];
let violations = 0, sentences = 0;

for (const lang of ['de', 'es']) {
  if (!window.COURSES[lang]) continue;
  window.applyCourse(lang); // rebuilds LESSON_ORDER exactly like the app
  const order = window.LESSON_ORDER;
  const cardStemSet = new Set();
  for (let i = 0; i < order.length; i++) {
    const { unit, lesson } = order[i];
    if (lesson.words) {
      for (const w of lesson.words) {
        const n = normDe(w.de);
        vocCardStems(n, lang).forEach(s => { if (s && s.length >= 2) cardStemSet.add(s); });
        n.split(/\s+/).forEach(tk => { if (tk.length >= 2) cardStemSet.add(tk); });
      }
    }
    for (const s of (lesson.sentences || [])) {
      sentences++;
      const enTokens = new Set(String(s.en || '').split(/\s+/).filter(Boolean)
        .map(x => normDe(x)).filter(Boolean));
      const unknown = [];
      for (const tokRaw of String(s.de || '').split(/\s+/)) {
        const t = normDe(tokRaw);
        if (t && !vocTokenKnown(t, cardStemSet, lang, enTokens)) unknown.push(tokRaw);
      }
      if (unknown.length) {
        violations++;
        report.push({ lang, unit: unit.id, lesson: lesson.id, title: lesson.title, de: s.de, en: s.en, unknown });
      }
    }
  }
}

for (const r of report) {
  console.log(`[${r.lang}] ${r.unit}/${r.lesson} "${r.title}"`);
  console.log(`   sentence: ${r.de}`);
  console.log(`   unknown:  ${r.unknown.join(', ')}`);
}
console.log(`\n${violations} of ${sentences} lesson-sentences contain untaught words` +
  (violations ? ' (runtime degrades their word banks to no-distractor mode; fix the data)' : ' — clean'));
if (jsonOut) fs.writeFileSync(jsonOut, JSON.stringify(report, null, 1));
process.exit(violations ? 1 : 0);
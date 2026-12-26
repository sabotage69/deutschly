// Extract every text Deutschly can speak (ALL courses), with the exact same
// normalization as core.js
global.window = {};
require(__dirname + '/../js/data.js');
require(__dirname + '/../js/data-es.js');

// Keep in sync with audioKey in js/core.js!
function audioKey(text, lang) {
  return lang + ':' + String(text).toLowerCase()
    .replace(/[‘’]/g, "'")
    .replace(/[.,!?;:„“”"'´`–—¿¡]/g, '')
    .replace(/\s+/g, ' ').trim();
}

// audio key -> character who says it; everything else is read by the narrator
const CASTING = require('./casting.json');
require(__dirname + '/../js/cast.js');

const texts = [];
const seen = new Set();
// key: what the app looks up; text: what gets voiced (digits spelled out,
// single words without the punctuation of the sentence they came from).
function add(keyText, lang, who) {
  const k = audioKey(keyText, lang);
  if (k === lang + ':' || seen.has(k)) return;
  seen.add(k);
  let text = String(keyText).trim().replace(/\d+/g, d => (lang === 'es' ? esFull : deFull)(+d));
  if (!/\s/.test(keyText.trim())) text = text.replace(/[.,!?;:„“”"–—¿¡]/g, '');
  texts.push({ key: k, text, lang, who: who || CASTING[k] });
}

// number words — KEEP IN SYNC with the tables in js/exercises.js
const DE_ONES = ['null', 'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'];
const DE_TEENS = ['zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const DE_TENS = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
function deNum(n) {
  if (n < 13) return DE_ONES[n];
  if (n < 20) return DE_TEENS[n - 10];
  const t = Math.floor(n / 10), o = n % 10;
  if (!o) return DE_TENS[t];
  return (o === 1 ? 'ein' : DE_ONES[o]) + 'und' + DE_TENS[t];
}
function deFull(n) {
  if (n < 100) return deNum(n);
  if (n < 1000) {
    const h = Math.floor(n / 100), r = n % 100;
    return (h === 1 ? 'einhundert' : DE_ONES[h] + 'hundert') + (r ? deNum(r) : '');
  }
  const k = Math.floor(n / 1000), r = n % 1000;
  return (k === 1 ? 'ein' : deFull(k)) + 'tausend' + (r ? deFull(r) : '');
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
  const k = Math.floor(n / 1000), r = n % 1000;
  return (k === 1 ? 'mil' : esFull(k) + ' mil') + (r ? ' ' + esFull(r) : '');
}

for (const lang in window.COURSES) {
  const course = window.COURSES[lang];
  for (const u of course.units) {
    for (const l of u.lessons) {
      for (const w of (l.words || [])) {
        add((w.art ? w.art + ' ' : '') + w.de, lang); // spoken word incl. article
        add(w.de, lang); // word-bank distractor tiles speak the bare noun
        // NOTE: English `en` texts are NEVER rendered — audio is strictly
        // target-language (user decision 2026-12). Prompts/hints are read on
        // screen; nothing is voiced in English.
      }
      for (const s of (l.sentences || [])) {
        add(s.de, lang);
        // every single word of every sentence too: word-bank tiles speak
        // their word on tap, so each tile needs a clip (zero-delay playback).
        for (const tok of String(s.de).split(/\s+/)) add(tok, lang);
      }
    }
  }
}
// Conjugation forms (2026-12): every form of every verb card — the 🔤 table
// buttons and the conj drills speak them. Node-safe: conj.js is an IIFE.
require(__dirname + '/../js/conj.js');
require(__dirname + '/../js/stories.js');
if (window.CONJ) {
  for (const lang of ['de', 'es']) {
    for (const v of window.CONJ.courseVerbs(lang, window.COURSES[lang].units)) {
      for (const r of v.forms.rows) add(r.f, lang);
    }
  }
}
// Unit stories (2026-12): every sentence of every story, target language only.
if (window.STORIES) {
  for (const lang in window.STORIES) {
    for (const uid in window.STORIES[lang]) {
      for (const s of window.STORIES[lang][uid].sentences) add(s.t, lang);
    }
  }
}
// each character introduces themselves on the profile screen
for (const who in window.CAST.list) {
  for (const lang of ['de', 'es']) add(window.CAST.list[who].intro[lang], lang, who);
}
// settings sound/rate test strings — one pair per course language
add('Hallo!', 'de');
add('Das ist eine Testgeschwindigkeit.', 'de');
add('¡Hola!', 'es');
add('Esta es una prueba de velocidad.', 'es');

console.log(JSON.stringify(texts));
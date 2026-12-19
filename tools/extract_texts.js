// Extract every text Deutschly can speak (ALL courses), with the exact same
// normalization as core.js
global.window = {};
require(__dirname + '/../js/data.js');
require(__dirname + '/../js/data-es.js');

// Keep in sync with normDe in js/core.js!
function normDe(s) {
  return String(s).toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i').replace(/ó/g, 'o').replace(/ú/g, 'u')
    .replace(/[.,!?;:„“”'´`–—¿¡]/g, '')
    .replace(/\s+/g, ' ').trim();
}

const texts = [];
const seen = new Set();
function add(text, lang) {
  const k = normDe(text);
  if (k && !seen.has(k)) { seen.add(k); texts.push({ key: k, text: text, lang: lang }); }
}

for (const lang in window.COURSES) {
  const course = window.COURSES[lang];
  for (const u of course.units) {
    for (const l of u.lessons) {
      for (const w of (l.words || [])) {
        add((w.art ? w.art + ' ' : '') + w.de, lang); // spoken word incl. article
        add(w.en, 'en');                               // spoken on wrong answers (target->en, listen)
      }
      for (const s of (l.sentences || [])) add(s.de, lang);
    }
  }
}
// settings sound/rate test strings — one pair per course language
add('Hallo!', 'de');
add('Das ist eine Testgeschwindigkeit.', 'de');
add('¡Hola!', 'es');
add('Esta es una prueba de velocidad.', 'es');

console.log(JSON.stringify(texts));
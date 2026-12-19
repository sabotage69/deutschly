// Extract every text Deutschly can speak, with the exact same normalization as core.js
global.window = {};
require(__dirname + '/../js/data.js');

function normDe(s) {
  return String(s).toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/[.,!?;:„“”'´`–—]/g, '')
    .replace(/\s+/g, ' ').trim();
}

const texts = [];
const seen = new Set();
function add(text, lang) {
  const k = normDe(text);
  if (k && !seen.has(k)) { seen.add(k); texts.push({ key: k, text: text, lang: lang }); }
}

for (const u of window.DATA.units) {
  for (const l of u.lessons) {
    for (const w of (l.words || [])) {
      add((w.art ? w.art + ' ' : '') + w.de, 'de'); // spoken word incl. article
      add(w.en, 'en');                               // spoken on wrong answers (de->en, listen)
    }
    for (const s of (l.sentences || [])) add(s.de, 'de');
  }
}
add('Hallo!', 'de');                                // settings sound test
add('Das ist eine Testgeschwindigkeit.', 'de');    // settings rate test

console.log(JSON.stringify(texts));
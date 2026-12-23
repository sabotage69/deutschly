
global.window = global;
require('../js/data.js'); require('../js/data-es.js');
const lang = process.argv[2];
const c = window.COURSES[lang];
console.log('course meta:', JSON.stringify({lang: c.lang, srsPrefix: c.srsPrefix, speechLang: c.speechLang, uiNameEn: c.uiNameEn}));
for (const u of c.units) {
  const words = [];
  for (const l of u.lessons) for (const w of (l.words||[])) words.push((w.art? w.art+' ':'') + w.de + '=' + w.en);
  console.log('UNIT', u.id, '|', u.emoji, u.title, '/', u.subtitle, '| level', u.level, '| grammar:', u.grammar ? u.grammar.title : '-');
  console.log('  lessons:', u.lessons.map(l=>l.id+(l.review?'(R)':'')).join(','));
  console.log('  words:', words.join('; '));
}

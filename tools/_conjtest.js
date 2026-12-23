
global.window = global;
require('../js/data.js'); require('../js/data-es.js'); require('../js/conj.js');
for (const lang of ['de','es']) {
  const verbs = window.CONJ.courseVerbs(lang, window.COURSES[lang].units);
  console.log('===', lang, 'conjugatable:', verbs.length);
  for (const v of verbs) {
    const f = v.forms.rows.map(r => r.f).join(' | ');
    console.log((v.forms.simple ? '  ' : '~ ') + v.word.de + '  =>  ' + f);
  }
}

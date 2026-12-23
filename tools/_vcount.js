
global.window = global;
require('../js/data.js'); require('../js/data-es.js');
for (const lang of ['de','es']) {
  const c = window.COURSES[lang]; let v=0, tot=0, verbs=[];
  for (const u of c.units) for (const l of u.lessons) for (const w of (l.words||[])) {
    tot++;
    const isV = lang==='de' ? (!w.art && /en$/.test(w.de)) : (!w.art && /(ar|er|ir)$/.test(w.de));
    if (isV) { v++; verbs.push(w.de); }
  }
  console.log(lang, 'words:', tot, 'verb-ish:', v);
  console.log(' sample:', verbs.slice(0,50).join(', '));
}

// Lesson order: exercises on the same sentence stay apart, and a word is
// never drilled before its intro card. Node-run: `node tools/_ordertest.js`.
'use strict';
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.document = {
  addEventListener() {}, removeEventListener() {},
  documentElement: { setAttribute() {} }, body: { appendChild() {} },
  querySelector: () => null, querySelectorAll: () => []
};
global.window = global;
global.window.addEventListener = () => {};
for (const f of ['i18n', 'data', 'data-es', 'audio-map', 'core', 'cast', 'preload', 'conj', 'stories', 'exercises']) require('../js/' + f + '.js');

const gaps = {}; // distance to the previous exercise on the same sentence -> count
let early = 0, sample = '';
for (const lang of ['de', 'es']) {
  applyCourse(lang);
  for (let run = 0; run < 20; run++) { // sessions are randomized
    for (const entry of LESSON_ORDER) {
      const s = buildLessonSession(entry);
      if (!s) continue;
      const last = {}, cards = {};
      s.items.forEach((it, i) => { if (it.kind === 'card') cards[(DATA.srsPrefix || '') + it.word.de] = i; });
      s.items.forEach((it, i) => {
        if (it.sentKey) {
          const g = i - last[it.sentKey];
          if (g) gaps[g] = (gaps[g] || 0) + 1;
          if (g === 1) sample = entry.lesson.id + ': ' + s.items.map(x => x.kind + (x.sentKey ? '(' + x.sentKey + ')' : '')).join(' ');
          last[it.sentKey] = i;
        }
        if (it.kind !== 'cloze' && cards[it.wordKey] > i) early++;
      });
    }
  }
}
console.log('same-sentence distances:', gaps, '| drills before intro card:', early);
if (sample) console.log('FAIL back-to-back in ' + sample);
process.exit(gaps[1] || early ? 1 : 0);

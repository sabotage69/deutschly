
global.window = global;
require('../js/data.js'); require('../js/data-es.js'); require('../js/stories.js');
let n = 0, s = 0;
for (const lang of ['de','es']) {
  for (const u of window.COURSES[lang].units) {
    if (!u.story) { console.log('MISSING STORY:', lang, u.id); continue; }
    n++; s += u.story.sentences.length;
    for (const sent of u.story.sentences) {
      if (!sent.t || !sent.en) console.log('EMPTY SENTENCE', lang, u.id);
    }
  }
}
console.log('stories:', n, 'sentences:', s);

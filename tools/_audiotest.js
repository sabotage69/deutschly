// Clip coverage: every text a session can speak has its own clip file, and no
// clip is left without a text. Sentences are spoken by the character cast for them. Node-run: `node tools/_audiotest.js`.
'use strict';
const fs = require('fs'), path = require('path');
const { execFileSync } = require('child_process');
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
global.document = {
  addEventListener() {}, removeEventListener() {},
  documentElement: { setAttribute() {} }, body: { appendChild() {} },
  querySelector: () => null, querySelectorAll: () => []
};
global.window = global;
global.window.addEventListener = () => {};
for (const f of ['i18n', 'data', 'data-es', 'audio-map', 'core', 'cast', 'preload', 'conj', 'stories', 'exercises']) require('../js/' + f + '.js');

const problems = new Set();
const texts = JSON.parse(execFileSync('node', [path.join(__dirname, 'extract_texts.js')], { maxBuffer: 1e8 }));
const files = new Set(fs.readdirSync(path.join(__dirname, '../audio')));
for (const t of texts) if (!files.has(AUDIO_MAP[t.key] + '.mp3')) problems.add('no clip: ' + t.key);
// The right character speaks every line, and no sentence was left without one.
for (const t of texts) if (((/^([a-z]+)-/.exec(AUDIO_MAP[t.key] || '') || [])[1]) !== t.who) problems.add('wrong speaker: ' + t.key);
const casting = require('./casting.json');
for (const lang of ['de', 'es']) {
  const lines = COURSES[lang].units.flatMap(u => u.lessons).flatMap(l => (l.sentences || []).map(s => s.de))
    .concat(Object.values(STORIES[lang]).flatMap(st => st.sentences.map(s => s.t)));
  for (const s of lines) if (!CAST.list[casting[utils.audioKey(s, lang)]]) problems.add('add to casting.json: ' + utils.audioKey(s, lang));
}
const used = new Set(Object.values(AUDIO_MAP).map(n => n + '.mp3'));
for (const f of files) if (!used.has(f)) problems.add('orphan file: ' + f);

let spoken = 0;
for (const lang of ['de', 'es']) {
  applyCourse(lang);
  for (let run = 0; run < 5; run++) { // sessions are randomized
    for (const entry of LESSON_ORDER) {
      const s = buildLessonSession(entry);
      for (const txt of s ? PRELOAD.textsForSession(s) : []) {
        spoken++;
        if (!TTS.fileUrl(txt)) problems.add('session text without clip: ' + utils.audioKey(txt, lang));
      }
    }
  }
}
[...problems].slice(0, 40).forEach(p => console.log('FAIL ' + p));
console.log(`${texts.length} texts, ${files.size} files, ${spoken} session texts, ${problems.size} problems`);
process.exit(problems.size ? 1 : 0);

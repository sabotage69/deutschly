// "Can't listen / can't speak now": drops only that type, for this session and
// new ones, without a mistake. Node-run: `node tools/_pausetest.js`.
'use strict';
const assert = require('assert');
global.localStorage = { getItem: () => null, setItem() {}, removeItem() {} };
const el = () => ({ setAttribute() {}, addEventListener() {}, after() {} });
global.document = {
  addEventListener() {}, removeEventListener() {}, createElement: el,
  documentElement: { setAttribute() {} }, body: { appendChild() {} },
  querySelector: el, querySelectorAll: () => []
};
global.window = global;
global.window.addEventListener = () => {};
for (const f of ['i18n', 'data', 'data-es', 'audio-map', 'core', 'cast', 'preload', 'conj', 'stories', 'exercises']) require('../js/' + f + '.js');

let shown = null, finished = null;
global.SCR = { toast() {}, show: s => { shown = s; } };
EX.render = () => {};
const HEAR = ['listen', 'hearType', 'listenTrans', 'listenSent'], TALK = ['speak'];
const count = (s, kinds) => s.items.filter(i => kinds.includes(i.kind)).length;
const begin = s => { EX.start(s, { onFinish: sum => { finished = sum; } }); return s; };
const lesson = () => begin(buildLessonSession(LESSON_ORDER[1]));

ST.load();
applyCourse('de');
let s = lesson();
const total = s.items.length, hear = count(s, HEAR), talk = count(s, TALK);
assert(hear && talk);
EX.current.idx = s.items.findIndex(i => HEAR.includes(i.kind));
EX.pause('listen');
assert.equal(count(s, HEAR), 0);
assert.equal(count(s, TALK), talk);
assert.equal(s.items.length, total - hear);
assert.equal(EX.current.mistakes, 0);

s = lesson(); // a new session leaves them out too
assert.equal(count(s, HEAR), 0);
EX.pause('speak');
assert.equal(count(s, HEAR.concat(TALK)), 0);

const later = Date.now() + 16 * 60 * 1000, now = Date.now; // both come back
Date.now = () => later;
s = lesson();
assert(count(s, HEAR) && count(s, TALK));
Date.now = now;

const only = () => ({ mode: 'practice', kind: 'listen', items: [{ kind: 'listen' }, { kind: 'hearType' }] });
s = begin(only()); // listening practice lifts the pause
assert.equal(s.items.length, 2);
EX.pause('listen'); // nothing left, nothing answered: back home
assert.equal(shown, 'learn');
assert.equal(finished, null);
begin(only());
EX.current.idx = 1; EX.current.answered = EX.current.correct = 1;
EX.pause('listen'); // nothing left after an answer: normal results
assert.equal(finished.correct, 1);
console.log('ALL PASS');
process.exit(0);

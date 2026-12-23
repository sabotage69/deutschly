// node tools/_audiosessiontest.js — mic release order: SFX is paused for the
// capture, resumes only after the recognizer ended, and feedback waits for it.
const assert = require('assert'), fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../js/exercises.js'), 'utf8');
const code = src.slice(src.indexOf('  const IOS ='), src.indexOf('  // The SpeechRecognition currently capturing'));
const log = [];
const SFX = { hold() { log.push('hold'); }, release() { log.push('release'); } };
const nav = { userAgent: 'Android', audioSession: { set type(v) { log.push(v); } } };
const make = (n, win) => new Function('SFX', 'navigator', 'window', 'speechSynthesis', 'SpeechSynthesisUtterance',
  code + 'return AudioSession;')(SFX, n, win, win.speechSynthesis, function () {});
const AS = make(nav, {});
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  AS.after(() => log.push('typed')); // no capture: immediate
  assert.deepStrictEqual(log.splice(0), ['typed']);

  const rec = new EventTarget();
  AS.enter(rec);
  AS.after(() => log.push('ding'));
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['hold', 'play-and-record', 'auto']); // stopping: type reset, SFX still paused
  rec.dispatchEvent(new Event('end'));
  AS.exit(); // onend handlers call this too; must not postpone the resume
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['auto', 'release', 'ding']);

  // A replaced recognizer's late 'end' must not end the new capture.
  const a = new EventTarget(), b = new EventTarget();
  AS.enter(a); AS.enter(b);
  a.dispatchEvent(new Event('end'));
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['hold', 'play-and-record', 'hold', 'play-and-record']);

  AS.after(() => log.push('ding')); // 'end' never arrives: timeout resumes
  await wait(2200);
  assert.deepStrictEqual(log.splice(0), ['auto', 'auto', 'release', 'ding']);
  // iOS: each capture waits for a primed utterance; a heard one is not cut.
  const said = [];
  const ios = make({ userAgent: 'iPhone' }, { speechSynthesis: { speak(u) { said.push(u); } } });
  let opened = 0;
  ios.open(() => opened++); ios.open(() => opened++);
  assert.deepStrictEqual([said.length, opened], [1, 0]);
  said[0].onend();
  assert.strictEqual(opened, 1);
  const r = new EventTarget(); let stops = 0; r.stop = () => stops++;
  ios.enter(r);
  r.dispatchEvent(new Event('result'));
  ios.end(r);
  await wait(500);
  assert.strictEqual(stops, 0);
  await wait(2700);
  assert.strictEqual(stops, 1); // backstop
  log.length = 0;

  // Real SFX: a tap during capture must not resume the context.
  const win = { AudioContext: class {
    constructor() { this.state = 'running'; this.destination = {}; }
    createGain() { return { gain: {}, connect() {} }; }
    createBiquadFilter() { return { frequency: {}, connect() {} }; }
    suspend() { this.state = 'suspended'; return Promise.resolve(); }
    resume() { this.state = 'running'; return Promise.resolve(); }
  } };
  new Function('window', fs.readFileSync(path.join(__dirname, '../js/sounds.js'), 'utf8'))(win);
  const sfx = win.SFX, ctx = sfx.ensure();
  sfx.hold();
  assert.strictEqual(sfx.ensure(), null);
  assert.strictEqual(ctx.state, 'suspended');
  sfx.release();
  assert.strictEqual(ctx.state, 'running');
  console.log('ALL PASS');
})().catch(e => { console.error(e); process.exit(1); });

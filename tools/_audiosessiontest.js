// node tools/_audiosessiontest.js — mic release order: SFX keeps running
// during capture, volume is restored after it ended, and feedback waits for it.
const assert = require('assert'), fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../js/exercises.js'), 'utf8');
const code = src.slice(src.indexOf('  const AudioSession = {'), src.indexOf('  // The SpeechRecognition currently capturing'));
const log = [];
const SFX = { hold() { log.push('hold'); return Promise.resolve(); }, release() { log.push('release'); } };
const nav = { audioSession: { set type(v) { log.push(v); } } };
const AS = new Function('SFX', 'navigator', code + 'return AudioSession;')(SFX, nav);
const wait = ms => new Promise(r => setTimeout(r, ms));

const START = ['release', 'play-and-record'], RESTORE = ['hold', 'auto', 'playback', 'release'];

(async () => {
  AS.after(() => log.push('typed')); // no capture: immediate
  assert.deepStrictEqual(log.splice(0), ['typed']);

  // Two captures in a row behave the same.
  for (let n = 0; n < 2; n++) {
    const rec = new EventTarget();
    AS.enter(rec);
    AS.after(() => log.push('ding'));
    await wait(300);
    assert.deepStrictEqual(log.splice(0), START); // still capturing: nothing touched
    rec.dispatchEvent(new Event('end'));
    AS.exit(); // onend handlers call this too; must not postpone the restore
    await wait(600);
    assert.deepStrictEqual(log.splice(0), [...RESTORE, 'ding']);
  }

  // A replaced recognizer's late 'end' must not end the new capture.
  const a = new EventTarget(), b = new EventTarget();
  AS.enter(a); AS.enter(b);
  a.dispatchEvent(new Event('end'));
  await wait(300);
  assert.deepStrictEqual(log.splice(0), [...START, ...START]);

  AS.after(() => log.push('ding')); // 'end' never arrives: timeout restores
  await wait(2500);
  assert.deepStrictEqual(log.splice(0), [...RESTORE, 'ding']);

  // A capture starting halfway through a restore wins.
  const hold = SFX.hold;
  SFX.hold = () => { log.push('hold'); return new Promise(() => {}); };
  AS.restoreIn(0);
  await wait(100);
  AS.enter(new EventTarget());
  await wait(500);
  assert.deepStrictEqual(log.splice(0), ['hold', ...START]);
  SFX.hold = hold;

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

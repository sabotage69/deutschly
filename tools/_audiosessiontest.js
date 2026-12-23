// node tools/_audiosessiontest.js — mic release order: playback level is
// restored only after the recognizer ended, and feedback waits for it.
const assert = require('assert'), fs = require('fs'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '../js/exercises.js'), 'utf8');
const code = src.slice(src.indexOf('  const AudioSession = {'), src.indexOf('  // The SpeechRecognition currently capturing'));
const log = [];
const nav = { audioSession: { set type(v) { log.push(v); } } };
const AS = new Function('navigator', 'window', code + 'return AudioSession;')(nav, {});
const wait = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  AS.after(() => log.push('typed')); // no capture: immediate
  assert.deepStrictEqual(log.splice(0), ['typed']);

  const rec = new EventTarget();
  AS.enter(rec);
  AS.after(() => log.push('ding'));
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['play-and-record']); // still capturing
  rec.dispatchEvent(new Event('end'));
  AS.exit(); // onend handlers call this too; must not postpone the restore
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['auto', 'playback', 'ding']);

  // A replaced recognizer's late 'end' must not end the new capture.
  const a = new EventTarget(), b = new EventTarget();
  AS.enter(a); AS.enter(b);
  a.dispatchEvent(new Event('end'));
  await wait(300);
  assert.deepStrictEqual(log.splice(0), ['play-and-record', 'play-and-record']);

  AS.after(() => log.push('ding')); // 'end' never arrives: timeout restores
  await wait(2200);
  assert.deepStrictEqual(log.splice(0), ['auto', 'playback', 'ding']);
  console.log('ALL PASS');
})().catch(e => { console.error(e); process.exit(1); });

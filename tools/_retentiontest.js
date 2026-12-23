// Retention-logic tests (2026-12): streak freezes, repair offer, badge
// evaluation, story XP keys. Node-run: `node tools/_retentiontest.js`.
// Stubs just enough browser surface for core.js + badges.js to load.
'use strict';

// ---- browser stubs ----
const store = {};
global.localStorage = {
  getItem: k => (k in store ? store[k] : null),
  setItem: (k, v) => { store[k] = String(v); },
  removeItem: k => { delete store[k]; }
};
global.document = {
  addEventListener() {}, removeEventListener() {},
  documentElement: { setAttribute() {} },
  body: { appendChild() {} },
  querySelector: () => null, querySelectorAll: () => []
};
global.window = global;
global.window.addEventListener = () => {};
// (navigator is a read-only getter on modern Node — leave it alone)
global.speechSynthesis = undefined; // TTS.ready = false path

require('../js/i18n.js');
require('../js/data.js');
require('../js/data-es.js');
require('../js/core.js');
require('../js/badges.js');

let failures = 0;
function ok(cond, label) {
  if (cond) console.log('  ok  ' + label);
  else { failures++; console.log('FAIL  ' + label); }
}
function dayKey(offset) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return window.utils.dateKey(d);
}

// ---------- 1. defaults ----------
// ST.state is initialized to defaultState() when core.js loads; localStorage
// is empty here, so this IS a fresh state. (Old saves get missing keys via
// Object.assign(defaultState(), parsed) in load().)
ST.load();
ok(ST.state.freezes === 2, 'fresh state holds 2 freezes');
ok(ST.state.stories && typeof ST.state.stories === 'object', 'stories map present');
ok(ST.state.badges && typeof ST.state.badges === 'object', 'badges map present');

// ---------- 2. freeze bridges a 1-day gap ----------
ST.state.streak = { count: 5, last: dayKey(-2), best: 5 };
ST.state.freezes = 2;
let r = ST.checkFreeze();
ok(r && r.used === 1, 'one freeze consumed for a 1-day gap');
ok(ST.state.streak.last === dayKey(-1), 'streak.last bridged to yesterday');
ok(ST.state.freezes === 1 && ST.state.freezeUsed === 1, 'freeze bookkeeping');

// ---------- 3. alive streak untouched ----------
r = ST.checkFreeze();
ok(r === null, 'no action when streak is alive');
ST.state.streak.last = dayKey(0);
ok(ST.checkFreeze() === null, 'no action when practiced today');

// ---------- 4. uncoverable gap -> repair offer, no freeze wasted ----------
ST.state.streak = { count: 8, last: dayKey(-4), best: 8 };
ST.state.freezes = 1;
r = ST.checkFreeze();
ok(r && r.broken === true && r.offer === 8, 'repair offered for a lost 8-day streak');
ok(ST.state.freezes === 1, 'freeze NOT consumed for an unsaveable streak');
ok(ST.state.streakRepair === 8, 'offer stored in state');

// ---------- 5. repair restores ----------
ok(ST.repairStreak() === true, 'repairStreak succeeds');
ok(ST.state.streak.count === 8 && ST.state.streak.last === dayKey(-1), 'count restored, last=yesterday');
ok(ST.state.repairsUsed === 1 && ST.state.streakRepair === null, 'repair bookkeeping');
// today's practice continues from there and awards a freeze at the next 7-multiple
ST.state.streak.count = 6; ST.state.streak.last = dayKey(-1);
ST.state.freezes = 0;
const tr = ST.touchStreak();
ok(tr && tr.changed && tr.freezeAwarded === true, 'freeze awarded at the 7-day milestone');
ok(ST.state.freezes === 1, 'freeze held after award');

// ---------- 6. freeze cap ----------
ST.state.freezes = 3;
ST.state.streak.count = 13; ST.state.streak.last = dayKey(-1);
const tr2 = ST.touchStreak(); // -> 14, multiple of 7 but at cap
ok(tr2 && tr2.freezeAwarded === false && ST.state.freezes === 3, 'no award above the 3-freeze cap');

// ---------- 7. dismiss repair once per count ----------
ST.state.streak = { count: 9, last: dayKey(-6), best: 9 };
ST.state.freezes = 0;
ST.state.streakRepair = null; ST.state.repairDismissedFor = 0;
r = ST.checkFreeze();
ok(r && r.broken, 'offer raised again after a new break');
ST.dismissRepair();
ok(ST.state.streakRepair === null && ST.state.repairDismissedFor === 9, 'dismiss remembered');
ok(ST.checkFreeze() === null, 'same broken count is not re-offered');

// ---------- 8. badges evaluate from state ----------
ST.state.badges = {};
ST.state.lessons = { u1l1: Date.now() };
let fresh = BADGES.evaluate();
ok(fresh.some(b => b.id === 'first-steps'), 'first lesson earns First Steps');
ok(ST.state.badges['first-steps'], 'badge timestamp recorded + saved');
fresh = BADGES.evaluate();
ok(fresh.length === 0, 'evaluate is idempotent');
ST.state.lessons.esu1l1 = Date.now();
fresh = BADGES.evaluate();
ok(fresh.some(b => b.id === 'polyglot'), 'German + Spanish lessons earn Two for the Show');
ST.state.stories['de:u1'] = Date.now();
fresh = BADGES.evaluate();
ok(fresh.some(b => b.id === 'story-1'), 'first story earns Storytime');

// ---------- 9. story XP key shape (same as App.completeStory) ----------
const key = (ST.state.lang || 'de') + ':u1';
ok(!!ST.state.stories[key], 'story keys are lang-scoped ("de:u1")');

console.log(failures ? '\n' + failures + ' FAILURES' : '\nALL PASS');
process.exit(failures ? 1 : 0);
// Deutschly achievements (2026-12): small durable milestones computed from
// state that already exists — no new tracking needed beyond perfects/freezeUsed/
// repairsUsed/stories counters added alongside. English strings live HERE
// (the app chrome is English per the i18n decision) so the badge list stays
// in one place. Evaluate after every save-worthy event; new badges are
// recorded with timestamps and toasted by app.js.
(function () {
  'use strict';

  // Total completed lessons across BOTH courses (ids are unique per course:
  // 'u1l1' vs 'esu1l1', so one map suffices).
  function lessonCount(st) { return Object.keys(st.lessons || {}).length; }
  function hasDe(st) {
    return Object.keys(st.lessons || {}).some(id => id.indexOf('esu') !== 0);
  }
  function hasEs(st) {
    return Object.keys(st.lessons || {}).some(id => id.indexOf('esu') === 0);
  }
  function unitDone(st) {
    for (const lang in (window.COURSES || {})) {
      for (const u of (window.COURSES[lang].units || [])) {
        if (u.lessons && u.lessons.length && u.lessons.every(l => st.lessons && st.lessons[l.id])) return true;
      }
    }
    return false;
  }
  function srsLearned(st) {
    // Words with at least one correct SRS grade, across both courses.
    return Object.values(st.srs || {}).filter(r => r && r.c > 0).length;
  }
  function goalDays(st) {
    const goal = st.goal || 20;
    return Object.values((st.xp || {}).byDate || {}).filter(v => v >= goal).length;
  }

  const BADGES = [
    { id: 'first-steps', icon: '🐣', title: 'First Steps', desc: 'Complete your first lesson.', check: st => lessonCount(st) >= 1 },
    { id: 'lessons-10', icon: '📖', title: 'Getting Serious', desc: 'Complete 10 lessons (any language).', check: st => lessonCount(st) >= 10 },
    { id: 'lessons-50', icon: '🎓', title: 'Fifty and Counting', desc: 'Complete 50 lessons (any language).', check: st => lessonCount(st) >= 50 },
    { id: 'unit-champion', icon: '👑', title: 'Unit Champion', desc: 'Complete every lesson of any unit.', check: st => unitDone(st) },
    { id: 'streak-7', icon: '🔥', title: 'Week Warrior', desc: 'Reach a 7-day streak.', check: st => (st.streak && st.streak.best || 0) >= 7 },
    { id: 'streak-30', icon: '⚡', title: 'Month Master', desc: 'Reach a 30-day streak.', check: st => (st.streak && st.streak.best || 0) >= 30 },
    { id: 'xp-500', icon: '💪', title: 'Power Builder', desc: 'Earn 500 XP in total.', check: st => (st.xp && st.xp.total || 0) >= 500 },
    { id: 'xp-2000', icon: '💎', title: 'XP Treasure', desc: 'Earn 2000 XP in total.', check: st => (st.xp && st.xp.total || 0) >= 2000 },
    { id: 'words-100', icon: '🧠', title: 'Word Collector', desc: 'Learn 100 words through reviews.', check: st => srsLearned(st) >= 100 },
    { id: 'words-300', icon: '🗣️', title: 'Big Vocabulary', desc: 'Learn 300 words through reviews.', check: st => srsLearned(st) >= 300 },
    { id: 'story-1', icon: '📚', title: 'Storytime', desc: 'Read your first unit story.', check: st => Object.keys(st.stories || {}).length >= 1 },
    { id: 'story-10', icon: '🎭', title: 'Literator', desc: 'Read 10 unit stories.', check: st => Object.keys(st.stories || {}).length >= 10 },
    { id: 'freeze-used', icon: '❄️', title: 'Frost Biter', desc: 'Let a streak freeze save your streak.', check: st => (st.freezeUsed || 0) >= 1 },
    { id: 'phoenix', icon: '🔧', title: 'Phoenix', desc: 'Repair a broken streak.', check: st => (st.repairsUsed || 0) >= 1 },
    { id: 'polyglot', icon: '🌍', title: 'Two for the Show', desc: 'Complete a lesson in German AND Spanish.', check: st => hasDe(st) && hasEs(st) },
    { id: 'perfect-5', icon: '✨', title: 'Flawless Five', desc: 'Finish 5 lessons without a single mistake.', check: st => (st.perfects || 0) >= 5 },
    { id: 'goal-5', icon: '🎯', title: 'Goal Getter', desc: 'Meet your daily XP goal on 5 different days.', check: st => goalDays(st) >= 5 }
  ];

  window.BADGES = {
    list: BADGES,
    // Record + return every badge that just became true (empty when none).
    evaluate() {
      const st = window.ST ? ST.state : null;
      if (!st) return [];
      const fresh = [];
      for (const b of BADGES) {
        if (st.badges && st.badges[b.id]) continue;
        let ok = false;
        try { ok = !!b.check(st); } catch (e) { ok = false; }
        if (ok) {
          if (!st.badges) st.badges = {};
          st.badges[b.id] = Date.now();
          fresh.push(b);
        }
      }
      if (fresh.length && window.ST) ST.save();
      return fresh;
    },
    earnedCount() {
      const st = window.ST ? ST.state : null;
      return st && st.badges ? Object.keys(st.badges).length : 0;
    }
  };
})();
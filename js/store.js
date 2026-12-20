/* 墨点知识库 — 学习状态（localStorage） */
(function () {
  'use strict';

  var KEY = 'mox_kb_state_v1';

  var MASTERY = [
    { v: 'unseen',   label: '未学',   ico: '○' },
    { v: 'learned',  label: '已学',   ico: '◐' },
    { v: 'half',     label: '半会',   ico: '◑' },
    { v: 'mastered', label: '已掌握', ico: '●' },
    { v: 'review',   label: '需复习', ico: '⟳' }
  ];

  var USER_FLAGS = ['高频', '易错', '必背', '考前看'];

  var defaults = {
    mastery: {},          // id -> 未学/已学/半会/已掌握/需复习
    flags: {},            // id -> [用户标记]
    favs: [],             // 收藏 id
    recent: [],           // [{id, ts}] 最近学习
    review: [],           // 今日复习队列 id
    done: {},             // 'YYYY-MM-DD' -> [今日已复习 id]
    theme: 'auto'
  };

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaults));
      var s = JSON.parse(raw);
      for (var k in defaults) if (!(k in s)) s[k] = JSON.parse(JSON.stringify(defaults[k]));
      return s;
    } catch (e) {
      return JSON.parse(JSON.stringify(defaults));
    }
  }

  var state = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式等 */ }
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getMastery(id) { return state.mastery[id] || 'unseen'; }

  function setMastery(id, v) {
    state.mastery[id] = v;
    save();
    return v;
  }

  function isFav(id) { return state.favs.indexOf(id) >= 0; }

  function toggleFav(id) {
    var i = state.favs.indexOf(id);
    if (i >= 0) state.favs.splice(i, 1); else state.favs.push(id);
    save();
    return i < 0;
  }

  function getFlags(id) { return state.flags[id] || []; }

  function toggleFlag(id, f) {
    var arr = state.flags[id] ? state.flags[id].slice() : [];
    var i = arr.indexOf(f);
    if (i >= 0) arr.splice(i, 1); else arr.push(f);
    if (arr.length) state.flags[id] = arr; else delete state.flags[id];
    save();
    return i < 0;
  }

  function addRecent(id) {
    var r = state.recent.filter(function (x) { return x.id !== id; });
    r.unshift({ id: id, ts: Date.now() });
    state.recent = r.slice(0, 24);
    save();
  }

  function addReview(id) {
    if (state.review.indexOf(id) < 0) { state.review.push(id); save(); return true; }
    return false;
  }

  function removeReview(id) {
    var i = state.review.indexOf(id);
    if (i >= 0) { state.review.splice(i, 1); save(); return true; }
    return false;
  }

  function todayQueue() {
    var done = state.done[today()] || [];
    return state.review.filter(function (id) { return done.indexOf(id) < 0; });
  }

  function markDone(id) {
    var t = today();
    if (!state.done[t]) state.done[t] = [];
    if (state.done[t].indexOf(id) < 0) state.done[t].push(id);
    save();
  }

  function progressOf(list) {
    var out = { total: list.length, unseen: 0, learned: 0, half: 0, mastered: 0, review: 0 };
    list.forEach(function (e) { out[getMastery(e.id)]++; });
    return out;
  }

  function exportJSON() {
    return JSON.stringify(state, null, 2);
  }

  function importJSON(text) {
    var s = JSON.parse(text);
    if (typeof s !== 'object' || !s.mastery) throw new Error('格式不对');
    state = load();
    for (var k in defaults) if (k in s) state[k] = s[k];
    save();
  }

  function reset() {
    state = JSON.parse(JSON.stringify(defaults));
    save();
  }

  window.Store = {
    MASTERY: MASTERY,
    USER_FLAGS: USER_FLAGS,
    state: state,
    save: save,
    today: today,
    getMastery: getMastery,
    setMastery: setMastery,
    isFav: isFav,
    toggleFav: toggleFav,
    getFlags: getFlags,
    toggleFlag: toggleFlag,
    addRecent: addRecent,
    addReview: addReview,
    removeReview: removeReview,
    todayQueue: todayQueue,
    markDone: markDone,
    progressOf: progressOf,
    exportJSON: exportJSON,
    importJSON: importJSON,
    reset: reset
  };
})();

/* 墨点知识库 — 全局搜索（标题 / 内容 / 标签） */
(function () {
  'use strict';

  var esc = HL.esc;

  var state = {
    q: '',
    type: 'all',        // all | c | python | dict | exam
    sel: 0,
    results: []
  };

  function hayOf(e) {
    var parts = [e.title || e.word || '', e.summary || '', e.chapter || '',
      (e.tags || []).join(' '), e.meaning || '', e.usage || '', e.scene || '',
      e.explain || '', e.content || '', e.examTip || '', e.recite || '', e.memory || '',
      e.mnemonic || '', (e.collocations || []).join(' '), e.word || ''];
    return parts.join(' \n ').toLowerCase();
  }

  var index = null;
  function buildIndex() {
    index = App.all().map(function (e) {
      return { e: e, hay: hayOf(e) };
    });
  }

  function score(item, q) {
    var e = item.e;
    var t = (e.title || e.word || '').toLowerCase();
    var w = (e.word || '').toLowerCase();
    if (t === q || w === q) return 100;
    if (t.indexOf(q) === 0 || w.indexOf(q) === 0) return 80;
    if (t.indexOf(q) >= 0 || w.indexOf(q) >= 0) return 60;
    if ((e.tags || []).join(' ').toLowerCase().indexOf(q) >= 0) return 45;
    if ((e.chapter || '').toLowerCase().indexOf(q) >= 0) return 35;
    if ((e.summary || '').toLowerCase().indexOf(q) >= 0) return 30;
    if (item.hay.indexOf(q) >= 0) return 15;
    return 0;
  }

  function search() {
    if (!index) buildIndex();
    var q = state.q.trim().toLowerCase();
    if (!q) { state.results = []; return; }
    state.results = index
      .filter(function (it) {
        return state.type === 'all' || it.e.module === state.type;
      })
      .map(function (it) {
        return { e: it.e, s: score(it, q) };
      })
      .filter(function (r) { return r.s > 0; })
      .sort(function (a, b) { return b.s - a.s; })
      .slice(0, 40)
      .map(function (r) { return r.e; });
    if (state.sel >= state.results.length) state.sel = 0;
  }

  function snippet(e, q) {
    var fields = [e.summary, e.usage, e.meaning, e.explain, e.content, e.scene];
    var text = '';
    for (var i = 0; i < fields.length; i++) {
      if (fields[i] && fields[i].toLowerCase().indexOf(q) >= 0) { text = fields[i]; break; }
    }
    if (!text) text = fields.find(function (f) { return !!f; }) || '';
    var lower = text.toLowerCase();
    var idx = lower.indexOf(q);
    if (idx > 60) text = '…' + text.slice(idx - 40);
    var h = esc(text.slice(0, 150));
    var re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig');
    return h.replace(re, '<mark>$1</mark>');
  }

  function render() {
    var box = document.getElementById('searchResults');
    if (!box) return;
    search();
    if (!state.q.trim()) {
      box.innerHTML = '<div class="sr-empty">输入关键词开始搜索，支持标题、内容、标签。<br>试试：printf / 指针 / 进程 / dict / 栈</div>';
      return;
    }
    if (!state.results.length) {
      box.innerHTML = '<div class="sr-empty">没有找到「' + esc(state.q) + '」相关内容</div>';
      return;
    }
    box.innerHTML = state.results.map(function (e, i) {
      var mm = UI.META[e.module];
      return '<div class="sr-item ' + (i === state.sel ? 'sel' : '') + '" data-action="goto-entry" data-id="' + esc(e.id) + '">' +
        '<span class="chip ' + ('mod-' + e.module) + '">' + esc(mm.name) + '</span>' +
        '<div class="grow" style="flex:1;min-width:0">' +
        '<div class="t">' + esc(e.title || e.word) + '</div>' +
        '<div class="snip">' + snippet(e, state.q.trim().toLowerCase()) + '</div>' +
        '</div></div>';
    }).join('');
  }

  function open() {
    var ov = document.getElementById('searchOverlay');
    if (!ov) return;
    ov.hidden = false;
    state.sel = 0;
    render();
    var inp = document.getElementById('searchInput');
    if (inp) { inp.value = state.q; inp.focus(); inp.select(); }
  }

  function close() {
    var ov = document.getElementById('searchOverlay');
    if (ov) ov.hidden = true;
  }

  function setType(t) {
    state.type = t;
    var bar = document.getElementById('searchFilters');
    if (bar) {
      Array.prototype.forEach.call(bar.querySelectorAll('.chip'), function (c) {
        c.classList.toggle('is-on', c.getAttribute('data-value') === t);
      });
    }
    render();
  }

  function move(delta) {
    if (!state.results.length) return;
    state.sel = (state.sel + delta + state.results.length) % state.results.length;
    render();
    var box = document.getElementById('searchResults');
    var item = box && box.querySelector('.sr-item.sel');
    if (item && item.scrollIntoView) item.scrollIntoView({ block: 'nearest' });
  }

  function enter() {
    var e = state.results[state.sel];
    if (e) { close(); App.openEntry(e.id); }
  }

  window.Search = {
    state: state,
    open: open,
    close: close,
    render: render,
    setType: setType,
    move: move,
    enter: enter,
    invalidate: function () { index = null; }
  };
})();

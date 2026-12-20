/* 墨点知识库 — 路由 / 事件 / 启动 */
(function () {
  'use strict';

  var esc = HL.esc;
  var DATA = window.KB_DATA || {};
  var flat = null;
  var byIdMap = null;

  function build() {
    flat = [];
    byIdMap = {};
    ['c', 'python', 'dict', 'exam'].forEach(function (k) {
      (DATA[k] || []).forEach(function (e) {
        if (!e || !e.id) return;
        e.module = e.module || k;
        flat.push(e);
        byIdMap[e.id] = e;
      });
    });
    Search.invalidate();
  }

  function all() { if (!flat) build(); return flat; }
  function byId(id) { if (!flat) build(); return byIdMap[id]; }
  function byModule(k) { return all().filter(function (e) { return e.module === k; }); }

  /* ---------- 路由 ---------- */

  function parseHash() {
    var h = location.hash.replace(/^#/, '');
    if (!h || h === '/') return { name: 'home' };
    if (h.indexOf('/entry/') === 0) return { name: 'entry', id: h.slice(7) };
    if (h === '/c' || h === '/python') return { name: 'module', key: h.slice(1) };
    if (h === '/dict') return { name: 'dict' };
    if (h === '/exam') return { name: 'exam' };
    if (h === '/review') return { name: 'review' };
    return { name: 'home' };
  }

  function render() {
    var r = parseHash();
    var main = document.getElementById('main');
    var html = '';
    if (r.name === 'home') html = Pages.home();
    else if (r.name === 'module') html = Pages.modulePage(r.key);
    else if (r.name === 'dict') html = Pages.dictPage();
    else if (r.name === 'exam') html = Pages.examPage();
    else if (r.name === 'review') html = Pages.reviewPage();
    else if (r.name === 'entry') html = Pages.entryPage(r.id);
    main.innerHTML = html;

    /* 导航高亮 */
    var route = r.name === 'module' ? '/' + r.key : r.name === 'home' ? '/' : '/' + r.name;
    document.querySelectorAll('.mainnav a, .tabbar a').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-route') === route);
    });

    /* 单条目页自动展开 */
    if (r.name === 'entry') {
      var card = document.getElementById('entry-' + r.id);
      if (card) {
        card.classList.add('open');
        UI.open.add(r.id);
      }
    }
    window.scrollTo(0, 0);
  }

  function openEntry(id) {
    var e = byId(id);
    if (!e) return;
    Store.addRecent(id);
    UI.open.add(id);
    location.hash = '#/entry/' + id;
    if (parseHash().name === 'entry' && document.getElementById('entry-' + id)) render();
  }

  /* ---------- 主题 ---------- */

  function applyTheme(t) {
    var dark = t === 'dark' ||
      (t === 'auto' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  }

  function toggleTheme() {
    var cur = Store.state.theme || 'auto';
    var next = cur === 'dark' ? 'light' : 'dark';
    Store.state.theme = next;
    Store.save();
    applyTheme(next);
    UI.toast(next === 'dark' ? '已切换到夜读模式' : '已切换到日间模式');
  }

  /* ---------- 复习抽题 ---------- */

  function startReview(mode) {
    var st = Pages.reviewState;
    st.mode = mode || st.mode;
    var pool = [];
    if (st.mode === 'today') pool = Store.todayQueue().map(byId).filter(Boolean);
    else if (st.mode === 'dict') pool = byModule('dict');
    else if (st.mode === 'c') pool = byModule('c');
    else if (st.mode === 'python') pool = byModule('python');
    else if (st.mode === 'exam') pool = byModule('exam');

    if (!pool.length) {
      if (st.mode === 'today') {
        UI.toast('今日复习队列是空的，先去挑几条加入复习');
        st.mode = 'dict';
        render();
        return;
      }
      pool = all();
    }
    /* 洗牌 */
    pool = pool.slice();
    for (var i = pool.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = pool[i]; pool[i] = pool[j]; pool[j] = t;
    }
    st.queue = pool.slice(0, st.count).map(function (e) { return e.id; });
    st.idx = 0;
    st.revealed = false;
    st.ok = st.fuzzy = st.forgot = 0;
    location.hash = '#/review';
    render();
  }

  function grade(v) {
    var st = Pages.reviewState;
    var id = st.queue[st.idx];
    if (!id) return;
    if (v === 'ok') {
      Store.setMastery(id, 'mastered');
      Store.removeReview(id);
      st.ok = (st.ok || 0) + 1;
    } else if (v === 'fuzzy') {
      Store.setMastery(id, 'half');
      Store.addReview(id);
      st.fuzzy = (st.fuzzy || 0) + 1;
    } else {
      Store.setMastery(id, 'review');
      Store.addReview(id);
      st.forgot = (st.forgot || 0) + 1;
    }
    Store.markDone(id);
    st.idx++;
    st.revealed = false;
    render();
  }

  /* ---------- 数据导入导出 ---------- */

  function exportData() {
    var blob = new Blob([Store.exportJSON()], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'mox-kb-progress-' + Store.today() + '.json';
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
    UI.toast('已导出学习记录');
  }

  function importData() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.onchange = function () {
      var f = input.files[0];
      if (!f) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          Store.importJSON(reader.result);
          UI.toast('导入成功');
          render();
        } catch (e) {
          UI.toast('导入失败：' + e.message);
        }
      };
      reader.readAsText(f);
    };
    input.click();
  }

  /* ---------- 全局事件 ---------- */

  function onClick(ev) {
    var el = ev.target.closest('[data-action]');
    if (!el) return;
    var act = el.getAttribute('data-action');
    var id = el.getAttribute('data-id');

    switch (act) {
      case 'toggle-card': {
        ev.preventDefault();
        var card = el.closest('.card');
        if (!card) return;
        var open = card.classList.toggle('open');
        if (open) UI.open.add(id); else UI.open.delete(id);
        if (open) Store.addRecent(id);
        break;
      }
      case 'set-mastery':
        Store.setMastery(id, el.getAttribute('data-v'));
        UI.toast('已更新掌握程度');
        render();
        break;
      case 'toggle-flag': {
        var f = el.getAttribute('data-flag');
        var on = Store.toggleFlag(id, f);
        UI.toast(on ? '已标记「' + f + '」' : '已取消「' + f + '」');
        render();
        break;
      }
      case 'toggle-fav': {
        var fav = Store.toggleFav(id);
        UI.toast(fav ? '已收藏' : '已取消收藏');
        render();
        break;
      }
      case 'add-review':
        Store.addReview(id);
        Store.setMastery(id, 'review');
        UI.toast('已加入今日复习队列');
        render();
        break;
      case 'remove-review':
        Store.removeReview(id);
        UI.toast('已移出复习队列');
        render();
        break;
      case 'goto-entry':
        ev.preventDefault();
        Search.close();
        openEntry(id);
        break;
      case 'scroll-entry': {
        ev.preventDefault();
        var target = document.getElementById('entry-' + id);
        if (target) {
          document.querySelectorAll('.card').forEach(function (c) { c.classList.remove('open'); });
          UI.open.add(id);
          target.classList.add('open');
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          Store.addRecent(id);
        }
        break;
      }
      case 'filter-tag': {
        var t = el.getAttribute('data-tag');
        Pages.filters.tag = Pages.filters.tag === t ? null : t;
        render();
        break;
      }
      case 'filter-flag': {
        var fl = el.getAttribute('data-flag');
        Pages.filters.flag = Pages.filters.flag === fl ? null : fl;
        render();
        break;
      }
      case 'filter-mastery': {
        var v = el.getAttribute('data-v');
        Pages.filters.mastery = Pages.filters.mastery === v ? null : v;
        render();
        break;
      }
      case 'clear-filters':
        Pages.filters.tag = Pages.filters.flag = Pages.filters.mastery = null;
        Pages.filters.q = '';
        render();
        break;
      case 'toggle-side-group':
        el.closest('.side-group').classList.toggle('collapsed');
        break;
      case 'copy-code': {
        var pre = document.getElementById(el.getAttribute('data-target'));
        if (pre && navigator.clipboard) {
          navigator.clipboard.writeText(pre.textContent).then(function () { UI.toast('代码已复制'); });
        }
        break;
      }
      case 'toggle-answer': {
        var box = document.getElementById(el.getAttribute('data-target'));
        if (box) {
          box.hidden = !box.hidden;
          el.textContent = box.hidden ? '显示答案 ▾' : '隐藏答案 ▴';
        }
        break;
      }
      case 'flip':
        el.classList.toggle('flipped');
        break;
      case 'draw-random': {
        var wrap = document.getElementById('flashWrap');
        if (wrap) wrap.innerHTML = Pages.randomFlashHTML(4);
        break;
      }
      case 'draw-random-dict': {
        var pool = byModule('dict').slice();
        var picks = [];
        for (var i = 0; i < 5 && pool.length; i++) {
          picks.push(pool.splice(Math.floor(Math.random() * pool.length), 1)[0]);
        }
        Pages.reviewState.mode = 'dict';
        Pages.reviewState.queue = picks.map(function (e) { return e.id; });
        Pages.reviewState.count = 5;
        Pages.reviewState.idx = 0;
        Pages.reviewState.revealed = false;
        Pages.reviewState.ok = Pages.reviewState.fuzzy = Pages.reviewState.forgot = 0;
        location.hash = '#/review';
        render();
        break;
      }
      case 'dict-lang':
        Pages.dictState.lang = el.getAttribute('data-v');
        render();
        break;
      case 'dict-kind':
        Pages.dictState.kind = Pages.dictState.kind === el.getAttribute('data-v') ? 'all' : el.getAttribute('data-v');
        render();
        break;
      case 'exam-star':
        Pages.examState.minStar = +el.getAttribute('data-v');
        render();
        break;
      case 'exam-qtype':
        Pages.examState.qtype = el.getAttribute('data-v');
        render();
        break;
      case 'review-mode':
        Pages.reviewState.mode = el.getAttribute('data-v');
        render();
        break;
      case 'review-count':
        Pages.reviewState.count = +el.getAttribute('data-v');
        render();
        break;
      case 'review-start':
      case 'start-review':
        startReview(el.getAttribute('data-mode') || Pages.reviewState.mode);
        break;
      case 'review-reveal':
        Pages.reviewState.revealed = true;
        render();
        break;
      case 'review-grade':
        grade(el.getAttribute('data-v'));
        break;
      case 'review-skip':
        Pages.reviewState.idx++;
        Pages.reviewState.revealed = false;
        render();
        break;
      case 'review-restart':
        startReview(Pages.reviewState.mode);
        break;
      case 'review-exit':
        Pages.reviewState.queue = [];
        Pages.reviewState.idx = 0;
        render();
        break;
      case 'open-search':
        Search.open();
        break;
      case 'close-search':
        Search.close();
        break;
      case 'sf-type':
        Search.setType(el.getAttribute('data-value'));
        break;
      case 'toggle-theme':
        toggleTheme();
        break;
      case 'export-data':
        exportData();
        break;
      case 'import-data':
        importData();
        break;
      case 'reset-data':
        if (confirm('确定清空所有学习记录（掌握程度、收藏、复习队列）？此操作不可撤销。')) {
          Store.reset();
          UI.toast('学习记录已清空');
          render();
        }
        break;
      case 'scroll-to': {
        var tgt = document.getElementById(el.getAttribute('data-target'));
        if (tgt) tgt.scrollIntoView({ behavior: 'smooth', block: 'start' });
        break;
      }
    }
  }

  function onInput(ev) {
    if (ev.target.id === 'searchInput') {
      Search.state.q = ev.target.value;
      Search.state.sel = 0;
      Search.render();
      return;
    }
    if (ev.target.id === 'dictSearch') {
      Pages.dictState.q = ev.target.value;
      clearTimeout(onInput._t);
      onInput._t = setTimeout(function () {
        render();
        var inp = document.getElementById('dictSearch');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }, 220);
      return;
    }
    if (ev.target.id === 'modSearch') {
      Pages.filters.q = ev.target.value;
      clearTimeout(onInput._t2);
      onInput._t2 = setTimeout(function () {
        render();
        var inp = document.getElementById('modSearch');
        if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
      }, 220);
    }
  }

  function onKeydown(ev) {
    var typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName);
    if (ev.key === '/' && !typing) {
      ev.preventDefault();
      Search.open();
      return;
    }
    var ov = document.getElementById('searchOverlay');
    if (ov && !ov.hidden) {
      if (ev.key === 'Escape') { Search.close(); }
      else if (ev.key === 'ArrowDown') { ev.preventDefault(); Search.move(1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); Search.move(-1); }
      else if (ev.key === 'Enter') { ev.preventDefault(); Search.enter(); }
      return;
    }
    if (ev.key === 'Escape') Search.close();
  }

  /* ---------- 启动 ---------- */

  function init() {
    build();
    applyTheme(Store.state.theme || 'auto');
    render();

    document.addEventListener('click', onClick);
    document.addEventListener('input', onInput);
    document.addEventListener('keydown', onKeydown);
    window.addEventListener('hashchange', function () {
      render();
      var r = parseHash();
      if (r.name !== 'entry') window.scrollTo(0, 0);
    });
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function () {
        if ((Store.state.theme || 'auto') === 'auto') applyTheme('auto');
      });
    }

    /* 搜索浮层点击遮罩关闭 */
    document.getElementById('searchOverlay').addEventListener('click', function (ev) {
      if (ev.target === this) Search.close();
    });
  }

  window.App = {
    all: all,
    byId: byId,
    byModule: byModule,
    render: render,
    openEntry: openEntry,
    init: init
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* 墨点知识库 — 页面渲染 */
(function () {
  'use strict';

  var esc = HL.esc;
  var filters = { tag: null, flag: null, mastery: null, q: '' };

  /* ================= 仪表盘 ================= */

  function home() {
    var all = App.all();
    var prog = Store.progressOf(all);
    var q = Store.todayQueue();
    var recent = (Store.state.recent || []).map(function (r) { return App.byId(r.id); }).filter(Boolean);
    var added = all.slice().sort(function (a, b) { return (b.added || '').localeCompare(a.added || ''); }).slice(0, 6);
    var hot = all.filter(function (e) {
      return (e.flags || []).some(function (f) { return f === '高频' || f === '必背'; });
    }).slice(0, 6);

    var hour = new Date().getHours();
    var greetWord = hour < 6 ? '夜深了，注意休息' : hour < 12 ? '早上好，开始今天的学习' : hour < 18 ? '下午好，继续推进' : '晚上好，复盘一下今天';

    var h = '<div class="wrap">';

    /* 问候 */
    h += '<div class="greet">' +
      '<div class="date">' + Store.today() + ' · 今日已复习 ' + ((Store.state.done[Store.today()] || []).length) + ' 项</div>' +
      '<h1>' + greetWord + '</h1>' +
      '<p>共 <b>' + all.length + '</b> 条内容在库里：已掌握 <b>' + prog.mastered + '</b>，需复习 <b>' + prog.review + '</b>，今天待复习 <b>' + q.length + '</b> 项。</p>' +
      '<div class="greet-actions">' +
      '<button class="btn" data-action="start-review" data-mode="today">开始今日复习 · ' + q.length + '</button>' +
      '<button class="btn-ghost" data-action="scroll-to" data-target="randomBox">随机抽题</button>' +
      '<button class="btn-ghost" data-action="open-search">搜索  /</button>' +
      '</div></div>';

    h += '<div class="dash-grid" style="margin-top:16px">';

    /* 统计 */
    h += '<div class="tile col-4"><div class="tile-title">掌握总览</div>' +
      '<div class="stat-big">' + prog.mastered + '<small>/ ' + prog.total + ' 已掌握</small></div>' +
      '<div class="meter" style="--spine:var(--c-exam)"><div class="meter-bar"><i style="width:' +
      (prog.total ? Math.round(prog.mastered / prog.total * 100) : 0) + '%"></i></div></div>' +
      '<div class="stat-sub">已学 ' + prog.learned + ' · 半会 ' + prog.half + ' · 未学 ' + prog.unseen + '</div></div>';

    h += '<div class="tile col-4"><div class="tile-title">今日复习</div>' +
      '<div class="stat-big">' + q.length + '<small>项待完成</small></div>' +
      '<div class="stat-sub">复习队列 ' + Store.state.review.length + ' 项 · 收藏 ' + Store.state.favs.length + ' 项</div>' +
      (q.length ? '<div class="list" style="margin-top:10px">' + q.slice(0, 3).map(function (id) {
        var e = App.byId(id);
        return e ? '<div class="list-item" data-action="goto-entry" data-id="' + esc(id) + '"><span class="t">' + esc(e.title || e.word) + '</span></div>' : '';
      }).join('') + '</div>' : '<div class="stat-sub" style="margin-top:8px">队列是空的，点下面按钮加几个 →</div>') +
      '</div>';

    h += '<div class="tile col-4"><div class="tile-title">最近学习</div>' +
      (recent.length
        ? '<div class="list">' + recent.slice(0, 4).map(function (e, i) {
            return '<div class="list-item" data-action="goto-entry" data-id="' + esc(e.id) + '">' +
              '<span class="chip ' + ('mod-' + e.module) + '">' + esc(UI.META[e.module].name.slice(0, 2)) + '</span>' +
              '<span class="t">' + esc(e.title || e.word) + '</span>' +
              '<span class="when">' + UI.fmtDate(new Date((Store.state.recent[i] || {}).ts || Date.now()).toISOString().slice(0, 10)) + '</span></div>';
          }).join('') + '</div>'
        : '<div class="stat-sub">还没有学习记录，点开任意条目就会记录。</div>') +
      '</div>';

    /* 模块入口 */
    h += '<div class="tile col-12"><div class="tile-title">快捷入口</div><div class="mod-links">' +
      ['c', 'python', 'dict', 'exam'].map(function (k) {
        var m = UI.META[k];
        var n = App.byModule(k).length;
        return '<a class="mod-link" style="--spine:' + m.spine + '" href="' + m.route + '">' +
          '<span class="glyph">' + m.glyph + '</span>' +
          '<span><span class="t">' + m.full + '</span><br><span class="d">' + n + ' 条 · ' + m.lead + '</span></span></a>';
      }).join('') + '</div></div>';

    /* 最近新增 */
    h += '<div class="tile col-6"><div class="tile-title">最近新增词条</div><div class="list">' +
      added.map(function (e) {
        return '<div class="list-item" data-action="goto-entry" data-id="' + esc(e.id) + '">' +
          '<span class="chip ' + ('mod-' + e.module) + '">' + esc(UI.META[e.module].name.slice(0, 2)) + '</span>' +
          '<span class="t">' + esc(e.title || e.word) + '<span class="sub">' + esc((e.summary || e.meaning || '').slice(0, 40)) + '</span></span>' +
          '<span class="when">' + esc(e.added || '') + '</span></div>';
      }).join('') + '</div></div>';

    /* 高频考点 */
    h += '<div class="tile col-6"><div class="tile-title">高频考点 / 必背</div><div class="list">' +
      hot.map(function (e) {
        return '<div class="list-item" data-action="goto-entry" data-id="' + esc(e.id) + '">' +
          '<span class="chip ' + ('mod-' + e.module) + '">' + esc(UI.META[e.module].name.slice(0, 2)) + '</span>' +
          '<span class="t">' + esc(e.title || e.word) + '<span class="sub">' + esc((e.summary || e.meaning || '').slice(0, 42)) + '</span></span>' +
          (e.importance ? '<span class="when">★' + e.importance + '</span>' : '') + '</div>';
      }).join('') + '</div></div>';

    /* 随机复习 */
    h += '<div class="tile col-12" id="randomBox"><div class="tile-title">随机复习 · 点卡片翻面' +
      '<button class="btn-ghost btn-sm" data-action="draw-random">换一组</button></div>' +
      '<div class="flash-wrap" id="flashWrap">' + randomFlashHTML(4) + '</div></div>';

    /* 分模块进度 */
    h += '<div class="tile col-12"><div class="tile-title">分模块掌握进度</div>' +
      '<div class="dash-grid">' + ['c', 'python', 'dict', 'exam'].map(function (k) {
        var p = Store.progressOf(App.byModule(k));
        var m = UI.META[k];
        return '<div class="col-6 meter" style="--spine:' + m.spine + '">' +
          '<div class="meter-row"><span>' + m.name + '</span><b>' + p.mastered + ' / ' + p.total + '</b></div>' +
          '<div class="meter-bar"><i style="width:' + (p.total ? Math.round(p.mastered / p.total * 100) : 0) + '%"></i></div></div>';
      }).join('') + '</div></div>';

    /* 数据管理 */
    h += '<div class="tile col-12"><div class="tile-title">学习记录（保存在本浏览器）</div>' +
      '<div class="chip-row">' +
      '<button class="btn-ghost btn-sm" data-action="export-data">导出学习记录</button>' +
      '<button class="btn-ghost btn-sm" data-action="import-data">导入学习记录</button>' +
      '<button class="btn-ghost btn-sm" data-action="reset-data">清空学习记录</button>' +
      '</div><div class="stat-sub" style="margin-top:8px">换电脑/换浏览器前先导出一份 JSON 备份。</div></div>';

    h += '</div></div>';
    return h;
  }

  function randomFlashHTML(n) {
    var pool = App.byModule('dict');
    var picks = [];
    var used = {};
    while (picks.length < n && picks.length < pool.length) {
      var i = Math.floor(Math.random() * pool.length);
      if (!used[i]) { used[i] = 1; picks.push(pool[i]); }
    }
    return picks.map(function (e) {
      return '<div class="flash" data-action="flip">' +
        '<div class="flash-inner">' +
        '<div class="flash-face flash-front">' +
        '<div class="hint">' + esc(e.lang || '') + ' · ' + esc(e.kind || '术语') + '</div>' +
        '<div class="big">' + esc(e.word) + '</div>' +
        '<div class="small">点击卡片看它是干嘛的</div>' +
        '</div>' +
        '<div class="flash-face flash-back">' +
        '<div class="hint">' + esc(e.word) + '</div>' +
        '<div class="small"><b>' + esc(e.meaning) + '</b><br>' + esc((e.usage || '').slice(0, 90)) + '</div>' +
        '<div class="flash-actions">' +
        '<button class="act-btn" data-action="goto-entry" data-id="' + esc(e.id) + '">看完整词条</button>' +
        '</div></div></div></div>';
    }).join('');
  }

  /* ================= C / Python 模块页 ================= */

  function modulePage(key) {
    var m = UI.META[key];
    var all = App.byModule(key);
    var prog = Store.progressOf(all);

    /* 章节顺序 */
    var chapterOrder = [];
    all.forEach(function (e) { if (chapterOrder.indexOf(e.chapter) < 0) chapterOrder.push(e.chapter); });

    var shown = all.filter(function (e) {
      if (filters.tag && (e.tags || []).indexOf(filters.tag) < 0) return false;
      if (filters.flag && ((e.flags || []).indexOf(filters.flag) < 0 && (Store.getFlags(e.id) || []).indexOf(filters.flag) < 0)) return false;
      if (filters.mastery && Store.getMastery(e.id) !== filters.mastery) return false;
      if (filters.q) {
        var q = filters.q.toLowerCase();
        var hay = ((e.title || '') + ' ' + (e.summary || '') + ' ' + (e.chapter || '') + ' ' + (e.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    var h = '<div class="wrap">';
    h += '<div class="mod-hero" style="--spine:' + m.spine + '" data-glyph="' + m.glyph + '">' +
      '<div class="eyebrow">' + m.eyebrow + '</div>' +
      '<h1 class="page-title">' + m.full + '</h1>' +
      '<p class="page-lead">' + m.lead + '</p>' +
      '<div class="mod-stats">' +
      '<span><b>' + all.length + '</b>知识点</span>' +
      '<span><b>' + prog.mastered + '</b>已掌握</span>' +
      '<span><b>' + prog.half + '</b>半会</span>' +
      '<span><b>' + prog.review + '</b>需复习</span>' +
      '</div></div>';

    /* 筛选条 */
    h += '<div class="tile" style="margin-bottom:16px"><div class="chip-row">' +
      '<input id="modSearch" placeholder="在本模块内搜索…" value="' + esc(filters.q) +
      '" style="flex:1;min-width:150px;padding:8px 14px;border-radius:999px;border:1px solid var(--line);background:var(--paper-2);color:var(--ink);outline:none;font-family:var(--font-body);font-size:13.5px">' +
      ['高频', '易错', '必背', '考前看'].map(function (f) {
        return '<button class="chip ' + (filters.flag === f ? 'is-on' : '') + '" data-action="filter-flag" data-flag="' + f + '">' + f + '</button>';
      }).join('') +
      '<span style="color:var(--ink-3);font-size:12px">|</span>' +
      ['unseen', 'learned', 'half', 'mastered', 'review'].map(function (v) {
        var lbl = ''; Store.MASTERY.forEach(function (x) { if (x.v === v) lbl = x.label; });
        return '<button class="chip ' + (filters.mastery === v ? 'is-on' : '') + '" data-action="filter-mastery" data-v="' + v + '">' + lbl + '</button>';
      }).join('') +
      ((filters.tag || filters.flag || filters.mastery || filters.q)
        ? '<button class="chip is-on" data-action="clear-filters">✕ 清除筛选</button>' : '') +
      '</div>' +
      (filters.tag ? '<div style="margin-top:10px"><span class="chip tag">标签：' + esc(filters.tag) + ' <b data-action="filter-tag" data-tag="' + esc(filters.tag) + '">✕</b></span></div>' : '') +
      '</div>';

    /* 布局 */
    h += '<div class="mod-layout"><aside class="mod-side"><div class="side-card">';
    h += '<div class="tile-title" style="padding:4px 10px 8px">章节目录</div>';
    chapterOrder.forEach(function (ch) {
      var items = shown.filter(function (e) { return e.chapter === ch; });
      var total = all.filter(function (e) { return e.chapter === ch; }).length;
      h += '<div class="side-group"><button class="side-head" data-action="toggle-side-group">' +
        '<span>' + esc(ch) + '</span><span class="cnt">' + items.length + '/' + total + ' <span class="caret">▾</span></span></button>' +
        '<div class="side-links">' + items.map(function (e) {
          return '<a href="#entry-' + esc(e.id) + '" data-action="scroll-entry" data-id="' + esc(e.id) + '">' +
            '<span>' + esc(e.title || e.word) + '</span><span class="m">' + masteryShort(e.id) + '</span></a>';
        }).join('') + '</div></div>';
    });
    h += '</div></aside>';

    h += '<div class="cards">';
    if (!shown.length) {
      h += '<div class="empty"><div class="big">没有匹配的内容</div>换个筛选条件试试，或者清除筛选。</div>';
    } else {
      var lastCh = null;
      shown.forEach(function (e) {
        if (e.chapter !== lastCh) {
          lastCh = e.chapter;
          h += '<h2 class="section-title" id="ch-' + esc(e.chapter) + '">' + esc(e.chapter) + '</h2>';
        }
        h += UI.entryCard(e);
      });
    }
    h += '</div></div></div>';
    return h;
  }

  function masteryShort(id) {
    var v = Store.getMastery(id);
    var lbl = '';
    Store.MASTERY.forEach(function (x) { if (x.v === v) lbl = x.label; });
    return v === 'unseen' ? '' : lbl;
  }

  /* ================= 词典页 ================= */

  var dictState = { q: '', lang: 'all', kind: 'all' };

  function dictPage() {
    var all = App.byModule('dict');
    var langs = [];
    all.forEach(function (e) { if (e.lang && langs.indexOf(e.lang) < 0) langs.push(e.lang); });
    var kinds = [];
    all.forEach(function (e) { if (e.kind && kinds.indexOf(e.kind) < 0) kinds.push(e.kind); });

    var shown = all.filter(function (e) {
      if (dictState.lang !== 'all' && e.lang !== dictState.lang) return false;
      if (dictState.kind !== 'all' && e.kind !== dictState.kind) return false;
      if (dictState.q) {
        var q = dictState.q.toLowerCase();
        var hay = ((e.word || '') + ' ' + (e.meaning || '') + ' ' + (e.usage || '') + ' ' + (e.kind || '') + ' ' + (e.tags || []).join(' ')).toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    var m = UI.META.dict;
    var h = '<div class="wrap">';
    h += '<div class="mod-hero" style="--spine:' + m.spine + '" data-glyph="' + m.glyph + '">' +
      '<div class="eyebrow">' + m.eyebrow + '</div>' +
      '<h1 class="page-title">' + m.full + '</h1>' +
      '<p class="page-lead">' + m.lead + '</p>' +
      '<div class="dict-search">' +
      '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>' +
      '<input id="dictSearch" placeholder="查一个单词是干嘛的… 例如 printf / list / self / 栈" value="' + esc(dictState.q) + '">' +
      '<button class="btn btn-sm" data-action="draw-random-dict">随机 5 个</button>' +
      '</div>' +
      '<div class="chip-row" style="margin-top:12px">' +
      '<button class="chip ' + (dictState.lang === 'all' ? 'is-on' : '') + '" data-action="dict-lang" data-v="all">全部语言</button>' +
      langs.map(function (l) {
        return '<button class="chip ' + (dictState.lang === l ? 'is-on' : '') + '" data-action="dict-lang" data-v="' + esc(l) + '">' + esc(l) + '</button>';
      }).join('') +
      '<span style="color:var(--ink-3);font-size:12px">|</span>' +
      kinds.map(function (k) {
        return '<button class="chip ' + (dictState.kind === k ? 'is-on' : '') + '" data-action="dict-kind" data-v="' + esc(k) + '">' + esc(k) + '</button>';
      }).join('') +
      '</div></div>';

    h += '<div class="stat-sub" style="margin:0 0 12px">共 ' + shown.length + ' 个词条' + (dictState.q ? '，匹配「' + esc(dictState.q) + '」' : '') + '</div>';

    if (!shown.length) {
      h += '<div class="empty"><div class="big">没有找到</div>换个词试试，比如 <code class="inline-code">printf</code> / <code class="inline-code">dict</code> / <code class="inline-code">指针</code> / <code class="inline-code">进程</code></div>';
    } else {
      h += '<div class="dict-grid">' + shown.map(function (e) {
        return '<div class="term-card" style="--spine:' + m.spine + '" data-action="goto-entry" data-id="' + esc(e.id) + '">' +
          '<div class="word"><span>' + esc(e.word) + '</span><span class="badge">' + esc(e.lang || '') + '</span></div>' +
          '<div class="mean">' + esc(e.meaning || '') + '</div>' +
          '<div class="chip-row"><span class="chip flag-plain">' + esc(e.kind || '术语') + '</span>' +
          UI.masteryChip(e.id) + UI.flagChips(e) + '</div></div>';
      }).join('') + '</div>';
    }

    h += '</div>';
    return h;
  }

  /* ================= 专升本考点页 ================= */

  var examState = { minStar: 0, qtype: 'all' };

  var EXAM_CH_ORDER = ['计算机基础', '进制与编码', '操作系统', '办公软件', '计算机网络', '多媒体技术', '信息安全', '数据结构', '数据库基础', '程序设计基础', '软件工程与新技术'];

  function examPage() {
    var all = App.byModule('exam');
    all.sort(function (a, b) {
      var ra = EXAM_CH_ORDER.indexOf(a.chapter); if (ra < 0) ra = 99;
      var rb = EXAM_CH_ORDER.indexOf(b.chapter); if (rb < 0) rb = 99;
      return ra - rb;
    });
    var chapterOrder = [];
    all.forEach(function (e) { if (chapterOrder.indexOf(e.chapter) < 0) chapterOrder.push(e.chapter); });
    var qtypes = [];
    all.forEach(function (e) { (e.qtypes || []).forEach(function (t) { if (qtypes.indexOf(t) < 0) qtypes.push(t); }); });

    var shown = all.filter(function (e) {
      if (examState.minStar && (e.importance || 0) < examState.minStar) return false;
      if (examState.qtype !== 'all' && (e.qtypes || []).indexOf(examState.qtype) < 0) return false;
      return true;
    });

    var m = UI.META.exam;
    var h = '<div class="wrap">';
    h += '<div class="mod-hero" style="--spine:' + m.spine + '" data-glyph="' + m.glyph + '">' +
      '<div class="eyebrow">' + m.eyebrow + '</div>' +
      '<h1 class="page-title">' + m.full + '</h1>' +
      '<p class="page-lead">' + m.lead + '</p>' +
      '<div class="mod-stats">' +
      '<span><b>' + all.length + '</b>考点</span>' +
      '<span><b>' + chapterOrder.length + '</b>章节</span>' +
      '<span><b>' + all.filter(function (e) { return (e.importance || 0) >= 4; }).length + '</b>高重要度</span>' +
      '</div>' +
      '<div class="chip-row" style="margin-top:14px">' +
      '<button class="chip ' + (examState.minStar === 0 ? 'is-on' : '') + '" data-action="exam-star" data-v="0">全部</button>' +
      [5, 4].map(function (n) {
        return '<button class="chip ' + (examState.minStar === n ? 'is-on' : '') + '" data-action="exam-star" data-v="' + n + '">★' + n + '+ 重要</button>';
      }).join('') +
      '<span style="color:var(--ink-3);font-size:12px">|</span>' +
      '<button class="chip ' + (examState.qtype === 'all' ? 'is-on' : '') + '" data-action="exam-qtype" data-v="all">全部题型</button>' +
      qtypes.map(function (t) {
        return '<button class="chip ' + (examState.qtype === t ? 'is-on' : '') + '" data-action="exam-qtype" data-v="' + esc(t) + '">' + esc(t) + '</button>';
      }).join('') +
      '</div></div>';

    h += '<div class="mod-layout"><aside class="mod-side"><div class="side-card">';
    h += '<div class="tile-title" style="padding:4px 10px 8px">考试章节</div>';
    chapterOrder.forEach(function (ch) {
      var items = shown.filter(function (e) { return e.chapter === ch; });
      h += '<div class="side-group"><button class="side-head" data-action="toggle-side-group">' +
        '<span>' + esc(ch) + '</span><span class="cnt">' + items.length + ' <span class="caret">▾</span></span></button>' +
        '<div class="side-links">' + items.map(function (e) {
          return '<a href="#entry-' + esc(e.id) + '" data-action="scroll-entry" data-id="' + esc(e.id) + '">' +
            '<span>' + esc(e.title) + '</span><span class="m">' + masteryShort(e.id) + '</span></a>';
        }).join('') + '</div></div>';
    });
    h += '</div></aside>';

    h += '<div class="cards">';
    if (!shown.length) {
      h += '<div class="empty"><div class="big">没有匹配的考点</div>放宽筛选条件试试。</div>';
    } else {
      var lastCh = null;
      shown.forEach(function (e) {
        if (e.chapter !== lastCh) {
          lastCh = e.chapter;
          h += '<h2 class="section-title">' + esc(e.chapter) + '</h2>';
        }
        h += UI.entryCard(e);
      });
    }
    h += '</div></div></div>';
    return h;
  }

  /* ================= 随机复习页 ================= */

  var reviewState = { mode: 'today', count: 5, queue: [], idx: 0, revealed: false, done: 0 };

  function reviewPage() {
    var h = '<div class="wrap">';
    h += '<div class="eyebrow">REVIEW / 随机复习</div>' +
      '<h1 class="page-title">随机复习</h1>' +
      '<p class="page-lead">按你的掌握情况抽题：先自己想答案，再点「显示答案」，最后自己评分。评分结果会自动更新掌握程度。</p>';

    if (!reviewState.queue.length) {
      h += '<div class="tile"><div class="tile-title">选择复习范围</div>' +
        '<div class="chip-row" style="margin-bottom:14px">' +
        [['today', '今日复习队列'], ['dict', '术语词典'], ['c', 'C语言知识点'], ['python', 'Python知识点'], ['exam', '专升本考点']]
          .map(function (p) {
            return '<button class="chip ' + (reviewState.mode === p[0] ? 'is-on' : '') + '" data-action="review-mode" data-v="' + p[0] + '">' + p[1] + '</button>';
          }).join('') +
        '</div><div class="chip-row" style="margin-bottom:18px">' +
        [3, 5, 10].map(function (n) {
          return '<button class="chip ' + (reviewState.count === n ? 'is-on' : '') + '" data-action="review-count" data-v="' + n + '">' + n + ' 题</button>';
        }).join('') +
        '</div>' +
        '<button class="btn" data-action="review-start">开始抽题</button></div>';
      h += '</div>';
      return h;
    }

    if (reviewState.idx >= reviewState.queue.length) {
      h += '<div class="review-stage"><div class="review-inner" style="text-align:center">' +
        '<div class="stat-big" style="margin:12px 0">🎉</div>' +
        '<h2 style="font-family:var(--font-disp);margin:0 0 8px">本轮复习完成</h2>' +
        '<p style="color:var(--ink-2)">共 ' + reviewState.queue.length + ' 题，评分为：记住 ' +
        (reviewState.ok || 0) + ' · 模糊 ' + (reviewState.fuzzy || 0) + ' · 忘了 ' + (reviewState.forgot || 0) + '</p>' +
        '<div class="review-btns" style="justify-content:center">' +
        '<button class="btn" data-action="review-restart">再来一轮</button>' +
        '<button class="btn-ghost" data-action="review-exit">换范围</button>' +
        '</div></div></div></div>';
      return h;
    }

    var e = App.byId(reviewState.queue[reviewState.idx]);
    if (!e) { reviewState.idx++; return reviewPage(); }

    h += '<div class="review-stage">';
    h += '<div class="review-bar"><i style="width:' + Math.round((reviewState.idx) / reviewState.queue.length * 100) + '%"></i></div>';
    h += '<div class="review-inner">';
    h += '<div class="chip-row"><span class="chip ' + ('mod-' + e.module) + '">' + esc(UI.META[e.module].name) + '</span>' +
      '<span class="badge">' + esc(e.chapter) + '</span>' +
      '<span class="badge">' + (reviewState.idx + 1) + ' / ' + reviewState.queue.length + '</span></div>';

    if (e.module === 'dict') {
      h += '<div class="hint" style="font-family:var(--font-disp);letter-spacing:.14em;color:var(--ink-3);font-size:11px;text-transform:uppercase">这个单词是干嘛的？</div>' +
        '<div class="review-q">' + esc(e.word) + '</div>' +
        '<div style="color:var(--ink-2)">' + esc(e.lang || '') + ' · ' + esc(e.kind || '') + '</div>';
    } else {
      h += '<div class="hint" style="font-family:var(--font-disp);letter-spacing:.14em;color:var(--ink-3);font-size:11px;text-transform:uppercase">说出它的核心内容</div>' +
        '<div class="review-q">' + esc(e.title) + '</div>';
    }

    if (reviewState.revealed) {
      h += '<div class="review-a">';
      if (e.module === 'dict') {
        h += '<b>' + esc(e.meaning) + '</b><br>' + UI.rich(e.usage || '') +
          (e.syntax ? '<br><br><code>' + esc(e.syntax) + '</code>' : '');
      } else if (e.module === 'exam') {
        h += UI.rich(e.recite || e.content || e.summary || '');
      } else {
        h += UI.rich(e.summary || '') + '<br><br>' + UI.rich((e.explain || '').slice(0, 220));
      }
      h += '</div>';
      h += '<div class="review-btns">' +
        '<button class="grade-btn g1" data-action="review-grade" data-v="forgot"><b>忘了</b><span>标记需复习</span></button>' +
        '<button class="grade-btn g2" data-action="review-grade" data-v="fuzzy"><b>模糊</b><span>标为半会</span></button>' +
        '<button class="grade-btn g3" data-action="review-grade" data-v="ok"><b>记住</b><span>标为已掌握</span></button>' +
        '</div>';
    } else {
      h += '<div class="review-btns"><button class="btn btn-block" data-action="review-reveal">显示答案</button>' +
        '<button class="btn-ghost" data-action="review-skip">跳过</button></div>';
    }
    h += '</div></div></div>';
    return h;
  }

  /* ---------- 单条目详情（锚点跳转用） ---------- */

  function entryPage(id) {
    var e = App.byId(id);
    if (!e) return '<div class="wrap"><div class="empty"><div class="big">找不到这条内容</div><a href="#/">回首页</a></div></div>';
    var m = UI.META[e.module];
    return '<div class="wrap">' +
      '<div class="chip-row" style="margin-bottom:14px">' +
      '<a class="chip ' + ('mod-' + e.module) + '" href="' + m.route + '">← 回' + m.name + '</a>' +
      '<span class="badge">' + esc(e.chapter) + '</span></div>' +
      UI.entryCard(e) +
      '</div>';
  }

  window.Pages = {
    home: home,
    modulePage: modulePage,
    dictPage: dictPage,
    examPage: examPage,
    reviewPage: reviewPage,
    entryPage: entryPage,
    randomFlashHTML: randomFlashHTML,
    filters: filters,
    dictState: dictState,
    examState: examState,
    reviewState: reviewState
  };
})();

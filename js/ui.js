/* 墨点知识库 — 通用渲染组件 */
(function () {
  'use strict';

  var esc = HL.esc;

  var META = {
    c: {
      key: 'c', name: 'C语言', full: 'C语言知识库', glyph: 'C',
      spine: 'var(--c-c)', route: '#/c', eyebrow: 'LANGUAGE / C',
      lead: '按「语法 + 概念 + 易错点 + 例题」整理，每条都带专升本常考方式。'
    },
    python: {
      key: 'python', name: 'Python', full: 'Python 知识库', glyph: 'Py',
      spine: 'var(--c-python)', route: '#/python', eyebrow: 'LANGUAGE / PYTHON',
      lead: '按「语法 + 用途 + 例子」整理，覆盖基础语法到面向对象。'
    },
    dict: {
      key: 'dict', name: '术语词典', full: '术语词典 / 单词解释库', glyph: '词',
      spine: 'var(--c-dict)', route: '#/dict', eyebrow: 'DICTIONARY',
      lead: '每个单词单独查「它是干嘛的」：作用、用法、搭配、易错点、记忆口诀。'
    },
    exam: {
      key: 'exam', name: '专升本考点', full: '计算机专升本章节考点', glyph: '考',
      spine: 'var(--c-exam)', route: '#/exam', eyebrow: 'EXAM / ZHUANSHENGBEN',
      lead: '按考试章节归纳：核心内容 + 背诵版 + 例题答案 + 易混点。'
    }
  };

  var FLAG_CLASS = { '高频': 'flag-hot', '易错': 'flag-hot', '必背': 'flag-must', '考前看': 'flag-must' };

  /* ---------- 基础 ---------- */

  function fmtDate(d) {
    if (!d) return '';
    var p = d.split('-');
    if (p.length < 3) return d;
    var then = new Date(+p[0], +p[1] - 1, +p[2]).getTime();
    var diff = Math.floor((Date.now() - then) / 86400000);
    if (diff <= 0) return '今天';
    if (diff === 1) return '昨天';
    if (diff < 30) return diff + ' 天前';
    return p[1] + '/' + p[2];
  }

  function stars(n) {
    n = Math.max(0, Math.min(5, n || 0));
    var s = '';
    for (var i = 0; i < 5; i++) s += i < n ? '★' : '<span class="off">★</span>';
    return '<span class="stars" title="重要程度 ' + n + '/5">' + s + '</span>';
  }

  /* 富文本：**加粗** `行内代码` 换行 */
  function rich(s) {
    if (!s) return '';
    var h = esc(s);
    h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    h = h.replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');
    return h.split('\n').map(function (line) {
      return line.trim() === '' ? '<br>' : line;
    }).join('<br>');
  }

  function listHTML(arr, cls, icon) {
    if (!arr || !arr.length) return '';
    return '<ul class="notes ' + (cls || '') + '">' + arr.map(function (x) {
      return '<li>' + (icon ? '<b>' + icon + '</b> ' : '') + rich(x) + '</li>';
    }).join('') + '</ul>';
  }

  var codeSeq = 0;
  function codeBlock(code, lang, label) {
    if (!code) return '';
    var id = 'code-' + (++codeSeq);
    var langLabel = lang === 'c' ? 'C' : lang === 'python' ? 'PYTHON' : (lang || 'CODE');
    return '<div class="code">' +
      '<div class="code-head"><span>' + esc(label || langLabel) + '</span>' +
      '<button data-action="copy-code" data-target="' + id + '">复制</button></div>' +
      '<pre id="' + id + '"><code>' + HL.highlight(code, lang) + '</code></pre>' +
      '</div>';
  }

  function chipRow(tags, dataAttr) {
    if (!tags || !tags.length) return '';
    return '<div class="chip-row">' + tags.map(function (t) {
      return '<button class="chip tag" data-action="filter-tag" data-tag="' + esc(t) + '">' + esc(t) + '</button>';
    }).join('') + '</div>';
  }

  function flagChips(entry) {
    var out = [];
    (entry.flags || []).forEach(function (f) {
      out.push('<span class="chip ' + (FLAG_CLASS[f] || 'flag-plain') + '">' + esc(f) + '</span>');
    });
    var uf = Store.getFlags(entry.id) || [];
    uf.forEach(function (f) {
      out.push('<span class="chip ' + (FLAG_CLASS[f] || 'flag-plain') + '">' + esc(f) + '<small>·我</small></span>');
    });
    return out.join('');
  }

  function masteryChip(id) {
    var v = Store.getMastery(id);
    var m = null;
    Store.MASTERY.forEach(function (x) { if (x.v === v) m = x; });
    if (!m || v === 'unseen') return '';
    var cls = v === 'mastered' ? 'mod-exam' : v === 'review' ? 'mod-review' : v === 'half' ? 'mod-dict' : 'mod-python';
    return '<span class="chip ' + cls + '">' + m.ico + ' ' + m.label + '</span>';
  }

  function masterySelect(id) {
    var cur = Store.getMastery(id);
    return '<div class="mastery-select" data-id="' + esc(id) + '">' +
      Store.MASTERY.map(function (m) {
        return '<button data-action="set-mastery" data-id="' + esc(id) + '" data-v="' + m.v +
          '" class="' + (cur === m.v ? 'on' : '') + '">' + m.label + '</button>';
      }).join('') + '</div>';
  }

  function actionBar(entry) {
    var fav = Store.isFav(entry.id);
    var inQueue = Store.state.review.indexOf(entry.id) >= 0;
    return '<div class="card-actions">' +
      masterySelect(entry.id) +
      '<button class="act-btn ' + (fav ? 'on' : '') + '" data-action="toggle-fav" data-id="' + esc(entry.id) + '">' +
      (fav ? '★ 已收藏' : '☆ 收藏') + '</button>' +
      (inQueue
        ? '<button class="act-btn on" data-action="remove-review" data-id="' + esc(entry.id) + '">✓ 今日复习中</button>'
        : '<button class="act-btn" data-action="add-review" data-id="' + esc(entry.id) + '">＋ 加入今日复习</button>') +
      Store.USER_FLAGS.map(function (f) {
        var on = (Store.getFlags(entry.id) || []).indexOf(f) >= 0;
        return '<button class="act-btn ' + (on ? 'on' : '') + '" data-action="toggle-flag" data-id="' + esc(entry.id) + '" data-flag="' + esc(f) + '">' + esc(f) + '</button>';
      }).join('') +
      '</div>';
  }

  function relatedLinks(ids) {
    if (!ids || !ids.length) return '';
    return '<div class="rel-wrap">' + ids.map(function (rid) {
      var e = App.byId(rid);
      if (!e) return '';
      var mm = META[e.module];
      return '<a class="chip ' + (e.module === 'dict' ? 'mod-dict' : 'mod-' + e.module) +
        '" href="#/entry/' + esc(e.id) + '">' + esc(e.title || e.word) + '</a>';
    }).join('') + '</div>';
  }

  /* ---------- 各类正文 ---------- */

  function bodyKnowledge(e) {
    var lang = e.module === 'c' ? 'c' : 'python';
    var h = '';
    if (e.explain) h += '<div class="block"><div class="block-label">详细解释</div><p>' + rich(e.explain) + '</p></div>';
    if (e.syntax) h += '<div class="block"><div class="block-label">基本语法</div>' + codeBlock(e.syntax, lang, '语法') + '</div>';
    if (e.example && e.example.code) {
      h += '<div class="block"><div class="block-label">示例代码</div>' +
        codeBlock(e.example.code, lang, e.example.title || '示例') + '</div>';
    }
    if (e.notes && e.notes.length) h += '<div class="block"><div class="block-label">注意事项</div>' + listHTML(e.notes, 'tip', '·') + '</div>';
    if (e.mistakes && e.mistakes.length) h += '<div class="block"><div class="block-label">常见错误</div>' + listHTML(e.mistakes, 'warn', '✕') + '</div>';
    if (e.examTip) h += '<div class="block"><div class="block-label">专升本常考方式</div>' + listHTML([e.examTip], 'exam', '★') + '</div>';
    if (e.memory) h += '<div class="block"><div class="block-label">记忆方法</div><p>' + rich(e.memory) + '</p></div>';
    return h;
  }

  function bodyDict(e) {
    var lang = e.lang === 'C' ? 'c' : e.lang === 'Python' ? 'python' : null;
    var h = '';
    var basics = '<div class="block"><div class="block-label">这个词是什么</div><p>' +
      '<b>' + esc(e.word) + '</b> — ' + rich(e.meaning) + '</p></div>';
    h += basics;
    if (e.usage) h += '<div class="block"><div class="block-label">它是干嘛的</div><p>' + rich(e.usage) + '</p></div>';
    if (e.scene) h += '<div class="block"><div class="block-label">用在哪</div><p>' + rich(e.scene) + '</p></div>';
    if (e.syntax) h += '<div class="block"><div class="block-label">基本写法</div>' + codeBlock(e.syntax, lang, '语法') + '</div>';
    if (e.example && e.example.code) h += '<div class="block"><div class="block-label">示例</div>' + codeBlock(e.example.code, lang, e.example.title || '示例') + '</div>';
    if (e.collocations && e.collocations.length) {
      h += '<div class="block"><div class="block-label">常见搭配</div><div class="rel-wrap">' +
        e.collocations.map(function (c) { return '<code class="inline-code">' + esc(c) + '</code>'; }).join('') +
        '</div></div>';
    }
    if (e.mistakes && e.mistakes.length) h += '<div class="block"><div class="block-label">易错点</div>' + listHTML(e.mistakes, 'warn', '✕') + '</div>';
    if (e.mnemonic) h += '<div class="block"><div class="block-label">记忆口诀</div><p>' + rich(e.mnemonic) + '</p></div>';
    return h;
  }

  function bodyExam(e) {
    var h = '';
    if (e.content) h += '<div class="block"><div class="block-label">核心内容</div><p>' + rich(e.content) + '</p></div>';
    if (e.recite) {
      h += '<div class="block"><div class="recite"><div class="block-label">背诵版 · 考前直接背</div>' +
        '<div class="recite-body">' + rich(e.recite) + '</div></div></div>';
    }
    if (e.question && e.question.text) {
      var q = e.question;
      var oid = 'ans-' + e.id;
      h += '<div class="block"><div class="block-label">例题</div><div class="quiz">' +
        '<div class="q-text">' + rich(q.text) + '</div>';
      if (q.options && q.options.length) {
        h += '<ol class="q-opts">' + q.options.map(function (o) { return '<li>' + rich(o) + '</li>'; }).join('') + '</ol>';
      }
      h += '<button class="q-ans-btn" data-action="toggle-answer" data-target="' + oid + '">显示答案 ▾</button>' +
        '<div class="q-ans" id="' + oid + '" hidden><b>答案：' + rich(q.answer) + '</b><br>' + rich(q.analysis || '') + '</div>' +
        '</div></div>';
    }
    if (e.confusion) h += '<div class="block"><div class="block-label">易混点</div>' + listHTML([e.confusion], 'warn', '≠') + '</div>';
    if (e.memory) h += '<div class="block"><div class="block-label">记忆口诀</div><p>' + rich(e.memory) + '</p></div>';
    return h;
  }

  /* ---------- 卡片 ---------- */

  function entryCard(entry, opt) {
    opt = opt || {};
    var mm = META[entry.module];
    var open = UI.open.has(entry.id);
    var h = '<article class="card ' + (open ? 'open' : '') + '" id="entry-' + esc(entry.id) + '" style="--spine:' + mm.spine + '">';
    h += '<div class="card-head" data-action="toggle-card" data-id="' + esc(entry.id) + '">';
    h += '<div class="grow">';
    h += '<h3 class="card-title">' + esc(entry.title || entry.word) + '</h3>';
    if (entry.summary) h += '<p class="card-summary">' + rich(entry.summary) + '</p>';
    h += '<div class="card-meta">' +
      '<span class="badge">' + esc(entry.chapter) + '</span>' +
      (entry.importance ? stars(entry.importance) : '') +
      (entry.qtypes || []).map(function (t) { return '<span class="badge">' + esc(t) + '</span>'; }).join('') +
      masteryChip(entry.id) + flagChips(entry) +
      '</div>';
    h += '</div><div class="card-chev">▾</div></div>';
    h += '<div class="card-body">';
    if (entry.module === 'c' || entry.module === 'python') h += bodyKnowledge(entry);
    else if (entry.module === 'dict') h += bodyDict(entry);
    else h += bodyExam(entry);
    if (entry.related && entry.related.length) {
      h += '<div class="block"><div class="block-label">相关词条</div>' + relatedLinks(entry.related) + '</div>';
    }
    h += actionBar(entry);
    h += '</div></article>';
    return h;
  }

  /* ---------- 提示 ---------- */

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 1900);
  }

  window.UI = {
    META: META,
    open: new Set(),
    esc: esc,
    rich: rich,
    fmtDate: fmtDate,
    stars: stars,
    codeBlock: codeBlock,
    chipRow: chipRow,
    flagChips: flagChips,
    masteryChip: masteryChip,
    masterySelect: masterySelect,
    actionBar: actionBar,
    relatedLinks: relatedLinks,
    listHTML: listHTML,
    entryCard: entryCard,
    toast: toast
  };
})();

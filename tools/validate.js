/* tools/validate.js —— 数据完整性校验（node tools/validate.js） */
const fs = require('fs');
const path = require('path');

global.window = {};
const root = path.join(__dirname, '..');
['c', 'python', 'dictionary', 'exam'].forEach(f => {
  const code = fs.readFileSync(path.join(root, 'data', f + '.js'), 'utf8');
  new Function('window', code)(global.window);
});

const D = global.window.KB_DATA || {};
const all = [].concat(D.c || [], D.python || [], D.dict || [], D.exam || []);
const ids = new Set();
const errors = [];
const warnings = [];

function check(cond, msg) { if (!cond) errors.push(msg); }

all.forEach((e, i) => {
  const tag = e.id || ('#' + i);
  check(e.id, '第' + i + '条缺少 id');
  check(!ids.has(e.id), tag + ' id 重复');
  ids.add(e.id);
  ['module', 'chapter', 'title'].forEach(k => check(e[k], tag + ' 缺少 ' + k));
  if (e.module === 'dict') {
    ['word', 'lang', 'kind', 'meaning', 'usage'].forEach(k => check(e[k], tag + ' 缺少 ' + k));
    check(e.example && typeof e.example.code === 'string', tag + ' example.code 缺失');
  } else if (e.module === 'exam') {
    ['content', 'recite'].forEach(k => check(e[k], tag + ' 缺少 ' + k));
    check(e.question && e.question.text, tag + ' 缺少 question.text');
    check(e.question && e.question.answer, tag + ' 缺少 question.answer');
    check(Number.isInteger(e.importance) && e.importance >= 1 && e.importance <= 5, tag + ' importance 应为 1-5');
  } else {
    ['summary', 'explain', 'syntax'].forEach(k => check(e[k], tag + ' 缺少 ' + k));
  }
  check(Array.isArray(e.tags) && e.tags.length, tag + ' tags 为空');
  check(/^\d{4}-\d{2}-\d{2}$/.test(e.added || ''), tag + ' added 格式错误');
});

// 复查 related（跨文件全部加载后）
all.forEach(e => {
  (e.related || []).forEach(r => { if (!ids.has(r)) errors.push(e.id + ' 的 related 指向不存在的 id: ' + r); });
});

const count = k => (D[k] || []).length;
console.log('=== 墨点知识库 数据校验 ===');
console.log('C语言:', count('c'), '| Python:', count('python'), '| 词典:', count('dict'), '| 专升本:', count('exam'), '| 合计:', all.length);

const chapters = {};
all.forEach(e => { const k = e.module + ' / ' + e.chapter; chapters[k] = (chapters[k] || 0) + 1; });
console.log('\n章节分布:');
Object.keys(chapters).sort().forEach(k => console.log('  ' + k + ': ' + chapters[k]));

if (warnings.length) {
  console.log('\n警告 (' + warnings.length + '):');
  warnings.slice(0, 20).forEach(w => console.log('  ! ' + w));
}
if (errors.length) {
  console.log('\n错误 (' + errors.length + '):');
  errors.forEach(e => console.log('  ✗ ' + e));
  process.exit(1);
}
console.log('\n✓ 全部通过');

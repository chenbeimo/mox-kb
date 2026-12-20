/* tools/smoke.js —— 无浏览器冒烟测试：模拟最小 DOM，跑一遍所有页面渲染 */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');

/* ---- 最小 DOM 桩 ---- */
function makeEl(id) {
  return {
    id, innerHTML: '', textContent: '', value: '', hidden: true,
    style: {}, tagName: 'DIV', className: '',
    classList: { add() {}, remove() {}, toggle() {}, contains() { return false; } },
    setAttribute() {}, getAttribute() { return null; },
    addEventListener() {}, removeEventListener() {},
    appendChild() {}, querySelector() { return null; },
    querySelectorAll() { return []; }, scrollIntoView() {},
    focus() {}, select() {}, click() {}, closest() { return null; }
  };
}
const elements = {};
global.document = {
  readyState: 'complete',
  documentElement: { setAttribute() {}, getAttribute() { return 'light'; } },
  activeElement: { tagName: 'BODY' },
  getElementById(id) { return elements[id] || (elements[id] = makeEl(id)); },
  querySelectorAll() { return []; },
  querySelector() { return null; },
  addEventListener() {},
  createElement(tag) { return makeEl('new-' + tag); }
};
global.window = global;
global.addEventListener = () => {};
global.removeEventListener = () => {};
global.location = { hash: '#/', href: '' };
global.localStorage = {
  _s: {},
  getItem(k) { return this._s[k] || null; },
  setItem(k, v) { this._s[k] = v; }
};
global.navigator = { clipboard: { writeText: () => Promise.resolve() } };
global.confirm = () => true;
global.Blob = function () {};
global.URL = { createObjectURL: () => 'blob:', revokeObjectURL() {} };
global.FileReader = function () { this.readAsText = function () {}; };
global.matchMedia = () => ({ matches: false, addEventListener() {} });
global.scrollTo = () => {};
global.requestAnimationFrame = fn => fn();

/* ---- 加载全部脚本 ---- */
function load(f) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  new Function('window', 'document', 'localStorage', 'location', 'navigator', code)(
    global, global.document, global.localStorage, global.location, global.navigator
  );
}
['data/c.js', 'data/python.js', 'data/dictionary.js', 'data/exam.js',
 'js/highlight.js', 'js/store.js', 'js/search.js', 'js/ui.js', 'js/pages.js', 'js/core.js']
  .forEach(load);

/* ---- 用例 ---- */
const failures = [];
function ok(cond, msg) {
  if (cond) console.log('  ✓ ' + msg);
  else { console.log('  ✗ ' + msg); failures.push(msg); }
}

console.log('=== 墨点知识库 冒烟测试 ===');

const App = global.App, Pages = global.Pages, UI = global.UI, Search = global.Search, Store = global.Store, HL = global.HL;

ok(App.all().length >= 150, '数据加载：' + App.all().length + ' 条');
ok(App.byId('c-printf') != null, '按 id 查找 c-printf');
ok(App.byId('dict-printf') != null, '按 id 查找 dict-printf');
ok(App.byModule('exam').length === 70, 'exam 模块 70 条');

/* 高亮 */
ok(HL.highlight('int a = 1;', 'c').indexOf('tok-kw') > 0, 'C 代码高亮产出关键字 span');
ok(HL.highlight('print(1)', 'python').indexOf('tok-bi') > 0, 'Python 代码高亮产出内置函数 span');
ok(HL.highlight('<b>', 'c').indexOf('<b>') === -1, '高亮转义 HTML');

/* 渲染各页面 */
const routes = [
  ['仪表盘', () => Pages.home()],
  ['C语言模块页', () => Pages.modulePage('c')],
  ['Python模块页', () => Pages.modulePage('python')],
  ['词典页', () => Pages.dictPage()],
  ['专升本页', () => Pages.examPage()],
  ['复习页', () => Pages.reviewPage()],
  ['单条目页', () => Pages.entryPage('exam-process')],
  ['单条目页(词条)', () => Pages.entryPage('dict-self')],
];
routes.forEach(([name, fn]) => {
  try {
    const html = fn();
    ok(typeof html === 'string' && html.length > 500, name + ' 渲染 ' + html.length + ' 字符');
  } catch (e) {
    ok(false, name + ' 渲染报错: ' + e.message);
  }
});

/* 交互流程 */
try {
  Store.setMastery('c-printf', 'mastered');
  ok(Store.getMastery('c-printf') === 'mastered', '掌握程度写入/读取');
  Store.addReview('dict-self');
  ok(Store.todayQueue().indexOf('dict-self') >= 0, '加入今日复习队列');
  ok(Store.isFav('c-printf') === false, '收藏初始为 false');
  Store.toggleFav('c-printf');
  ok(Store.isFav('c-printf') === true, '收藏切换');
  Store.toggleFlag('dict-self', '必背');
  ok(Store.getFlags('dict-self').indexOf('必背') >= 0, '用户标记');
  Store.markDone('dict-self');
  ok(Store.todayQueue().indexOf('dict-self') < 0, '标记完成后离开队列');
} catch (e) { ok(false, '状态流程报错: ' + e.message); }

/* 搜索 */
try {
  Search.state.q = 'printf';
  Search.render();
  const html = document.getElementById('searchResults').innerHTML;
  ok(html.indexOf('printf') > 0, '搜索 "printf" 有结果');
  Search.state.q = '进程';
  Search.render();
  ok(document.getElementById('searchResults').innerHTML.indexOf('进程') > 0, '搜索 "进程" 有结果');
  Search.state.q = 'zzzzzz';
  Search.render();
  ok(document.getElementById('searchResults').innerHTML.indexOf('没有找到') > 0, '空结果提示正常');
} catch (e) { ok(false, '搜索流程报错: ' + e.message); }

/* 复习抽题 */
try {
  const st = Pages.reviewState;
  st.mode = 'dict'; st.count = 5;
  const App2 = App;
  const pool = App2.byModule('dict');
  st.queue = pool.slice(0, 5).map(e => e.id);
  st.idx = 0; st.revealed = false;
  let html = Pages.reviewPage();
  ok(html.indexOf('显示答案') > 0, '复习页出题状态');
  st.revealed = true;
  html = Pages.reviewPage();
  ok(html.indexOf('记住') > 0, '复习页显示答案后有评分按钮');
} catch (e) { ok(false, '复习流程报错: ' + e.message); }

/* 每条目都能渲染卡片 */
let cardErr = 0;
App.all().forEach(e => {
  try { UI.entryCard(e); } catch (err) { cardErr++; console.log('  ✗ 卡片渲染失败 ' + e.id + ': ' + err.message); }
});
ok(cardErr === 0, '全部 ' + App.all().length + ' 条卡片渲染无异常');

console.log('');
if (failures.length) {
  console.log('✗ 失败 ' + failures.length + ' 项');
  process.exit(1);
}
console.log('✓ 全部通过');

# 墨点知识库 · 专升本学习站

纯前端、本地运行的个人知识库：**C语言 + Python + 术语词典 + 专升本考点**，可查、可背、可刷题、可持续更新。

## 立即使用

双击打开 `index.html` 即可（推荐 Chrome / Edge）。无需服务器、无需安装、无需联网（字体加载失败也不影响使用）。

> 如果双击打开后搜索无反应，用本地服务器跑一次也行：
> ```bash
> python -m http.server 8000
> # 浏览器打开 http://localhost:8000
> ```

## 功能地图

| 模块 | 入口 | 说明 |
|---|---|---|
| 学习仪表盘 | `#/` | 今日复习、最近学习、统计、快捷入口、随机复习卡片 |
| C语言知识库 | `#/c` | 12 章 42 个知识点，含语法/示例/易错点/专升本常考 |
| Python 知识库 | `#/python` | 16 章 33 个知识点 |
| 术语词典 | `#/dict` | 51 个词条，每个都有「它是干嘛的」 |
| 专升本考点 | `#/exam` | 11 章 70 个考点，带背诵版 + 例题 + 易混点 + 记忆口诀 |
| 随机复习 | `#/review` | 抽题 → 看答案 → 自评（忘记/模糊/记住），自动更新掌握程度 |

全局搜索：任意页面按 `/` 键，或点右上角放大镜。支持按标题、内容、标签搜索，可按模块筛选。

## 数据都在 `data/` 目录

内容全部是数据文件，**加内容 = 加一个对象**，不用碰 HTML/CSS/JS。

| 文件 | 内容 | 条数 |
|---|---|---|
| `data/c.js` | C语言知识点 | 42 |
| `data/python.js` | Python 知识点 | 33 |
| `data/dictionary.js` | 术语词条 | 51 |
| `data/exam.js` | 专升本考点 | 70 |

### 新增一条 C/Python 知识点

在 `data/c.js`（或 `data/python.js`）的数组里加一个对象：

```js
{
  id: "c-xxx",              // 全站唯一，前缀 c- / python-
  module: "c",
  chapter: "数组",           // 侧边栏分组，已有的章节名或新写一个
  title: "标题",
  summary: "一句话总结，30 字内",
  explain: "详细解释，可以多句。",
  syntax: "基本语法代码",
  example: {
    title: "示例：xxx",
    code: `完整示例代码`        // 用反引号模板字符串，代码里的 \n 要写成 \\n
  },
  notes: ["注意事项1", "注意事项2"],
  mistakes: ["易错点1"],
  examTip: "专升本常考方式",
  memory: "记忆口诀",
  related: ["c-array-1d"],   // 相关条目 id，可跨模块（如 "dict-list"）
  tags: ["C语言", "数组"],
  flags: ["高频"],            // 高频 / 易错 / 必背 / 考前看
  added: "2026-12-20"
}
```

### 新增一个词条（词典）

在 `data/dictionary.js` 中加：

```js
{
  id: "dict-xxx", module: "dict",
  chapter: "数据类型",        // 输入输出/数据类型/流程控制/函数与类/C 专属概念/异常处理/数据结构/操作系统/网络/数据库/通用概念
  word: "单词", title: "单词",
  lang: "C/Python",          // C / Python / C/Python / 计算机基础
  kind: "数据类型",           // 关键字/数据类型/函数/方法/概念/数据结构/协议/术语
  meaning: "中文意思",
  usage: "它是干嘛的（重点字段）",
  scene: "用在哪",
  syntax: "基本写法",
  example: { title: "示例", code: "短代码" },
  collocations: ["%d", "%f"],
  mistakes: ["易错点"],
  mnemonic: "记忆口诀",
  related: ["c-printf"], tags: ["C语言"], flags: ["必背"], added: "2026-12-20"
}
```

### 新增一个专升本考点

在 `data/exam.js` 中加：

```js
{
  id: "exam-xxx", module: "exam",
  chapter: "进制与编码",
  title: "考点名",
  summary: "一句话",
  importance: 5,             // 1-5 星
  qtypes: ["选择题", "简答题"],
  content: "1. 核心内容…\n2. …",
  recite: "背诵版（考前直接背这段）",
  question: {
    text: "题干（  ）",
    options: ["A. …", "B. …", "C. …", "D. …"],
    answer: "B",
    analysis: "解析…"
  },
  confusion: "易混点",
  memory: "记忆口诀",
  related: ["exam-xxx"], tags: ["计算机基础"], flags: ["必背"], added: "2026-12-20"
}
```

专升本考点的章节（chapter）可选：计算机基础 / 进制与编码 / 操作系统 / 办公软件 / 计算机网络 / 多媒体技术 / 信息安全 / 数据结构 / 数据库基础 / 程序设计基础 / 软件工程与新技术。

加完保存，刷新页面即可。想检查有没有写错：

```bash
node tools/validate.js   # 校验数据：字段缺失 / id 重复 / 断链
node tools/smoke.js      # 冒烟测试：所有页面渲染、搜索、复习流程
```

`validate.js` 会报出缺失字段、id 重复、related 指向不存在的 id 等问题。

## 学习记录

掌握程度、收藏、复习队列、主题等都存在浏览器 localStorage（键 `mox_kb_state_v1`），**不在 data 文件里**。首页底部可以：

- **导出学习记录** → 存成 JSON 备份
- **导入学习记录** → 换电脑/换浏览器时恢复
- **清空学习记录** → 重来

## 目录结构

```
index.html          页面外壳
css/style.css       全部样式（含深色模式）
js/
  core.js           路由 + 事件 + 启动
  pages.js          各页面渲染
  ui.js             卡片/组件渲染
  search.js         全局搜索
  store.js          localStorage 学习状态
  highlight.js      C/Python 代码高亮（无外部依赖）
data/               内容数据（4 个文件）
tools/validate.js   数据校验
```

## 自定义

- **改主题色**：`css/style.css` 顶部 `:root` 里的 `--green`、`--c-c`（C语言赭红）、`--c-python`（靛蓝）、`--c-dict`（金）、`--c-exam`（墨绿）。
- **改站名**：`index.html` 里的「墨点知识库」。
- **改掌握程度档位**：`js/store.js` 里的 `MASTERY` 数组。

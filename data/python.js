/* data/python.js —— Python知识库数据 */
window.KB_DATA = window.KB_DATA || {};
window.KB_DATA.python = [
{
  id: "py-variable",
  module: "python",
  chapter: "Python基础",
  title: "变量与命名",
  summary: "Python变量不用声明类型，赋值即定义，命名见名知意。",
  explain: "Python是动态类型语言：a = 10 就定义了一个整数变量a，不需要写 int a。变量可以随时换类型（不建议）。命名规则：字母/数字/下划线组成，不能数字开头，区分大小写，不能用关键字（if、for等）。习惯用小写下划线式：student_name。",
  syntax: "a = 10\nstudent_name = 'Tom'\nMAX_SIZE = 100",
  example: {
    title: "示例：赋值与多重赋值",
    code: `a = 10
b = 3.5
name = 'Tom'
x, y = 1, 2
a = 'hello'
print(a, b, name, x + y)`
  },
  notes: ["赋值即定义，无需声明类型", "命名见名知意，常量用全大写"],
  mistakes: ["用数字开头命名：2name = 'x'", "把Python当C写：int a = 10"],
  examTip: "常考「Python变量是否需要声明类型」：不需要，类型跟着值走。",
  memory: "Python变量像贴标签，值换类型也跟着换。",
  related: ["py-type", "py-io", "py-comment"],
  tags: ["Python", "语法", "必背"],
  flags: ["必背"],
  added: "2026-12-18"
},
{
  id: "py-type",
  module: "python",
  chapter: "Python基础",
  title: "数据类型概览",
  summary: "常用类型：int、float、str、bool、None、list、tuple、dict、set。",
  explain: "整数int（无大小限制）、浮点float、字符串str、布尔bool（True/False）、空值None、列表list、元组tuple、字典dict、集合set。用 type(x) 查看类型，isinstance(x, int) 判断类型。注意 Python 的整数不会溢出，True/False 实质是 1/0。",
  syntax: "type(x)\nisinstance(x, int)",
  example: {
    title: "示例：查看类型",
    code: `x = 10
print(type(x))
print(type(3.14), type('hi'))
print(type([1,2]), type({'a':1}))
print(isinstance(x, int))`
  },
  notes: ["bool是int的子类：True+True=2", "None是空值，不等于0、''、[]"],
  mistakes: ["把None当成0或空字符串", "用 type(x) == int 判断类型（推荐isinstance）"],
  examTip: "选择题常考「type()的输出」「可变与不可变类型有哪些」。",
  memory: "整浮串布尔，空值None，三容器list/tuple/dict加set。",
  related: ["py-variable", "py-list", "py-tuple", "py-dict", "py-set", "dict-none"],
  tags: ["Python", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-18"
},
{
  id: "py-io",
  module: "python",
  chapter: "Python基础",
  title: "输入与输出",
  summary: "print输出、input读字符串，算数前记得int()或float()转换。",
  explain: "print(*objects, sep=' ', end='\\n') 输出内容，sep是分隔符，end是结尾符（默认换行）。input('提示') 从键盘读一行，返回的**永远是字符串**，需要数字时写 int(input()) 或 float(input())。多个变量可以一起打印：print(a, b)。",
  syntax: "print('hello', name)\nx = int(input())\nprint(a, b, sep=', ')",
  example: {
    title: "示例：读入两个数求和",
    code: `a = int(input())
b = int(input())
print('sum =', a + b)
print(a, b, sep='-')`
  },
  notes: ["input返回字符串，不转换不能参与算术", "end='' 可以让print不换行"],
  mistakes: ["a = input() 直接 a + 1 报错", "忘记input需要提示时可传提示文字"],
  examTip: "编程题第一步就是 input 读数据，注意 int() 转换。",
  memory: "input 进来都是字，要算数先转型。",
  related: ["py-variable", "py-number", "py-builtin", "dict-print", "dict-input"],
  tags: ["Python", "输入输出", "高频考点"],
  flags: ["高频"],
  added: "2026-12-17"
},
{
  id: "py-comment",
  module: "python",
  chapter: "Python基础",
  title: "注释与缩进",
  summary: "井号#是注释，缩进是语法的一部分，冒号开启代码块。",
  explain: "# 之后到行尾是注释。Python不用花括号，用缩进表示代码块，同一层缩进必须一致（一般4个空格）。if/for/while/def/class 后面要写冒号:，下一行缩进写代码块。连续三个引号 \"\"\" 可以写多行注释/文档字符串。",
  syntax: "# 这是注释\nif x > 0:\n    print('正数')\nelse:\n    print('非正')",
  example: {
    title: "示例：缩进决定层级",
    code: `x = 5
if x > 0:
    print('正数')
    print('大于零')
print('结束')`
  },
  notes: ["同一代码块缩进必须一致", "冒号别丢，缩进别混用Tab和空格"],
  mistakes: ["Tab和空格混用导致 IndentationError", "if后忘写冒号"],
  examTip: "考试填空/改错常考「冒号与缩进」，缩进错了程序直接报错。",
  memory: "Python靠缩进站队，冒号开门。",
  related: ["py-if", "py-func", "py-mistakes"],
  tags: ["Python", "语法", "必背", "易错点"],
  flags: ["必背", "易错"],
  added: "2026-12-17"
},
{
  id: "py-number",
  module: "python",
  chapter: "数字与字符串",
  title: "数字类型与运算",
  summary: "int无限精度、float有精度误差，//整除、%取余、**幂运算。",
  explain: "整数int任意大小不会溢出；浮点float是双精度，有精度误差（0.1+0.2 != 0.3）。算术运算符：+ - * /，其中 / 永远得浮点数，// 是整除（向下取整），% 取余，** 幂运算。round(x, n) 四舍五入保留n位小数。浮点数比较不要用==，看差值是否足够小。",
  syntax: "a + b, a - b, a * b, a / b\na // b, a % b, a ** b",
  example: {
    title: "示例：除法家族",
    code: `a, b = 7, 2
print(a / b, a // b, a % b)
print(2 ** 10)
print(round(3.14159, 2))
print(0.1 + 0.2 == 0.3)`
  },
  notes: ["除法/ 永远返回浮点：7/2=3.5", "整除// 向下取整：-7//2=-4"],
  mistakes: ["以为 7/2 等于 3（C习惯）", "用==比较浮点数"],
  examTip: "阅读程序题常考 / 与 // 的区别，以及 ** 的优先级。",
  memory: "一个斜杠出小数，两个斜杠整数除，百分号取余两颗星乘方。",
  related: ["py-float", "py-mistakes", "py-builtin", "dict-float", "dict-int"],
  tags: ["Python", "数据类型", "高频考点"],
  flags: ["高频"],
  added: "2026-12-17"
},
{
  id: "py-float",
  module: "python",
  chapter: "数字与字符串",
  title: "字符串与格式化",
  summary: "字符串不可变、支持切片，f-string格式化最推荐。",
  explain: "字符串用 ' ' 或 \" \" 包裹，不可变（修改要生成新串）。索引从0开始，切片 s[start:stop:step] 左闭右开，支持负索引（-1是最后一个）。格式化推荐 f-string：f\"{x:.2f}\"，也可以用 %d/%s 和 str.format()。转义字符：\\n 换行、\\t 制表、\\\\ 反斜杠。",
  syntax: "s = 'hello'\nprint(s[0], s[-1], s[1:3])\nprint(f'{x:.2f}')",
  example: {
    title: "示例：切片与f-string",
    code: `s = 'hello, world'
print(s[0], s[-1])
print(s[7:12])
print(s[::-1])
x = 3.14159
print(f'pi = {x:.2f}')`
  },
  notes: ["切片左闭右开：s[1:3] 取下标1、2", "s[::-1] 反转字符串"],
  mistakes: ["切片越界不报错（自动截取）", "试图 s[0] = 'H' 报错，字符串不可变"],
  examTip: "常考切片结果，如 s='hello' 时 s[1:3] 是 'el'、s[::-1] 是 'olleh'。",
  memory: "左闭右开，负一为尾，f-string花括号里放变量。",
  related: ["py-string-method", "py-list", "dict-str", "py-mistakes"],
  tags: ["Python", "数据类型", "高频考点"],
  flags: ["高频"],
  added: "2026-12-16"
},
{
  id: "py-string-method",
  module: "python",
  chapter: "数字与字符串",
  title: "字符串常用方法",
  summary: "split切割、join连接、strip去空白、upper/lower大小写、replace替换。",
  explain: "字符串方法都返回新串（原串不变）：upper()/lower() 大小写；strip() 去两端空白，lstrip/rstrip 单边；split(sep) 按分隔符切成列表；sep.join(列表) 把列表连成字符串；replace(old, new) 替换；find/index 查找（find返回-1，index找不到会报错）；startswith/endswith 判断首尾。",
  syntax: "s.split(',')\n','.join(lst)\ns.strip()\ns.replace('a', 'b')",
  example: {
    title: "示例：切分与连接",
    code: `s = '  hello world  '
print(s.strip().split())
print('-'.join(['a','b','c']))
print('Hello'.upper(), 'Hello'.lower())
print('hello'.find('llo'))`
  },
  notes: ["方法返回新串，原串不变", "join的元素必须是字符串"],
  mistakes: ["'a,b'.join(...) 用法反了", "对 str 列表直接 join 时元素是数字报错"],
  examTip: "常考 ' '.join(s.split()) 这类「规整字符串」的输出结果。",
  memory: "split 拆成列表，join 粘回字符串。",
  related: ["py-float", "py-list", "dict-str"],
  tags: ["Python", "数据类型", "内置函数"],
  flags: [],
  added: "2026-12-16"
},
{
  id: "py-list",
  module: "python",
  chapter: "列表 list",
  title: "列表基础",
  summary: "列表有序、可重复、可修改，用方括号，下标从0开始。",
  explain: "list是有序可变序列：a = [1, 2, 3]。支持索引、切片、增删改查。常用操作：a[0] 取第一个、a.append(x) 末尾加、a[0]=9 修改、del a[0] 或 a.remove(x) 删除、len(a) 求长度、x in a 判断存在。列表可以嵌套，元素类型可以不同。",
  syntax: "a = [1, 2, 3]\na[0]\na.append(4)\na[0] = 9\nlen(a)",
  example: {
    title: "示例：列表的基本操作",
    code: `a = [1, 2, 3]
a.append(4)
a[0] = 9
print(a, len(a))
print(2 in a, a[1:3])
a.remove(2)
print(a)`
  },
  notes: ["列表可变：原地增删改", "切片是浅拷贝出新列表"],
  mistakes: ["append(1,2) 报错，一次只能加一个对象（用extend）", "越界访问 a[10] 报 IndexError"],
  examTip: "阅读程序题高频：append/remove/切片后列表内容是什么。",
  memory: "列表是可改的队伍，append排队尾。",
  related: ["py-list-method", "py-tuple", "py-set", "dict-list"],
  tags: ["Python", "数据类型", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-15"
},
{
  id: "py-list-method",
  module: "python",
  chapter: "列表 list",
  title: "列表常用方法",
  summary: "append加一个、extend合并、insert定位加、pop弹出、sort排序。",
  explain: "append(x) 末尾加一个元素；extend(iterable) 合并另一个序列；insert(i, x) 在位置i插入；remove(x) 删除第一个匹配值；pop(i) 弹出并返回（默认最后一个）；sort() 原地排序，reverse() 反转；sorted(列表) 返回新列表不改原列表；index(x) 查位置；count(x) 数个数。",
  syntax: "a.append(x)\na.extend(b)\na.insert(0, x)\na.pop()\na.sort(reverse=True)",
  example: {
    title: "示例：append 与 extend 的区别",
    code: `a = [1, 2]
a.append([3, 4])
print(a)
b = [1, 2]
b.extend([3, 4])
print(b)
c = [3, 1, 2]
c.sort()
print(c, sorted(c, reverse=True))`
  },
  notes: ["append把参数当一个元素，extend拆开逐个加", "sort()原地改，sorted()返回新列表"],
  mistakes: ["混用append和extend导致嵌套列表", "x = a.sort() 得到None（sort无返回值）"],
  examTip: "必考对比 append([3,4]) 与 extend([3,4]) 之后列表的样子。",
  memory: "append加一个，extend加一串，sort原地，sorted新建。",
  related: ["py-list", "py-tuple", "py-mutable"],
  tags: ["Python", "数据类型", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-15"
},
{
  id: "py-tuple",
  module: "python",
  chapter: "元组 tuple",
  title: "元组",
  summary: "元组有序不可变，用圆括号，适合存不应修改的数据。",
  explain: "tuple是不可变序列：t = (1, 2, 3)。一旦创建元素不能增删改（元素如果是列表，列表内部仍可改）。用途：作字典的键、函数多返回值、保护数据。注意单元素元组必须加逗号：t = (1,)，否则只是普通括号。支持索引切片，与列表类似。",
  syntax: "t = (1, 2, 3)\nx, y = (1, 2)   # 解包\nt = (1,)        # 单元素元组",
  example: {
    title: "示例：不可变与解包",
    code: `t = (1, 2, 3)
print(t[0], t[1:])
a, b, c = t
print(a, b, c)
t2 = (1,)
print(type(t2))
# t[0] = 5   # 报错：元组不可变`
  },
  notes: ["单元素元组必须加逗号", "元组可以解包给多个变量"],
  mistakes: ["t = (1) 得到的是 int 1 而不是元组", "试图 t[0] = 5 修改元组报错"],
  examTip: "常考「单元素元组怎么写」「元组与列表的区别」：不可变 vs 可变。",
  memory: "元组是定死的列表，圆括号加逗号。",
  related: ["py-list", "py-func-return", "dict-tuple"],
  tags: ["Python", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-14"
},
{
  id: "py-dict",
  module: "python",
  chapter: "字典 dict",
  title: "字典基础",
  summary: "字典是键值对映射，键唯一且不可变，用花括号，查找极快。",
  explain: "dict存储 key: value 对：d = {'name': 'Tom', 'age': 18}。键必须唯一且不可变（字符串/数字/元组），值任意。d[key] 取值（键不存在会报错），d.get(key, 默认值) 更安全，d[key]=v 新增或修改，del d[key] 删除。in 判断的是键。字典是无序的（Python3.7+保持插入顺序）。",
  syntax: "d = {'a': 1, 'b': 2}\nd['c'] = 3\nprint(d['a'], d.get('x', 0))\ndel d['a']",
  example: {
    title: "示例：字典增删改查",
    code: `d = {'name': 'Tom', 'age': 18}
d['score'] = 95
print(d['name'], d.get('x', 0))
print('age' in d)
del d['age']
print(d, len(d))`
  },
  notes: ["in 判断键而不是值", "get可以给默认值，避免KeyError"],
  mistakes: ["用列表当键（列表可变，不允许）", "d[key] 取不存在的键报 KeyError"],
  examTip: "常考「字典能不能用列表作键」「d.get与d[]的区别」。",
  memory: "字典像通讯录：名字（键）找号码（值），名字不能重。",
  related: ["py-dict-method", "py-set", "dict-dict"],
  tags: ["Python", "数据类型", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-14"
},
{
  id: "py-dict-method",
  module: "python",
  chapter: "字典 dict",
  title: "字典常用方法",
  summary: "keys/values/items取三视图，update合并，pop删除并返回。",
  explain: "keys() 取所有键，values() 取所有值，items() 取键值对（可遍历）。update(另一个字典) 合并（同键覆盖）。pop(key) 删除并返回值，popitem() 删最后一个。遍历字典：for k in d、for k, v in d.items()。len(d) 求键值对个数。",
  syntax: "d.keys()  d.values()  d.items()\nd.update(other)\nd.pop('a')\nfor k, v in d.items(): ...",
  example: {
    title: "示例：遍历字典",
    code: `d = {'a': 1, 'b': 2, 'c': 3}
print(list(d.keys()))
for k, v in d.items():
    print(k, v)
d.update({'d': 4})
print(d.pop('a'), d)`
  },
  notes: ["items()遍历最常用", "update同键会覆盖"],
  mistakes: ["直接 list(d) 只得到键", "在遍历中修改字典大小导致运行错误"],
  examTip: "常考 for k,v in d.items() 的输出顺序与内容。",
  memory: "keys给名字，values给内容，items成对看。",
  related: ["py-dict", "py-for", "dict-dict"],
  tags: ["Python", "数据类型", "高频考点"],
  flags: ["高频"],
  added: "2026-12-14"
},
{
  id: "py-set",
  module: "python",
  chapter: "集合 set",
  title: "集合",
  summary: "集合无序不重复，用花括号或set()，擅长去重和集合运算。",
  explain: "set是无序不重复的元素集合：s = {1, 2, 3} 或 s = set([1,1,2])（自动去重）。元素必须可变性允许的（一般是不可变类型）。支持交集 &、并集 |、差集 -、对称差 ^。常用方法：add、remove、discard、union、intersection。空集合必须写 set()，{}是空字典。",
  syntax: "s = {1, 2, 3}\ns = set([1, 1, 2])\ns & t   s | t   s - t",
  example: {
    title: "示例：去重与集合运算",
    code: `a = set([1, 2, 2, 3])
b = {2, 3, 4}
print(a, a & b, a | b, a - b)
a.add(9)
print(2 in a, len(a))`
  },
  notes: ["set()是空集合，{}是空字典", "元素不重复，顺序不保证"],
  mistakes: ["用 {} 创建空集合", "把列表放进集合（列表不可哈希）"],
  examTip: "常考「set([1,1,2]) 的结果」「集合运算符 & | - 的含义」。",
  memory: "集合去重无顺序，&|一横差，尖角对称差。",
  related: ["py-list", "py-dict", "dict-set"],
  tags: ["Python", "数据类型", "高频考点"],
  flags: ["高频"],
  added: "2026-12-13"
},
{
  id: "py-if",
  module: "python",
  chapter: "条件判断 if",
  title: "if 条件判断",
  summary: "if/elif/else配冒号缩进，条件可以用and/or/not组合。",
  explain: "语法：if 条件: ... elif 条件: ... else: ...。Python没有switch（3.10前），多分支用elif。条件运算符：> < == != >= <=，逻辑运算 and/or/not，成员运算 in/not in，身份运算 is/is not（is比较身份，==比较值）。空值判断用 x is None。三元表达式：a if 条件 else b。",
  syntax: "if x > 0:\n    ...\nelif x == 0:\n    ...\nelse:\n    ...",
  example: {
    title: "示例：多分支与三元表达式",
    code: `x = 15
if x >= 90:
    print('A')
elif x >= 60:
    print('B')
else:
    print('C')
print('成年' if x >= 18 else '未成年')`
  },
  notes: ["冒号+缩进，没有花括号", "is 比较身份，== 比较值"],
  mistakes: ["if 后忘写冒号", "用 = 代替 ==", "把 x is None 写成 x == None"],
  examTip: "常考条件表达式的结果、and/or的短路特性。",
  memory: "if开门带冒号，elif是中间站，else是收尾。",
  related: ["py-comment", "py-mistakes", "dict-if"],
  tags: ["Python", "流程控制", "必背"],
  flags: ["必背"],
  added: "2026-12-13"
},
{
  id: "py-for",
  module: "python",
  chapter: "循环 for / while",
  title: "for 循环",
  summary: "for x in 序列 遍历元素，range(n)生成0到n-1的整数。",
  explain: "for循环遍历任何可迭代对象（列表/字符串/字典/range）。range用法：range(n)=0..n-1、range(a,b)=a..b-1、range(a,b,step)带步长。遍历字典用 d.items()。enumerate(列表) 同时拿索引和元素。for可以带else（循环正常结束时执行）。",
  syntax: "for x in [1, 2, 3]: ...\nfor i in range(5): ...\nfor i, v in enumerate(lst): ...",
  example: {
    title: "示例：range 与 enumerate",
    code: `for i in range(3):
    print(i)
print(list(range(1, 10, 2)))
for i, v in enumerate(['a','b','c']):
    print(i, v)`
  },
  notes: ["range(n) 不含n", "for-else：被break跳出则不执行else"],
  mistakes: ["以为 range(5) 包含 5", "直接 for i in 5 报错（int不可迭代）"],
  examTip: "常考 range 的范围与循环次数：range(1,10,2) 输出 1 3 5 7 9。",
  memory: "range左闭右开，for拿来就遍历。",
  related: ["py-while", "py-break-continue", "py-list", "dict-for", "dict-range"],
  tags: ["Python", "流程控制", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-13"
},
{
  id: "py-while",
  module: "python",
  chapter: "循环 for / while",
  title: "while 循环",
  summary: "条件为真就一直执行，注意更新条件防止死循环。",
  explain: "while 条件: 循环体。每次执行前判断条件，为假退出。适合「次数不确定」的场景。一定要在循环体内更新条件变量，否则死循环。while也支持else子句（正常结束执行）。可以用 while True 配 break 实现「无限循环直到某条件」。",
  syntax: "while x > 0:\n    x -= 1\n\nwhile True:\n    if 条件: break",
  example: {
    title: "示例：求各位数字之和",
    code: `n = 1234
s = 0
while n > 0:
    s += n % 10
    n //= 10
print(s)`
  },
  notes: ["循环体必须改变条件", "while True 记得有 break"],
  mistakes: ["忘写 n//=10 导致死循环", "while条件后忘写冒号"],
  examTip: "常考「while循环结束后变量的值」与「识别死循环」。",
  memory: "while = 当……就继续，条件没了就停。",
  related: ["py-for", "py-break-continue", "dict-while"],
  tags: ["Python", "流程控制", "高频考点"],
  flags: ["高频"],
  added: "2026-12-12"
},
{
  id: "py-break-continue",
  module: "python",
  chapter: "循环 for / while",
  title: "break 与 continue",
  summary: "break结束整个循环，continue跳过本次进入下一次。",
  explain: "break立即终止所在最内层循环；continue跳过本次剩余语句进入下一轮。两者都常与if配合。for/while的else子句：如果循环被break中断，则else不执行；正常结束才执行else——这个特性可以用来「找质数」这类问题。",
  syntax: "for x in seq:\n    if 条件: continue\n    if 条件: break",
  example: {
    title: "示例：找第一个偶数",
    code: `for x in [1, 3, 4, 5]:
    if x % 2 == 0:
        print('found', x)
        break
else:
    print('not found')`
  },
  notes: ["break只跳最内层", "循环else与break是配合关系"],
  mistakes: ["把continue当break用", "以为break能跳出多层循环"],
  examTip: "常考带break的循环输出，以及for-else的执行时机。",
  memory: "break是退出，continue是这一轮算了吧。",
  related: ["py-for", "py-while", "dict-break", "dict-continue"],
  tags: ["Python", "流程控制"],
  flags: [],
  added: "2026-12-12"
},
{
  id: "py-func",
  module: "python",
  chapter: "函数 def",
  title: "函数定义与调用",
  summary: "def定义函数，参数可有默认值，返回值用return，可返回多个。",
  explain: "定义：def 函数名(参数): 文档字符串 + 函数体。调用时传入实参。return 返回结果并结束函数，可以返回多个值（本质是元组）；没有return返回None。函数名建议小写下划线。函数可以有默认参数、关键字参数、可变参数。定义在调用之前（解释执行）。",
  syntax: "def add(a, b=0):\n    return a + b\n\nprint(add(1, 2))",
  example: {
    title: "示例：返回多个值",
    code: `def divmod2(a, b):
    return a // b, a % b

q, r = divmod2(7, 2)
print(q, r)
print(divmod2(7, 2))`
  },
  notes: ["return可以返回多个值（元组）", "文档字符串写在函数第一行"],
  mistakes: ["函数体没有缩进", "定义在调用之后却期望先执行"],
  examTip: "常考「函数调用的返回值」「返回多个值的实质是元组」。",
  memory: "def起名带冒号，return寄回结果。",
  related: ["py-func-param", "py-func-return", "py-scope", "dict-def", "dict-return"],
  tags: ["Python", "函数", "必背"],
  flags: ["必背"],
  added: "2026-12-11"
},
{
  id: "py-func-param",
  module: "python",
  chapter: "函数 def",
  title: "参数类型",
  summary: "位置参数、默认参数、关键字参数、*args、**kwargs。",
  explain: "位置参数按顺序传；默认参数定义时给默认值（必须放最后）；调用时可用关键字参数 f(b=2, a=1) 打乱顺序；*args 收集多余位置参数成元组；**kwargs 收集关键字参数成字典。注意默认参数不要用可变对象（列表/字典），会共享同一个对象。",
  syntax: "def f(a, b=1, *args, **kwargs): ...",
  example: {
    title: "示例：可变参数",
    code: `def f(a, b=10, *args, **kw):
    print(a, b, args, kw)

f(1)
f(1, 2, 3, 4, x=9)`
  },
  notes: ["默认参数必须在位置参数后面", "默认值避免用列表/字典"],
  mistakes: ["def f(b=1, a): 默认参数在前，语法错误", "默认参数用 [] 导致「记住」上次结果"],
  examTip: "常考默认参数陷阱：def f(x, lst=[]) 的调用结果。",
  memory: "位置在前默认在后，星星打包成元组，双星打包成字典。",
  related: ["py-func", "py-mutable", "py-func-return"],
  tags: ["Python", "函数", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-11"
},
{
  id: "py-func-return",
  module: "python",
  chapter: "函数 def",
  title: "返回值",
  summary: "return返回结果并结束函数，可返回多值，无return返回None。",
  explain: "return把值带回调用处并立即结束函数。可以 return a, b 返回多个值，调用处用 x, y = f() 解包（本质是元组）。没有return或只有return时返回None。返回列表/字典时要小心可变对象被多处引用共享。",
  syntax: "def f():\n    return 1, 2\n\na, b = f()",
  example: {
    title: "示例：返回元组解包",
    code: `def stats(lst):
    return min(lst), max(lst), sum(lst)/len(lst)

a, b, c = stats([3, 1, 4, 1, 5])
print(a, b, round(c, 2))`
  },
  notes: ["多返回值本质是元组", "函数没return返回None"],
  mistakes: ["return后面还写代码（不会执行）", "以为多返回值是列表"],
  examTip: "常考「f()返回什么」「x,y = f() 之后各变量的值」。",
  memory: "return寄包裹，多个值打包成元组。",
  related: ["py-func", "py-tuple", "dict-return"],
  tags: ["Python", "函数"],
  flags: [],
  added: "2026-12-11"
},
{
  id: "py-scope",
  module: "python",
  chapter: "函数 def",
  title: "作用域",
  summary: "局部变量在函数内有效，global可以在函数内改全局变量。",
  explain: "Python用LEGB规则找变量：Local（局部）→ Enclosing（外层函数）→ Global（全局）→ Built-in（内置）。函数内定义的变量是局部的，函数外不能访问。想在函数内修改全局变量要先声明 global x。嵌套函数里改外层变量用 nonlocal。尽量少用全局变量。",
  syntax: "x = 1\ndef f():\n    global x\n    x = 2",
  example: {
    title: "示例：global 的作用",
    code: `x = 1
def f():
    global x
    x = 2
def g():
    y = 5
f()
print(x)
try:
    print(y)
except NameError as e:
    print('y 不存在')`
  },
  notes: ["函数内默认可读全局变量", "修改全局必须声明 global"],
  mistakes: ["在函数内直接改全局变量却没写global", "误以为函数外能用局部变量"],
  examTip: "常考「函数调用后全局变量的值」与「局部变量能否外部访问」。",
  memory: "函数里的是自己的，要动外面的先喊 global。",
  related: ["py-func", "py-variable", "py-mistakes"],
  tags: ["Python", "函数", "易错点"],
  flags: ["易错"],
  added: "2026-12-10"
},
{
  id: "py-import",
  module: "python",
  chapter: "模块与包",
  title: "模块与导入",
  summary: "import导入整个模块，from...import导入名字，as起别名。",
  explain: "模块就是一个.py文件，包是含 __init__.py 的目录。导入方式：import math（用 math.sqrt）、from math import sqrt（直接用 sqrt）、import math as m（别名）、from math import *（不推荐，命名易冲突）。常用的 __name__ == '__main__' 判断「是被运行还是被导入」。",
  syntax: "import math\nfrom math import sqrt\nimport numpy as np",
  example: {
    title: "示例：导入与使用",
    code: `import math
from random import randint

print(math.pi)
print(math.sqrt(16))
print(randint(1, 6))

if __name__ == '__main__':
    print('直接运行时执行')`
  },
  notes: ["import后用模块名.函数名调用", "避免 from ... import *"],
  mistakes: ["导入后不加模块名直接用 sqrt", "自己文件名命名成标准库名（如random.py）"],
  examTip: "常考「import与from...import的用法」「__name__ == '__main__' 的含义」。",
  memory: "import全家桶，from拿单品，as起小名。",
  related: ["py-stdlib", "py-builtin", "dict-import"],
  tags: ["Python", "语法", "必背"],
  flags: ["必背"],
  added: "2026-12-10"
},
{
  id: "py-file",
  module: "python",
  chapter: "文件操作",
  title: "文件读写",
  summary: "open打开文件，with自动关闭，r读w写a追加，记得指定encoding。",
  explain: "open(文件名, 模式, encoding='utf-8') 返回文件对象。模式：r只读（默认）、w写（清空原内容）、a追加、b二进制、+读写。推荐用 with 语句自动关闭文件。读方法：read() 全部、readline() 一行、readlines() 行列表、for line in f 逐行。写方法：write(字符串)、writelines(列表)。",
  syntax: "with open('a.txt', 'r', encoding='utf-8') as f:\n    data = f.read()",
  example: {
    title: "示例：写入并逐行读取",
    code: `with open('out.txt', 'w', encoding='utf-8') as f:
    f.write('hello\\nworld\\n')

with open('out.txt', 'r', encoding='utf-8') as f:
    for line in f:
        print(line.strip())`
  },
  notes: ["with自动关闭文件，推荐使用", "w模式会清空原文件"],
  mistakes: ["忘了close导致数据未写入", "读写文本时忘了encoding导致乱码"],
  examTip: "常考「w与a的区别」「with语句的好处」。",
  memory: "with 开门自动关门，w 清空重写，a 追加补写。",
  related: ["py-stdlib", "py-mistakes"],
  tags: ["Python", "文件操作", "必背"],
  flags: ["必背"],
  added: "2026-12-09"
},
{
  id: "py-class",
  module: "python",
  chapter: "面向对象",
  title: "类与对象",
  summary: "class定义类，类是模板，对象是实例，通过类名()创建对象。",
  explain: "类把属性（数据）和方法（函数）打包。class Student: 定义类，def __init__(self, ...) 是构造方法，创建对象时自动调用。对象 = 类名(参数)。对象.属性 访问数据，对象.方法() 调用方法。类名习惯大驼峰：StudentInfo。dir(对象) 可以看所有属性方法。",
  syntax: "class Student:\n    def __init__(self, name):\n        self.name = name\n\ns = Student('Tom')\nprint(s.name)",
  example: {
    title: "示例：定义类并实例化",
    code: `class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score
    def show(self):
        return f'{self.name}: {self.score}'

s = Student('Tom', 92)
print(s.show())`
  },
  notes: ["__init__ 是构造方法，创建对象时自动调用", "类名大驼峰，函数名小写下划线"],
  mistakes: ["__init__ 写成 __int__", "调用方法忘写括号 s.show"],
  examTip: "常考「创建对象调用哪个方法」「s.name 的值是什么」。",
  memory: "类是图纸，对象是照图纸盖的房子。",
  related: ["py-self", "py-attr-method", "py-inherit", "py-magic", "dict-class"],
  tags: ["Python", "面向对象", "必背"],
  flags: ["必背"],
  added: "2026-12-09"
},
{
  id: "py-self",
  module: "python",
  chapter: "面向对象",
  title: "self 是什么",
  summary: "self代表当前对象自己，实例方法第一个参数必须是它。",
  explain: "定义实例方法时第一个参数习惯叫 self（名字可换但不建议），调用时不用手动传：s.show() 会自动把 s 传给 self。通过 self.属性 访问对象自己的数据，通过 self.方法() 调用自己的方法。self不是关键字，只是普通参数约定。类方法用 @classmethod 和 cls。",
  syntax: "def show(self):\n    print(self.name)\n\ns.show()   # self自动绑定s",
  example: {
    title: "示例：self 指向调用者",
    code: `class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        print(self.name, 'says wang')

a = Dog('A')
b = Dog('B')
a.bark()
b.bark()`
  },
  notes: ["调用时不用传self", "不同对象的self指向不同实例"],
  mistakes: ["定义方法忘写self导致TypeError", "把self当关键字写在别处"],
  examTip: "必考「self代表什么」：当前实例对象本身。",
  memory: "self = 谁调用我，我就指谁。",
  related: ["py-class", "py-attr-method", "dict-self"],
  tags: ["Python", "面向对象", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-08"
},
{
  id: "py-attr-method",
  module: "python",
  chapter: "面向对象",
  title: "属性与方法",
  summary: "实例属性归对象、类属性归所有对象，方法分实例方法/类方法/静态方法。",
  explain: "实例属性在 __init__ 里用 self.x 定义，每个对象独立一份；类属性定义在类里，所有对象共享。实例方法用 self；类方法用 @classmethod 装饰，第一个参数是 cls，可访问类属性；静态方法用 @staticmethod，不需要 self/cls，像普通函数只是放在类里。",
  syntax: "class A:\n    count = 0           # 类属性\n    def __init__(self):\n        self.x = 1      # 实例属性\n    @classmethod\n    def get_count(cls): ...\n    @staticmethod\n    def util(): ...",
  example: {
    title: "示例：类属性共享",
    code: `class A:
    count = 0
    def __init__(self):
        A.count += 1

a, b, c = A(), A(), A()
print(A.count)`
  },
  notes: ["类属性所有对象共享", "实例属性每对象一份"],
  mistakes: ["用 self.count = 0 以为是类属性", "类方法里用 self"],
  examTip: "常考「创建n个对象后类属性的值」。",
  memory: "实例属性私人专属，类属性全员共享。",
  related: ["py-class", "py-self", "py-inherit"],
  tags: ["Python", "面向对象"],
  flags: [],
  added: "2026-12-08"
},
{
  id: "py-inherit",
  module: "python",
  chapter: "面向对象",
  title: "继承",
  summary: "class 子(父) 表示继承，可重写方法，用super()调用父类。",
  explain: "子类继承父类的属性和方法，可以新增或重写（覆盖）方法。super().__init__(参数) 调用父类构造。Python支持多继承（class C(A, B)），方法解析顺序MRO按「深度优先、从左到右」（C3线性化）。isinstance(对象, 类) 判断对象是否属于某类。",
  syntax: "class Animal:\n    ...\nclass Dog(Animal):\n    def __init__(self):\n        super().__init__()",
  example: {
    title: "示例：继承与重写",
    code: `class Animal:
    def speak(self):
        print('...')
class Dog(Animal):
    def speak(self):
        print('wang')

Dog().speak()
print(isinstance(Dog(), Animal))`
  },
  notes: ["子类可以重写父类方法", "super()调用父类的同名方法"],
  mistakes: ["super()括号和参数传错", "以为多继承会调用多次父类构造"],
  examTip: "常考「子类调用哪个版本的方法」「isinstance的结果」。",
  memory: "继承像抄作业还能改，super叫老爸帮忙。",
  related: ["py-class", "py-magic"],
  tags: ["Python", "面向对象"],
  flags: [],
  added: "2026-12-07"
},
{
  id: "py-magic",
  module: "python",
  chapter: "面向对象",
  title: "常用魔法方法",
  summary: "双下划线方法：__init__构造、__str__打印、__len__长度、__eq__比较。",
  explain: "魔法方法（dunder method）由Python自动调用：__init__ 创建对象时；__str__ 用print输出对象时（返回字符串）；__repr__ 开发者友好表示；__len__ 用len()时；__eq__ 用==比较时；__add__ 用+时；__getitem__ 用下标时。自定义这些方法让对象行为像内置类型。",
  syntax: "def __init__(self, ...): ...\ndef __str__(self): return '...'\ndef __len__(self): return n",
  example: {
    title: "示例：__str__ 与 __len__",
    code: `class P:
    def __init__(self, items):
        self.items = items
    def __str__(self):
        return f'P({self.items})'
    def __len__(self):
        return len(self.items)

p = P([1,2,3])
print(p)
print(len(p))`
  },
  notes: ["__str__ 必须返回字符串", "print(obj) 优先用 __str__"],
  mistakes: ["写成单下划线 _init_", "__str__ 返回非字符串报错"],
  examTip: "常考「print(对象) 输出什么，取决于哪个魔法方法」。",
  memory: "双下划线是「自动触发」的钩子。",
  related: ["py-class", "py-inherit"],
  tags: ["Python", "面向对象"],
  flags: [],
  added: "2026-12-07"
},
{
  id: "py-try",
  module: "python",
  chapter: "异常处理",
  title: "try/except 异常处理",
  summary: "try放可能出错的代码，except捕获异常，else/finally收尾。",
  explain: "结构：try（可能出错）→ except（捕获处理，可多个）→ else（没出错时执行）→ finally（无论如何都执行）。捕获指定类型：except ValueError as e。raise 主动抛出异常。常见异常：ValueError、TypeError、ZeroDivisionError、IndexError、KeyError、FileNotFoundError。不要写 except: 裸捕获所有。",
  syntax: "try:\n    x = int(s)\nexcept ValueError as e:\n    print(e)\nfinally:\n    print('结束')",
  example: {
    title: "示例：安全转换数字",
    code: `def to_int(s):
    try:
        return int(s)
    except ValueError:
        print('不是合法整数')
        return None

print(to_int('12'))
print(to_int('ab'))`
  },
  notes: ["except后指定异常类型更专业", "finally常用于释放资源"],
  mistakes: ["except: 裸捕获掩盖所有问题", "把正常逻辑写在try里（性能与可读性差）"],
  examTip: "常考「try/except/else/finally的执行顺序」与「捕获哪些异常」。",
  memory: "try试一试，except接住它，finally总要收尾。",
  related: ["py-mistakes", "py-file"],
  tags: ["Python", "异常处理", "必背"],
  flags: ["必背"],
  added: "2026-12-06"
},
{
  id: "py-builtin",
  module: "python",
  chapter: "常用内置函数",
  title: "常用内置函数",
  summary: "print/len/type/range/int/str/list/dict/sorted/sum/max/min/zip/enumerate。",
  explain: "高频内置函数：print输出；len长度；type类型；range生成整数序列；int/float/str类型转换；list/tuple/dict/set创建容器；max/min/sum最值求和；sorted排序返回新列表；reversed反转；enumerate带索引遍历；zip并行遍历多个序列；map/filter映射过滤；abs绝对值；round四舍五入；input读入；isinstance判断类型。",
  syntax: "len(s)  type(x)  int(s)  sorted(lst)\nzip(a, b)  enumerate(lst)  range(n)",
  example: {
    title: "示例：zip 与 enumerate",
    code: `name = ['a','b']
score = [90, 85]
print(list(zip(name, score)))
print(list(enumerate(name, start=1)))
print(max(score), min(score), sum(score))
print(sorted(score, reverse=True))`
  },
  notes: ["sorted返回新列表，sort是列表方法", "zip以最短序列为准截断"],
  mistakes: ["把 sorted 写成 sort", "zip结果是迭代器，直接print看不到内容"],
  examTip: "常考 sorted/max/min/sum 的结果，以及 zip 的配对效果。",
  memory: "len长、type型、sorted新排、zip拉拉链。",
  related: ["py-io", "py-list", "py-for", "dict-len", "dict-range"],
  tags: ["Python", "内置函数", "必背"],
  flags: ["必背"],
  added: "2026-12-06"
},
{
  id: "py-stdlib",
  module: "python",
  chapter: "常用标准库",
  title: "常用标准库",
  summary: "math数学、random随机、os系统、datetime时间、json数据、re正则。",
  explain: "math：sqrt/pow/pi/floor/ceil 数学计算；random：randint/uniform/choice/shuffle/random 随机数；os：os.path 路径、os.listdir 列目录、os.remove 删文件；datetime：datetime.now() 当前时间、strftime 格式化；json：json.dumps/loads 字符串与对象互转、json.dump/load 文件互转；re：正则表达式匹配查找。",
  syntax: "import math\nimport random\nfrom datetime import datetime\nimport json",
  example: {
    title: "示例：随机与时间",
    code: `import random
from datetime import datetime

print(random.randint(1, 6))
print(random.choice(['a','b','c']))
print(datetime.now().strftime('%Y-%m-%d'))`
  },
  notes: ["先import才能用", "datetime格式化用strftime"],
  mistakes: ["忘了import就调用", "randint两端都是闭区间 [a,b]"],
  examTip: "常考「randint(1,6) 会不会出6」「datetime如何格式化输出」。",
  memory: "math算数、random抽签、os管文件、datetime看表、json打包、re找规律。",
  related: ["py-import", "py-file", "py-builtin"],
  tags: ["Python", "标准库"],
  flags: [],
  added: "2026-12-05"
},
{
  id: "py-mistakes",
  module: "python",
  chapter: "易错点汇总",
  title: "常见易错点",
  summary: "缩进、/与//、==与is、input要转换、可变默认参数，五个大坑。",
  explain: "① 缩进是语法，混用Tab/空格报错；② / 一直返回浮点，// 才是整除；③ == 比较值，is 比较身份（判断None用 is）；④ input 返回字符串，不转换不能做算术；⑤ 默认参数不能用列表/字典（def f(x, lst=[]) 会记住上次结果）；⑥ 浮点数不能用 == 精确比较；⑦ 字符串和列表都是下标从0开始、切片左闭右开。",
  syntax: "n = int(input())\nif x is None: ...\na / b   a // b\ndef f(x, lst=None):",
  example: {
    title: "示例：可变默认参数陷阱",
    code: `def f(x, lst=[]):
    lst.append(x)
    return lst

print(f(1))
print(f(2))   # [1, 2]，不是 [2]！`
  },
  notes: ["默认参数建议写 None，函数内再新建列表", "比较浮点数看 abs(a-b)<1e-9"],
  mistakes: ["def f(lst=[]) 的陷阱", "把 is 当 == 用在数字比较上"],
  examTip: "选择题最爱问可变默认参数的结果和 / 与 // 的区别。",
  memory: "缩进、斜杠、等号、input、默认列表——五连坑。",
  related: ["py-func-param", "py-mutable", "py-comment", "py-number", "py-scope"],
  tags: ["Python", "易错点", "高频考点", "必背"],
  flags: ["高频", "易错", "必背"],
  added: "2026-12-05"
},
{
  id: "py-mutable",
  module: "python",
  chapter: "易错点汇总",
  title: "可变与不可变对象",
  summary: "list/dict/set可变，int/str/tuple不可变；可变对象传参会「被改」。",
  explain: "不可变类型（int、float、str、tuple、bool、None）：值不能改，「修改」是创建新对象。可变类型（list、dict、set）：可以原地增删改。后果：① 列表可以当字典的键吗？不可以（键必须可哈希，即不可变）；② 函数参数传列表，函数内改它会影响外面；③ a=b 其实是同一对象的两个名字，改a也改b。复制列表用 a.copy() 或 a[:]（浅拷贝）。",
  syntax: "a = [1, 2]\nb = a          # 同一对象\nc = a[:]       # 浅拷贝",
  example: {
    title: "示例：共享引用",
    code: `a = [1, 2, 3]
b = a
b.append(4)
print(a, b)
c = a[:]
c.append(5)
print(a, c)`
  },
  notes: ["a=b 对可变对象是共享引用", "切片 a[:] 是浅拷贝"],
  mistakes: ["以为 b=a 是复制", "把列表当字典键"],
  examTip: "必考「a=b 后修改b，a会不会变」——可变类型会变。",
  memory: "数字字符串元组定死，列表字典集合可改；b=a是影子不是影印。",
  related: ["py-list", "py-tuple", "py-func-param", "py-mistakes", "dict-list"],
  tags: ["Python", "易错点", "高频考点"],
  flags: ["高频", "易错"],
  added: "2026-12-04"
}
];

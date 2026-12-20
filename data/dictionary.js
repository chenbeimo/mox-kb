/* data/dictionary.js —— 术语词典数据 */
window.KB_DATA = window.KB_DATA || {};
window.KB_DATA.dict = [
{
  id: "dict-putchar",
  module: "dict",
  chapter: "输入输出",
  word: "putchar",
  title: "putchar",
  lang: "C",
  kind: "函数",
  meaning: "字符输出函数",
  usage: "把一个字符显示到屏幕上。只能输出单个字符（字符变量或字符常量），不能输出字符串。",
  scene: "逐字符输出、循环打印字符图形、与 getchar 搭配做回显。",
  syntax: "putchar('A');\nputchar(ch);",
  example: {
    title: "输出一个字符",
    code: `#include <stdio.h>
int main() {
    char c = 'A';
    putchar(c);
    putchar('\\n');
    return 0;
}`
  },
  collocations: ["getchar", "'A'", "字符变量"],
  mistakes: ["putchar(\"A\") 传字符串会报错", "以为putchar能输出整个字符串"],
  mnemonic: "put + char：放一个字符出去。",
  related: ["dict-getchar", "dict-char", "c-putchar-getchar"],
  tags: ["C语言", "输入输出"],
  flags: [],
  added: "2026-12-12"
},
{
  id: "dict-getchar",
  module: "dict",
  chapter: "输入输出",
  word: "getchar",
  title: "getchar",
  lang: "C",
  kind: "函数",
  meaning: "字符输入函数",
  usage: "从键盘读入一个字符，返回它的ASCII码值。会读走缓冲区里的换行符，混用scanf时要小心。",
  scene: "读单个字符、吸收多余换行、逐字符处理输入。",
  syntax: "ch = getchar();",
  example: {
    title: "读入并输出一个字符",
    code: `#include <stdio.h>
int main() {
    char ch = getchar();
    putchar(ch);
    return 0;
}`
  },
  collocations: ["putchar", "scanf", "缓冲区"],
  mistakes: ["scanf后直接getchar，把换行当输入", "用它读字符串（应循环或用scanf）"],
  mnemonic: "get + char：取一个字符进来。",
  related: ["dict-putchar", "dict-printf", "c-putchar-getchar"],
  tags: ["C语言", "输入输出", "易错点"],
  flags: ["易错"],
  added: "2026-12-12"
},
{
  id: "dict-printf",
  module: "dict",
  chapter: "输入输出",
  word: "printf",
  title: "printf",
  lang: "C",
  kind: "函数",
  meaning: "格式化输出函数",
  usage: "把内容按指定格式打印到屏幕上。格式串里的 %d、%f 是占位符，会被后面的变量替换掉。",
  scene: "打印结果、调试程序、输出提示信息，是C语言用得最多的输出函数。",
  syntax: "printf(\"格式\", 参数1, 参数2);",
  example: {
    title: "输出整数与小数",
    code: `#include <stdio.h>
int main() {
    int a = 42;
    double b = 3.14;
    printf("a=%d, b=%.2f\\n", a, b);
    return 0;
}`
  },
  collocations: ["%d", "%f", "%c", "%s", "%.2f", "\\n"],
  mistakes: ["忘记写 #include <stdio.h>", "格式符和变量类型不匹配"],
  mnemonic: "print + format = 按格式打印。",
  related: ["dict-scanf", "dict-print", "c-printf"],
  tags: ["C语言", "输入输出", "高频考点"],
  flags: ["高频"],
  added: "2026-12-18"
},
{
  id: "dict-scanf",
  module: "dict",
  chapter: "输入输出",
  word: "scanf",
  title: "scanf",
  lang: "C",
  kind: "函数",
  meaning: "格式化输入函数",
  usage: "按格式从键盘读数据存进变量。注意每个变量前都要加 &，表示「把数据送到这个变量的地址」。",
  scene: "程序需要用户输入成绩、数量、姓名等数据时。",
  syntax: "scanf(\"%d\", &a);",
  example: {
    title: "读入一个整数",
    code: `#include <stdio.h>
int main() {
    int a;
    scanf("%d", &a);
    printf("%d\\n", a);
    return 0;
}`
  },
  collocations: ["&变量", "%d", "%f", "%lf", "%c"],
  mistakes: ["忘记 & 号，数据存不进变量", "读double用了%f（scanf里要用%lf）"],
  mnemonic: "printf给值，scanf给地址（&）。",
  related: ["dict-printf", "dict-int", "c-scanf"],
  tags: ["C语言", "输入输出", "易错点"],
  flags: ["易错", "高频"],
  added: "2026-12-18"
},
{
  id: "dict-int",
  module: "dict",
  chapter: "数据类型",
  word: "int",
  title: "int",
  lang: "C/Python",
  kind: "数据类型",
  meaning: "整数类型",
  usage: "C：固定4字节的整数，超过范围会溢出。Python：任意精度整数，永远不会溢出。都用来存没有小数部分的数。",
  scene: "存个数、成绩、年龄、循环次数等整数。",
  syntax: "int a = 10;    // C\nx = 10         # Python",
  example: {
    title: "两种语言的 int",
    code: `/* C */
int a = 10;
printf("%d", a);

# Python
x = 10
print(x, type(x))`
  },
  collocations: ["%d", "int()", "long", "unsigned"],
  mistakes: ["C里int有溢出，Python里没有", "把小数赋给int丢失小数部分"],
  mnemonic: "integer 整数；%d 是C里配它的格式符。",
  related: ["dict-float", "dict-char", "c-int", "py-number"],
  tags: ["C语言", "Python", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-17"
},
{
  id: "dict-float",
  module: "dict",
  chapter: "数据类型",
  word: "float",
  title: "float",
  lang: "C/Python",
  kind: "数据类型",
  meaning: "浮点型（小数）",
  usage: "带小数点的数。C：单精度约6-7位有效数字，double双精度更准。Python：float是双精度。浮点数有精度误差，不能直接用 == 比较。",
  scene: "存价格、平均分、计算结果等带小数的数。",
  syntax: "float f = 1.5f;   // C\nx = 1.5          # Python",
  example: {
    title: "浮点精度",
    code: `# Python
print(0.1 + 0.2)
print(round(0.1 + 0.2, 2))`
  },
  collocations: ["%f", "%.2f", "double", "round()"],
  mistakes: ["用 == 比较两个浮点数", "C里scanf读double误用%f"],
  mnemonic: "float 浮起来的小点，精度有限要小心。",
  related: ["dict-double", "dict-int", "c-float-double", "py-number"],
  tags: ["C语言", "Python", "数据类型"],
  flags: ["易错"],
  added: "2026-12-17"
},
{
  id: "dict-double",
  module: "dict",
  chapter: "数据类型",
  word: "double",
  title: "double",
  lang: "C",
  kind: "数据类型",
  meaning: "双精度浮点型",
  usage: "比float更精确的小数类型，占8字节、约15-16位有效数字。C语言里小数默认就是double（3.14 是 double，3.14f 才是 float）。",
  scene: "需要更高精度的科学计算、金额计算。日常C编程直接用double即可。",
  syntax: "double d = 3.1415926;\nprintf(\"%.2f\", d);",
  example: {
    title: "float 与 double 精度对比",
    code: `#include <stdio.h>
int main() {
    float f = 3.1415926535;
    double d = 3.1415926535;
    printf("%f\\n", f);
    printf("%f\\n", d);
    return 0;
}`
  },
  collocations: ["%f", "%lf", "float"],
  mistakes: ["scanf(\"%lf\") 才能读double", "以为float和double一样准"],
  mnemonic: "double = 双倍精度，翻倍的准。",
  related: ["dict-float", "c-float-double"],
  tags: ["C语言", "数据类型"],
  flags: [],
  added: "2026-12-16"
},
{
  id: "dict-char",
  module: "dict",
  chapter: "数据类型",
  word: "char",
  title: "char",
  lang: "C",
  kind: "数据类型",
  meaning: "字符型",
  usage: "存单个字符，占1字节，本质是ASCII码整数：'A'就是65。可以参与算术：'A'+1 得 'B'。%c输出字符本身，%d输出它的数字值。",
  scene: "存字母、数字字符、符号；也常用来组成字符数组（字符串）。",
  syntax: "char c = 'A';\nprintf(\"%c %d\", c, c);",
  example: {
    title: "字符即数字",
    code: `#include <stdio.h>
int main() {
    char c = 'A';
    printf("%c %d\\n", c, c);
    printf("%c\\n", c + 32);
    return 0;
}`
  },
  collocations: ["'A'", "%c", "%d", "ASCII"],
  mistakes: ["用双引号 \"A\"（那是字符串）", "忘记字符可以做加减运算"],
  mnemonic: "character 字符；'A'=65 要背下来。",
  related: ["dict-ascii", "dict-str", "c-char"],
  tags: ["C语言", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-16"
},
{
  id: "dict-str",
  module: "dict",
  chapter: "数据类型",
  word: "str",
  title: "str",
  lang: "Python",
  kind: "数据类型",
  meaning: "字符串类型",
  usage: "一串字符，用引号包起来。不可变（改它会生成新串）。支持下标、切片、加法拼接、乘法重复。",
  scene: "存姓名、提示语、文件内容；处理文本几乎全靠它。",
  syntax: "s = 'hello'\nprint(s[0], s[1:3], s + ' world')",
  example: {
    title: "字符串操作",
    code: `s = 'hello'
print(s[0], s[-1])
print(s[1:3])
print(s.upper(), s.replace('l', 'L'))
print(len(s))`
  },
  collocations: ["len()", "split()", "join()", "strip()", "f'{x}'"],
  mistakes: ["s[0] = 'H' 报错，字符串不可变", "切片左闭右开容易记混"],
  mnemonic: "str = string 一串；引号一围就是字符串。",
  related: ["dict-list", "py-float", "py-string-method"],
  tags: ["Python", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-16"
},
{
  id: "dict-void",
  module: "dict",
  chapter: "数据类型",
  word: "void",
  title: "void",
  lang: "C",
  kind: "关键字",
  meaning: "空类型",
  usage: "表示「没有值」。void用在函数返回类型上表示不返回结果；void* 是万能指针，可以指向任何类型的数据（用前要强转）。",
  scene: "写不返回结果的函数：void show() { ... }；以及通用内存处理函数。",
  syntax: "void show(void) {\n    printf(\"ok\\n\");\n}",
  example: {
    title: "void 函数",
    code: `#include <stdio.h>
void show(void) {
    printf("ok\\n");
}
int main() {
    show();
    return 0;
}`
  },
  collocations: ["void函数", "void*", "int main(void)"],
  mistakes: ["void函数里写 return 0;", "对void*直接解引用"],
  mnemonic: "void 空空如也：没有返回值。",
  related: ["dict-return", "c-func-return"],
  tags: ["C语言", "关键字"],
  flags: [],
  added: "2026-12-15"
},
{
  id: "dict-if",
  module: "dict",
  chapter: "流程控制",
  word: "if",
  title: "if",
  lang: "C/Python",
  kind: "关键字",
  meaning: "如果（条件判断）",
  usage: "根据条件真假走不同分支。条件为真执行if块，否则看else。是编程里最基础的「岔路口」。",
  scene: "判断成绩等级、判断奇偶、判断是否登录成功……一切「看情况」的地方。",
  syntax: "if (条件) { ... } else { ... }   // C\nif 条件: ... else: ...          # Python",
  example: {
    title: "判断奇偶",
    code: `# Python
x = 7
if x % 2 == 0:
    print('偶数')
else:
    print('奇数')`
  },
  collocations: ["else", "elif", "else if", "==", "in"],
  mistakes: ["C里 if(a=5) 误写赋值", "Python里if后忘写冒号和缩进"],
  mnemonic: "if 就是「如果」，条件成立才走这条路。",
  related: ["dict-for", "dict-while", "c-if", "py-if"],
  tags: ["C语言", "Python", "流程控制", "必背"],
  flags: ["必背"],
  added: "2026-12-15"
},
{
  id: "dict-for",
  module: "dict",
  chapter: "流程控制",
  word: "for",
  title: "for",
  lang: "C/Python",
  kind: "关键字",
  meaning: "循环（次数明确时）",
  usage: "重复执行一段代码。C：for(初值; 条件; 增量) 三段式；Python：for x in 序列 遍历元素。当循环次数已知时用for最清楚。",
  scene: "累加求和、遍历列表、打印n次、矩阵处理……几乎所有重复任务。",
  syntax: "for (int i = 0; i < 5; i++) {}   // C\nfor i in range(5): ...          # Python",
  example: {
    title: "求 1 到 10 的和",
    code: `# Python
s = 0
for i in range(1, 11):
    s += i
print(s)`
  },
  collocations: ["while", "range()", "break", "continue"],
  mistakes: ["range(5) 不含5", "C的for循环写成死循环"],
  mnemonic: "for = 为了重复 N 次；C看三段，Python看in。",
  related: ["dict-while", "dict-range", "c-for", "py-for"],
  tags: ["C语言", "Python", "流程控制", "必背"],
  flags: ["必背", "高频"],
  added: "2026-12-15"
},
{
  id: "dict-while",
  module: "dict",
  chapter: "流程控制",
  word: "while",
  title: "while",
  lang: "C/Python",
  kind: "关键字",
  meaning: "循环（条件成立时继续）",
  usage: "只要条件为真就一直执行。适合「不知道要跑几次」的场景。注意循环里要更新条件，否则死循环。",
  scene: "猜数字直到猜对、读到文件结尾、菜单反复显示。",
  syntax: "while (条件) { ... }   // C\nwhile 条件: ...       # Python",
  example: {
    title: "倒数",
    code: `# Python
n = 5
while n > 0:
    print(n)
    n -= 1`
  },
  collocations: ["for", "break", "True"],
  mistakes: ["忘更新条件变量导致死循环", "while后忘写冒号（Python）"],
  mnemonic: "while = 当……就继续做。",
  related: ["dict-for", "dict-break", "c-while", "py-while"],
  tags: ["C语言", "Python", "流程控制"],
  flags: ["高频"],
  added: "2026-12-14"
},
{
  id: "dict-break",
  module: "dict",
  chapter: "流程控制",
  word: "break",
  title: "break",
  lang: "C/Python",
  kind: "关键字",
  meaning: "跳出循环",
  usage: "立即结束它所在的那一层循环（在switch里是跳出switch）。之后执行循环后面的语句。",
  scene: "找到目标就不用再找了、密码输对就退出、超时就停止。",
  syntax: "break;",
  example: {
    title: "找到就停",
    code: `# Python
for x in [3, 7, 9, 12]:
    if x > 8:
        print('找到了', x)
        break`
  },
  collocations: ["for", "while", "switch", "continue"],
  mistakes: ["break只能跳一层循环", "把continue当break用"],
  mnemonic: "break = 断开，不玩了。",
  related: ["dict-continue", "dict-switch", "c-break-continue"],
  tags: ["C语言", "Python", "流程控制"],
  flags: [],
  added: "2026-12-14"
},
{
  id: "dict-continue",
  module: "dict",
  chapter: "流程控制",
  word: "continue",
  title: "continue",
  lang: "C/Python",
  kind: "关键字",
  meaning: "跳过本次循环",
  usage: "跳过本次循环剩下的语句，直接进入下一次（for循环会继续增量）。循环本身不结束。",
  scene: "处理数据时跳过不合格的项：负数跳过、空行跳过。",
  syntax: "continue;",
  example: {
    title: "跳过负数",
    code: `# Python
for x in [1, -2, 3, -4]:
    if x < 0:
        continue
    print(x)`
  },
  collocations: ["break", "for", "while"],
  mistakes: ["以为continue会退出循环", "在C的for里以为增量不执行"],
  mnemonic: "continue = 这一次算了，继续下一轮。",
  related: ["dict-break", "c-break-continue", "py-break-continue"],
  tags: ["C语言", "Python", "流程控制"],
  flags: [],
  added: "2026-12-14"
},
{
  id: "dict-switch",
  module: "dict",
  chapter: "流程控制",
  word: "switch",
  title: "switch",
  lang: "C",
  kind: "关键字",
  meaning: "多分支选择",
  usage: "按整型/字符型表达式的值跳到对应case执行。必须写break，否则会「穿透」继续执行后面的case。default处理其余情况。",
  scene: "按菜单编号执行操作、按成绩等级分类。",
  syntax: "switch (x) {\n    case 1: ...; break;\n    case 2: ...; break;\n    default: ...;\n}",
  example: {
    title: "按星期几输出",
    code: `#include <stdio.h>
int main() {
    int d = 2;
    switch (d) {
        case 1: printf("Mon\\n"); break;
        case 2: printf("Tue\\n"); break;
        default: printf("other\\n");
    }
    return 0;
}`
  },
  collocations: ["case", "break", "default"],
  mistakes: ["忘写break导致穿透", "case后写变量或范围（必须是常量）"],
  mnemonic: "switch 配电盘：拨到几号走几号线，break是刹车。",
  related: ["dict-break", "dict-if", "c-switch"],
  tags: ["C语言", "流程控制", "易错点"],
  flags: ["易错"],
  added: "2026-12-13"
},
{
  id: "dict-return",
  module: "dict",
  chapter: "流程控制",
  word: "return",
  title: "return",
  lang: "C/Python",
  kind: "关键字",
  meaning: "返回并结束函数",
  usage: "把结果带回函数调用处，同时立刻结束函数执行。Python可以返回多个值（本质是元组）；C的return值类型要和函数声明一致。",
  scene: "每个需要「交出结果」的函数都要用它。",
  syntax: "return 表达式;",
  example: {
    title: "返回两数之和",
    code: `# Python
def add(a, b):
    return a + b

print(add(2, 3))`
  },
  collocations: ["def", "void", "函数返回值"],
  mistakes: ["return后面写代码（不会执行）", "void函数写 return 0;"],
  mnemonic: "return = 回去交差，函数到此为止。",
  related: ["dict-def", "dict-void", "c-func-return", "py-func-return"],
  tags: ["C语言", "Python", "关键字", "必背"],
  flags: ["必背"],
  added: "2026-12-13"
},
{
  id: "dict-const",
  module: "dict",
  chapter: "C 专属概念",
  word: "const",
  title: "const",
  lang: "C",
  kind: "关键字",
  meaning: "常量限定符",
  usage: "告诉编译器「这个变量不该被修改」，改它会报错。比 #define 更安全（有类型检查）。",
  scene: "定义不该变的值：圆周率、数组最大长度、税率。",
  syntax: "const double PI = 3.14159;",
  example: {
    title: "const 防止修改",
    code: `#include <stdio.h>
int main() {
    const int N = 10;
    // N = 20;   // 编译报错
    printf("%d\\n", N);
    return 0;
}`
  },
  collocations: ["const int", "const char*", "#define"],
  mistakes: ["以为const变量随时能改", "把const写在函数外当宏用（语义不同）"],
  mnemonic: "const = constant 恒定不变。",
  related: ["dict-const", "c-const-var", "c-structure"],
  tags: ["C语言", "关键字"],
  flags: [],
  added: "2026-12-13"
},
{
  id: "dict-sizeof",
  module: "dict",
  chapter: "C 专属概念",
  word: "sizeof",
  title: "sizeof",
  lang: "C",
  kind: "关键字",
  meaning: "求字节数运算符",
  usage: "计算类型或变量在内存里占多少字节，返回 size_t 类型（用 %zu 输出）。是运算符不是函数。",
  scene: "动态分配内存前、理解数据类型大小、做内存计算题。",
  syntax: "sizeof(int)      // 4\nsizeof(a)        // 变量a的字节数",
  example: {
    title: "常见类型的大小",
    code: `#include <stdio.h>
int main() {
    printf("%zu %zu %zu\\n",
        sizeof(int), sizeof(double), sizeof(char));
    return 0;
}`
  },
  collocations: ["sizeof(int)", "%zu", "malloc"],
  mistakes: ["sizeof(1+2.0) 会得到double的大小", "以为它是函数要写成 sizeof(x)()"],
  mnemonic: "size of = ……的大小，量内存用。",
  related: ["dict-int", "dict-pointer", "c-int"],
  tags: ["C语言", "关键字"],
  flags: [],
  added: "2026-12-12"
},
{
  id: "dict-main",
  module: "dict",
  chapter: "C 专属概念",
  word: "main",
  title: "main",
  lang: "C",
  kind: "概念",
  meaning: "程序入口函数",
  usage: "每个C程序的执行都从main开始，到main结束。一个程序只能有一个main。返回0表示正常结束。",
  scene: "写任何C程序都逃不开它。",
  syntax: "int main(void) {\n    return 0;\n}",
  example: {
    title: "最小程序",
    code: `#include <stdio.h>
int main(void) {
    printf("hi\\n");
    return 0;
}`
  },
  collocations: ["int main", "return 0", "argc/argv"],
  mistakes: ["写成 Main/mian", "一个文件里出现多个main"],
  mnemonic: "main = 主入口，程序的大门。",
  related: ["dict-return", "c-main", "c-structure"],
  tags: ["C语言", "必背"],
  flags: ["必背"],
  added: "2026-12-12"
},
{
  id: "dict-struct",
  module: "dict",
  chapter: "C 专属概念",
  word: "struct",
  title: "struct",
  lang: "C",
  kind: "关键字",
  meaning: "结构体",
  usage: "把不同类型的数据打包成一个整体。变量用 . 访问成员，指针用 -> 访问成员。可以定义结构体数组、结构体指针。",
  scene: "学生信息（学号+姓名+成绩）、坐标点、商品记录。",
  syntax: "struct Student {\n    int id;\n    float score;\n};",
  example: {
    title: "结构体访问成员",
    code: `#include <stdio.h>
struct P { int x; int y; };
int main() {
    struct P p = {1, 2};
    struct P *q = &p;
    printf("%d %d\\n", p.x, q->y);
    return 0;
}`
  },
  collocations: ["typedef", "->", ".成员", "union"],
  mistakes: ["结构体定义末尾忘写分号", "指针却用 . 访问成员"],
  mnemonic: "structure 结构；点看变量，箭头看指针。",
  related: ["dict-pointer", "c-struct", "c-union-enum"],
  tags: ["C语言", "结构体", "必背"],
  flags: ["必背"],
  added: "2026-12-12"
},
{
  id: "dict-pointer",
  module: "dict",
  chapter: "C 专属概念",
  word: "指针",
  title: "指针",
  lang: "计算机基础",
  kind: "概念",
  meaning: "存放地址的变量",
  usage: "指针变量里存的是另一个变量的地址。&取地址，*取内容。通过指针可以间接读写数据、传参时修改外部变量、操作数组和字符串。",
  scene: "函数间「带回」多个结果、动态内存、数组遍历、字符串处理。",
  syntax: "int a = 10;\nint *p = &a;\nprintf(\"%d\", *p);",
  example: {
    title: "指针读写变量",
    code: `#include <stdio.h>
int main() {
    int a = 10;
    int *p = &a;
    *p = 20;
    printf("%d\\n", a);
    return 0;
}`
  },
  collocations: ["&", "*", "->", "NULL", "数组名"],
  mistakes: ["未赋值就解引用（野指针）", "scanf忘写&就是忘给地址"],
  mnemonic: "指针是门牌号：&问地址，*开门看内容。",
  related: ["dict-struct", "dict-sizeof", "c-pointer-basics", "c-pointer-func"],
  tags: ["C语言", "指针", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-11"
},
{
  id: "dict-print",
  module: "dict",
  chapter: "输入输出",
  word: "print",
  title: "print",
  lang: "Python",
  kind: "函数",
  meaning: "输出函数",
  usage: "把内容打印到屏幕，自动换行。可以用 sep 指定分隔符、end 指定结尾，默认结尾是换行。",
  scene: "显示结果、调试变量值、输出提示。",
  syntax: "print(value, ..., sep=' ', end='\\n')",
  example: {
    title: "sep 与 end",
    code: `print('a', 'b', 'c')
print('a', 'b', sep='-')
print('no newline', end='!')`
  },
  collocations: ["input", "f'{x}'", "sep=", "end="],
  mistakes: ["print x 是Python2写法，Python3必须加括号", "忘写引号把变量名当文本"],
  mnemonic: "print 打印机，往屏幕上打一行。",
  related: ["dict-input", "py-io"],
  tags: ["Python", "输入输出", "必背"],
  flags: ["必背"],
  added: "2026-12-11"
},
{
  id: "dict-input",
  module: "dict",
  chapter: "输入输出",
  word: "input",
  title: "input",
  lang: "Python",
  kind: "函数",
  meaning: "输入函数",
  usage: "从键盘读一行文字，返回的永远是字符串。要算数必须转换：int(input()) 或 float(input())。",
  scene: "程序题第一行读数据：读n、读成绩、读字符串。",
  syntax: "s = input('提示语: ')\nn = int(input())",
  example: {
    title: "读入两个整数求和",
    code: `a = int(input())
b = int(input())
print(a + b)`
  },
  collocations: ["int()", "float()", "split()"],
  mistakes: ["input()结果直接做加法（拼接成字符串）", "忘了转换类型"],
  mnemonic: "input 进来都是「字」，要算数先变身。",
  related: ["dict-print", "dict-int", "py-io"],
  tags: ["Python", "输入输出", "易错点"],
  flags: ["易错", "高频"],
  added: "2026-12-11"
},
{
  id: "dict-list",
  module: "dict",
  chapter: "数据类型",
  word: "list",
  title: "list",
  lang: "Python",
  kind: "数据类型",
  meaning: "列表（可变序列）",
  usage: "有序、可重复、可修改的数据集合，用方括号。支持下标、切片、增删改查，是Python最常用的容器。",
  scene: "存一组成绩、一组名字、批量数据处理。",
  syntax: "a = [1, 2, 3]\na[0] = 9\na.append(4)",
  example: {
    title: "列表基本操作",
    code: `a = [1, 2, 3]
a.append(4)
print(a[0], a[1:3], len(a))
a[0] = 9
print(a)`
  },
  collocations: ["append", "sort", "len()", "in", "切片"],
  mistakes: ["append一次只能加一个元素", "与tuple混用（tuple不可改）"],
  mnemonic: "list 清单，随时能改的队伍。",
  related: ["dict-tuple", "dict-set", "py-list", "py-list-method"],
  tags: ["Python", "数据结构", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-10"
},
{
  id: "dict-tuple",
  module: "dict",
  chapter: "数据类型",
  word: "tuple",
  title: "tuple",
  lang: "Python",
  kind: "数据类型",
  meaning: "元组（不可变序列）",
  usage: "有序但不能修改的序列，用圆括号。可以当下标、当字典的键、当函数多返回值。",
  scene: "坐标 (x, y)、函数返回多个值、想保护不被改的数据。",
  syntax: "t = (1, 2, 3)\nx, y = (1, 2)\nt2 = (1,)",
  example: {
    title: "元组不可变",
    code: `t = (1, 2, 3)
print(t[0], t[1:])
a, b, c = t
t3 = (1,)
print(type(t3))`
  },
  collocations: ["(1,)", "解包", "list(t)"],
  mistakes: ["t = (1) 其实是整数1", "试图 t[0] = 5 报错"],
  mnemonic: "tuple 像装了封条的盒子，只能看不能改。",
  related: ["dict-list", "py-tuple", "py-func-return"],
  tags: ["Python", "数据结构", "必背"],
  flags: ["必背"],
  added: "2026-12-10"
},
{
  id: "dict-dict",
  module: "dict",
  chapter: "数据类型",
  word: "dict",
  title: "dict",
  lang: "Python",
  kind: "数据类型",
  meaning: "字典（键值对映射）",
  usage: "用键找值的容器，花括号包裹 key: value。键唯一且不可变，查找极快。in 判断的是键。",
  scene: "单词表、成绩册、计数统计、配置项。",
  syntax: "d = {'name': 'Tom'}\nprint(d['name'], d.get('x', 0))",
  example: {
    title: "字典读写",
    code: `d = {'a': 1, 'b': 2}
d['c'] = 3
print(d['a'], d.get('z', 0))
print(list(d.keys()), list(d.values()))`
  },
  collocations: ["get", "keys", "values", "items", "del"],
  mistakes: ["用列表当键（可变不能当键）", "d[key] 取不存在的键报KeyError"],
  mnemonic: "dict = dictionary 字典，查词一样查值。",
  related: ["dict-list", "dict-set", "py-dict", "py-dict-method"],
  tags: ["Python", "数据结构", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-10"
},
{
  id: "dict-set",
  module: "dict",
  chapter: "数据类型",
  word: "set",
  title: "set",
  lang: "Python",
  kind: "数据类型",
  meaning: "集合（无序不重复）",
  usage: "自动去重的容器，无序、元素唯一。支持交集&、并集|、差集-。空集合写 set()，不是 {}。",
  scene: "列表去重、求两个名单的交集/差集、快速判断存在。",
  syntax: "s = {1, 2, 3}\ns = set([1, 1, 2])   # {1, 2}\ns & t",
  example: {
    title: "去重与交集",
    code: `a = set([1, 2, 2, 3])
b = {2, 3, 4}
print(a, a & b, a | b, a - b)`
  },
  collocations: ["set()", "&", "|", "-", "in"],
  mistakes: ["{} 创建的是空字典不是空集合", "把列表当元素放进集合"],
  mnemonic: "set 集合，重复的自动淘汰。",
  related: ["dict-list", "dict-dict", "py-set"],
  tags: ["Python", "数据结构"],
  flags: [],
  added: "2026-12-09"
},
{
  id: "dict-none",
  module: "dict",
  chapter: "数据类型",
  word: "None",
  title: "None",
  lang: "Python",
  kind: "数据类型",
  meaning: "空值",
  usage: "表示「什么都没有」。不等于 0、不等于 ''、不等于 []。函数没写return就返回None。判断用 x is None。",
  scene: "函数无返回值、变量先占位、表示缺失的数据。",
  syntax: "x = None\nif x is None:\n    ...",
  example: {
    title: "None 的判断",
    code: `def f():
    pass

r = f()
print(r is None, r == 0)
x = None
print(x is None)`
  },
  collocations: ["is None", "is not None", "return"],
  mistakes: ["用 == None 而不是 is None", "把None当0参与运算（报错）"],
  mnemonic: "None 就是「无」，判断要用 is。",
  related: ["dict-set", "py-type", "py-mistakes"],
  tags: ["Python", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-09"
},
{
  id: "dict-def",
  module: "dict",
  chapter: "函数与类",
  word: "def",
  title: "def",
  lang: "Python",
  kind: "关键字",
  meaning: "定义函数",
  usage: "把一段代码起名字打包起来重复使用。def 函数名(参数): 冒号后缩进写函数体。可以有默认参数、返回值。",
  scene: "把重复逻辑封装成函数：求和函数、判断函数、格式化函数。",
  syntax: "def greet(name):\n    return 'hi ' + name",
  example: {
    title: "定义并调用",
    code: `def add(a, b=0):
    return a + b

print(add(1, 2))
print(add(5))`
  },
  collocations: ["return", "lambda", "参数默认值"],
  mistakes: ["函数体没缩进", "忘写冒号"],
  mnemonic: "define 定义；给一段代码起名字。",
  related: ["dict-return", "dict-lambda", "py-func"],
  tags: ["Python", "关键字", "必背"],
  flags: ["必背"],
  added: "2026-12-09"
},
{
  id: "dict-self",
  module: "dict",
  chapter: "函数与类",
  word: "self",
  title: "self",
  lang: "Python",
  kind: "概念",
  meaning: "当前对象自己",
  usage: "类里方法的第一个参数习惯叫self，代表「正在调用这个方法的对象本身」。通过self.name访问该对象自己的数据。调用时不用手动传。self不是关键字，只是约定。",
  scene: "写类的每个实例方法都要用它。",
  syntax: "def show(self):\n    print(self.name)\n\ns.show()   # self自动绑定s",
  example: {
    title: "self 指向调用者",
    code: `class Dog:
    def __init__(self, name):
        self.name = name
    def bark(self):
        print(self.name, 'wang')

Dog('A').bark()
Dog('B').bark()`
  },
  collocations: ["self.属性", "__init__", "实例方法"],
  mistakes: ["定义方法忘写self", "调用时手动传self"],
  mnemonic: "self = 自己；谁调用我，我就指谁。",
  related: ["dict-class", "py-self", "py-class"],
  tags: ["Python", "面向对象", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-08"
},
{
  id: "dict-class",
  module: "dict",
  chapter: "函数与类",
  word: "class",
  title: "class",
  lang: "Python",
  kind: "关键字",
  meaning: "定义类",
  usage: "类是创建对象的模板，把数据（属性）和操作（方法）打包在一起。类名() 创建对象（实例）。__init__ 是构造方法。",
  scene: "学生类、图书类、游戏角色——把「一组相关数据+行为」封装起来。",
  syntax: "class Student:\n    def __init__(self, name):\n        self.name = name",
  example: {
    title: "类与对象",
    code: `class Student:
    def __init__(self, name):
        self.name = name

s = Student('Tom')
print(s.name)`
  },
  collocations: ["__init__", "self", "继承", "对象"],
  mistakes: ["__init__ 写成 __int__", "忘写self参数"],
  mnemonic: "class 班级/类别，是图纸；对象是按图纸造的实物。",
  related: ["dict-self", "py-class", "py-inherit"],
  tags: ["Python", "面向对象", "必背"],
  flags: ["必背"],
  added: "2026-12-08"
},
{
  id: "dict-import",
  module: "dict",
  chapter: "函数与类",
  word: "import",
  title: "import",
  lang: "Python",
  kind: "关键字",
  meaning: "导入模块",
  usage: "把别的.py文件（模块）拿过来用。import math 用 math.sqrt；from math import sqrt 直接用 sqrt；as 起别名。",
  scene: "用标准库（math/random/json）或自己写的模块。",
  syntax: "import math\nfrom math import sqrt as s",
  example: {
    title: "导入与使用",
    code: `import math
from random import randint

print(math.sqrt(9))
print(randint(1, 6))`
  },
  collocations: ["from ... import", "as", "标准库"],
  mistakes: ["导入后不加模块名直接用函数", "自己文件命名成标准库名"],
  mnemonic: "import 进口：把工具搬进来。",
  related: ["dict-len", "py-import", "py-stdlib"],
  tags: ["Python", "关键字"],
  flags: [],
  added: "2026-12-08"
},
{
  id: "dict-try",
  module: "dict",
  chapter: "异常处理",
  word: "try",
  title: "try",
  lang: "Python",
  kind: "关键字",
  meaning: "尝试捕获异常",
  usage: "把可能出错的代码放进try，出错时跳到except处理，不会让程序直接崩溃。finally无论如何都执行。",
  scene: "用户输入不合法、文件可能不存在、除数可能为0。",
  syntax: "try:\n    x = int(s)\nexcept ValueError:\n    print('不行')",
  example: {
    title: "安全转换",
    code: `try:
    n = int('abc')
except ValueError:
    print('转换失败')
finally:
    print('完成')`
  },
  collocations: ["except", "finally", "else", "raise"],
  mistakes: ["裸except: 掩盖所有错误", "把大段正常代码塞进try"],
  mnemonic: "try 试一试，except 接住砸下来的错。",
  related: ["py-try", "dict-none"],
  tags: ["Python", "异常处理", "必背"],
  flags: ["必背"],
  added: "2026-12-07"
},
{
  id: "dict-lambda",
  module: "dict",
  chapter: "函数与类",
  word: "lambda",
  title: "lambda",
  lang: "Python",
  kind: "关键字",
  meaning: "匿名函数",
  usage: "一行写完的小函数：lambda 参数: 表达式。没有名字，适合当参数传给 sorted/key、map、filter。",
  scene: "排序时指定按什么排、快速定义小计算。",
  syntax: "f = lambda x: x * 2\nsorted(lst, key=lambda x: x[1])",
  example: {
    title: "排序按成绩",
    code: `s = [('a', 90), ('b', 85)]
print(sorted(s, key=lambda x: x[1]))
print((lambda x: x + 1)(5))`
  },
  collocations: ["sorted(key=)", "map", "filter", "def"],
  mistakes: ["lambda里写多条语句（只能一个表达式）", "以为lambda比def快"],
  mnemonic: "lambda 是「一次性小函数」，随用随扔。",
  related: ["dict-def", "py-func"],
  tags: ["Python", "关键字"],
  flags: [],
  added: "2026-12-07"
},
{
  id: "dict-len",
  module: "dict",
  chapter: "函数与类",
  word: "len",
  title: "len",
  lang: "Python",
  kind: "函数",
  meaning: "求长度",
  usage: "返回序列/集合/字典里的元素个数：字符串是字符数、列表是元素数、字典是键值对数。",
  scene: "判断字符串长度、数组元素个数、循环边界。",
  syntax: "len('hello')   # 5\nlen([1,2,3]) # 3",
  example: {
    title: "各种长度",
    code: `print(len('hello'))
print(len([1, 2, 3]))
print(len({'a': 1}))
s = '  ok  '
print(len(s.strip()))`
  },
  collocations: ["range(len())", "list", "str"],
  mistakes: ["对整数用len()报错", "把字符串长度和字节长度搞混"],
  mnemonic: "length 长度，量元素个数。",
  related: ["dict-range", "dict-list", "py-builtin"],
  tags: ["Python", "内置函数", "必背"],
  flags: ["必背"],
  added: "2026-12-07"
},
{
  id: "dict-range",
  module: "dict",
  chapter: "函数与类",
  word: "range",
  title: "range",
  lang: "Python",
  kind: "函数",
  meaning: "生成整数序列",
  usage: "range(n) 生成 0 到 n-1；range(a, b) 生成 a 到 b-1；range(a, b, s) 带步长。常配合for循环，左闭右开。",
  scene: "循环n次、生成编号、遍历下标。",
  syntax: "range(5)         # 0,1,2,3,4\nrange(1, 10, 2) # 1,3,5,7,9",
  example: {
    title: "range 的三种用法",
    code: `print(list(range(5)))
print(list(range(1, 5)))
print(list(range(0, 10, 3)))
for i in range(3):
    print(i)`
  },
  collocations: ["for", "len()", "list()"],
  mistakes: ["以为 range(5) 包含5", "range(1,10) 以为到10"],
  mnemonic: "range 射程范围：到终点前一步就停。",
  related: ["dict-for", "dict-len", "py-for"],
  tags: ["Python", "内置函数", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-06"
},
{
  id: "dict-append",
  module: "dict",
  chapter: "函数与类",
  word: "append",
  title: "append",
  lang: "Python",
  kind: "方法",
  meaning: "列表末尾添加元素",
  usage: "在列表最后加一个元素，直接改原列表（无返回值）。一次只能加一个对象；要加一串用 extend。",
  scene: "往名单里加人、收集结果、循环里累积数据。",
  syntax: "a.append(x)\na.extend([1,2])",
  example: {
    title: "append 与 extend",
    code: `a = [1, 2]
a.append([3, 4])
print(a)
b = [1, 2]
b.extend([3, 4])
print(b)`
  },
  collocations: ["extend", "insert", "列表"],
  mistakes: ["append(1, 2) 报错", "x = a.append(3) 得到None"],
  mnemonic: "append 附加，在屁股后面加一个。",
  related: ["dict-list", "py-list-method"],
  tags: ["Python", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-06"
},
{
  id: "dict-stack",
  module: "dict",
  chapter: "数据结构",
  word: "栈",
  title: "栈",
  lang: "计算机基础",
  kind: "数据结构",
  meaning: "后进先出的线性表",
  usage: "只能在同一端（栈顶）插入和删除：最后放进去的最先出来（LIFO）。入栈push、出栈pop。可以用数组或链表实现。",
  scene: "括号匹配、表达式求值、函数调用（递归）、撤销操作、浏览器后退。",
  syntax: "push(x)  // 入栈\npop()    // 出栈并返回",
  example: {
    title: "用列表模拟栈",
    code: `stack = []
stack.append(1)   # push
stack.append(2)
print(stack.pop())  # 2`
  },
  collocations: ["队列", "pop", "push", "递归"],
  mistakes: ["和队列搞混（队列是先进先出）", "栈空时pop会报错/溢出"],
  mnemonic: "栈像死胡同：先进去的堵在里面，后进先出。",
  related: ["dict-queue", "exam-stack", "c-scope"],
  tags: ["计算机基础", "数据结构", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-05"
},
{
  id: "dict-queue",
  module: "dict",
  chapter: "数据结构",
  word: "队列",
  title: "队列",
  lang: "计算机基础",
  kind: "数据结构",
  meaning: "先进先出的线性表",
  usage: "一端进（队尾）、另一端出（队头）：先进去的先出来（FIFO）。入队enqueue、出队dequeue。循环队列可以重复利用数组空间。",
  scene: "排队叫号、打印任务、消息队列、广度优先搜索。",
  syntax: "enqueue(x)  // 入队\ndequeue()   // 出队",
  example: {
    title: "用列表模拟队列",
    code: `q = []
q.append(1)     # 入队
q.append(2)
print(q.pop(0)) # 1，先入先出`
  },
  collocations: ["栈", "循环队列", "FIFO", "BFS"],
  mistakes: ["和栈的顺序搞混", "普通列表pop(0)效率低"],
  mnemonic: "队列像排队打饭：先来的先走，后来的排后面。",
  related: ["dict-stack", "exam-queue"],
  tags: ["计算机基础", "数据结构", "必背"],
  flags: ["必背"],
  added: "2026-12-05"
},
{
  id: "dict-linkedlist",
  module: "dict",
  chapter: "数据结构",
  word: "链表",
  title: "链表",
  lang: "计算机基础",
  kind: "数据结构",
  meaning: "用指针串起来的线性表",
  usage: "每个结点存数据和下一个结点的地址。插入删除只用改指针（快），但找第k个要从头数（慢）。分单链表、双向链表、循环链表。",
  scene: "频繁插入删除的场景、实现栈和队列、操作系统任务队列。",
  syntax: "struct Node {\n    int data;\n    struct Node *next;\n};",
  example: {
    title: "结点结构",
    code: `/* 单链表结点 */
struct Node {
    int data;
    struct Node *next;
};`
  },
  collocations: ["头结点", "next", "指针", "顺序表"],
  mistakes: ["插入时先断链再连（顺序错会丢链）", "忘记处理空链表"],
  mnemonic: "链表像糖葫芦，一根签子（指针）串起每颗山楂。",
  related: ["dict-pointer", "exam-linear", "dict-stack"],
  tags: ["计算机基础", "数据结构", "必背"],
  flags: ["必背"],
  added: "2026-12-05"
},
{
  id: "dict-bintree",
  module: "dict",
  chapter: "数据结构",
  word: "二叉树",
  title: "二叉树",
  lang: "计算机基础",
  kind: "数据结构",
  meaning: "每个结点最多两个子结点的树",
  usage: "每个结点最多有左、右两棵子树。第i层最多 2^(i-1) 个结点。遍历方式：前序（根左右）、中序（左根右）、后序（左右根）、层序。",
  scene: "二叉排序树查找、堆排序、哈夫曼编码、表达式树。",
  syntax: "前序：根 → 左 → 右\n中序：左 → 根 → 右\n后序：左 → 右 → 根",
  example: {
    title: "遍历结果判断",
    code: `/*      A
        / \\
       B   C
      / \\
     D   E
  前序: A B D E C
  中序: D B E A C
  后序: D E B C A */`
  },
  collocations: ["前序", "中序", "后序", "二叉排序树", "叶子结点"],
  mistakes: ["遍历顺序记混", "满二叉树与完全二叉树概念不分"],
  mnemonic: "前序根在前，中序根在中，后序根在后。",
  related: ["exam-tree", "dict-stack", "exam-sort"],
  tags: ["计算机基础", "数据结构", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-04"
},
{
  id: "dict-process",
  module: "dict",
  chapter: "操作系统",
  word: "进程",
  title: "进程",
  lang: "计算机基础",
  kind: "概念",
  meaning: "程序的一次执行",
  usage: "进程是程序在某个数据集合上的一次运行活动，是系统进行资源分配和调度的独立单位。进程控制块（PCB）是进程存在的唯一标志。三种状态：就绪、执行、阻塞。",
  scene: "多任务同时运行、任务管理器里的每个条目都是进程。",
  syntax: "进程 = 程序段 + 数据段 + PCB",
  example: {
    title: "三状态转换（示意）",
    code: `就绪 --调度--> 执行
执行 --等待--> 阻塞
阻塞 --完成--> 就绪`
  },
  collocations: ["线程", "PCB", "调度", "并发"],
  mistakes: ["把进程当程序（程序是静态的）", "和线程搞混资源分配单位"],
  mnemonic: "进程是「跑起来的程序」，管资源；线程管执行。",
  related: ["dict-thread", "exam-process", "exam-thread"],
  tags: ["计算机基础", "操作系统", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-04"
},
{
  id: "dict-thread",
  module: "dict",
  chapter: "操作系统",
  word: "线程",
  title: "线程",
  lang: "计算机基础",
  kind: "概念",
  meaning: "CPU 调度的基本单位",
  usage: "线程是进程内的执行单元，一个进程可以有多个线程。线程共享进程的内存空间（因此线程间通信方便），但各自有自己的栈和寄存器。创建/切换线程比进程轻量。",
  scene: "浏览器多标签、下载工具多线程下载、程序里同时做多件事。",
  syntax: "进程（资源单位）\n  └── 线程1（调度单位）\n  └── 线程2",
  example: {
    title: "进程与线程对比（示意）",
    code: `进程: 资源分配的基本单位
线程: CPU 调度的基本单位
共享: 内存、文件等资源
私有: 栈、寄存器、程序计数器`
  },
  collocations: ["进程", "并发", "多线程", "同步"],
  mistakes: ["说线程是资源分配单位（是进程）", "以为线程之间完全隔离"],
  mnemonic: "进程分房子（资源），线程分房间干活（调度）。",
  related: ["dict-process", "exam-thread", "exam-process"],
  tags: ["计算机基础", "操作系统", "必背"],
  flags: ["必背"],
  added: "2026-12-04"
},
{
  id: "dict-osi",
  module: "dict",
  chapter: "网络",
  word: "OSI",
  title: "OSI",
  lang: "计算机基础",
  kind: "协议",
  meaning: "七层网络参考模型",
  usage: "OSI把网络通信分成7层：物理层、数据链层、网络层、传输层、会话层、表示层、应用层。考试要能背顺序和各层功能，实际用的TCP/IP是4层。",
  scene: "网络基础考试必背；理解协议属于哪一层。",
  syntax: "7 应用层\n6 表示层\n5 会话层\n4 传输层\n3 网络层\n2 数据链路层\n1 物理层",
  example: {
    title: "各层代表（记忆）",
    code: `应用层: HTTP, FTP, SMTP
传输层: TCP, UDP
网络层: IP, ICMP, ARP
数据链路层: MAC, 帧
物理层: 比特流、网线`
  },
  collocations: ["TCP/IP", "HTTP", "传输层", "网络层"],
  mistakes: ["七层顺序背反", "把HTTP放到传输层（它是应用层）"],
  mnemonic: "口诀：物数网传会表应（从下往上）。",
  related: ["dict-tcp", "dict-ip", "exam-osi", "exam-tcpip"],
  tags: ["计算机基础", "网络", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-03"
},
{
  id: "dict-tcp",
  module: "dict",
  chapter: "网络",
  word: "TCP",
  title: "TCP",
  lang: "计算机基础",
  kind: "协议",
  meaning: "传输控制协议",
  usage: "面向连接、可靠传输的协议：先三次握手建立连接，传完四次挥手断开。保证数据不丢、不乱、不重。开销比UDP大。UDP则无连接、不保证可靠，但快。",
  scene: "网页（HTTP）、文件传输、邮件——要求可靠的地方。",
  syntax: "三次握手：SYN → SYN+ACK → ACK",
  example: {
    title: "TCP 与 UDP 对比",
    code: `TCP: 面向连接、可靠、有序、慢（HTTP/FTP）
UDP: 无连接、不可靠、快（视频/语音/DNS）`
  },
  collocations: ["UDP", "三次握手", "端口", "HTTP"],
  mistakes: ["把UDP当可靠协议", "说TCP是应用层协议（是传输层）"],
  mnemonic: "TCP 先握手再传话，UDP 直接喊一嗓子。",
  related: ["dict-osi", "exam-tcpip", "exam-protocols"],
  tags: ["计算机基础", "网络", "必背"],
  flags: ["必背"],
  added: "2026-12-03"
},
{
  id: "dict-ip",
  module: "dict",
  chapter: "网络",
  word: "IP地址",
  title: "IP地址",
  lang: "计算机基础",
  kind: "术语",
  meaning: "设备在网络中的地址",
  usage: "给网络中每台设备的逻辑地址，IPv4 是32位二进制、写成点分十进制（如 192.168.1.1）。分A~E类，配子网掩码区分网络号和主机号。IPv6 是128位。",
  scene: "配网络、写Socket程序、网络基础考试。",
  syntax: "192.168.1.10 / 255.255.255.0",
  example: {
    title: "IP 分类（示意）",
    code: `A类: 1.0.0.0 ~ 126.x.x.x   （大型网络）
B类: 128.x.x.x ~ 191.x.x.x （中型）
C类: 192.x.x.x ~ 223.x.x.x （小型）
私有: 10.x / 172.16-31.x / 192.168.x`
  },
  collocations: ["子网掩码", "IPv6", "网关", "DNS"],
  mistakes: ["混淆IP地址和MAC地址", "忘IP分网络号+主机号"],
  mnemonic: "IP 是门牌号，MAC 是身份证号。",
  related: ["dict-osi", "dict-tcp", "exam-ip"],
  tags: ["计算机基础", "网络", "必背"],
  flags: ["必背"],
  added: "2026-12-03"
},
{
  id: "dict-sql",
  module: "dict",
  chapter: "数据库",
  word: "SQL",
  title: "SQL",
  lang: "计算机基础",
  kind: "术语",
  meaning: "结构化查询语言",
  usage: "操作关系数据库的标准语言。核心四操作（增删改查）：SELECT查、INSERT增、UPDATE改、DELETE删；还有CREATE建表、DROP删表。",
  scene: "所有关系数据库（MySQL、SQL Server、Oracle）都用它。",
  syntax: "SELECT 列 FROM 表 WHERE 条件;\nINSERT INTO 表 VALUES (...);",
  example: {
    title: "基本查询",
    code: `SELECT name, score
FROM student
WHERE score >= 60
ORDER BY score DESC;`
  },
  collocations: ["SELECT", "WHERE", "INSERT", "UPDATE", "DELETE"],
  mistakes: ["WHERE条件写成中文全角符号", "UPDATE忘写WHERE导致改全表"],
  mnemonic: "SELECT 找、INSERT 塞、UPDATE 改、DELETE 扔。",
  related: ["exam-sql", "exam-db-concept", "exam-relational"],
  tags: ["计算机基础", "数据库", "必背"],
  flags: ["必背"],
  added: "2026-12-02"
},
{
  id: "dict-timecomplexity",
  module: "dict",
  chapter: "通用概念",
  word: "时间复杂度",
  title: "时间复杂度",
  lang: "计算机基础",
  kind: "术语",
  meaning: "算法耗时随规模增长的量级",
  usage: "用 O(f(n)) 描述算法执行时间随数据规模 n 增长的趋势，忽略常数和低阶项。常见：O(1)常数 < O(log n) < O(n) < O(n log n) < O(n²)。",
  scene: "比较算法快慢、考试问「冒泡排序的时间复杂度」。",
  syntax: "O(1)  O(log n)  O(n)  O(n log n)  O(n²)",
  example: {
    title: "常见复杂度对照",
    code: `O(1)      数组按下标取值
O(n)      单层循环遍历
O(log n)  二分查找
O(n²)     双重循环/冒泡排序`
  },
  collocations: ["空间复杂度", "O(n)", "排序", "查找"],
  mistakes: ["把O(2n)写成O(2n)（应写O(n)）", "混淆时间复杂度与实际运行时间"],
  mnemonic: "看增长速度，不看具体几秒；n 一大，平方级先趴下。",
  related: ["exam-algorithm", "exam-sort", "exam-search"],
  tags: ["计算机基础", "算法", "必背"],
  flags: ["必背"],
  added: "2026-12-02"
},
{
  id: "dict-ascii",
  module: "dict",
  chapter: "通用概念",
  word: "ASCII",
  title: "ASCII",
  lang: "计算机基础",
  kind: "术语",
  meaning: "字符编码标准",
  usage: "用7位二进制给字符编码，共128个字符。必须背的三个值：'0'=48、'A'=65、'a'=97。字符参与运算就是ASCII值参与运算。",
  scene: "C语言char类型、大小写字母转换、字符比较。",
  syntax: "'0' = 48\n'A' = 65\n'a' = 97",
  example: {
    title: "ASCII 运算",
    code: `#include <stdio.h>
int main() {
    char c = 'A';
    printf("%d %c\\n", c, c + 32);
    return 0;
}`
  },
  collocations: ["char", "'A'", "65", "编码"],
  mistakes: ["48/65/97 三个数记混", "以为ASCII能表示汉字（要GB2312/UTF-8）"],
  mnemonic: "48 65 97：0、A、a 的家门牌号。",
  related: ["dict-char", "dict-int", "exam-ascii", "c-char"],
  tags: ["计算机基础", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-02"
},
{
  id: "dict-binary",
  module: "dict",
  chapter: "通用概念",
  word: "二进制",
  title: "二进制",
  lang: "计算机基础",
  kind: "术语",
  meaning: "用0和1表示数据",
  usage: "计算机内部一切数据都用二进制表示：数字、字符、图像、指令。进制转换：十进制转二进制「除2取余倒着排」，二进制转十进制「按权展开相加」。",
  scene: "进制转换题、位运算、原码反码补码。",
  syntax: "十 → 二：除2取余，余数倒排\n二 → 十：按权展开相加",
  example: {
    title: "进制转换示例",
    code: `13 (十) → 1101 (二)
1101 (二) = 8+4+0+1 = 13
八进制: 3位一组  001 101 → 15
十六进制: 4位一组 1101 → D`
  },
  collocations: ["八进制", "十六进制", "原码", "补码"],
  mistakes: ["权值算错（1,2,4,8,16…）", "十六进制A-F忘记代表10-15"],
  mnemonic: "除基取余倒着排，按权展开正着加。",
  related: ["exam-base-convert", "exam-code", "dict-ascii"],
  tags: ["计算机基础", "进制", "必背", "高频考点"],
  flags: ["必背", "高频"],
  added: "2026-12-01"
}
];

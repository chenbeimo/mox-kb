/* data/c.js —— C语言知识库数据 */
window.KB_DATA = window.KB_DATA || {};
window.KB_DATA.c = [
{
  id: "c-structure",
  module: "c",
  chapter: "C语言基础",
  title: "程序基本结构",
  summary: "C程序由头文件、main函数和语句组成，从main开始到main结束。",
  explain: "一个C程序从整体上看就是「#include 头文件 + main函数 + 若干语句」。#include 负责把工具箱拿进来，main函数是程序唯一入口，花括号{}里的语句从上往下顺序执行。程序先编译成目标文件，再链接成可执行文件才能运行。",
  syntax: "#include <stdio.h>\nint main() {\n    // 语句\n    return 0;\n}",
  example: {
    title: "示例：最小完整程序",
    code: `#include <stdio.h>
int main() {
    printf("Hello, C!\\n");
    return 0;
}`
  },
  notes: ["main函数是唯一入口，一个程序只能有一个main", "花括号必须成对，语句一般以分号结尾"],
  mistakes: ["把语句写在main的花括号外面", "漏掉return 0（部分编译器会警告）"],
  examTip: "常考「C程序的执行入口是什么」：答案是main函数，且程序总是从main开始执行。",
  memory: "头文件在前，main居中，花括号装语句。",
  related: ["c-main", "c-include", "c-comment"],
  tags: ["C语言", "语法", "必背"],
  flags: ["必背"],
  added: "2026-12-18"
},
{
  id: "c-main",
  module: "c",
  chapter: "C语言基础",
  title: "main 函数",
  summary: "main是程序入口，操作系统从main开始执行，return 0表示正常结束。",
  explain: "每个C程序必须有且只有一个main函数。标准写法是 int main(void) 或 int main(int argc, char *argv[])。return 0 向操作系统报告「程序正常结束」，非0一般表示出错。main里可以调用其他函数，但其他函数不能调用main。",
  syntax: "int main(void) {\n    // ...\n    return 0;\n}",
  example: {
    title: "示例：带返回值的main",
    code: `#include <stdio.h>
int main(void) {
    printf("start\\n");
    return 0;
}`
  },
  notes: ["int表示main的返回类型，返回给操作系统", "main不是关键字，只是约定俗成的函数名"],
  mistakes: ["写成 Main 或 mian 导致链接错误", "在main里面再定义一个main"],
  examTip: "选择题常考「一个C程序必须有且只有一个main函数」以及「程序从main开始执行」。",
  memory: "main = 门，程序从这扇门进。",
  related: ["c-structure", "c-func-def", "dict-main"],
  tags: ["C语言", "语法", "必背"],
  flags: ["必背"],
  added: "2026-12-18"
},
{
  id: "c-include",
  module: "c",
  chapter: "C语言基础",
  title: "头文件与 #include",
  summary: "#include把头文件包含进来，才能使用printf这类库函数。",
  explain: "#include是预处理指令，在编译前就把指定头文件的内容「粘贴」到当前文件。stdio.h放输入输出函数（printf/scanf），stdlib.h放工具函数（malloc/exit），math.h放数学函数（sqrt/pow），string.h放字符串函数（strlen/strcpy）。< >表示在系统目录找，\" \"表示先在当前目录找。",
  syntax: "#include <stdio.h>\n#include \"myfile.h\"",
  example: {
    title: "示例：包含头文件后使用库函数",
    code: `#include <stdio.h>
#include <math.h>
int main() {
    double x = 9.0;
    printf("sqrt=%.2f\\n", sqrt(x));
    return 0;
}`
  },
  notes: ["#include必须写在文件最前面（函数外）", "用到什么函数就包含对应头文件"],
  mistakes: ["用了printf却忘写#include <stdio.h>", "把#include写进函数体内部"],
  examTip: "常考「printf需要包含哪个头文件」：stdio.h；sqrt需要math.h。",
  memory: "工具要用先拿工具箱：stdio=输入输出，math=数学，string=字符串。",
  related: ["c-structure", "c-printf", "c-string-func"],
  tags: ["C语言", "语法", "必背"],
  flags: ["必背"],
  added: "2026-12-18"
},
{
  id: "c-comment",
  module: "c",
  chapter: "C语言基础",
  title: "注释",
  summary: "注释是给人看的说明，编译器会直接忽略，有两种写法。",
  explain: "// 用于单行注释，从//到行尾全部被忽略。/* */ 用于多行注释，/*开始 */结束，不能嵌套。注释用来解释代码意图、临时屏蔽某段代码，方便自己和别人阅读。",
  syntax: "// 单行注释\n/*\n   多行注释\n*/",
  example: {
    title: "示例：注释的使用",
    code: `#include <stdio.h>
int main() {
    int a = 5;  // 存放半径
    /* 计算并输出面积 */
    printf("%d\\n", a * a);
    return 0;
}`
  },
  notes: ["注释不参与编译，不影响程序运行", "多行注释不能嵌套：/* 里面再写 /* 会出错 */"],
  mistakes: ["多行注释只写了/* 忘了 */", "调试时用注释屏蔽代码后忘了恢复"],
  examTip: "判断题常考「注释会被编译器执行」——错，注释在编译前就被删除。",
  memory: "// 管一行，/* */ 管一段。",
  related: ["c-structure"],
  tags: ["C语言", "语法"],
  flags: [],
  added: "2026-12-16"
},
{
  id: "c-int",
  module: "c",
  chapter: "数据类型",
  title: "int 整型",
  summary: "int存整数，通常占4个字节，能表示约正负21亿。",
  explain: "int是最常用的整数类型，一般占4字节（32位），取值范围约 -2147483648 ~ 2147483647。用 %d 做输入输出的格式符。超过范围会「溢出」，数据会绕回来变成意外的值。还有short（2字节）、long（4或8字节）等变体。",
  syntax: "int a = 10;\nprintf(\"%d\", a);",
  example: {
    title: "示例：int 的定义与输出",
    code: `#include <stdio.h>
int main() {
    int a = 10, b = -3;
    printf("%d %d\\n", a, b);
    printf("%d\\n", a + b);
    return 0;
}`
  },
  notes: ["int变量使用前必须先定义（声明类型+变量名）", "格式符用%d，不要用%f"],
  mistakes: ["给int赋值带小数部分：int a=3.5; 实际存3", "把超出范围的数赋给int导致溢出"],
  examTip: "常考「int类型占几个字节」「int的格式符是什么」；溢出问题也常出现在阅读程序题里。",
  memory: "int = integer（整数），%d 对整数。",
  related: ["c-float-double", "c-char", "c-const-var", "dict-int"],
  tags: ["C语言", "数据类型", "必背"],
  flags: ["必背"],
  added: "2026-12-15"
},
{
  id: "c-float-double",
  module: "c",
  chapter: "数据类型",
  title: "float 与 double",
  summary: "float存小数占4字节，double更精确占8字节，用%f/%lf输出。",
  explain: "float是单精度浮点型（约6-7位有效数字），double是双精度浮点型（约15-16位有效数字），日常计算优先用double。printf用%f输出float和double都可以；scanf读float用%f，读double必须用%lf。浮点数有精度误差，不能直接用==比较两个浮点数。",
  syntax: "float f = 1.5f;\ndouble d = 3.1415926;\nprintf(\"%.2f\", d);",
  example: {
    title: "示例：浮点数与精度控制",
    code: `#include <stdio.h>
int main() {
    double pi = 3.1415926;
    printf("%f\\n", pi);
    printf("%.2f\\n", pi);
    printf("%.4f\\n", pi);
    return 0;
}`
  },
  notes: [".2f表示保留2位小数", "float字面量建议加f后缀：1.5f"],
  mistakes: ["用==直接比较两个浮点数是否相等", "scanf读double时误用%f"],
  examTip: "常考格式符%.2f的输出结果，以及「浮点数能否用==比较」。",
  memory: "float 精度低，double 精度高；比较浮点数看差值。",
  related: ["c-int", "c-cast", "c-format", "dict-float", "dict-double"],
  tags: ["C语言", "数据类型", "易错点"],
  flags: ["易错"],
  added: "2026-12-15"
},
{
  id: "c-char",
  module: "c",
  chapter: "数据类型",
  title: "char 字符型",
  summary: "char存单个字符，本质是ASCII码整数，用%c输出字符本身。",
  explain: "char占1个字节，取值范围 -128~127（或0~255）。字符常量用单引号：'A'、'0'。字符在内存里存的是ASCII码：'A'=65，'a'=97，'0'=48。所以字符可以参与算术运算，比如 'A'+1 得到 'B'。用 %c 输出字符，用 %d 输出它的ASCII值。",
  syntax: "char c = 'A';\nprintf(\"%c %d\", c, c);",
  example: {
    title: "示例：字符与ASCII码",
    code: `#include <stdio.h>
int main() {
    char c = 'A';
    printf("%c\\n", c);
    printf("%d\\n", c);
    printf("%c\\n", c + 1);
    return 0;
}`
  },
  notes: ["字符常量用单引号，字符串用双引号", "'A'+1 可以得到 'B'"],
  mistakes: ["写成 char c = \"A\"（双引号是字符串）", "忘了字符本质是整数，乱用%c与%d"],
  examTip: "阅读程序题高频：给 char 赋值后做加减，问输出的字符或ASCII值。",
  memory: "'A'=65，'a'=97，'0'=48，这三个数必须背。",
  related: ["c-int", "c-char-array", "dict-char", "dict-ascii"],
  tags: ["C语言", "数据类型", "高频考点"],
  flags: ["高频"],
  added: "2026-12-15"
},
{
  id: "c-const-var",
  module: "c",
  chapter: "数据类型",
  title: "常量与变量",
  summary: "变量先定义后使用，值可变；常量值固定，用const或宏定义表示。",
  explain: "变量定义格式是「类型名 变量名 = 初值;」，变量名由字母、数字、下划线组成，不能以数字开头，不能用关键字。变量必须先定义后使用，建议定义时就初始化。常量用 #define N 10（宏常量，无类型）或 const int N = 10;（有类型，更安全）。",
  syntax: "int a = 10;        // 变量\n#define PI 3.14      // 宏常量\nconst int N = 100; // const常量",
  example: {
    title: "示例：变量与常量",
    code: `#include <stdio.h>
#define N 5
int main() {
    int a = 10;
    const int b = 20;
    a = 15;      // 变量可以改
    // b = 25;   // const常量不能改
    printf("%d %d %d\\n", a, b, N);
    return 0;
}`
  },
  notes: ["标识符区分大小写：a和A不同", "定义时初始化是好习惯，避免「垃圾值」"],
  mistakes: ["变量未定义就使用", "用数字开头命名变量：int 2a;"],
  examTip: "常考「变量命名规则」（不能数字开头、不能用关键字）和「未初始化变量的值不确定」。",
  memory: "变量可变，常量不变；先定义，后使用。",
  related: ["c-int", "c-scope", "c-mistakes-memory", "dict-const"],
  tags: ["C语言", "数据类型", "语法"],
  flags: [],
  added: "2026-12-14"
},
{
  id: "c-cast",
  module: "c",
  chapter: "数据类型",
  title: "类型转换",
  summary: "运算时低精度自动升为高精度，也可用(int)x强制转换，注意精度损失。",
  explain: "自动类型转换：不同类型数据混合运算时，char/short先变int，float变double，低精度向高精度转换。强制类型转换：(int)x 把x临时转成整数，小数部分直接舍去（不是四舍五入）。赋值时也会转换：int a = 3.9; 实际a是3。",
  syntax: "(类型名)表达式\n例：int a = (int)3.9;  // a=3",
  example: {
    title: "示例：整数除法与强制转换",
    code: `#include <stdio.h>
int main() {
    int a = 7, b = 2;
    printf("%d\\n", a / b);
    printf("%.2f\\n", (double)a / b);
    printf("%d\\n", (int)3.9);
    return 0;
}`
  },
  notes: ["整数/整数结果还是整数：7/2=3", "要得到小数结果，先转成浮点再除"],
  mistakes: ["7/2 想当然写成3.5，实际是3", "强制转换后原变量类型不变"],
  examTip: "阅读程序题几乎必考「整数除法」：5/2=2，而(double)5/2=2.50。",
  memory: "想得小数，先把整数变浮点；强转是临时变，变量不变。",
  related: ["c-arith", "c-int", "c-float-double", "c-mistakes-io"],
  tags: ["C语言", "数据类型", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-14"
},
{
  id: "c-arith",
  module: "c",
  chapter: "运算符与表达式",
  title: "算术运算符",
  summary: "+ - * / % 五个算术运算符，重点是整数除法和取余只能用于整数。",
  explain: "+ - * / % 分别是加减乘除取余。注意两点：① 两个整数相除结果是整数（丢掉小数部分），如 7/2=3；② % 是取余（求余数），运算对象必须都是整数，7%2=1。一个表达式里有多个运算符时按优先级和括号计算。",
  syntax: "a + b, a - b, a * b, a / b, a % b",
  example: {
    title: "示例：除法与取余",
    code: `#include <stdio.h>
int main() {
    int a = 7, b = 2;
    printf("%d %d\\n", a / b, a % b);
    printf("%d\\n", 10 % 3);
    return 0;
}`
  },
  notes: ["% 两边必须是整数，7.0%2是错误写法", "取余结果符号与被除数相同：-7%2=-1"],
  mistakes: ["5/2 写成2.5，实际结果是2", "对浮点数使用%导致编译错误"],
  examTip: "取余（%）是高频考点：常用来「取个位数」「判断奇偶」「判断整除」。",
  memory: "除号取整丢小数，百分号只对整数。",
  related: ["c-cast", "c-assign", "c-precedence", "c-mistakes-io"],
  tags: ["C语言", "运算符", "高频考点"],
  flags: ["高频"],
  added: "2026-12-13"
},
{
  id: "c-assign",
  module: "c",
  chapter: "运算符与表达式",
  title: "赋值运算符",
  summary: "=是赋值不是相等，+=这类复合赋值可以简写，赋值会做类型转换。",
  explain: "= 把右边的值存进左边的变量，如 a = 5。判断相等要用 ==。复合赋值运算符：a += 3 等价于 a = a + 3；同理 -= *= /= %=。赋值时如果两边类型不同，右边会自动转成左边的类型，可能丢失精度。",
  syntax: "a = 5;\na += 3;   // 等价 a = a + 3",
  example: {
    title: "示例：赋值与复合赋值",
    code: `#include <stdio.h>
int main() {
    int a = 10;
    a += 5;
    printf("%d\\n", a);
    a *= 2;
    printf("%d\\n", a);
    return 0;
}`
  },
  notes: ["= 是赋值，== 才是比较", "a+=b 比 a=a+b 写法更简洁"],
  mistakes: ["if(a = 5) 写错，赋值永远为真，应写 a == 5", "a = b = c 连续赋值时方向从右往左"],
  examTip: "选择题常把 = 和 == 混在if条件里考「程序会不会进入if」。",
  memory: "等号赋值存进去，双等号比较判真假。",
  related: ["c-rel", "c-inc-dec", "c-arith", "c-mistakes-io"],
  tags: ["C语言", "运算符", "易错点"],
  flags: ["易错"],
  added: "2026-12-13"
},
{
  id: "c-inc-dec",
  module: "c",
  chapter: "运算符与表达式",
  title: "自增自减",
  summary: "++i是先加后用，i++是先用后加，这是阅读程序题的常客。",
  explain: "++ 和 -- 是单目运算符，让变量加1或减1。++i（前缀）：先自增，再使用变量的新值。i++（后缀）：先使用变量的旧值，再自增。单独成句时两者等价；但出现在表达式里结果不同，是阅读程序题的高频陷阱。",
  syntax: "i++  ++i  i--  --i",
  example: {
    title: "示例：i++ 与 ++i 的区别",
    code: `#include <stdio.h>
int main() {
    int i = 5, a, b;
    a = i++;   // a=5, i=6
    b = ++i;   // i=7, b=7
    printf("%d %d %d\\n", a, b, i);
    return 0;
}`
  },
  notes: ["单独写 i++; 或 ++i; 效果一样", "只对变量有效，(a+b)++ 是非法的"],
  mistakes: ["把 i++ 用在复杂表达式里，忽略「先用后加」", "对常量做自增：5++ 是错误的"],
  examTip: "几乎每年都有：int i=5; printf(\"%d\", i++); 输出5，printf(\"%d\", ++i); 输出6。",
  memory: "加号在前先加再用，加号在后先用再加。",
  related: ["c-assign", "c-for", "c-mistakes-io", "c-precedence"],
  tags: ["C语言", "运算符", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-13"
},
{
  id: "c-rel",
  module: "c",
  chapter: "运算符与表达式",
  title: "关系运算符",
  summary: "> < == != >= <= 比较大小，结果是1（真）或0（假）。",
  explain: "关系运算符用于比较两个值的大小关系，共六个：>（大于）<（小于）==（等于）!=（不等于）>=（大于等于）<=（小于等于）。比较的结果是逻辑值：真用1表示，假用0表示。关系表达式常放在if和while的条件位置。注意 == 是比较，= 是赋值。",
  syntax: "a > b   a < b   a == b   a != b   a >= b   a <= b",
  example: {
    title: "示例：关系表达式的结果",
    code: `#include <stdio.h>
int main() {
    int a = 5, b = 3;
    printf("%d %d\\n", a > b, a < b);
    printf("%d\\n", a == b);
    return 0;
}`
  },
  notes: ["结果只有1和0两种", "关系运算优先级高于赋值、低于算术"],
  mistakes: ["if(a = 5) 写成赋值", "连续比较 a < b < c 在C里逻辑错误（应写 a<b && b<c）"],
  examTip: "常考「关系表达式的值是1或0」以及 a<b<c 这种连写的实际含义。",
  memory: "六个符号：大于、小于、等于、不等于、大于等于、小于等于。",
  related: ["c-logic", "c-if", "c-assign", "dict-if"],
  tags: ["C语言", "运算符", "流程控制"],
  flags: [],
  added: "2026-12-12"
},
{
  id: "c-logic",
  module: "c",
  chapter: "运算符与表达式",
  title: "逻辑运算符",
  summary: "&&是并且、||是或者、!是非，具有短路求值特性。",
  explain: "&&（与）：两边都为真结果才为1；||（或）：任意一边为真结果就为1；!（非）：真变假、假变真。重要特性「短路」：a && b 中如果a为假，b直接不算；a || b 中如果a为真，b直接不算。短路特性常出现在阅读程序题中。",
  syntax: "a && b   a || b   !a",
  example: {
    title: "示例：短路求值",
    code: `#include <stdio.h>
int main() {
    int a = 0, b = 5, c = 0;
    if (a && (b = 3)) c = 1;   // a为假，b=3不执行
    printf("%d %d\\n", b, c);
    if (a || (b = 4)) c = 2;   // a为假，执行b=4
    printf("%d %d\\n", b, c);
    return 0;
}`
  },
  notes: ["&& 全真才真，|| 一真就真", "优先级：! > && > ||"],
  mistakes: ["忽略短路，误以为右边一定执行", "把逻辑与&&写成位与&"],
  examTip: "短路求值是阅读程序题明星考点：看右边的自增/赋值到底执行没有。",
  memory: "与：全都行才行；或：有一个行就行；非：颠倒黑白。",
  related: ["c-rel", "c-if", "c-precedence", "c-mistakes-io"],
  tags: ["C语言", "运算符", "高频考点"],
  flags: ["高频"],
  added: "2026-12-12"
},
{
  id: "c-precedence",
  module: "c",
  chapter: "运算符与表达式",
  title: "运算符优先级",
  summary: "记顺序：括号→单目→算术→关系→逻辑→赋值，不确定就加括号。",
  explain: "运算符优先级决定计算顺序，从高到低简记为：括号() → 单目(! ++ -- 负号) → 算术(* / % + -) → 关系(< <= > >= == !=) → 逻辑(&& ||) → 赋值(=)。同一优先级大多从左向右结合（赋值是从右向左）。实际编程中不确定就加括号，代码更清楚。",
  syntax: "int r = (a + b) * c > d && !e;",
  example: {
    title: "示例：优先级影响结果",
    code: `#include <stdio.h>
int main() {
    int a = 2, b = 3, c = 4;
    printf("%d\\n", a + b * c);
    printf("%d\\n", (a + b) * c);
    return 0;
}`
  },
  notes: ["乘除高于加减，与小学一致", "括号永远最高，加括号是万能解法"],
  mistakes: ["想当然从左往右算：a + b * c", "记混关系和逻辑运算符的优先级"],
  examTip: "常以「表达式的值是多少」形式出现，如 2+3*4>10 && 0 的结果。",
  memory: "口诀：括号单目算术，关系逻辑赋值。",
  related: ["c-arith", "c-rel", "c-logic", "c-assign"],
  tags: ["C语言", "运算符", "必背"],
  flags: ["必背"],
  added: "2026-12-12"
},
{
  id: "c-printf",
  module: "c",
  chapter: "输入输出",
  title: "printf 格式化输出",
  summary: "按占位符把数据打印到屏幕，%d整数、%f小数、%c字符、%s字符串。",
  explain: "printf是格式化输出函数，第一个参数是格式控制字符串，后面的参数依次填进占位符。常用占位符：%d（int）、%ld（long）、%f（float/double）、%lf（double，printf中与%f等价）、%c（char）、%s（字符串）。%.2f控制保留2位小数，%5d控制宽度。\\n 表示换行。",
  syntax: "printf(\"格式控制\", 参数1, 参数2);",
  example: {
    title: "示例：各种占位符",
    code: `#include <stdio.h>
int main() {
    int a = 42;
    double b = 3.14159;
    char c = 'A';
    printf("a=%d, b=%.2f\\n", a, b);
    printf("char=%c, ascii=%d\\n", c, c);
    return 0;
}`
  },
  notes: ["\\n 是换行，\\t 是制表符", "%.2f 表示保留两位小数"],
  mistakes: ["占位符和参数类型不匹配：%d 配 double", "格式字符串里想输出%却忘了写成%%"],
  examTip: "写出程序输出结果是必考题，重点看 %.2f、%5d、%d 这些格式符。",
  memory: "%d整数 %f小数 %c字符 %s字符串。",
  related: ["c-scanf", "c-format", "c-putchar-getchar", "dict-printf"],
  tags: ["C语言", "输入输出", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-11"
},
{
  id: "c-scanf",
  module: "c",
  chapter: "输入输出",
  title: "scanf 格式输入",
  summary: "从键盘读数据存进变量，变量前必须加取地址符&，否则存不进去。",
  explain: "scanf按格式从键盘读入数据，参数顺序与printf相反：先写格式串，后面每个参数都要传「变量的地址」，即加 &（数组名和指针除外）。格式符要与变量类型一致：%d配int，%f配float，%lf配double，%c配char。返回值是成功读入的数据个数。",
  syntax: "scanf(\"%d %f\", &a, &b);",
  example: {
    title: "示例：读入整数和小数",
    code: `#include <stdio.h>
int main() {
    int a;
    double b;
    scanf("%d %lf", &a, &b);
    printf("%d %.2f\\n", a, b);
    return 0;
}`
  },
  notes: ["变量前必须加 &（取地址）", "双精度输入用 %lf，不能用 %f"],
  mistakes: ["scanf(\"%d\", a) 忘写 &，数据存不进变量甚至程序崩溃", "格式串里加了\\n导致输入行为怪异"],
  examTip: "改错题高频：找出scanf里漏掉的 &；或问「这段代码运行后a的值」。",
  memory: "printf给值，scanf给地址：变量前加 &。",
  related: ["c-printf", "c-format", "c-pointer-basics", "dict-scanf"],
  tags: ["C语言", "输入输出", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-11"
},
{
  id: "c-putchar-getchar",
  module: "c",
  chapter: "输入输出",
  title: "putchar 与 getchar",
  summary: "putchar输出一个字符，getchar读一个字符，常用来处理换行和回显。",
  explain: "putchar(ch) 把一个字符输出到屏幕；getchar() 从键盘读入一个字符并返回其ASCII码，常用 ch = getchar()。getchar会读走输入缓冲区里的换行符\\n，混合使用scanf和getchar时要小心「吞回车」问题，可用 getchar() 吸收多余换行。",
  syntax: "putchar('A');\nch = getchar();",
  example: {
    title: "示例：读入并输出一个字符",
    code: `#include <stdio.h>
int main() {
    char ch;
    ch = getchar();
    putchar(ch);
    putchar('\\n');
    return 0;
}`
  },
  notes: ["getchar返回的是int类型（ASCII码）", "putchar可以输出字符常量或字符变量"],
  mistakes: ["scanf后直接getchar，把缓冲区里的换行当成有效输入", "把getchar()写成getchar不加括号"],
  examTip: "常考「getchar会不会读走换行」「putchar输出字符的ASCII」。",
  memory: "getchar一口一个字符，putchar一吐一个字符。",
  related: ["c-printf", "c-char", "c-scanf", "dict-getchar", "dict-putchar"],
  tags: ["C语言", "输入输出"],
  flags: ["易错"],
  added: "2026-12-11"
},
{
  id: "c-format",
  module: "c",
  chapter: "输入输出",
  title: "格式符汇总",
  summary: "格式符与类型必须一一对应：%d整数、%f小数、%c字符、%s字符串、%lf双精度。",
  explain: "常用格式符：%d（int）、%ld（long）、%hd（short）、%f（float/double输出）、%lf（double输入）、%c（char）、%s（字符串）、%u（无符号）、%x（十六进制）、%o（八进制）。宽度精度：%5d（右对齐宽5）、%-5d（左对齐）、%.3f（3位小数）、%05d（不足补0）。",
  syntax: "%d %ld %f %lf %c %s %x\n%5d  %-5d  %.2f  %05d",
  example: {
    title: "示例：宽度与对齐",
    code: `#include <stdio.h>
int main() {
    int a = 42;
    printf("[%5d]\\n", a);
    printf("[%-5d]\\n", a);
    printf("[%05d]\\n", a);
    printf("[%.2f]\\n", 3.14159);
    return 0;
}`
  },
  notes: ["printf读double用%f即可，scanf读double必须用%lf", "%% 表示输出一个百分号"],
  mistakes: ["%s 输出字符数组时忘了字符串结束标志\\0", "把%5d理解成乘5"],
  examTip: "写输出结果题常考 %5d、%05d、%-5d、%.2f 的具体输出形态，注意对齐和空格。",
  memory: "d整 f浮 c字 s串；数字管宽度，点后管精度。",
  related: ["c-printf", "c-scanf", "c-float-double", "c-char"],
  tags: ["C语言", "输入输出", "必背"],
  flags: ["必背"],
  added: "2026-12-10"
},
{
  id: "c-if",
  module: "c",
  chapter: "流程控制",
  title: "if 条件分支",
  summary: "条件为真执行if体，否则看else if或else，条件写在圆括号里。",
  explain: "if语句根据条件真假选择执行路径：if(条件) 语句1; else 语句2;。条件是关系/逻辑表达式，结果非0为真、0为假。多分支用 else if 链。if只控制紧跟的一条语句，多条语句必须用{}包起来，否则会出经典的「悬空缩进」错误。",
  syntax: "if (条件) {\n    // 真\n} else if (条件2) {\n    // 真2\n} else {\n    // 都不成立\n}",
  example: {
    title: "示例：成绩等级判断",
    code: `#include <stdio.h>
int main() {
    int score = 85;
    if (score >= 90) {
        printf("A\\n");
    } else if (score >= 60) {
        printf("B\\n");
    } else {
        printf("C\\n");
    }
    return 0;
}`
  },
  notes: ["条件结果：非0为真，0为假", "多条语句必须用花括号包住"],
  mistakes: ["if(a = 5) 误写赋值", "if后面多写分号 if(x); 导致空语句"],
  examTip: "阅读程序题必考if-else配对：else与最近的未配对if结合。",
  memory: "条件真走if，假走else；花括号锁住多条语句。",
  related: ["c-switch", "c-rel", "c-logic", "dict-if"],
  tags: ["C语言", "流程控制", "高频考点"],
  flags: ["高频"],
  added: "2026-12-10"
},
{
  id: "c-switch",
  module: "c",
  chapter: "流程控制",
  title: "switch 多分支",
  summary: "按整型表达式的值跳到对应case，记得break否则会穿透执行。",
  explain: "switch(表达式) 的表达式必须是整型或字符型（不能是浮点或字符串）。每个case后跟一个常量表达式，匹配后从该case开始顺序执行，直到遇到break或switch结束——这就是「穿透」。default处理所有未匹配的情况，可省略但不建议。",
  syntax: "switch (x) {\n    case 1: ...; break;\n    case 2: ...; break;\n    default: ...; break;\n}",
  example: {
    title: "示例：break 的穿透",
    code: `#include <stdio.h>
int main() {
    int x = 1;
    switch (x) {
        case 1:
            printf("one ");
        case 2:
            printf("two ");
            break;
        case 3:
            printf("three ");
    }
    return 0;
}`
  },
  notes: ["case后必须是常量，不能是变量或范围", "break表示跳出整个switch"],
  mistakes: ["忘写break，执行完一个case继续往下跑", "case 1: case 1: 重复的case值"],
  examTip: "阅读程序题最爱考「switch忘break的输出结果」，要会模拟穿透。",
  memory: "case像门牌号，break是刹车；没有刹车会一路撞下去。",
  related: ["c-if", "c-break-continue", "dict-switch"],
  tags: ["C语言", "流程控制", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-10"
},
{
  id: "c-for",
  module: "c",
  chapter: "流程控制",
  title: "for 循环",
  summary: "for(初值;条件;增量) 三段式循环，先判断条件再执行循环体。",
  explain: "for循环把「初始化、循环条件、增量」写在同一行：for(表达式1;表达式2;表达式3)。执行顺序：先算表达式1（只算一次）→ 判断表达式2，为假就退出 → 执行循环体 → 算表达式3 → 回到判断。三个表达式都可以省略，但分号不能省。for适合循环次数已知的场景。",
  syntax: "for (int i = 0; i < n; i++) {\n    // 循环体\n}",
  example: {
    title: "示例：求 1 到 100 的和",
    code: `#include <stdio.h>
int main() {
    int sum = 0;
    for (int i = 1; i <= 100; i++) {
        sum += i;
    }
    printf("%d\\n", sum);
    return 0;
}`
  },
  notes: ["循环条件是 i<n 时循环n次；i<=n 时循环n+1次", "for里的i一般在循环内使用"],
  mistakes: ["for(i=0; i<=n; i++) 多循环一次（越界）", "循环体内改变i导致死循环或次数不对"],
  examTip: "高频：求循环执行次数、求最终变量值、找死循环。",
  memory: "for三件事：起个头、定条件、每次进一点。",
  related: ["c-while", "c-do-while", "c-break-continue", "c-mistakes-io", "dict-for"],
  tags: ["C语言", "流程控制", "高频考点"],
  flags: ["高频"],
  added: "2026-12-09"
},
{
  id: "c-while",
  module: "c",
  chapter: "流程控制",
  title: "while 循环",
  summary: "先判断条件再执行，条件一开始为假就一次都不执行。",
  explain: "while(条件) { 循环体 } 每次执行前先判断条件，为真才进循环体，为假直接跳过。适合「循环次数不确定」的场景，比如读到文件结尾、猜数字直到猜对。注意循环体内必须有让条件变假的操作，否则会死循环。",
  syntax: "while (条件) {\n    // 循环体（要有改变条件的语句）\n}",
  example: {
    title: "示例：倒数输出",
    code: `#include <stdio.h>
int main() {
    int n = 5;
    while (n > 0) {
        printf("%d ", n);
        n--;
    }
    return 0;
}`
  },
  notes: ["先判断后执行，可能一次都不执行", "循环体必须改变条件，防止死循环"],
  mistakes: ["while(n>0); 循环体写在分号后导致死循环", "忘记n--导致条件永远为真"],
  examTip: "常考「while循环执行后变量的值」和「识别死循环」。",
  memory: "while = 当…就…，条件不成立立刻走人。",
  related: ["c-for", "c-do-while", "c-break-continue", "dict-while"],
  tags: ["C语言", "流程控制", "高频考点"],
  flags: ["高频"],
  added: "2026-12-09"
},
{
  id: "c-do-while",
  module: "c",
  chapter: "流程控制",
  title: "do-while 循环",
  summary: "先执行一次循环体再判断条件，至少会执行一次。",
  explain: "do { 循环体 } while(条件); 先干活再检查，所以循环体至少执行一次，末尾的分号不能丢。适合「先做一次再判断」的场景，比如菜单先显示再让用户选择。与while的区别：while可能一次都不执行，do-while至少执行一次。",
  syntax: "do {\n    // 循环体\n} while (条件);",
  example: {
    title: "示例：至少执行一次",
    code: `#include <stdio.h>
int main() {
    int n = 10;
    do {
        printf("%d ", n);
        n++;
    } while (n < 5);
    return 0;
}`
  },
  notes: ["结尾是 } while(条件); 注意分号", "无论条件真假，至少执行一次"],
  mistakes: ["忘写末尾分号", "把它和while混淆，误判执行次数"],
  examTip: "必考对比：「do-while与while的区别」——至少执行一次；也考给代码写输出。",
  memory: "do-while：先斩后奏，怎么也要跑一趟。",
  related: ["c-while", "c-for"],
  tags: ["C语言", "流程控制", "必背"],
  flags: ["必背"],
  added: "2026-12-09"
},
{
  id: "c-break-continue",
  module: "c",
  chapter: "流程控制",
  title: "break 与 continue",
  summary: "break跳出整个循环，continue跳过本次进入下一次。",
  explain: "break用于提前结束它所在的最内层循环（或switch），执行循环后面的语句。continue用于跳过本次循环剩余语句，直接进入下一次循环（for循环会先执行增量）。注意：break只能跳一层循环，不能一次跳出多层。在switch里break表示跳出switch。",
  syntax: "break;    // 跳出循环/switch\ncontinue; // 进入下一次循环",
  example: {
    title: "示例：找第一个能被7整除的数",
    code: `#include <stdio.h>
int main() {
    for (int i = 1; i <= 100; i++) {
        if (i % 7 == 0) {
            printf("%d\\n", i);
            break;
        }
    }
    return 0;
}`
  },
  notes: ["break只跳最内层循环", "continue在for里仍会执行增量表达式"],
  mistakes: ["把continue理解成跳出循环", "在嵌套循环里break以为能跳出两层"],
  examTip: "阅读程序题常问「break后输出什么」「continue跳过了哪部分」。",
  memory: "break 是「不玩了」，continue 是「这一局跳过」。",
  related: ["c-for", "c-while", "c-switch", "dict-break", "dict-continue"],
  tags: ["C语言", "流程控制", "高频考点"],
  flags: ["高频"],
  added: "2026-12-08"
},
{
  id: "c-array-1d",
  module: "c",
  chapter: "数组",
  title: "一维数组",
  summary: "一组同类型数据排成一排，下标从0开始，用a[i]访问第i个元素。",
  explain: "定义：类型 数组名[长度]; 如 int a[5]; 表示5个int。下标从0开始，合法范围 0~长度-1。数组名代表首地址。定义时可以整体初始化：int a[5]={1,2,3,4,5}; 部分初始化时其余元素为0。数组常与for循环配合遍历。",
  syntax: "int a[5];\nint b[5] = {1,2,3,4,5};\nprintf(\"%d\", a[0]);",
  example: {
    title: "示例：求和与求最值",
    code: `#include <stdio.h>
int main() {
    int a[5] = {3, 9, 2, 7, 1};
    int sum = 0, max = a[0];
    for (int i = 0; i < 5; i++) {
        sum += a[i];
        if (a[i] > max) max = a[i];
    }
    printf("%d %d\\n", sum, max);
    return 0;
}`
  },
  notes: ["下标从0开始，最后一个元素是 a[长度-1]", "数组名是常量地址，不能整体赋值 a=b;"],
  mistakes: ["数组越界访问 a[5]（定义长度5时合法下标0-4）", "定义 int a[n] 时n不是常量（C89不允许）"],
  examTip: "高频：写遍历求和/最值的程序，或问 a[i] 的合法下标范围。",
  memory: "五个元素编号 0 到 4，越界是定时炸弹。",
  related: ["c-array-2d", "c-char-array", "c-for", "c-mistakes-memory"],
  tags: ["C语言", "数组", "高频考点"],
  flags: ["高频"],
  added: "2026-12-08"
},
{
  id: "c-array-2d",
  module: "c",
  chapter: "数组",
  title: "二维数组",
  summary: "像表格一样有行有列，用a[i][j]访问第i行第j列。",
  explain: "二维数组定义：类型 数组名[行][列]; 如 int a[2][3]; 是2行3列。内存里按行优先连续存放：先存第0行再存第1行。初始化可按行：int a[2][3]={{1,2,3},{4,5,6}};。遍历用双重循环，外层管行、内层管列。",
  syntax: "int a[2][3];\na[0][0] = 1;\nprintf(\"%d\", a[1][2]);",
  example: {
    title: "示例：矩阵转置输出",
    code: `#include <stdio.h>
int main() {
    int a[2][3] = {{1,2,3},{4,5,6}};
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", a[i][j]);
        }
        printf("\\n");
    }
    return 0;
}`
  },
  notes: ["行下标范围 0~行数-1，列下标 0~列数-1", "行优先存储：a[i][j] 在内存中连续"],
  mistakes: ["写成 a[i,j]（C里逗号是运算符，含义完全不同）", "行列下标写反"],
  examTip: "常考双重循环输出矩阵、求某行/列之和、找最大值位置。",
  memory: "外圈管行、内圈管列，像翻书页找格子。",
  related: ["c-array-1d", "c-for"],
  tags: ["C语言", "数组"],
  flags: [],
  added: "2026-12-08"
},
{
  id: "c-char-array",
  module: "c",
  chapter: "数组",
  title: "字符数组与字符串",
  summary: "C字符串是带\\0结尾的字符数组，注意\\0占一个位置。",
  explain: "char s[6]=\"hello\"; 实际存了6个字符：h e l l o \\0，\\0是字符串结束标志，ASCII为0。字符串长度从\\0前开始算：strlen(\"hello\")是5，但数组大小至少6。常见初始化：逐个字符、整体字符串字面量。没有专门的字符串类型，字符串本质是字符数组。",
  syntax: "char s[20] = \"hello\";\nprintf(\"%s\", s);",
  example: {
    title: "示例：字符串与\\0",
    code: `#include <stdio.h>
#include <string.h>
int main() {
    char s[20] = "hello";
    printf("%zu\\n", strlen(s));
    printf("%zu\\n", sizeof(s));
    return 0;
}`
  },
  notes: ["\\0是结束标志，不是可见字符", "sizeof求数组大小，strlen求字符串长度"],
  mistakes: ["char s[5]=\"hello\"; 放不下\\0导致越界", "把sizeof结果当成字符串长度"],
  examTip: "常考「strlen与sizeof的区别」「\\0占不占长度」。",
  memory: "字符串 = 字符数组 + 尾巴\\0。",
  related: ["c-array-1d", "c-string-func", "c-mistakes-memory", "dict-str"],
  tags: ["C语言", "数组", "字符串", "易错点"],
  flags: ["易错", "高频"],
  added: "2026-12-07"
},
{
  id: "c-func-def",
  module: "c",
  chapter: "函数",
  title: "函数定义与声明",
  summary: "函数是完成特定任务的代码块，先声明后使用，定义在main之前可省略声明。",
  explain: "函数定义格式：返回类型 函数名(参数表) { 函数体 }。函数声明（原型）写在main之前：int add(int, int); 告诉编译器「有这么个函数」。如果函数定义写在main前面，可以不声明。void表示无返回值。函数不调用就不会执行。",
  syntax: "int add(int a, int b) {\n    return a + b;\n}\n\nint main() {\n    int r = add(3, 4);\n}",
  example: {
    title: "示例：定义与调用",
    code: `#include <stdio.h>

int add(int a, int b);

int main() {
    printf("%d\\n", add(3, 4));
    return 0;
}

int add(int a, int b) {
    return a + b;
}`
  },
  notes: ["函数声明以分号结尾，定义不以分号结尾", "return把结果带回调用处"],
  mistakes: ["忘记写函数声明就调用后面的函数", "函数定义花括号后误加分号"],
  examTip: "常考「函数调用时实参传给形参」「函数声明的写法」。",
  memory: "声明是预告片，定义是正片，调用是买票进场。",
  related: ["c-func-param", "c-func-return", "c-main", "dict-def"],
  tags: ["C语言", "函数", "必背"],
  flags: ["必背"],
  added: "2026-12-07"
},
{
  id: "c-func-param",
  module: "c",
  chapter: "函数",
  title: "参数传递（值传递）",
  summary: "实参把值拷贝给形参，函数里改形参不影响外面的实参。",
  explain: "C语言参数传递是「单向值传递」：调用时实参的值复制给形参，形参是新开的变量。函数内部修改形参，实参不会变。形参和实参类型、个数、顺序必须一一对应。想让函数修改外部变量，需要传指针（地址）。数组作为参数时传递的是首地址，函数内可以修改数组元素。",
  syntax: "void swap(int a, int b);      // 值传递，改不了外面\nvoid swap(int *a, int *b);    // 指针传递，可以改",
  example: {
    title: "示例：值传递改不了实参",
    code: `#include <stdio.h>
void add1(int x) { x = x + 1; }

int main() {
    int a = 5;
    add1(a);
    printf("%d\\n", a);
    return 0;
}`
  },
  notes: ["形参是实参的副本", "数组传参传的是地址，函数内可修改元素"],
  mistakes: ["以为形参变了实参也跟着变", "实参和形参类型不匹配导致精度丢失"],
  examTip: "阅读程序题必考：调用后问主函数里变量的值，答案通常「不变」。",
  memory: "值传递像复印：原件改不到复印件里的字。",
  related: ["c-func-def", "c-pointer-func", "c-func-return", "c-mistakes-io"],
  tags: ["C语言", "函数", "高频考点", "易错点"],
  flags: ["高频", "易错"],
  added: "2026-12-07"
},
{
  id: "c-func-return",
  module: "c",
  chapter: "函数",
  title: "返回值",
  summary: "return把结果带回调用处并结束函数，void函数可以不返回值。",
  explain: "return 表达式; 把表达式的值作为函数结果带回，同时立即结束函数执行。函数返回类型要与return的值兼容。void函数表示不返回值，可以直接写 return; 结束。没有return时函数执行到末尾自然结束，返回值是不确定的（不建议）。",
  syntax: "int add(int a, int b) {\n    return a + b;\n}\n\nvoid show(void) {\n    printf(\"hi\\n\");\n}",
  example: {
    title: "示例：提前返回",
    code: `#include <stdio.h>
int max2(int a, int b) {
    if (a > b) return a;
    return b;
}
int main() {
    printf("%d\\n", max2(3, 7));
    return 0;
}`
  },
  notes: ["return会立刻结束函数", "main的return 0表示程序正常结束"],
  mistakes: ["void函数写成 return 0;", "函数声明返回int但没有return语句"],
  examTip: "常考「函数调用后返回值是多少」「return后还会不会继续执行」。",
  memory: "return = 快递到付，把结果寄回去，然后关门。",
  related: ["c-func-def", "c-func-param", "dict-return"],
  tags: ["C语言", "函数"],
  flags: [],
  added: "2026-12-06"
},
{
  id: "c-scope",
  module: "c",
  chapter: "函数",
  title: "作用域与递归",
  summary: "局部变量只在函数内有效，递归是函数调用自身，必须有结束条件。",
  explain: "局部变量定义在函数或{}内，只在本范围内有效，函数结束就销毁。全局变量定义在函数外，整个文件可用，但要少用。递归是函数直接或间接调用自己，必须有「递归出口」（基准情形），否则会栈溢出。递归经典例子：阶乘 n! = n*(n-1)!，斐波那契数列。",
  syntax: "int f(int n) {\n    if (n <= 1) return 1;   // 出口\n    return n * f(n - 1);\n}",
  example: {
    title: "示例：递归求阶乘",
    code: `#include <stdio.h>
int fact(int n) {
    if (n <= 1) return 1;
    return n * fact(n - 1);
}
int main() {
    printf("%d\\n", fact(5));
    return 0;
}`
  },
  notes: ["递归必须有出口，否则无限调用", "同名时局部变量屏蔽全局变量"],
  mistakes: ["递归忘写结束条件导致栈溢出", "误以为局部变量跨函数保留值"],
  examTip: "递归是难点也是常考点：会手工模拟 fact(5) 的调用过程和返回值。",
  memory: "递归像照镜子，必须有个「到此为止」。",
  related: ["c-func-def", "c-scope", "c-func-return", "c-mistakes-memory"],
  tags: ["C语言", "函数", "高频考点"],
  flags: ["高频"],
  added: "2026-12-06"
},
{
  id: "c-pointer-basics",
  module: "c",
  chapter: "指针",
  title: "地址与指针变量",
  summary: "指针就是存地址的变量，&取地址，*取内容。",
  explain: "内存每个字节有编号就是地址。指针变量存放地址：int *p = &a; 表示p指向a。&是取地址运算符，*是取内容（解引用）运算符：*p 就是p指向的变量。指针也有类型，决定了*p能读几个字节以及p+1移动几步。指针使用前必须指向有效内存，否则是野指针。",
  syntax: "int a = 10;\nint *p = &a;\nprintf(\"%d\", *p);   // 10",
  example: {
    title: "示例：通过指针修改变量",
    code: `#include <stdio.h>
int main() {
    int a = 10;
    int *p = &a;
    *p = 20;
    printf("%d\\n", a);
    printf("%p\\n", (void *)p);
    return 0;
}`
  },
  notes: ["&取地址，*取内容", "指针未赋值就解引用是严重错误"],
  mistakes: ["int *p; 直接使用 *p（野指针）", "把指针类型与所指类型弄混"],
  examTip: "必考读法：&a是a的地址，*p是p指向的内容；也考指针变量本身占几个字节。",
  memory: "& 算地址，* 看内容；指针是门牌号。",
  related: ["c-pointer-array", "c-pointer-func", "c-scanf", "dict-pointer"],
  tags: ["C语言", "指针", "高频考点", "必背"],
  flags: ["高频", "必背"],
  added: "2026-12-05"
},
{
  id: "c-pointer-array",
  module: "c",
  chapter: "指针",
  title: "指针与数组",
  summary: "数组名是首地址，p[i] 等价于 *(p+i)，指针可以遍历数组。",
  explain: "数组名代表数组首元素地址（常量，不能改指向）。定义 int *p = a; 后，p指向a[0]，p+1指向a[1]（按元素大小移动，不是按字节）。因此 a[i]、*(a+i)、p[i]、*(p+i) 四种写法等价。用指针遍历数组是C语言的经典用法。",
  syntax: "int a[5] = {1,2,3,4,5};\nint *p = a;\nprintf(\"%d %d\", *(p+1), p[1]);  // 都是2",
  example: {
    title: "示例：指针遍历数组",
    code: `#include <stdio.h>
int main() {
    int a[5] = {1, 2, 3, 4, 5};
    int *p = a;
    for (int i = 0; i < 5; i++) {
        printf("%d ", *(p + i));
    }
    return 0;
}`
  },
  notes: ["p+1 移动的是一个元素的大小", "a[i] ≡ *(a+i) ≡ p[i] ≡ *(p+i)"],
  mistakes: ["以为数组名可以重新赋值：a = p;", "按字节而不是按元素移动指针"],
  examTip: "阅读程序题常给 *(p+i) / p[i] 问输出，牢记四种等价写法。",
  memory: "数组名就是地址，下标就是指针偏移。",
  related: ["c-array-1d", "c-pointer-basics", "c-pointer-string"],
  tags: ["C语言", "指针", "数组", "高频考点"],
  flags: ["高频"],
  added: "2026-12-05"
},
{
  id: "c-pointer-func",
  module: "c",
  chapter: "指针",
  title: "指针与函数",
  summary: "指针做参数可以让函数修改外部变量，数组传参传的就是地址。",
  explain: "把变量地址传给函数，函数通过解引用就能修改外部变量，实现「双向传递」。例如 swap(int *a, int *b) 可以真正交换两个变量。数组名作参数实际传的是首地址，函数内修改数组元素会影响原数组。函数也可以返回指针，但不能返回局部变量的地址。",
  syntax: "void swap(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}",
  example: {
    title: "示例：用指针交换两数",
    code: `#include <stdio.h>
void swap(int *a, int *b) {
    int t = *a;
    *a = *b;
    *b = t;
}
int main() {
    int x = 3, y = 5;
    swap(&x, &y);
    printf("%d %d\\n", x, y);
    return 0;
}`
  },
  notes: ["实参要用 &变量 传地址", "不能返回局部变量的地址"],
  mistakes: ["swap(x, y) 忘了写 &", "返回局部变量地址导致值失效"],
  examTip: "经典题：写/读 swap 函数，问调用后x、y的值；数组传参后元素会不会变。",
  memory: "传值像送复印件，传地址像送保险箱钥匙。",
  related: ["c-pointer-basics", "c-func-param", "c-array-1d"],
  tags: ["C语言", "指针", "函数", "高频考点"],
  flags: ["高频"],
  added: "2026-12-05"
},
{
  id: "c-pointer-string",
  module: "c",
  chapter: "指针",
  title: "指针与字符串",
  summary: "字符串可以直接用字符指针表示，但字符串常量不能修改。",
  explain: "char *s = \"hello\"; 中s是指向字符串常量的指针，字符串内容存放在常量区，不能通过 s[0]='H' 修改，否则程序可能崩溃。char s[] = \"hello\"; 是字符数组，内容在栈上，可以修改。两者用%s都能输出。",
  syntax: "char *s = \"hello\";     // 常量，不可改\nchar a[] = \"hello\";   // 数组，可改",
  example: {
    title: "示例：两种字符串表示",
    code: `#include <stdio.h>
int main() {
    char *s = "hello";
    char a[] = "hello";
    a[0] = 'H';
    printf("%s %s\\n", s, a);
    return 0;
}`
  },
  notes: ["字符串常量不可修改", "字符数组内容可以修改"],
  mistakes: ["通过指针修改字符串字面量", "把 s++ 写在常量字符串指针上后丢失原地址"],
  examTip: "常考「哪一种写法可以修改字符串内容」。",
  memory: "指针指着招牌（不能改），数组是货箱（可以改）。",
  related: ["c-char-array", "c-pointer-array", "c-string-func"],
  tags: ["C语言", "指针", "字符串", "易错点"],
  flags: ["易错"],
  added: "2026-12-04"
},
{
  id: "c-string-func",
  module: "c",
  chapter: "字符串",
  title: "字符串处理函数",
  summary: "strlen求长、strcpy复制、strcat拼接、strcmp比较，都要#include <string.h>。",
  explain: "四个核心函数：strlen(s) 返回字符串长度（不含\\0）；strcpy(dest, src) 把src复制到dest（dest要足够大）；strcat(dest, src) 把src接到dest后面；strcmp(s1, s2) 比较大小，返回0相等、负数s1小、正数s1大。它们都以\\0为结束标志。注意strcpy和strcat不检查越界，容易出安全问题。",
  syntax: "strlen(s)\nstrcpy(dest, src)\nstrcat(dest, src)\nstrcmp(s1, s2)",
  example: {
    title: "示例：长度、复制、拼接、比较",
    code: `#include <stdio.h>
#include <string.h>
int main() {
    char a[20] = "hello";
    char b[20] = "world";
    printf("%zu\\n", strlen(a));
    strcat(a, b);
    printf("%s\\n", a);
    printf("%d\\n", strcmp(a, b));
    return 0;
}`
  },
  notes: ["使用前包含 string.h", "dest数组必须足够大，防止越界"],
  mistakes: ["strcmp 结果当成布尔值直接判断真假（应与0比较）", "strcpy目标数组太小导致溢出"],
  examTip: "常考「函数调用后字符串内容是什么」「strcmp返回值的含义」。",
  memory: "strlen量长度，strcpy搬东西，strcat接尾巴，strcmp比大小。",
  related: ["c-char-array", "c-pointer-string", "c-include", "dict-str"],
  tags: ["C语言", "字符串", "必背"],
  flags: ["必背"],
  added: "2026-12-04"
},
{
  id: "c-struct",
  module: "c",
  chapter: "结构体与共用体",
  title: "结构体 struct",
  summary: "把不同类型的数据打包成一个整体，用.访问成员，用->通过指针访问。",
  explain: "struct把一组相关数据组合起来，比如学生有学号、姓名、成绩。定义后可以创建结构体变量、结构体数组、结构体指针。访问成员：变量用 .（如 s.score），指针用 ->（如 p->score），或 (*p).score。可以用typedef给结构体起别名，让写法更短。",
  syntax: "struct Student {\n    int id;\n    float score;\n};\nstruct Student s;\ns.score = 90;",
  example: {
    title: "示例：结构体定义与访问",
    code: `#include <stdio.h>
struct Student {
    int id;
    char name[20];
    float score;
};
int main() {
    struct Student s = {1, "Tom", 92.5};
    struct Student *p = &s;
    printf("%s %.1f\\n", s.name, p->score);
    return 0;
}`
  },
  notes: ["结构体变量用 . 访问成员", "结构体指针用 -> 访问成员"],
  mistakes: ["对指针用 . 访问成员", "忘了结构体定义末尾的分号"],
  examTip: "常考「结构体成员的访问方式」「结构体变量占多少内存」（各成员之和，注意对齐）。",
  memory: "点看变量，箭头看指针。",
  related: ["c-union-enum", "c-pointer-basics", "c-array-1d"],
  tags: ["C语言", "结构体", "必背"],
  flags: ["必背"],
  added: "2026-12-03"
},
{
  id: "c-union-enum",
  module: "c",
  chapter: "结构体与共用体",
  title: "共用体与枚举",
  summary: "union成员共用同一段内存，enum给整数起名字用。",
  explain: "union（共用体）的所有成员共用同一块内存，大小等于最大成员的大小，同一时刻只有一个成员有效，后赋值的会覆盖之前的。enum（枚举）把一组整数常量起名字，默认从0开始递增，常用来表示状态、星期等。枚举值是整型常量。",
  syntax: "union Data {\n    int i;\n    float f;\n};\n\nenum Week { MON, TUE, WED };",
  example: {
    title: "示例：union 共用内存",
    code: `#include <stdio.h>
union Data {
    int i;
    float f;
};
int main() {
    union Data d;
    d.i = 10;
    printf("%d\\n", d.i);
    d.f = 1.5f;
    printf("%d\\n", d.i);
    return 0;
}`
  },
  notes: ["union大小=最大成员大小", "enum默认从0开始，可以指定值"],
  mistakes: ["以为union成员可以同时保存", "以为struct和union内存布局相同"],
  examTip: "常考「union占多少内存」「struct与union的区别」：struct是叠加，union是覆盖。",
  memory: "struct像背包分格，union像只有一个格子轮流用。",
  related: ["c-struct"],
  tags: ["C语言", "结构体"],
  flags: [],
  added: "2026-12-03"
},
{
  id: "c-file",
  module: "c",
  chapter: "文件操作",
  title: "文件读写",
  summary: "用FILE指针打开文件，读写完必须fclose，常用fprintf/fscanf/fputs/fgets。",
  explain: "文件操作三步：fopen打开（成功返回FILE*指针，失败返回NULL）→ 读写 → fclose关闭。打开模式：\"r\"只读、\"w\"只写（会清空原内容）、\"a\"追加、\"rb/wb\"二进制。常用函数：fscanf/fprintf（按格式读写）、fgetc/fputc（字符）、fgets/fputs（字符串）、fread/fwrite（二进制块）。",
  syntax: "FILE *fp = fopen(\"data.txt\", \"r\");\nif (fp == NULL) return -1;\n// 读写...\nfclose(fp);",
  example: {
    title: "示例：写入并读取文件",
    code: `#include <stdio.h>
int main() {
    FILE *fp = fopen("out.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%d %s\\n", 1, "hello");
    fclose(fp);
    return 0;
}`
  },
  notes: ["用完必须fclose释放资源", "fopen失败会返回NULL，必须检查"],
  mistakes: ["忘了fclose导致数据没写入", "\"w\"模式会清空原文件，误用导致数据丢失"],
  examTip: "常考「打开模式的含义」「fprintf与printf的对应关系」。",
  memory: "打开要检查，写完要关门。",
  related: ["c-printf", "c-scanf"],
  tags: ["C语言", "文件操作"],
  flags: [],
  added: "2026-12-02"
},
{
  id: "c-mistakes-io",
  module: "c",
  chapter: "易错点汇总",
  title: "易错点：运算符与输入输出",
  summary: "整数除法、自增顺序、=与==、scanf的&，这四个坑最高频。",
  explain: "① 整数除法丢小数：7/2=3，想要2.5必须写 (double)7/2。② i++ 与 ++i 顺序不同：先用后加 vs 先加后用。③ = 是赋值、== 是比较：if(a=5) 永远为真。④ scanf 读变量必须加 &，否则数据存不进变量。做阅读程序题时，建议在草稿纸上逐步记录变量变化。",
  syntax: "7/2 → 3\ni=5; a=i++;  // a=5\nif (a == 5) ...\nscanf(\"%d\", &a);",
  example: {
    title: "示例：找错并修正",
    code: `#include <stdio.h>
int main() {
    int a = 5;
    scanf("%d", a);    // 错：应为 &a
    if (a = 5)         // 错：应为 a == 5
        printf("ok\\n");
    printf("%d\\n", 5 / 2);
    return 0;
}`
  },
  notes: ["做题时把每个变量的变化写在草稿纸上", "读程序先看输入格式和变量类型"],
  mistakes: ["把赋值当比较", "忽略整数除法的截断"],
  examTip: "选择题里「输出结果是多少」有一半出自这四个坑。",
  memory: "除法取整、加号位置、等号个数、地址符号。",
  related: ["c-cast", "c-inc-dec", "c-assign", "c-scanf", "c-arith"],
  tags: ["C语言", "易错点", "高频考点", "必背"],
  flags: ["高频", "易错", "必背"],
  added: "2026-12-01"
},
{
  id: "c-mistakes-memory",
  module: "c",
  chapter: "易错点汇总",
  title: "易错点：数组与指针内存",
  summary: "数组越界、未初始化、野指针、字符串忘\\0，运行时才炸的四个坑。",
  explain: "① 数组越界：定义 int a[5] 却访问 a[5]，C语言不报错但会读写垃圾内存。② 未初始化：int a; 直接用，值是随机的。③ 野指针：int *p; 未赋值就 *p=10，程序可能崩溃。④ 字符串必须以\\0结尾，手动逐个赋值字符时容易忘，导致strlen越界。",
  syntax: "int a[5];  a[5] = 1;   // 越界！\nint *p;    *p = 10;    // 野指针！",
  example: {
    title: "示例：危险写法",
    code: `#include <stdio.h>
int main() {
    int a[3] = {1, 2, 3};
    int i;
    for (i = 0; i <= 3; i++)   // 越界：i=3 时 a[3] 越界
        printf("%d ", a[i]);
    return 0;
}`
  },
  notes: ["循环边界写成 i<=n 是最常见的越界来源", "定义时就初始化是个好习惯"],
  mistakes: ["for(i=0; i<=n; i++) 访问 a[n]", "字符串长度算漏\\0"],
  examTip: "程序改错/找错题常在循环边界和指针未初始化上设坑。",
  memory: "数组边界卡死，指针先指再用，字符串留\\0。",
  related: ["c-array-1d", "c-char-array", "c-pointer-basics", "c-const-var"],
  tags: ["C语言", "易错点", "内存"],
  flags: ["易错"],
  added: "2026-12-01"
}
];

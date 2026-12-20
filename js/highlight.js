/* 墨点知识库 — 轻量代码高亮（C / Python），无外部依赖 */
(function () {
  'use strict';

  function esc(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  var KW = {
    c: 'auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|restrict|return|short|signed|sizeof|static|struct|switch|typedef|union|unsigned|void|volatile|while|NULL',
    python: 'and|as|assert|async|await|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|nonlocal|not|or|pass|raise|return|try|while|with|yield|True|False|None|self'
  };

  var BI = {
    c: 'printf|scanf|puts|putchar|getchar|gets|fgets|strlen|strcpy|strncpy|strcat|strcmp|malloc|calloc|realloc|free|exit|abs|pow|sqrt|rand|srand|fopen|fclose|fread|fwrite|fprintf|fscanf|feof|main',
    python: 'print|input|len|range|int|float|str|bool|list|dict|set|tuple|type|enumerate|zip|map|filter|sorted|sum|min|max|abs|round|open|isinstance|id|any|all|reversed|getattr|setattr|super|append|extend|insert|remove|pop|sort|reverse|count|index|keys|values|items|get|update|split|join|format|replace|strip|upper|lower|startswith|endswith|find|encode|decode'
  };

  var RE = {
    c: new RegExp(
      '(#\\s*[a-z]+)|' +                       // 1 预处理
      '(/\\*[\\s\\S]*?\\*/|\\/\\/[^\\n]*)|' +   // 2 注释
      '("(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|' + // 3 字符串
      '(\\b\\d+(?:\\.\\d+)?(?:[eE][+-]?\\d+)?\\b)|' +        // 4 数字
      '(\\b(?:' + KW.c + ')\\b)|' +             // 5 关键字
      '(\\b(?:' + BI.c + ')\\b)|' +             // 6 内置
      '(\\b[a-zA-Z_]\\w*(?=\\s*\\())',          // 7 函数调用
      'g'
    ),
    python: new RegExp(
      '(#[^\\n]*)|' +                           // 1 注释
      '("""[\\s\\S]*?"""|\'\'\'[\\s\\S]*?\'\'\'|"(?:\\\\.|[^"\\\\])*"|\'(?:\\\\.|[^\'\\\\])*\')|' + // 2 字符串
      '(\\b\\d+(?:\\.\\d+)?\\b)|' +             // 3 数字
      '(\\b(?:' + KW.python + ')\\b)|' +        // 4 关键字
      '(\\b(?:' + BI.python + ')\\b)|' +        // 5 内置
      '(\\b[a-zA-Z_]\\w*(?=\\s*\\())',          // 6 函数调用
      'g'
    )
  };

  var CLASS_C = ['pp', 'cm', 'st', 'nu', 'kw', 'bi', 'fn'];
  var CLASS_PY = ['cm', 'st', 'nu', 'kw', 'bi', 'fn'];

  function highlight(code, lang) {
    var src = String(code == null ? '' : code);
    var key = lang === 'python' || lang === 'py' ? 'python'
            : (lang === 'c' ? 'c' : null);
    if (!key) return esc(src);

    var re = RE[key];
    var classes = key === 'c' ? CLASS_C : CLASS_PY;
    re.lastIndex = 0;
    var out = '', last = 0, m;
    while ((m = re.exec(src)) !== null) {
      if (m.index > last) out += esc(src.slice(last, m.index));
      var cls = 'tok';
      for (var g = 1; g < m.length; g++) {
        if (m[g] !== undefined) { cls = classes[g - 1]; break; }
      }
      out += '<span class="tok-' + cls + '">' + esc(m[0]) + '</span>';
      last = m.index + m[0].length;
      if (m[0].length === 0) re.lastIndex++; /* 防死循环 */
    }
    out += esc(src.slice(last));
    return out;
  }

  window.HL = { esc: esc, highlight: highlight };
})();

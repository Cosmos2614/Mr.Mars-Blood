Prism.languages.blood = {
  comment: /\/\/[^\n]*/,
  string: {pattern: /"(?:\\.|[^"\\])*"/, greedy: true},
  keyword: /\b(?:assert|else|fails|fn|for|if|in|let|move|mut|namespace|needs|priv|pub|return|test|view)\b/,
  boolean: /\b(?:false|true)\b/,
  builtin: /\b(?:bool|str|u64)\b/,
  function: /\b[A-Za-z_]\w*(?=\s*\()/,
  number: /\b\d+(?:u64)?\b/,
  operator: /->|\.\.=|\.\.|&&|\|\||[=!<>]=?|[+*/%?\-]/,
  punctuation: /[{}()[\]:,.]/
};
Prism.highlightAll();

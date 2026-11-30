
const syntaxRules = [
  {
    type: "comment",
    regex: /(\/\/.*|#.*)/g,
    color: "#657169",
  },
  {
    type: "string",
    regex: /(["'`])(?:\\.|(?!\1)[^\\])*?\1/g,
    color: "#cfa049",
  },
  {
    type: "keyword",
    regex: /\b(public|private|protected|class|static|void|new|return|if|else|for|while|import|from|def|function|const|let|var|this|True|False|true|false|null|None|boolean|String|int|float)\b/g,
    color: "#b69cff",
  },
  {
    type: "number",
    regex: /\b\d+(\.\d+)?\b/g,
    color: "#fa9b70",
  },
  {
    type: "class",
    regex: /\b[A-Z][a-zA-Z0-9_]*\b/g,
    color: "#d7f36a",
  },
  {
    type: "operator",
    regex: /[=+\-*/<>!]+/g,
    color: "#f3c969",
  },
];

export default syntaxRules;

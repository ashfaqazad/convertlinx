// Expression evaluator for the Scientific Calculator. A small recursive-descent parser:
// no eval(), so only maths can run.
//
// expr    = term (("+" | "-") term)*
// term    = unary (("*" | "/") unary | implicit multiplication)*
// unary   = ("-" | "+") unary | power
// power   = postfix ("^" unary)?          right-associative, so 2^3^2 = 2^9
// postfix = primary ("!" | "%")*
// primary = number | constant | function "(" expr ")" | "(" expr ")"

const FUNCS = {
  sin: (x, deg) => trig(Math.sin, x, deg),
  cos: (x, deg) => trig(Math.cos, x, deg),
  tan: (x, deg) => {
    const r = deg ? (x * Math.PI) / 180 : x;
    if (Math.abs(Math.cos(r)) < 1e-12) throw new Error("tan is undefined here");
    return clean(Math.tan(r));
  },
  asin: (x, deg) => inverse(Math.asin, x, deg, true),
  acos: (x, deg) => inverse(Math.acos, x, deg, true),
  atan: (x, deg) => inverse(Math.atan, x, deg, false),
  ln: (x) => { if (x <= 0) throw new Error("ln needs a number above 0"); return Math.log(x); },
  log: (x) => { if (x <= 0) throw new Error("log needs a number above 0"); return Math.log10(x); },
  sqrt: (x) => { if (x < 0) throw new Error("No real square root of a negative number"); return Math.sqrt(x); },
  "√": (x) => FUNCS.sqrt(x),
  cbrt: (x) => Math.cbrt(x),
  abs: (x) => Math.abs(x),
};

function trig(fn, x, deg) {
  return clean(fn(deg ? (x * Math.PI) / 180 : x));
}
function inverse(fn, x, deg, bounded) {
  if (bounded && (x < -1 || x > 1)) throw new Error("Input must be between -1 and 1");
  const r = fn(x);
  return deg ? (r * 180) / Math.PI : r;
}
// sin(180°) is 1.2e-16 in floating point; show 0 instead
const clean = (v) => (Math.abs(v) < 1e-12 ? 0 : v);

function factorial(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("Factorial needs a whole number of 0 or more");
  if (n > 170) throw new Error("That factorial is too large");
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function tokenize(src) {
  const s = src.replace(/×/g, "*").replace(/÷/g, "/").replace(/−/g, "-").replace(/π/g, "pi").replace(/\s+/g, "");
  const tokens = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const num = /^(\d+\.?\d*|\.\d+)(E[+-]?\d+)?/i.exec(s.slice(i));
    if (num && /[\d.]/.test(ch)) {
      tokens.push({ t: "num", v: Number(num[0]) });
      i += num[0].length;
      continue;
    }
    const word = /^(asin|acos|atan|sin|cos|tan|ln|log|sqrt|cbrt|abs|pi|ans|e)/i.exec(s.slice(i));
    if (word) {
      const w = word[0].toLowerCase();
      tokens.push(w === "pi" || w === "e" || w === "ans" ? { t: "const", v: w } : { t: "fn", v: w });
      i += word[0].length;
      continue;
    }
    if (ch === "√") { tokens.push({ t: "fn", v: "√" }); i++; continue; }
    if ("+-*/^()!%".includes(ch)) { tokens.push({ t: ch }); i++; continue; }
    throw new Error(`Unknown symbol "${ch}"`);
  }
  return tokens;
}

export function evaluate(src, { deg = true, ans = 0 } = {}) {
  const tokens = tokenize(src);
  if (!tokens.length) return null;
  let p = 0;
  const peek = () => tokens[p];
  const take = (t) => {
    if (!tokens[p] || tokens[p].t !== t) throw new Error(t === ")" ? "A closing bracket is missing" : "Incomplete expression");
    return tokens[p++];
  };

  const startsPrimary = (tk) => tk && (tk.t === "num" || tk.t === "const" || tk.t === "fn" || tk.t === "(");

  function expr() {
    let v = term();
    while (peek() && (peek().t === "+" || peek().t === "-")) {
      const op = tokens[p++].t;
      const r = term();
      v = op === "+" ? v + r : v - r;
    }
    return v;
  }
  function term() {
    let v = unary();
    for (;;) {
      const tk = peek();
      if (tk && (tk.t === "*" || tk.t === "/")) {
        p++;
        const r = unary();
        if (tk.t === "/" && r === 0) throw new Error("Cannot divide by zero");
        v = tk.t === "*" ? v * r : v / r;
      } else if (startsPrimary(tk)) {
        v *= unary(); // 2π, 3(4), (1)(2)
      } else break;
    }
    return v;
  }
  function unary() {
    const tk = peek();
    if (tk && (tk.t === "-" || tk.t === "+")) { p++; const v = unary(); return tk.t === "-" ? -v : v; }
    return power();
  }
  function power() {
    const base = postfix();
    if (peek() && peek().t === "^") { p++; return Math.pow(base, unary()); }
    return base;
  }
  function postfix() {
    let v = primary();
    while (peek() && (peek().t === "!" || peek().t === "%")) {
      v = tokens[p++].t === "!" ? factorial(v) : v / 100;
    }
    return v;
  }
  function primary() {
    const tk = tokens[p++];
    if (!tk) throw new Error("Incomplete expression");
    if (tk.t === "num") return tk.v;
    if (tk.t === "const") return tk.v === "pi" ? Math.PI : tk.v === "e" ? Math.E : ans;
    if (tk.t === "fn") {
      take("(");
      const v = expr();
      take(")");
      return FUNCS[tk.v](v, deg);
    }
    if (tk.t === "(") {
      const v = expr();
      take(")");
      return v;
    }
    throw new Error("Incomplete expression");
  }

  const value = expr();
  if (p < tokens.length) throw new Error(tokens[p].t === ")" ? "There is an extra closing bracket" : "Incomplete expression");
  if (!Number.isFinite(value)) throw new Error("The result is too large or undefined");
  return value;
}

/** Safe wrapper: { value } or { error }, or null for an empty expression. */
export function calc(src, opts) {
  try {
    const value = evaluate(src, opts);
    return value === null ? null : { value };
  } catch (e) {
    return { error: e.message };
  }
}

/** Up to 12 significant digits, exponent form for very large or small numbers. */
export function formatResult(v) {
  if (v === 0) return "0";
  const abs = Math.abs(v);
  if (abs >= 1e15 || abs < 1e-9) return v.toExponential(9).replace(/\.?0+e/, "e");
  return String(Number(v.toPrecision(12)));
}

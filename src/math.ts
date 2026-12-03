// Math typed as plain text, shown the way it is written by hand: 2^2 becomes 2²,
// x_1 becomes x₁ and \Sigma becomes Σ. The result stays ordinary, editable text.
// shortcut: Unicode has no fractions or stacked limits, so \frac and Σ with bounds stay as typed; render them as a widget if needed.

const SUPER: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "=": "⁼", "(": "⁽", ")": "⁾", a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ",
  g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ", m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ",
  t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ",
};

const SUB: Record<string, string> = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "-": "₋", "=": "₌", "(": "₍", ")": "₎", a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ",
  l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ",
};

const SYMBOLS: Record<string, string> = {
  alpha: "α", beta: "β", gamma: "γ", Gamma: "Γ", delta: "δ", Delta: "Δ", epsilon: "ε", zeta: "ζ",
  eta: "η", theta: "θ", Theta: "Θ", kappa: "κ", lambda: "λ", Lambda: "Λ", mu: "μ", nu: "ν", xi: "ξ",
  pi: "π", Pi: "Π", rho: "ρ", sigma: "σ", Sigma: "Σ", tau: "τ", phi: "φ", Phi: "Φ", chi: "χ",
  psi: "ψ", Psi: "Ψ", omega: "ω", Omega: "Ω",
  sum: "Σ", prod: "∏", int: "∫", sqrt: "√", infty: "∞", partial: "∂", nabla: "∇",
  pm: "±", times: "×", div: "÷", cdot: "·", le: "≤", leq: "≤", ge: "≥", geq: "≥", ne: "≠", neq: "≠",
  approx: "≈", to: "→", rightarrow: "→", Rightarrow: "⇒", in: "∈", deg: "°", degree: "°",
  angle: "∠", perp: "⊥", therefore: "∴",
};

const OPERATORS: [RegExp, string][] = [[/<=/g, "≤"], [/>=/g, "≥"], [/!=/g, "≠"], [/\+-/g, "±"], [/->/g, "→"]];

// Every character must have a raised (or lowered) form, or the text is left as typed.
function shift(text: string, table: Record<string, string>) {
  const chars = [...text];
  return chars.every((c) => table[c]) ? chars.map((c) => table[c]).join("") : null;
}

export function prettyMath(text: string): string {
  let out = text.replace(/\\([a-zA-Z]+)/g, (whole, name: string) => SYMBOLS[name] ?? whole);
  for (const [pattern, symbol] of OPERATORS) out = out.replace(pattern, symbol);
  // 2^2, x^10, e^-x, 2^{n+1}, 2^(n+1)
  out = out.replace(/\^(?:\{([^{}]+)\}|\(([^()]+)\)|([+-]?(?:\d+|[a-z])))/g,
    (whole, braces?: string, parens?: string, bare?: string) => shift(braces ?? parens ?? bare ?? "", SUPER) ?? whole);
  // x_1, a_{n+1}; a bare letter after _ is left alone so words like file_name survive.
  out = out.replace(/(?<=[\w)])_(?:\{([^{}]+)\}|(\d+))/g,
    (whole, braces?: string, digits?: string) => shift(braces ?? digits ?? "", SUB) ?? whole);
  return out;
}

const FUNCTIONS: Record<string, unknown> = {
  sin: Math.sin, cos: Math.cos, tan: Math.tan, asin: Math.asin, acos: Math.acos, atan: Math.atan,
  sinh: Math.sinh, cosh: Math.cosh, tanh: Math.tanh, sqrt: Math.sqrt, cbrt: Math.cbrt, abs: Math.abs,
  exp: Math.exp, ln: Math.log, log: Math.log10, log2: Math.log2, floor: Math.floor, ceil: Math.ceil,
  round: Math.round, sign: Math.sign, min: Math.min, max: Math.max, pi: Math.PI, e: Math.E,
};

// Turns "x^2 - 3*sin(x)" into a function of x. Only x, numbers, operators and the
// names above are allowed, so the text cannot reach anything else on the page.
export function compileFunction(expression: string): (x: number) => number {
  const unknown = (expression.match(/[a-z_][a-z0-9_]*/gi) ?? []).find((word) => word !== "x" && !(word in FUNCTIONS));
  if (unknown || /[^\w\s+\-*/^().,]/.test(expression)) {
    throw new Error(`Cannot graph "${expression}". Use x, numbers, + - * / ^ ( ) and ${Object.keys(FUNCTIONS).join(", ")}.`);
  }
  try {
    const run = new Function(...Object.keys(FUNCTIONS), "x", `return (${expression.replace(/\^/g, "**")});`);
    return (x) => Number(run(...Object.values(FUNCTIONS), x));
  } catch {
    throw new Error(`Cannot graph "${expression}". Write multiplication with * (2*x), and -(x^2) instead of -x^2.`);
  }
}

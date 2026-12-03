import { describe, expect, it } from "vitest";
import { compileFunction, prettyMath } from "./math";

describe("math text", () => {
  it("raises and lowers what follows ^ and _", () => {
    expect(prettyMath("2^2")).toBe("2²");
    expect(prettyMath("x^10 + e^-x")).toBe("x¹⁰ + e⁻ˣ");
    expect(prettyMath("2^{n+1} = 2^(n+1)")).toBe("2ⁿ⁺¹ = 2ⁿ⁺¹");
    expect(prettyMath("x_1 + a_{n+1}")).toBe("x₁ + aₙ₊₁");
  });

  it("turns names and operators into symbols", () => {
    expect(prettyMath("\\Sigma \\sigma^2 \\pi")).toBe("Σ σ² π");
    expect(prettyMath("x <= 3, y != 2, a -> b")).toBe("x ≤ 3, y ≠ 2, a → b");
  });

  it("leaves ordinary text and unknown pieces alone, and is stable", () => {
    expect(prettyMath("file_name and \\notaname")).toBe("file_name and \\notaname");
    expect(prettyMath("x^{Q}")).toBe("x^{Q}");
    const once = prettyMath("\\sum x_i^2");
    expect(prettyMath(once)).toBe(once);
  });
});

describe("graph functions", () => {
  it("evaluates math written the usual way", () => {
    expect(compileFunction("x^2 - 3")(2)).toBe(1);
    expect(compileFunction("2*sin(pi/2) + log(100)")(0)).toBe(4);
  });

  it("refuses anything that is not math", () => {
    expect(() => compileFunction("alert(1)")).toThrow(/Cannot graph/);
    expect(() => compileFunction("x; window")).toThrow(/Cannot graph/);
    expect(() => compileFunction("2x")).toThrow(/Cannot graph/);
  });
});

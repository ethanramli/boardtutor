import { describe, expect, it } from "vitest";
import { formatExponents } from "./exponents";

describe("board exponent display", () => {
  it("raises numeric, negative, and grouped powers in board text", () => {
    expect(formatExponents("x^3 + (-1)^2")).toBe("x\u00b3 + (-1)\u00b2");
    expect(formatExponents("e^(kx) and e^{-x}")).toBe("e\u1d4f\u02e3 and e\u207b\u02e3");
    expect(formatExponents("2^(n + 1)")).toBe("2\u207f\u207a\u00b9");
  });

  it("keeps unsupported powers and existing superscripts intact", () => {
    expect(formatExponents("x^2.5, x^Q, x^^2, x\u00b3")).toBe("x^2.5, x^Q, x^^2, x\u00b3");
  });
});

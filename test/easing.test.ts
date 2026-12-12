import { describe, expect, test } from "vite-plus/test";
import EasingRaw from "../src/easing/easing-bezier.js";
import EasingBaseRaw from "../src/easing/easing-base.js";

// Registry values are CubicBezier instances — callable easing functions
// with a `name` — but the class instance type has no call signature.
type EasingFn = ((t: number) => number) & { name: string };
const Easing = EasingRaw as unknown as Record<string, EasingFn>;
const EasingBase = EasingBaseRaw as unknown as Record<string, (t: number) => number>;

describe("easing registry", () => {
  test("every registered easing is a callable with exact endpoints", () => {
    const fns = Object.values(Easing);
    expect(fns.length).toBeGreaterThan(10);
    for (const fn of fns) {
      expect(typeof fn).toBe("function");
      expect(fn(0)).toBeCloseTo(0, 10);
      expect(fn(1)).toBeCloseTo(1, 10);
    }
  });

  test("linear is the identity function", () => {
    expect(Easing.linear(0)).toBe(0);
    expect(Easing.linear(0.37)).toBeCloseTo(0.37, 4);
    expect(Easing.linear(1)).toBe(1);
    expect(Easing.linear.name).toBe("linear");
  });

  test("cubicOut advances faster than linear mid-tween", () => {
    expect(Easing.easingCubicOut(0.5)).toBeGreaterThan(0.5);
    expect(Easing.easingCubicIn(0.5)).toBeLessThan(0.5);
  });

  test("easing-base registry shares the endpoint contract", () => {
    for (const fn of Object.values(EasingBase)) {
      expect(typeof fn).toBe("function");
      expect(fn(0)).toBeCloseTo(0, 10);
      expect(fn(1)).toBeCloseTo(1, 10);
    }
  });
});

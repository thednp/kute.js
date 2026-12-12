import { afterEach, beforeEach, describe, expect, test, vi } from "vite-plus/test";
import iifeCode from "../dist/kute.js?raw";
import { installFakeClock, tick } from "./helpers/clock.js";

// Dist smoke tests: require `vp pack` first (CI order: check -> pack -> test).
describe("dist bundles", () => {
  beforeEach(() => {
    installFakeClock();
    document.body.innerHTML = "";
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  test("IIFE bundle defines the callable KUTE global and tweens", () => {
    window.eval(iifeCode);
    const KUTE = (window as unknown as { KUTE?: typeof import("../src/index.js").default }).KUTE;
    expect(KUTE).toBeDefined();
    expect(typeof KUTE?.fromTo).toBe("function");

    const el = document.createElement("div");
    document.body.appendChild(el);
    const fromTo = KUTE!.fromTo as unknown as (
      el: Element,
      start: Record<string, number>,
      end: Record<string, number>,
      options?: Record<string, unknown>,
    ) => { start(): void };
    const tween = fromTo(el, { opacity: 0 }, { opacity: 1 }, { duration: 100, easing: "linear" });
    tween.start();
    tick(50);
    expect(el.style.opacity).toBe("0.5");
    tick(60);
    expect(el.style.opacity).toBe("1");
  });

  test("ESM bundle default-exports the KUTE interface", async () => {
    const mod = await import("../dist/kute.esm.js");
    const KUTE = mod.default;
    expect(typeof KUTE.fromTo).toBe("function");
    expect(typeof KUTE.to).toBe("function");
    expect(typeof KUTE.allTo).toBe("function");
  });
});

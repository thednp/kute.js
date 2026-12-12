import { afterAll, afterEach, beforeAll, describe, expect, test, vi } from "vite-plus/test";
import KUTE from "../src/index.js";
import Tweens from "../src/objects/tweens.js";
import { installFakeClock, tick } from "./helpers/clock.js";

interface TweenLike {
  start(): unknown;
  pause(): void;
  resume(): void;
  stop(): void;
  playing: boolean;
}

// The JSDoc-typed fromTo signature expresses values as tuple arrays; the
// runtime (and every demo) passes plain objects. Cast once at the boundary.
const fromTo = KUTE.fromTo as unknown as (
  el: Element,
  start: Record<string, number>,
  end: Record<string, number>,
  options?: Record<string, unknown>,
) => TweenLike;

function makeElement(): HTMLElement {
  const el = document.createElement("div");
  document.body.appendChild(el);
  return el;
}

// The clock is installed once for the file: KUTE's module-level Tick state
// persists across tests (like a real rAF loop would), so resetting the
// pending-frame queue between tests would strand the ticker.
beforeAll(() => {
  installFakeClock();
});

afterAll(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

afterEach(() => {
  Tweens.length = 0;
  document.body.innerHTML = "";
});

describe("tween lifecycle (fake clock)", () => {
  test("fromTo animates opacity to completion and leaves the queue", () => {
    const el = makeElement();
    const onComplete = vi.fn();

    const tween = fromTo(
      el,
      { opacity: 0 },
      { opacity: 1 },
      { duration: 100, easing: "linear", onComplete },
    );
    tween.start();

    // start() applies the first frame synchronously at t=0
    expect(el.style.opacity).toBe("0");
    expect(Tweens).toContain(tween);

    tick(50);
    expect(el.style.opacity).toBe("0.5");
    expect(onComplete).not.toHaveBeenCalled();

    tick(60);
    expect(el.style.opacity).toBe("1");
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(Tweens).not.toContain(tween);

    // further frames are no-ops once complete
    tick(500);
    expect(el.style.opacity).toBe("1");
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("pause freezes progress; resume completes proportionally", () => {
    const el = makeElement();
    const tween = fromTo(el, { opacity: 0 }, { opacity: 1 }, { duration: 100, easing: "linear" });
    tween.start();

    tick(30);
    expect(el.style.opacity).toBe("0.3");

    tween.pause();
    tick(100);
    expect(el.style.opacity).toBe("0.3");

    tween.resume();
    tick(70);
    expect(el.style.opacity).toBe("1");
  });

  test("stop halts updates and clears the playing state", () => {
    const el = makeElement();
    const tween = fromTo(el, { opacity: 0 }, { opacity: 1 }, { duration: 100, easing: "linear" });
    tween.start();

    tick(40);
    expect(el.style.opacity).toBe("0.4");

    tween.stop();
    expect(tween.playing).toBe(false);
    expect(Tweens).not.toContain(tween);

    tick(200);
    expect(el.style.opacity).toBe("0.4");
  });
});

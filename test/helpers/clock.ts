import { vi } from "vite-plus/test";

/**
 * Deterministic clock for tween specs: `performance.now` is stubbed to a
 * manually advanced counter and `requestAnimationFrame` callbacks are queued
 * instead of scheduled. `tick(ms)` advances time and flushes due frames —
 * the same timestamps the engine's Ticker receives from a real rAF.
 */

let now = 0;
let rafId = 0;
const pending = new Map<number, FrameRequestCallback>();

export function installFakeClock(): void {
  now = 0;
  rafId = 0;
  pending.clear();
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    const id = ++rafId;
    pending.set(id, callback);
    return id;
  });
  vi.stubGlobal("cancelAnimationFrame", (id: number) => {
    pending.delete(id);
  });
  vi.spyOn(performance, "now").mockImplementation(() => now);
}

export function tick(ms: number): void {
  now += ms;
  const callbacks = [...pending.values()];
  pending.clear();
  for (const callback of callbacks) callback(now);
}

export function pendingFrames(): number {
  return pending.size;
}

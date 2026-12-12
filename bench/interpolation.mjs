// Micro-benchmarks for the pure interpolation/easing hot paths.
//
// Run: vpx bench/interpolation.mjs   (plain node cannot resolve the
// extensionless bundler-style imports used throughout src/)
//
// Numbers are machine-specific; always compare before/after on the same
// machine. These functions are the per-frame inner loops of every tween:
// numbers/colors/coords interpolation and the easing registry. Record
// superseding baselines in experiments/PLAN-3.0.md after each phase.
import numbers from "../src/interpolation/numbers.js";
import colors from "../src/interpolation/colors.js";
import coords from "../src/interpolation/coords.js";
import units from "../src/interpolation/units.js";
import Easing from "../src/easing/easing.js";

function timeit(label, iterations, fn) {
  fn(0); // warmup
  const t0 = performance.now();
  let sink = 0;
  for (let i = 0; i < iterations; i++) sink += fn(i) ? 1 : 0;
  const ms = performance.now() - t0;
  console.log(
    `${label}: ${iterations} iters in ${ms.toFixed(1)}ms = ${(iterations / (ms / 1000)).toFixed(0)} ops/s, ${((ms * 1e6) / iterations).toFixed(1)} ns/op (sink=${sink})`,
  );
}

timeit("numbers", 2_000_000, (i) => {
  const v = (i % 1000) / 1000;
  return numbers(10, 250, v) > 0;
});

const colorA = { r: 255, g: 10, b: 0, a: 1 };
const colorB = { r: 0, g: 128, b: 255, a: 0.25 };
timeit("colors (rgba)", 500_000, (i) => {
  const v = (i % 1000) / 1000;
  return colors(colorA, colorB, v).length;
});

const coordsA = [
  [0, 0],
  [10, 20],
  [30, 40],
  [50, 60],
];
const coordsB = [
  [100, 100],
  [110, 120],
  [130, 140],
  [150, 160],
];
timeit("coords (4 points)", 500_000, (i) => {
  const v = (i % 1000) / 1000;
  return coords(coordsA, coordsB, 4, v)[0][0] > 0;
});

timeit("units", 1_000_000, (i) => {
  const v = (i % 1000) / 1000;
  return units("10px", "250px", v).length > 0;
});

const easingFns = [
  Easing.linear,
  Easing.easingCubicOut,
  Easing.easingBackOut,
  Easing.easingElasticOut,
];
timeit("easing registry (4 fns)", 2_000_000, (i) => {
  const v = (i % 1000) / 1000;
  return easingFns[i % easingFns.length](v) > -2;
});

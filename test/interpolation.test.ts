import { describe, expect, test } from "vite-plus/test";
import numbers from "../src/interpolation/numbers.js";
import colors from "../src/interpolation/colors.js";
import coords from "../src/interpolation/coords.js";
import units from "../src/interpolation/units.js";

describe("numbers interpolation", () => {
  test("interpolates linearly between endpoints", () => {
    expect(numbers(10, 250, 0)).toBe(10);
    expect(numbers(10, 250, 0.5)).toBe(130);
    expect(numbers(10, 250, 1)).toBe(250);
  });

  test("handles decreasing ranges", () => {
    expect(numbers(100, 0, 0.25)).toBe(75);
  });
});

describe("colors interpolation", () => {
  // The JSDoc types require an alpha channel; alpha-less inputs are a
  // supported runtime shape (rgb() output), so cast at the call sites.
  const colorsLoose = colors as unknown as (
    a: Record<string, number>,
    b: Record<string, number>,
    v: number,
  ) => string;

  test("serializes rgba() with interpolated channels", () => {
    expect(colorsLoose({ r: 255, g: 10, b: 0, a: 1 }, { r: 0, g: 128, b: 255, a: 0.25 }, 0.5)).toBe(
      "rgba(127,69,127,0.62)",
    );
  });

  test("serializes rgb() when no alpha channel is present", () => {
    expect(colorsLoose({ r: 255, g: 10, b: 0 }, { r: 0, g: 128, b: 255 }, 0.5)).toBe(
      "rgb(127,69,127)",
    );
  });

  test("endpoints reproduce the input colors", () => {
    expect(colorsLoose({ r: 1, g: 2, b: 3 }, { r: 4, g: 5, b: 6 }, 0)).toBe("rgb(1,2,3)");
    expect(colorsLoose({ r: 1, g: 2, b: 3 }, { r: 4, g: 5, b: 6 }, 1)).toBe("rgb(4,5,6)");
  });
});

describe("coords interpolation", () => {
  test("interpolates each point", () => {
    // Source JSDoc types the point-count param as string; it is a number.
    const coordsTyped = coords as unknown as (
      a: number[][],
      b: number[][],
      l: number,
      v: number,
    ) => number[][];
    expect(
      coordsTyped(
        [
          [0, 0],
          [10, 20],
        ],
        [
          [100, 100],
          [110, 120],
        ],
        2,
        0.5,
      ),
    ).toEqual([
      [50, 50],
      [60, 70],
    ]);
  });
});

describe("units interpolation", () => {
  test("interpolates the numeric part and appends the unit", () => {
    const unitsTyped = units as unknown as (a: number, b: number, u: string, v: number) => string;
    expect(unitsTyped(10, 250, "px", 0)).toBe("10px");
    expect(unitsTyped(10, 250, "px", 0.5)).toBe("130px");
    expect(unitsTyped(10, 250, "px", 1)).toBe("250px");
  });
});

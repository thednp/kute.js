import { resolve } from "node:path";
import { defineConfig } from "vite-plus";
import { readFileSync } from "node:fs";

interface PkgJson {
  version: string;
  homepage: string;
  author: string;
  license: string;
}

const pkg = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8")) as PkgJson;

const year = new Date().getFullYear();
const banner = (name: string) =>
  `/*!\n * KUTE.js ${name} v${pkg.version} (${pkg.homepage})\n * Copyright 2015-${year} © ${pkg.author}\n * Licensed under MIT (https://github.com/thednp/kute.js/blob/master/LICENSE)\n */`;
const miniBanner = (name: string) =>
  `/*! KUTE.js ${name} v${pkg.version} | ${pkg.author} © ${year} | ${pkg.license}-License */`;

// ESM keeps runtime deps external (minifill is bundled, as before);
// IIFE browser bundles are self-contained.
const esmDeps = {
  neverBundle: ["@thednp/bezier-easing", "@thednp/shorty", "svg-path-commander"],
};
const umdDeps = {
  alwaysBundle: ["@thednp/bezier-easing", "@thednp/shorty", "svg-path-commander", "minifill"],
};

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  fmt: {
    // Markdown is excluded, matching the old `deno fmt` scope
    // (src/tests/examples) — docs are hand-maintained, not formatter-owned.
    ignorePatterns: [
      "dist/**",
      "coverage/**",
      "docs/**",
      "experiments/**",
      "demo/public/**",
      "bench/fixtures/**",
      "**/*.md",
    ],
  },
  lint: {
    jsPlugins: [{ name: "vite-plus", specifier: "vite-plus/oxlint-plugin" }],
    rules: { "vite-plus/prefer-vite-plus-imports": "error" },
    ignorePatterns: [
      "dist/**",
      "coverage/**",
      "docs/**",
      "experiments/**",
      // Legacy JS demo drivers + vendored public assets; demo/pages convert
      // to typed modules with the Phase 3 TS conversion, then un-ignore.
      "demo/public/**",
      "demo/pages/**",
      "bench/fixtures/**",
      "**/dist/**",
      "**/node_modules/**",
    ],
    options: { typeAware: true, typeCheck: true },
  },
  test: {
    // Vitest v4 compatibility: preserve mock call history.
    // https://viteplus.dev/guide/vitest-v5#remove-unneeded-compatibility-settings
    clearMocks: false,
    environment: "happy-dom",
    include: ["test/**/*.test.ts"],
    coverage: {
      provider: "istanbul",
      reporter: ["html", "text", "lcov"],
      enabled: true,
      include: ["src/**/*.js"],
    },
  },
  // `vp pack` matrix (replaces rolldown.config.js + env-var scripts).
  // Hand-written types/ remain the public declarations during the JS era
  // (dts generation arrives with the Phase 3 TypeScript conversion), so
  // every entry sets dts: false (hand-written types/ stay authoritative).
  pack: [
    // standard — dist/kute.js (IIFE)
    {
      format: "iife",
      globalName: "KUTE",
      entry: resolve(__dirname, "src/index.js"),
      outDir: "dist",
      dts: false,
      outputOptions: { entryFileNames: "kute.js" },
      banner: banner("Standard"),
      target: "es2019",
      clean: true,
      deps: umdDeps,
    },
    // standard — dist/kute.min.js (IIFE, minified)
    {
      format: "iife",
      globalName: "KUTE",
      entry: resolve(__dirname, "src/index.js"),
      outDir: "dist",
      dts: false,
      outputOptions: { entryFileNames: "kute.min.js" },
      banner: miniBanner("Standard"),
      target: "es2019",
      minify: true,
      deps: umdDeps,
    },
    // standard — dist/kute.esm.js (ESM)
    {
      format: "esm",
      entry: resolve(__dirname, "src/index.js"),
      outDir: "dist",
      dts: false,
      outputOptions: { entryFileNames: "kute.esm.js" },
      banner: banner("Standard"),
      target: "esnext",
      deps: esmDeps,
    },
    // standard — dist/kute.esm.min.js (ESM, minified)
    {
      format: "esm",
      entry: resolve(__dirname, "src/index.js"),
      outDir: "dist",
      dts: false,
      outputOptions: { entryFileNames: "kute.esm.min.js" },
      banner: miniBanner("Standard"),
      target: "esnext",
      minify: true,
      deps: esmDeps,
    },
  ],
});

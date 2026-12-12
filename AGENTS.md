# kute.js

## Overview

`kute.js` (v2.2.6) is a standalone JavaScript animation engine: a Tween core
plus 18 components for CSS properties, SVG transform/draw/morph/cubics,
text, and attributes — each in a full version and a light `*Base` version
(no value processing, for custom bundles). Not every component ships in the
default build (`transformFunctions` is the bundled default); `base` and
`extra` flavors are produced by the rolldown environment builds.

- Published on GitHub: yes (has `.git`)
- Default branch: `master`
- Entry points (legacy fields, no `exports` map): `main: dist/kute.min.js`
  (UMD), `module: dist/kute.esm.js` (ESM), `types: types/index.d.ts`
- Bundles: standard/base/extra × UMD/ESM × minified, all tracked in `dist/`

## Project Map

- `src/index.js`, `src/index-base.js`, `src/index-extra.js`,
  `src/index-legacy.js`: entry points per bundle flavor.
- `src/animation/`: `Animation` core and development variant.
- `src/components/`: one file pair per component (`<name>.js` +
  `<name>Base.js`): backgroundPosition, borderRadius, boxModel,
  clipProperty, colorProperties, filterEffects, htmlAttributes,
  opacityProperty, scrollProperty, shadowProperties, svgCubicMorph,
  svgDraw, svgMorph, svgTransform, textProperties, textWrite,
  transformFunctions, transformLegacy, transformMatrix.
- `src/core/`: queue/render/add/remove and interpolation linking.
- `src/easing/`: easing registry; cubic-bezier via `@thednp/bezier-easing`.
- `src/interface/`: public `fromTo` / `allTo` / `to` entry points.
- `src/interpolation/`: per-value interpolators (numbers, colors, units,
  coords, transforms, perspective, rotate/scale/skew).
- `src/objects/`: component registries, the central `KEC` object, defaults,
  `connect`, onStart/onComplete plumbing.
- `src/process/`: `prepareObject`, start-value and style resolution.
- `src/tween/`: `Tween`, `TweenBase`, collections, and the extra bundle.
- `src/util/`: selector, color conversion, progress bar, misc helpers.
- `types/index.d.ts`: public type entry (re-exports the `src/` modules and
  `types/more/types.d.ts`; also `export as namespace KUTE`).
- `types/kute.d.ts`: hand-maintained ambient declarations mirroring each
  `src/` module (`declare module "kute.js/src/…"` blocks).
- `types/more/types.d.ts`: shared option/prop types (`tweenOptions`,
  `tweenProps`, easing options, curve specs).
- `rolldown.config.js`: multi-target bundle builds (flavor × format × min).
- `dist/`: tracked generated bundles — never edit by hand.
- `docs/`: demo site (one page per component, `docs/src/` bundles,
  `docs/assets/` demo copies and vendor files such as prism).
- `experiments/`: scratch space, not shipped.

## Commands

| Task                       | Command                                        |
| -------------------------- | ---------------------------------------------- |
| Install deps               | `vp install`                                   |
| Format + lint + type check | `vp check`                                     |
| Auto-fix checks            | `vp check --fix`                               |
| Build all bundles          | `pnpm build` (rolldown: `dist/` + `docs/src/`) |
| Build declarations         | `pnpm build:ts` (`tsc -d`)                     |
| Format (legacy)            | `pnpm format` (`deno fmt src docs/*html`)      |

There is **no test suite** (`pnpm test` is a placeholder that exits 1).
Validation is `vp check` plus a successful `pnpm build`, and manually
loading the demo pages in `docs/`.

## Conventions

- Source is plain JavaScript ES modules under `src/` with extensionless
  relative imports — keep that style.
- Public types are hand-maintained in `types/`. Any public API or component
  change must update `types/index.d.ts` (export list), `types/kute.d.ts`
  (ambient module block per `src/` file), and `types/more/types.d.ts`
  (shared types) in the same change.
- `dist/` is tracked build output: rebuild with `pnpm build` and commit the
  bundles (and `docs/src/` copies) together with source changes. Never
  hand-edit generated bundles or vendor copies (`docs/assets/js/prism.js`).
- Each component ships a full and a `*Base` variant; new components follow
  that pattern and get a demo page plus types blocks.
- Runtime dependencies: `@thednp/bezier-easing` (easing), `@thednp/shorty`
  (DOM utilities), `minifill`, and `svg-path-commander` (SVG). Reference
  their **public** package types/exports only — no deep `src/…` imports
  into sibling packages (see Known issues).
- Preserve the public API and bundle flavors (standard/base/extra,
  UMD/ESM/minified) unless a change is explicitly approved.

## Known issues

- `vp check` currently fails in `types/`: `types/kute.d.ts` deep-imports
  `svg-path-commander/src/…` (16 sites) and self-imports
  `import("kute.js/types")` (21 sites), and `types/more/types.d.ts` imports
  the old `cubic-bezier-easing` name and uses the `SVGPathCommander`
  namespace unimported. Installed `svg-path-commander@2.4.3` only exposes
  `.` and `./util`; its public types are `PathArray` / `CurveArray` /
  `CSegment` / `MSegment` and the default `SVGPathCommander` class statics.
  Fix direction: rewrite those references against the public APIs (and
  `@thednp/bezier-easing` for `CubicBezier`) — do not add tsconfig paths
  into sibling repos.
- `vite.config.ts` has no fmt/lint `ignorePatterns` yet, so generated files
  (`dist/**`, `docs/**` bundles and vendor copies) dominate lint output.
  Add ignores there (fleet pattern: `dist/**`, `docs/**`) instead of
  editing generated files.
- README dependency badges are stale (svg-path-commander / bezier-easing /
  typescript shield versions lag `package.json` ranges).

## Publish Check

- [ ] `vp check` passes (after the Known issues above are addressed).
- [ ] `pnpm build` refreshed every bundle in `dist/` and `docs/src/`;
      bundles committed together with the source change.
- [ ] `types/` declarations match the public API change.
- [ ] Version bumped in `package.json`; release notes updated.
- [ ] README/demo docs reflect API or component changes; dependency
      badges match `package.json` ranges.
- [ ] Demo pages load animations (spot-check `docs/index.html` and one
      component page) before tagging.

<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

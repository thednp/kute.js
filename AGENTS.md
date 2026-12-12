# kute.js

## Overview

`kute.js` (v2.2.6) is a standalone JavaScript animation engine: a Tween core
plus 18 components for CSS properties, SVG transform/draw/morph/cubics,
text, and attributes — each in a full version and a light `*Base` version
(no value processing, for custom bundles). Not every component ships in the
default build (`transformFunctions` is the bundled default); `base` and
`extra` flavors are produced by the `vp pack` matrix in `vite.config.ts`.

- Published on GitHub: yes (has `.git`)
- Default branch: `master`
- Entry points (legacy fields, no `exports` map): `main`/`module`:
  `dist/kute.esm.js` (ESM); `dist/kute.min.js` is the IIFE browser bundle
  (global `KUTE`) for direct `<script>` use; `types: types/index.d.ts`
- Bundles: standard/base/extra × IIFE/ESM × minified, all tracked in `dist/`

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
- `vite.config.ts`: `vp pack` matrix for every bundle (flavor × format ×
  min, same output filenames as the retired rolldown builds), plus
  fmt/lint configuration.
- `dist/`: tracked generated bundles — never edit by hand.
- `demo/`: Vite demo app source (one HTML entry per component page,
  `demo/pages/` legacy JS drivers, `demo/public/` static assets).
- `docs/`: generated demo site (`vp build demo` output, committed for
  GitHub Pages) — never edit by hand.
- `wiki/`: local documentation imported from the former GitHub wiki
  (`wiki/README.md` is the index with a per-page status table). Update
  pages here with API changes; the GitHub wiki is retired.
- `experiments/`: scratch space, not shipped.

## Commands

| Task                       | Command                                        |
| -------------------------- | ---------------------------------------------- |
| Install deps               | `vp install`                                   |
| Format + lint + type check | `vp check`                                     |
| Auto-fix checks            | `vp check --fix`                               |
| Test (happy-dom)           | `vp test`                                     |
| Build all bundles          | `vp pack` (via `pnpm build`: `dist/`)           |
| Dev demo                   | `vp dev demo`                                     |
| Build demo site            | `vp build demo` (emits `docs/`)                   |
| Benchmark hot paths        | `vpx bench/interpolation.mjs`                  |

The spec suite lives in `test/` (happy-dom via `vp test`, deterministic
fake-clock helper in `test/helpers/clock.ts`; dist smoke tests require
`vp pack` first). Validation is `vp check` + `vp test` plus a successful
`pnpm build`, and manually
loading the demo app (`vp dev demo` or the built `docs/`).

## Conventions

- Source is plain JavaScript ES modules under `src/` with extensionless
  relative imports — keep that style.
- Public types are hand-maintained in `types/`. Any public API or component
  change must update `types/index.d.ts` (export list), `types/kute.d.ts`
  (ambient module block per `src/` file), and `types/more/types.d.ts`
  (shared types) in the same change.
- `dist/` is tracked build output: rebuild with `pnpm build` and commit the
  bundles together with source changes. Never hand-edit generated
  bundles or the vendor copies in `demo/public/` (e.g. prism.js).
- Each component ships a full and a `*Base` variant; new components follow
  that pattern and get a demo page plus types blocks.
- Runtime dependencies: `@thednp/bezier-easing` (easing), `@thednp/shorty`
  (DOM utilities), `minifill`, and `svg-path-commander` (SVG). Reference
  their **public** package types/exports only — no deep `src/…` imports
  into sibling packages (see Known issues).
- Preserve the public API and bundle flavors (standard/base/extra,
  IIFE/ESM/minified) unless a change is explicitly approved.

## Known issues

Resolved by the 3.0 Phase 0 foundation (`experiments/PLAN-3.0.md`):

- `types/` now references only public APIs: `svg-path-commander` root types
  (`PathArray` / `CurveArray` / `CSegment` / `MSegment`) and class statics
  for the former deep imports, `@thednp/bezier-easing` for `CubicBezier`,
  and relative `./more/types` for the former `kute.js/types` self-imports.
  Phantom re-exports (`clonePath`, `segmentCubicFactory`) were dropped.
  Do not reintroduce deep `src/…` imports into sibling packages or tsconfig
  paths pointing at them.
- `vite.config.ts` fmt/lint ignore generated trees (`dist/**`, `docs/**`,
  `experiments/**`); do not hand-edit generated bundles to appease lint.
- `vp check` is clean (0 errors, 0 warnings) as of Phase 0. Remaining
  silenced warnings are deliberate: `progressBar` dual-`this` dispatch
  (`typescript/unbound-method`, documented in the class JSDoc) and
  diagnostic-message coercions (`typescript/no-base-to-string`).

## Publish Check

- [ ] `vp check` passes (after the Known issues above are addressed).
- [ ] `pnpm build` refreshed every bundle in `dist/`, and `vp build demo`
      regenerated `docs/`;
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

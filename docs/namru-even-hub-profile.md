# Namru Even Hub Profile

This fork keeps the useful upstream `even-toolkit` surface area while aligning generated apps with the local Even Hub workflow used under `/Users/zem/Documents/Even Hub project`.

## Defaults

- Apps are generated under `apps/<slug>` unless `--standalone` is passed.
- Package IDs default to `dev.namru.<slug-without-hyphens>`.
- Display names must be 1-20 characters and must not contain `Even`.
- `app.json` is generated with `permissions: []` and `min_sdk_version: "0.0.10"`.
- Generated apps pin `@evenrealities/even_hub_sdk` to `0.0.10`.
- Generated apps do not depend on `@jappyjan/even-better-sdk`.
- CLI and simulator versions are pinned to:
  - `@evenrealities/evenhub-cli@0.1.13`
  - `@evenrealities/evenhub-simulator@0.7.3`
- Simulator automation uses port `9898`.

## Create An App

```bash
npx even-toolkit daily-brief "Daily Brief" 5174
npm install --prefix apps/daily-brief
npm run --prefix apps/daily-brief qa
npm run --prefix apps/daily-brief pack:check
```

Use `--template minimal` for a small single-screen app:

```bash
npx even-toolkit pulse "Pulse" 5175 --template minimal
```

Use `--standalone` only when intentionally creating a repo-local app outside the `apps/<slug>` layout.

## Recommended Toolkit Pieces

- `even-toolkit/web` for companion UI surfaces.
- `even-toolkit/useGlasses` for bridge setup, event mapping, render queueing, and shutdown behavior.
- `even-toolkit/glass-screen-router` to keep each glasses screen self-contained.
- `even-toolkit/glass-display-builders` and `even-toolkit/glass-nav` for list windows and highlight movement.
- `even-toolkit/splash`, `even-toolkit/png-utils`, and image tile helpers for bitmap-first glasses screens.
- `even-toolkit/storage` for bridge-backed persistence when browser `localStorage` is not enough.
- `even-toolkit/stt` when an app needs voice input.

## What Is Deliberately Ours

- The scaffolder favors `apps/<slug>` over arbitrary root-level projects.
- The generated scripts match the local build, simulator, QA, and packaging loop.
- App review constraints are enforced at creation time.
- Generated apps are self-contained packages. They depend on this toolkit as a package, not on a shared workspace package.

## Migration From Work Pulse

`apps/work-pulse` is intentionally a plain SDK starter. For more complex apps, use this profile instead of growing that file indefinitely:

1. Generate a new app with the `complex` template.
2. Move app state into a context under `src/contexts`.
3. Keep companion UI routes under `src/screens`.
4. Keep glasses display and action logic under `src/glass/screens`.
5. Validate with `npm run qa` and `npm run pack:check`.

Use `work-pulse` as the low-level SDK reference and this fork as the complex-app foundation.

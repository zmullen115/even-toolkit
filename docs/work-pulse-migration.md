# Work Pulse Migration Notes

`Work Pulse` is a first-pass template that proves the raw Even Hub SDK path. It should stay useful as a minimal reference, but larger apps should start from the Namru profile in this fork.

## Keep From Work Pulse

- SDK `0.0.10` event handling rules.
- One event-capture container per glasses page.
- Coalesced `CLICK_EVENT` handling for omitted zero values.
- Root double-tap shutdown through `shutDownPageContainer(1)`.
- Lifecycle handling for system exit, abnormal exit, foreground exit, and foreground enter.
- Short first-render text.

## Move Into Toolkit-Backed Apps

- Companion UI should use `even-toolkit/web` components.
- Glasses screens should live in `src/glass/screens`.
- Screen display and action handling should be co-located through `GlassScreen`.
- Shared app state should live in a local context or store.
- Build, headless smoke, simulator, and packaging scripts should stay in the app package.

## Migration Steps

```bash
npx even-toolkit next-app "Next App" 5174
npm install --prefix apps/next-app
npm run --prefix apps/next-app qa
npm run --prefix apps/next-app pack:check
```

Then port only the app-specific state and copy from `work-pulse`. Avoid copying its single-file architecture into complex apps.

# Gotchas & Environment

## Env contract
| VAR_NAME | Required? | Purpose | Source file |
|---|---|---|---|
| `DISABLE_HMR` | optional | `"true"` disables Vite HMR and file watching (CPU-saving during agent edits) | `vite.config.ts:52,54` |

- No `.env.example` and no API keys. README: "No backend and no API keys are required."
- No other `process.env` / `import.meta.env` references exist in `src/` or config.
- `.env*` is gitignored; never commit secrets.

## Gotchas / coupling
1. **Client-only.** There is no server, DB or auth despite the app's size. Do not add API routes or a backend.
2. **URL contract is a 6-field cycle.** Changing state means updating all of: `UrlExplorerState` + `DEFAULT_URL_STATE` + `parseUrlState` + `serializeUrlState` (`src/engine/urlState.ts`), `ExplorerState` + `createInitialState` + `restore` + URL-sync deps (`src/hooks/useExplorerState.ts`), and the URL tests in `src/engine/engines.test.ts`. Missing one breaks deep links or Back/Forward.
3. **Adding a Thinai ripples widely.** Update `ThinaiId` (`data/types.ts`), `TOLKAPPIYAM_MATRIX` + `THINAI_ORDER` (`data/tolkappiyamMatrix.ts`), `THINAI_CENTERS` (`data/corpus.ts`), `BIOME_COLORS` (`components/three/terrainBuilder.ts`), canonical linter mappings, dock options, and tests.
4. **Adding a poem.** Append to `FLAGSHIP_POEMS` (`data/corpus.ts`). Every referenced id must resolve: `poetId`, `patronId`, `attestedPlaces`, `karupporul.*`, `ullurai.literalElements`, `iraicchi.elements`. `resonatesWith` targets outside the corpus are silently filtered (not an error). Keep `npm test` (linter) at 0 errors.
5. **Graph layout is deterministic.** Positions come from `seededOffset()` + `THINAI_CENTERS` in `data/corpus.ts`. Do not introduce randomness; nodes must not jump between reloads.
6. **Drawer width coupling.** `src/index.css` defines `--drawer-left-width: 28rem` / `--drawer-right-width: 32rem`; these must match `Drawer` panel widths (`md:max-w-md` / `md:max-w-lg`) and `BottomDock` offsets (`md:left-[var(--drawer-left-width)]`, `md:right-[var(--drawer-right-width)]`).
7. **Lazy 3D + ref.** `App` lazy-loads `Viewport3D`; the component is `memo(forwardRef(...))`. Do not wrap it in an HOC that drops refs, and keep the `Suspense` fallback.
8. **One WebGL2 context.** Never create a second renderer. Mode switches dispose the inactive bundle; unmount disposes all geometries/materials/textures. Software-GL detection intentionally disables shadows/AA and lowers pixel ratio.
9. **`src/assets` copy plugin is a no-op today** (the directory does not exist). Keep the plugin in `vite.config.ts`; it exists for generated assets.
10. **Fonts need network.** `index.html` loads Google Fonts; offline falls back to local stacks, so don't depend on exact font metrics.
11. **Port 3000 is hardcoded** in the `dev` script (`vite --port=3000 --host=0.0.0.0`). Free the port or edit the script.
12. **Tailwind v4 tokens.** Semantic colors live in `@theme` in `src/index.css`. Arbitrary `[#hex]` classes bypass theming; prefer `bg-surface`, `text-ink`, `border-line`, `bg-accent`, etc.
13. **Test coverage is engine-only.** `node:test` (no jsdom/RTL); UI and 3D changes are not covered. Always run `npm test` and `npm run lint` after edits.
14. **TS config.** `tsconfig.json` sets `types: ["vite/client"]`; Node globals are not ambient. Import from `node:*` modules explicitly.
15. **Build warning is expected.** The `three` chunk exceeds 500 kB after minification; chunks are split via `manualChunks` in `vite.config.ts`.
16. **WebGL2 required for 3D.** Without it, the app shows a fallback pointing to the Archive Table view.
17. **Audio needs a gesture.** Muted by default; `PanSoundscapeEngine` clamps volume to `0.01–0.8`; the drawer slider spans the same range.
18. **Don't edit `dist/`.** It is build output; `npm run clean` removes it.

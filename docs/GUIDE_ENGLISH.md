# Ainthinai — English Guide

A friendly, practical guide to the **Ainthinai** app and codebase.

> **Ainthinai (ஐந்திணை)** = the five classical Tamil landscape-emotions: **Kuriñci, Mullai, Marutam, Neytal, Pālai**. The app turns Sangam poetry and its geography into something you can explore in 3D.

---

## 1. Welcome & Big Picture

### What is this project?
A **browser-only React app** that explores classical Tamil Sangam poetry through:

- a **3D map** of Ancient Tamilakam with verified historical sites and era-aware coastlines,
- a **3D knowledge graph** linking poems, landscapes, places, motifs, poets and patrons,
- an accessible **Archive Table**, a **Poetic Linter**, **bilingual search**, and a **Paṇ soundscape**.

**The problem it solves:** Sangam poetry is deeply cross-linked (five landscapes, poetic rules, contested geography, allegorical meanings). Plain text makes those links hard to see. This app makes them visible and clickable.

There is **no backend, database, or API key**. Every poem, coordinate and 3D shape is generated in the browser from TypeScript files in `src/data/`.

### Who is this for?
| Audience | What they can do |
|---|---|
| **End-users** (students, teachers, Tamil-literature lovers, historians) | Explore poems on a map, follow graph connections, read folios, run the linter, search Tamil text, listen to Just-Intonation scales |
| **Developers** (React/TypeScript devs, digital-humanities researchers) | Add poems/places/motifs, extend the linter, change the 3D terrain, restyle the UI, write tests |

### How everything connects
```mermaid
graph TD
  U[User] --> UI[React UI<br/>App.tsx + components]
  UI --> S[Explorer state + URL<br/>useExplorerState]
  S --> V[3D Map / 3D Graph<br/>Viewport3D]
  S --> T[Archive Table]
  UI --> L[Poetic Linter]
  UI --> Q[Bilingual Search]
  UI --> A[Pan Soundscape]
  V --> D[(Static corpus data<br/>src/data)]
  T --> D
  L --> D
  Q --> D
  A --> M[Thinai scale matrix]
```

---

## 2. End-User Guide

Open the app by running it locally (see section 3) or visiting a hosted build. The top bar has four tools: **Search**, **Poetic Linter**, **Analytics**, **Soundscape**.

### 2.1 3D Map
**What:** A relief model of Ancient Tamilakam showing 12 verified places (ports, capitals, forts, peaks), major rivers, and polity spheres.

**How:**
1. Click **3D Map** in the bottom dock.
2. Drag to orbit; scroll or use **+ / −** to zoom.
3. Switch **Early Sangam** vs **Modern Coast** to compare shorelines.
4. Click a landmark (or its label) to open its folio.

**Example:** At **Korkai**, Early Sangam mode moves the sea ~west toward the excavated port; at **Pūmpukār**, the ancient shelf extends east offshore. Modern mode shows today's coast.

**Tips:** Only key sites show labels. Use the Archive Table if you need every site. Coastlines are scholarly models, not survey data.

### 2.2 3D Graph
**What:** A network of poems, Thinai hubs, places, motifs, poets and patrons.

**How:**
1. Choose **3D Graph** in the dock.
2. Pick a **lens**: Literal, Uḷḷuṟai, Iṟaicchi or Resonance.
3. Click any node to open its folio.
4. Use **Analytics → shortest path → Show in 3D Graph** to highlight a route.

**Example:** Literal shows `BELONGS_TO_THINAI`, `COMPOSED_BY`, `ATTESTED_AT`; Uḷḷuṟai shows implied-meaning links.

**Tips:** Edge colours change with the lens; node shapes (triangle, diamond, square, circle, hexagon, crest) encode type without relying on colour.

### 2.3 Archive Table
**What:** A keyboard- and screen-reader-friendly catalog of all 18 flagship poems and 12 gazetteer sites.

**How:** Choose **Archive Table** → tab **Poems** or **LPF Gazetteer** → filter Akam/Puram or Thinai → type in the filter box.

**Example:** Search `kapilar` or `குறுந்தொகை` to narrow rows; click a title to open its folio.

**Tips:** This is the fallback when WebGL is unavailable.

### 2.4 Poetic Linter
**What:** Checks poems against Tolkāppiyam-inspired rules and provenance gates.

**How:**
1. Open **Poetic Linter** in the top bar.
2. Read the corpus summary (Verified / Errors / Warnings / Mayakkam notes).
3. Pick a **base poem** and toggle a mutation (e.g. "Place Deity inside Uḷḷuṟai").
4. Read the live diagnostics at the bottom.

**Example:** Toggling *Merge two physical lands* produces `NILAM_MAYAKKAM_FORBIDDEN`; declaring a Nambi override converts a Uripporuḷ error into an informational note.

**Tips:** The sandbox mutates a copy only; your corpus is never changed.

### 2.5 Bilingual Search
**What:** Tamil-safe search across poems, places, motifs, poets and patrons.

**How:** Open **Search** → type Tamil script, transliteration (`kurinci`), or a place (`korkai`) → optionally filter by type → click a result.

**Example:** `kuṟiñci` and `kurinci` both match because diacritics are folded. `நிலத்தினும்` matches Kuruntokai 3.

**Tips:** If nothing matches, drop diacritics and try a shorter word.

### 2.6 Paṇ Soundscape
**What:** Procedurally synthesized Just-Intonation drone and plucks for each Thinai (no audio files).

**How:** Open **Soundscape** → **Start Soundscape** → choose a Paṇ → adjust volume → toggle **Sa–Pa Drone** / **Modal Yāḻ Plucks** → click a swara to pluck it.

**Example:** Kuriñci uses `S R2 G3 M1 P D2 N3`; Mullai is pentatonic (`S R2 G3 P D2`).

**Tips:** Audio starts only after a click (browser rule) and is muted by default. Check the tab's sound permission if nothing plays.

### 2.7 Entity Folio
**What:** The right-side detail panel for a poem, place, motif, poet, patron or Thinai.

**How:** Click any node/label/row. For poems you get the Tamil verse, transliteration, English rendering, Tuṟai, poetic structure, Uḷḷuṟai/Iṟaicchi, provenance and linter status.

**Tips:** Folio links (poet, place, motif) are clickable and keep you in the same exploration flow.

### 2.8 Bottom Dock
Controls the view (**3D Map / 3D Graph / Archive Table**), era or lens, **Sirupoḻutu** time of day, camera pan/zoom, **Prev/Next poem**, reset, and collapse (`H`).

### 2.9 Deep links & keyboard
Every view change updates the URL (`view, node, era, lens, time, panel`). Copy the URL to share; the browser **Back** button walks your trail. Keyboard: **H** toggles the dock, **Escape** closes a panel or clears the selection.

---

## 3. Developer Guide

### Prerequisites
| Tool | Why |
|---|---|
| **Node.js 20+** | Runs Vite, TypeScript and the tests |
| **Bun** (optional) | Faster installs; `bun.lock` is committed |
| A **WebGL2** browser | The 3D views; the Archive Table works without it |

### Zero-to-running
```bash
# 1. get the code
git clone <your-repo-url> ainthinai
cd ainthinai

# 2. install dependencies
bun install          # or: npm install

# 3. start the dev server
npm run dev          # http://localhost:3000
```
Useful commands:
```bash
npm run build        # production build -> dist/
npm run preview      # serve the build
npm test             # engine unit tests (node:test)
npm run lint         # type-check (tsc --noEmit)
npm run clean        # remove dist/
```

### Environment variables
| Variable | Required? | What it controls | Safe example |
|---|---|---|---|
| `DISABLE_HMR` | No | When `"true"`, disables Vite hot reload and file watching (useful during heavy agent edits) | `"false"` |

There are **no API keys**. `.env*` files are gitignored.

### Folder tour: where to change what
| You want to… | Look here |
|---|---|
| Change the app shell/layout/shortcuts | `src/App.tsx` |
| Change navigation state or URL behaviour | `src/hooks/useExplorerState.ts`, `src/engine/urlState.ts` |
| Add/edit poems, poets, patrons, motifs | `src/data/corpus.ts` |
| Add/edit historical places | `src/data/gazetteer.ts` |
| Change Thinai rules, seasons, scales, colours | `src/data/tolkappiyamMatrix.ts` |
| Change domain types | `src/data/types.ts` |
| Change linter rules | `src/engine/poeticLinter.ts` |
| Change search behaviour | `src/engine/bilingualSearch.ts` |
| Change graph algorithms | `src/engine/graphAnalytics.ts` |
| Change coastlines/elevation/rivers | `src/engine/terrainMath.ts` |
| Change 3D terrain or graph visuals | `src/components/three/` |
| Change a panel or table | `src/components/*Drawer.tsx`, `ArchiveTableView.tsx` |
| Change shared UI primitives | `src/components/ui/` |
| Change colours/spacing/tokens | `src/index.css` (`@theme`) |
| Add a test | `src/engine/engines.test.ts` |

---

## 4. Deep Dive: Features (Theory + Practice)

### A. 3D Terrain & Geomorphology
**Theory:** The terrain is a grid of vertices. For each latitude/longitude, `terrainMath.ts` decides: is this land or sea? How high? Which Thinai biome? Coastlines are piecewise lines with Gaussian “era corrections”, so Early Sangam mode can move the sea at Korkai and expose the Pūmpukār shelf without moving the site markers. It is procedural because shipping a real DEM would be large and license-sensitive.

**Practice:**
- `src/engine/terrainMath.ts` → `getWestCoastLng`, `getEastCoastLng`, `sampleTerrainElevation`, `classifyTerrainBiome`, `latLngToWorld`.
- `src/components/three/terrainBuilder.ts` → `buildTamilakamTerrainScene(initialEra, maxAnisotropy)` builds the mesh, ocean, rivers, polity discs and landmarks; `updateEra(era)` recomputes every vertex.

**Extend (move a coastline):** edit the `era === 'early-sangam'` block in `getEastCoastLng`:
```ts
// src/engine/terrainMath.ts
const korkaiBay = Math.exp(-Math.pow((lat - 8.6333) / 0.24, 2));
lng -= 0.085 * korkaiBay; // stronger value = more westward early coast
```
Run `npm test` (the geomorphology test asserts Korkai shifts west and Pūmpukār east).

### B. Knowledge Graph & Analytics
**Theory:** At startup, `buildKnowledgeGraph()` turns static catalogs into nodes and typed edges. Positions are deterministic (a seeded hash offset around five Thinai centres), so the graph looks the same every reload. Analytics then treats it as an undirected graph for BFS shortest paths and degree rankings.

**Practice:**
- `src/data/corpus.ts` → `buildKnowledgeGraph()`, `KNOWLEDGE_GRAPH`, `nodeMap`.
- `src/engine/graphAnalytics.ts` → `findShortestPath`, `computeAnthologyProfiles`, `getTopCentralityHubs`.
- `src/components/three/graphBuilder.ts` → instanced glyph meshes + one edge buffer; `updateLens()` recolours in place.

**Extend (add an edge type):**
1. Add it to `GraphEdgeType` in `src/data/types.ts`.
2. Emit it in `buildKnowledgeGraph()` with a unique `id`, `source`, `target`, `weight`.
3. Teach the lens filter in `graphBuilder.ts:edgeMatchesLens`.

### C. Explorer State & Deep Links
**Theory:** One reducer owns navigation state instead of a dozen `useState`s. A `useEffect` mirrors it into the URL; the first sync normalizes a deep link with `replaceState`, later changes use `pushState`, and `popstate` dispatches `restore`. This is why shared links and the Back button behave correctly.

**Practice:**
- `src/hooks/useExplorerState.ts` → `ExplorerState`, `ExplorerActions`, `reducer`, `useExplorerState`.
- `src/engine/urlState.ts` → `parseUrlState`, `serializeUrlState`, `DEFAULT_URL_STATE`.

**Example:** `?view=graph&node=kuruntokai-003&lens=ullurai` opens the graph with that poem selected and the Uḷḷuṟai lens.

**Extend (add a URL field):** update `UrlExplorerState`, `DEFAULT_URL_STATE`, `parseUrlState`, `serializeUrlState`, then the initial state, `restore` case and effect dependencies in `useExplorerState`, plus the URL test.

### D. Poetic Linter
**Theory:** A rule engine reads each `PoemRecord` and pushes diagnostics. Two families: **classical grammar** (Tolkāppiyam-inspired) and **provenance** (open licence, real ids). It separates `error` (must fix), `warning` (probably unintended), and `info` (documented exception).

**Practice:**
- `src/engine/poeticLinter.ts` → `lintPoem(poem)`, `lintCorpus(poems)`.
- Canonical data: `src/data/tolkappiyamMatrix.ts`.

**Sample output:**
```ts
{ poemId: 'kuruntokai-003', ruleId: 'ULLURAI_DEITY_FORBIDDEN',
  citation: 'Tolkāppiyam Akattiṇaiyiyal 50', severity: 'error',
  message: 'Deity "Cēyōṉ / Murukaṉ" is strictly forbidden inside Uḷḷuṟai Uvamam…' }
```

**Extend (new rule):** inside `lintPoem`, before `return diagnostics`:
```ts
if (poem.moolam.length === 0) {
  diagnostics.push({
    poemId: poem.id, ruleId: 'EMPTY_MOOLAM',
    citation: 'Corpus Governance Gate', severity: 'error',
    message: 'Poem has no Tamil source lines.',
  });
}
```
Then add a test in `src/engine/engines.test.ts` and run `npm test`.

### E. Bilingual Search
**Theory:** Tamil needs a different tokenizer than English. The code uses `Intl.Segmenter('ta', {granularity:'word'})`, preserves Tamil vowel signs, and folds only Latin diacritics (`kuṟiñci → kurinci`). Scoring favours exact tokens, then prefixes, then substrings, with title and alias boosts.

**Practice:**
- `src/engine/bilingualSearch.ts` → `foldSearchTerm`, `tokenizeBilingual`, `buildSearchIndex`, `searchCorpus`.
- UI: `src/components/SearchDrawer.tsx`.

**Example:**
```ts
searchCorpus('korkai')[0].doc.id; // a place document for Korkai
foldSearchTerm('Uḷḷuṟai');        // 'ullurai'
```

**Extend (new filter):** add the type to `GraphNodeType`, index documents of that type, then add a tab to `FILTER_TABS` in `SearchDrawer.tsx`.

### F. Paṇ Soundscape
**Theory:** No audio files. The Web Audio API creates oscillators for a drone (Sa–Pa style ratios) and scheduled plucks. Frequencies come from rational Just-Intonation ratios relative to Sa = 261.6 Hz, stored per Thinai. This avoids iOS codec problems and keeps the bundle small.

**Practice:**
- `src/engine/panAudio.ts` → `PanSoundscapeEngine` (`start/stop/setThinai/setVolume/setLayers/pluckSwara/dispose`).
- `src/data/tolkappiyamMatrix.ts` → each Thinai's `pan` object.
- UI: `src/components/AudioDrawer.tsx`.

**Example:** `getJustIntonationFrequencies('kurinji')[4]` → `392.4` Hz (Pa = 3/2 × 261.6).

**Extend (retune a scale):** change `ratios` in the Thinai's `pan`; `frequenciesHz` is derived automatically. Update the audio test if you change an asserted value.

### G. Interface Layer (Table, Drawers, Primitives)
**Theory:** The UI is composed from one modal primitive (`Drawer`) plus small controls (`SegmentedControl`, `IconButton`, `Select`, `EmptyState`, `EntityLinkList`). Keeping one drawer implementation gives every panel the same focus trap, scrim, scroll lock and mobile bottom-sheet behaviour.

**Practice:**
- `src/components/ui/Drawer.tsx` → accessible modal.
- `src/components/ui/SegmentedControl.tsx` → every mutually-exclusive button group.
- `src/components/VerseDrawer.tsx` + `src/components/verse/PoemFolio.tsx` → entity detail.
- `src/components/ArchiveTableView.tsx` → 2D accessible catalog.
- `src/index.css` → design tokens in `@theme`.

**Extend (new themed colour):**
```css
@theme { --color-lagoon: #24637F; }
```
Then use `className="bg-lagoon text-on-accent"`.

---

## 5. Troubleshooting & FAQ

| Problem | Why | Fix |
|---|---|---|
| Port 3000 already in use | `dev` hardcodes the port | Stop the other process or edit the `dev` script |
| 3D area is blank / slow | No WebGL2, or a software renderer | Use the Archive Table; update the GPU driver; avoid heavy apps |
| No sound | Autoplay policy / muted default | Click **Start Soundscape**; check tab audio permission |
| `tsc` says `Cannot find type definition file for 'vite/client'` | Dependencies not installed | `bun install` or `npm install` |
| `npm test` fails after editing data | The linter caught a real rule or provenance violation | Read the `ruleId` in the failure; fix the poem record |
| Fonts look different offline | Google Fonts can't load | Connect once, or install Tamil fonts locally |
| Build warns `three` chunk > 500 kB | Three.js is large | Expected; it is split into its own cacheable chunk |
| URL change does nothing | You edited one part of the URL contract | Update parse, serialize, defaults, reducer and tests together |
| `DISABLE_HMR` change ignored | Vite read the env at startup | Restart `npm run dev` |

**Where to go next:** `AGENTS.md` for agent conventions, `docs/ai/*.md` for dense architecture notes, `README.md` for the human overview.

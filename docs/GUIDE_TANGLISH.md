# Ainthinai — Tanglish Guide

Friendly-a, practical-a ana guide. English technical terms-a appadiye vachirukken, so code and commands confuse aagadhu.

> **Ainthinai (ஐந்திணை)** = ஐந்து Sangam landscapes: **Kuriñci, Mullai, Marutam, Neytal, Pālai**.

---

## 1. Welcome & Big Picture

### Idhu enna project?
**Browser-la mattum odum React app.** Ancient Tamilakam-a 3D-la kaatti, Sangam poems-a explore panna help pannudhu:

- **3D Map** → verified historical places, rivers, Early Sangam vs Modern coastline.
- **3D Graph** → poems, Thinai, places, motifs, poets, patrons ellathayum link pannum network.
- **Archive Table**, **Poetic Linter**, **bilingual search**, **Paṇ soundscape**.

**Enna problem solve pannudhu?** Sangam poetry-la neraya connections irukku (five landscapes, poetic rules, geography, hidden meaning). Plain text-la adhu kanakku kastam. Indha app-la click panna link ellam theriyum.

**Backend illa, database illa, API key um illa.** Ellam browser-la, `src/data/` TypeScript files-la irundhu generate aagum.

### Yaarukku useful?
| Yaar | Enna panna mudiyum |
|---|---|
| **End-users** (students, teachers, Tamil literature lovers, historians) | Map-la poems paakalam, graph follow pannalam, folio padikkalam, linter run pannalam, Tamil-la search pannalam, scales kelkalam |
| **Developers** (React/TypeScript folks, digital-humanities researchers) | Poems/places/motifs add pannalam, linter rules extend pannalam, 3D terrain change pannalam, UI restyle pannalam, tests ezhudhalam |

### Ellam eppadi connect aagudhu?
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

App-a local-a run pannunga (section 3 paakkalam) illa hosted build open pannunga. Top bar-la **Search**, **Poetic Linter**, **Analytics**, **Soundscape** irukku.

### 2.1 3D Map
**Enna:** Ancient Tamilakam relief model. 12 verified places, rivers, polity spheres.

**Eppadi use panna:**
1. Bottom dock-la **3D Map** click pannunga.
2. Drag panna orbit aagum; scroll illa **+ / −** panna zoom aagum.
3. **Early Sangam** vs **Modern Coast** switch pannunga.
4. Landmark-a (illa label-a) click panna folio open aagum.

**Example:** **Korkai**-la Early Sangam mode-la sea west-a konjam move aagum; **Pūmpukār**-la ancient shelf east offshore-a extend aagum. Modern mode-la ippo irukkara coast.

**Tips:** Key sites-ku mattum label varum. Ella site-um venum na Archive Table use pannunga. Coastline ellam scholarly model, survey data illa.

### 2.2 3D Graph
**Enna:** Poems, Thinai hubs, places, motifs, poets, patrons network.

**Eppadi:**
1. Dock-la **3D Graph** select pannunga.
2. **Lens** choose pannunga: Literal, Uḷḷuṟai, Iṟaicchi, Resonance.
3. Node click panna folio varum.
4. **Analytics → shortest path → Show in 3D Graph** panna route highlight aagum.

**Example:** Literal-la `BELONGS_TO_THINAI`, `COMPOSED_BY`, `ATTESTED_AT` links. Uḷḷuṟai-la implied meaning links.

**Tips:** Lens change panna edge colour change aagum. Node shape (triangle, diamond, square, circle, hexagon, crest) type-a colour illama kaattum.

### 2.3 Archive Table
**Enna:** 18 flagship poems + 12 gazetteer sites-ku accessible catalog.

**Eppadi:** **Archive Table** → **Poems** or **LPF Gazetteer** tab → Akam/Puram illa Thinai filter → search box-la type.

**Example:** `kapilar` illa `குறுந்தொகை` type pannunga. Row click panna folio.

**Tips:** WebGL illa na indha view dhaan fallback.

### 2.4 Poetic Linter
**Enna:** Poems-a Tolkāppiyam-inspired rules + provenance gates check pannum.

**Eppadi:**
1. Top bar-la **Poetic Linter** open pannunga.
2. Summary paakunga (Verified / Errors / Warnings / Mayakkam notes).
3. **Base poem** select panni mutation toggle pannunga.
4. Bottom-la live diagnostics padikunga.

**Example:** *Merge two physical lands* toggle panna `NILAM_MAYAKKAM_FORBIDDEN` varum. Nambi override tick panna Uripporuḷ error info note-a maarum.

**Tips:** Sandbox oru copy-a mattum mutate pannum; original corpus safe.

### 2.5 Bilingual Search
**Enna:** Poems, places, motifs, poets, patrons-la Tamil-safe search.

**Eppadi:** **Search** → Tamil script, transliteration (`kurinci`), illa place (`korkai`) type → type filter → result click.

**Example:** `kuṟiñci` and `kurinci` rendum same result tharum, because diacritics fold aagum. `நிலத்தினும்` type panna Kuruntokai 3 varum.

**Tips:** Result illa na diacritics remove panni, chinna word try pannunga.

### 2.6 Paṇ Soundscape
**Enna:** Ovvoru Thinai-ku procedurally generated Just-Intonation drone + plucks. Audio file illa.

**Eppadi:** **Soundscape** → **Start Soundscape** → Paṇ choose → volume adjust → **Sa–Pa Drone** / **Modal Yāḻ Plucks** toggle → swara click panna pluck aagum.

**Example:** Kuriñci `S R2 G3 M1 P D2 N3`; Mullai pentatonic `S R2 G3 P D2`.

**Tips:** Click panna dhaan audio start aagum (browser rule). Default mute. Sound varala na tab audio permission check pannunga.

### 2.7 Entity Folio
**Enna:** Right side detail panel. Poem, place, motif, poet, patron, Thinai ellathukkum.

**Eppadi:** Node/label/row click pannunga. Poem-ku Tamil verse, transliteration, English translation, Tuṟai, poetic structure, Uḷḷuṟai/Iṟaicchi, provenance, linter status ellam varum.

**Tips:** Folio-la irukkara poet/place/motif links clickable. Exploration odum odum continue pannalam.

### 2.8 Bottom Dock
View switch (**3D Map / 3D Graph / Archive Table**), era/lens, **Sirupoḻutu** time, pan/zoom, **Prev/Next poem**, reset, collapse (`H`).

### 2.9 Deep links & keyboard
State change aana URL update aagum (`view, node, era, lens, time, panel`). URL copy panna share pannalam; browser **Back** button trail-a walk pannum. Keyboard: **H** = dock toggle, **Escape** = panel close / selection clear.

---

## 3. Developer Guide

### Prerequisites
| Tool | Why |
|---|---|
| **Node.js 20+** | Vite, TypeScript, tests run aaga |
| **Bun** (optional) | Fast install; `bun.lock` repo-la irukku |
| **WebGL2** browser | 3D views-ku; Archive Table-ku thevai illa |

### Zero-to-running
```bash
git clone <your-repo-url> ainthinai
cd ainthinai
bun install          # or: npm install
npm run dev          # http://localhost:3000
```
Useful commands:
```bash
npm run build
npm run preview
npm test
npm run lint
npm run clean
```

### Environment variables
| Variable | Required? | Enna control pannum | Safe example |
|---|---|---|---|
| `DISABLE_HMR` | Illa | `"true"` na Vite hot reload + file watching off (heavy agent edits-ku useful) | `"false"` |

**API key edhuvum thevai illa.** `.env*` files gitignored.

### Folder tour: enna change panna enge poru
| Neenga enna panna virumbureenga… | Inge paarunga |
|---|---|
| App shell/layout/shortcuts | `src/App.tsx` |
| Navigation state / URL | `src/hooks/useExplorerState.ts`, `src/engine/urlState.ts` |
| Poems/poets/patrons/motifs | `src/data/corpus.ts` |
| Places | `src/data/gazetteer.ts` |
| Thinai rules, seasons, scales, colours | `src/data/tolkappiyamMatrix.ts` |
| Domain types | `src/data/types.ts` |
| Linter rules | `src/engine/poeticLinter.ts` |
| Search | `src/engine/bilingualSearch.ts` |
| Graph algorithms | `src/engine/graphAnalytics.ts` |
| Coastline/elevation/rivers | `src/engine/terrainMath.ts` |
| 3D visuals | `src/components/three/` |
| Panels/table | `src/components/*Drawer.tsx`, `ArchiveTableView.tsx` |
| UI primitives | `src/components/ui/` |
| Colours/spacing tokens | `src/index.css` (`@theme`) |
| Tests | `src/engine/engines.test.ts` |

---

## 4. Deep Dive (Theory + Practice)

### A. 3D Terrain & Geomorphology
**Theory:** Terrain oru vertex grid. Ovvoru lat/lng-ku `terrainMath.ts` decide pannum: land-a sea-a? evlo height? enna Thinai biome? Coastline piecewise lines + Gaussian "era corrections". Adhanala Early Sangam mode-la Korkai-kku sea west-a move aagum, Pūmpukār shelf east-a expose aagum, aana site markers move aagadhu. Real DEM ship pannina bundle perusa aagum, license issue um varum; adhanala procedural.

**Practice:**
- `src/engine/terrainMath.ts` → `getWestCoastLng`, `getEastCoastLng`, `sampleTerrainElevation`, `classifyTerrainBiome`, `latLngToWorld`.
- `src/components/three/terrainBuilder.ts` → `buildTamilakamTerrainScene(initialEra, maxAnisotropy)`, `updateEra(era)`.

**Extend (coast move panna):** `getEastCoastLng`-la early-sangam block edit pannunga:
```ts
const korkaiBay = Math.exp(-Math.pow((lat - 8.6333) / 0.24, 2));
lng -= 0.085 * korkaiBay; // value increase panna early coast innum west
```
`npm test` run pannunga (Korkai west shift + Pūmpukār east shift assert pannirukku).

### B. Knowledge Graph & Analytics
**Theory:** Startup-la `buildKnowledgeGraph()` static catalogs-a nodes + typed edges-a maathum. Positions deterministic (seeded hash offset around five Thinai centres), so reload pannalum same graph. Analytics adha undirected graph-a treat panni BFS shortest path, degree hubs compute pannum.

**Practice:**
- `src/data/corpus.ts` → `buildKnowledgeGraph()`, `KNOWLEDGE_GRAPH`, `nodeMap`.
- `src/engine/graphAnalytics.ts` → `findShortestPath`, `computeAnthologyProfiles`, `getTopCentralityHubs`.
- `src/components/three/graphBuilder.ts` → instanced glyphs + one edge buffer, `updateLens()`.

**Extend (new edge type):**
1. `GraphEdgeType`-la add pannunga (`src/data/types.ts`).
2. `buildKnowledgeGraph()`-la unique `id`, `source`, `target`, `weight` oda emit pannunga.
3. `graphBuilder.ts:edgeMatchesLens`-la lens filter update pannunga.

### C. Explorer State & Deep Links
**Theory:** Pathu `useState` vendaam; one reducer owns navigation state. `useEffect` adha URL-ku mirror pannum. First sync `replaceState` (deep link normalize), next changes `pushState`, `popstate` na `restore`. Adhanala shared link + Back button correct-a work aagum.

**Practice:** `src/hooks/useExplorerState.ts` (`ExplorerState`, `ExplorerActions`, `reducer`), `src/engine/urlState.ts` (`parseUrlState`, `serializeUrlState`, `DEFAULT_URL_STATE`).

**Example:** `?view=graph&node=kuruntokai-003&lens=ullurai` → graph view, poem selected, Uḷḷuṟai lens.

**Extend (new URL field):** `UrlExplorerState`, `DEFAULT_URL_STATE`, parse, serialize, initial state, `restore`, effect deps, test ellathaiyum update pannunga.

### D. Poetic Linter
**Theory:** Rule engine each `PoemRecord` padichu diagnostics push pannum. Rendhu family: **classical grammar** (Tolkāppiyam-inspired) and **provenance** (open licence, real ids). `error` = fix pannanum, `warning` = probably unintended, `info` = documented exception.

**Practice:** `src/engine/poeticLinter.ts` → `lintPoem`, `lintCorpus`. Canonical data `src/data/tolkappiyamMatrix.ts`.

**Extend (new rule):** `lintPoem`-la `return diagnostics`-ku munnaadi:
```ts
if (poem.moolam.length === 0) {
  diagnostics.push({
    poemId: poem.id, ruleId: 'EMPTY_MOOLAM',
    citation: 'Corpus Governance Gate', severity: 'error',
    message: 'Poem has no Tamil source lines.',
  });
}
```
`src/engine/engines.test.ts`-la test add panni `npm test` run pannunga.

### E. Bilingual Search
**Theory:** Tamil-ku different tokenizer. `Intl.Segmenter('ta', {granularity:'word'})` use aagum, Tamil vowel signs preserve aagum, Latin diacritics mattum fold aagum (`kuṟiñci → kurinci`). Score: exact token > prefix > substring, title + alias boost.

**Practice:** `src/engine/bilingualSearch.ts` (`foldSearchTerm`, `tokenizeBilingual`, `buildSearchIndex`, `searchCorpus`), UI `src/components/SearchDrawer.tsx`.

**Example:**
```ts
searchCorpus('korkai')[0].doc.id;
foldSearchTerm('Uḷḷuṟai'); // 'ullurai'
```

**Extend (new filter):** `GraphNodeType`-la type add, index-la documents add, `SearchDrawer.tsx` `FILTER_TABS`-la tab add.

### F. Paṇ Soundscape
**Theory:** Audio file illa. Web Audio API oscillators-la drone + scheduled plucks. Frequency rational Just-Intonation ratios-la irundhu varum, Sa = 261.6 Hz. Ovvoru Thinai-ku scale `tolkappiyamMatrix.ts`-la. iOS codec problem avoid aagum, bundle small.

**Practice:** `src/engine/panAudio.ts` (`PanSoundscapeEngine`), `src/data/tolkappiyamMatrix.ts` (`pan`), UI `src/components/AudioDrawer.tsx`.

**Example:** `getJustIntonationFrequencies('kurinji')[4]` → `392.4` Hz (Pa = 3/2 × 261.6).

**Extend (scale retune):** Thinai `pan.ratios` change pannunga; `frequenciesHz` auto derive aagum. Asserted value change panna test update pannunga.

### G. Interface Layer (Table, Drawers, Primitives)
**Theory:** One modal primitive (`Drawer`) + small controls (`SegmentedControl`, `IconButton`, `Select`, `EmptyState`, `EntityLinkList`). Same drawer implementation na ellathukkum same focus trap, scrim, scroll lock, mobile bottom-sheet behaviour.

**Practice:** `src/components/ui/Drawer.tsx`, `SegmentedControl.tsx`, `VerseDrawer.tsx`, `verse/PoemFolio.tsx`, `ArchiveTableView.tsx`, `src/index.css`.

**Extend (new themed colour):**
```css
@theme { --color-lagoon: #24637F; }
```
Then `className="bg-lagoon text-on-accent"`.

---

## 5. Troubleshooting & FAQ

| Problem | Why | Fix |
|---|---|---|
| Port 3000 busy | `dev` script port hardcoded | Other process stop pannunga illa script edit pannunga |
| 3D blank / slow | WebGL2 illa, software renderer | Archive Table use pannunga; GPU driver update |
| Sound illa | Autoplay policy / default mute | **Start Soundscape** click; tab audio permission check |
| `Cannot find type definition file for 'vite/client'` | Dependencies install aagala | `bun install` / `npm install` |
| Data edit panna `npm test` fail | Linter real violation catch pannirukku | Failure `ruleId` paathu poem record fix pannunga |
| Offline font different | Google Fonts load aagala | Once connect pannunga / local Tamil font install |
| `three` chunk > 500 kB warning | Three.js big | Expected; separate cacheable chunk |
| URL change effect illa | URL contract-la oru part edit pannirukeenga | parse + serialize + defaults + reducer + tests ellam update |
| `DISABLE_HMR` change effect illa | Vite startup-la env padikkum | `npm run dev` restart |

**Next:** `AGENTS.md` (agent rules), `docs/ai/*.md` (dense architecture notes), `README.md` (human overview).

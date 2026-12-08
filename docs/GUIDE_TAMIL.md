# Ainthinai — தமிழ் வழிகாட்டி

Ainthinai app-ஐயும் codebase-ஐயும் புரிஞ்சுக்க ஒரு எளிய, நட்பான வழிகாட்டி.

> **Ainthinai (ஐந்திணை)** = ஐந்து Sangam நிலப்பகுதிகள்: **குறிஞ்சி, முல்லை, மருதம், நெய்தல், பாலை**.

---

## 1. வரவேற்பு & பெரிய படம்

### இந்த project என்ன?
**Browser-ல் மட்டும் இயங்கும் React app.** பழந்தமிழ் Sangam கவிதைகளை 3D-ல் explore பண்ண உதவுது:

- **3D Map** → Ancient Tamilakam relief, verified historical இடங்கள், ஆறுகள், Early Sangam vs Modern coastline.
- **3D Graph** → கவிதைகள், Thinai, இடங்கள், motifs, poets, patrons எல்லாத்தையும் இணைக்கும் network.
- **Archive Table**, **Poetic Linter**, **bilingual search**, **Paṇ soundscape**.

**என்ன பிரச்சினையை தீர்க்குது?** Sangam கவிதையில் நிறைய தொடர்புகள் இருக்கு (ஐந்து நிலங்கள், poetic rules, geography, hidden meaning). Plain text-ல் அதை புரிஞ்சுக்க கஷ்டம். இந்த app-ல் click பண்ணா link-கள் தெரியும்.

**Backend இல்லை, database இல்லை, API key இல்லை.** எல்லாம் browser-ல், `src/data/`-ல் உள்ள TypeScript files-ல் இருந்து உருவாகும்.

### யாருக்கு useful?
| யார் | என்ன செய்யலாம் |
|---|---|
| **End-users** (மாணவர்கள், ஆசிரியர்கள், தமிழ் இலக்கிய ஆர்வலர்கள், வரலாற்று ஆய்வாளர்கள்) | Map-ல் கவிதைகள் பார்க்கலாம், graph follow பண்ணலாம், folio படிக்கலாம், linter run பண்ணலாம், தமிழில் search பண்ணலாம், scales கேட்கலாம் |
| **Developers** (React/TypeScript developers, digital-humanities researchers) | கவிதைகள்/இடங்கள்/motifs சேர்க்கலாம், linter rules extend பண்ணலாம், 3D terrain மாற்றலாம், UI restyle பண்ணலாம், tests எழுதலாம் |

### எல்லாம் எப்படி இணைகிறது?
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

## 2. End-User வழிகாட்டி

App-ஐ locally run பண்ணுங்க (section 3), அல்லது hosted build-ஐ திறங்க. Top bar-ல் **Search**, **Poetic Linter**, **Analytics**, **Soundscape** இருக்கு.

### 2.1 3D Map
**என்ன:** Ancient Tamilakam relief model. 12 verified இடங்கள், ஆறுகள், polity spheres.

**எப்படி use பண்ணுவது:**
1. Bottom dock-ல் **3D Map** click பண்ணுங்க.
2. Drag பண்ணா சுற்றும்; scroll அல்லது **+ / −** பண்ணா zoom ஆகும்.
3. **Early Sangam** அல்லது **Modern Coast** switch பண்ணுங்க.
4. Landmark (அல்லது label) click பண்ணா அதன் folio திறக்கும்.

**உதாரணம்:** **Korkai**-ல் Early Sangam mode-ல் கடல் west-ஆ நகரும்; **Pūmpukār**-ல் ancient shelf east-ஆ offshore வரை நீளும். Modern mode-ல் இன்றைய coastline.

**குறிப்பு:** முக்கிய இடங்களுக்கு மட்டும் label வரும். எல்லா இடமும் வேண்டுமா? Archive Table use பண்ணுங்க. Coastline எல்லாம் scholarly model, survey data இல்லை.

### 2.2 3D Graph
**என்ன:** கவிதைகள், Thinai hubs, இடங்கள், motifs, poets, patrons network.

**எப்படி:**
1. Dock-ல் **3D Graph** தேர்வு செய்யுங்க.
2. **Lens** தேர்வு செய்யுங்க: Literal, Uḷḷuṟai, Iṟaicchi, Resonance.
3. Node click பண்ணா folio வரும்.
4. **Analytics → shortest path → Show in 3D Graph** பண்ணா route highlight ஆகும்.

**உதாரணம்:** Literal-ல் `BELONGS_TO_THINAI`, `COMPOSED_BY`, `ATTESTED_AT` links. Uḷḷuṟai-ல் implied meaning links.

**குறிப்பு:** Lens மாறினா edge colour மாறும். Node shape (triangle, diamond, square, circle, hexagon, crest) type-ஐ colour இல்லாமல் காட்டும்.

### 2.3 Archive Table
**என்ன:** 18 flagship கவிதைகள் + 12 gazetteer இடங்களுக்கான accessible catalog.

**எப்படி:** **Archive Table** → **Poems** அல்லது **LPF Gazetteer** tab → Akam/Puram அல்லது Thinai filter → search box-ல் type.

**உதாரணம்:** `kapilar` அல்லது `குறுந்தொகை` type பண்ணுங்க. Row click பண்ணா folio.

**குறிப்பு:** WebGL இல்லாதபோது இந்த view தான் fallback.

### 2.4 Poetic Linter
**என்ன:** கவிதைகளை Tolkāppiyam-inspired rules + provenance gates கொண்டு check பண்ணும்.

**எப்படி:**
1. Top bar-ல் **Poetic Linter** திறங்க.
2. Summary பாருங்க (Verified / Errors / Warnings / Mayakkam notes).
3. **Base poem** தேர்வு செய்து mutation toggle பண்ணுங்க.
4. கீழே live diagnostics படிங்க.

**உதாரணம்:** *Merge two physical lands* toggle பண்ணா `NILAM_MAYAKKAM_FORBIDDEN` வரும். Nambi override tick பண்ணா Uripporuḷ error, info note ஆகும்.

**குறிப்பு:** Sandbox ஒரு copy-ஐ மட்டும் மாற்றும்; original corpus safe.

### 2.5 Bilingual Search
**என்ன:** கவிதைகள், இடங்கள், motifs, poets, patrons-ல் Tamil-safe search.

**எப்படி:** **Search** → Tamil script, transliteration (`kurinci`), அல்லது இடம் (`korkai`) type → type filter → result click.

**உதாரணம்:** `kuṟiñci` and `kurinci` இரண்டும் ஒரே result தரும், ஏனென்றால் diacritics fold ஆகும். `நிலத்தினும்` type பண்ணா Kuruntokai 3 வரும்.

**குறிப்பு:** Result இல்லைனா diacritics நீக்கி, சிறிய word try பண்ணுங்க.

### 2.6 Paṇ Soundscape
**என்ன:** ஒவ்வொரு Thinai-க்கும் procedurally உருவாக்கிய Just-Intonation drone + plucks. Audio file இல்லை.

**எப்படி:** **Soundscape** → **Start Soundscape** → Paṇ தேர்வு → volume adjust → **Sa–Pa Drone** / **Modal Yāḻ Plucks** toggle → swara click பண்ணா pluck ஆகும்.

**உதாரணம்:** குறிஞ்சி `S R2 G3 M1 P D2 N3`; முல்லை pentatonic `S R2 G3 P D2`.

**குறிப்பு:** Click பண்ணினால் தான் audio தொடங்கும் (browser rule). Default mute. சத்தம் வரலைனா tab audio permission பாருங்க.

### 2.7 Entity Folio
**என்ன:** வலது பக்க detail panel. கவிதை, இடம், motif, poet, patron, Thinai எல்லாத்துக்கும்.

**எப்படி:** Node/label/row click பண்ணுங்க. கவிதைக்கு Tamil verse, transliteration, English translation, Tuṟai, poetic structure, Uḷḷuṟai/Iṟaicchi, provenance, linter status எல்லாம் வரும்.

**குறிப்பு:** Folio-ல் உள்ள poet/place/motif links clickable. Exploration தொடரலாம்.

### 2.8 Bottom Dock
View switch (**3D Map / 3D Graph / Archive Table**), era/lens, **Sirupoḻutu** time, pan/zoom, **Prev/Next poem**, reset, collapse (`H`).

### 2.9 Deep links & keyboard
State மாறினா URL update ஆகும் (`view, node, era, lens, time, panel`). URL copy பண்ணா share பண்ணலாம்; browser **Back** button trail-ஐ நடக்கும். Keyboard: **H** = dock toggle, **Escape** = panel close / selection clear.

---

## 3. Developer வழிகாட்டி

### Prerequisites
| Tool | ஏன் |
|---|---|
| **Node.js 20+** | Vite, TypeScript, tests run ஆக |
| **Bun** (optional) | வேகமான install; `bun.lock` repo-ல் இருக்கு |
| **WebGL2** browser | 3D views-க்கு; Archive Table-க்கு தேவை இல்லை |

### Zero-to-running
```bash
git clone <your-repo-url> ainthinai
cd ainthinai
bun install          # அல்லது: npm install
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
| Variable | Required? | என்ன control பண்ணும் | Safe example |
|---|---|---|---|
| `DISABLE_HMR` | இல்லை | `"true"` என்றால் Vite hot reload + file watching off (heavy agent edits-க்கு useful) | `"false"` |

**API key எதுவும் தேவை இல்லை.** `.env*` files gitignored.

### Folder tour: எதை மாற்றணும்னா எங்கே போகணும்
| நீங்கள் மாற்ற விரும்புவது… | இங்கே பாருங்க |
|---|---|
| App shell/layout/shortcuts | `src/App.tsx` |
| Navigation state / URL | `src/hooks/useExplorerState.ts`, `src/engine/urlState.ts` |
| கவிதைகள்/poets/patrons/motifs | `src/data/corpus.ts` |
| இடங்கள் | `src/data/gazetteer.ts` |
| Thinai rules, seasons, scales, colours | `src/data/tolkappiyamMatrix.ts` |
| Domain types | `src/data/types.ts` |
| Linter rules | `src/engine/poeticLinter.ts` |
| Search | `src/engine/bilingualSearch.ts` |
| Graph algorithms | `src/engine/graphAnalytics.ts` |
| Coastline/elevation/ஆறுகள் | `src/engine/terrainMath.ts` |
| 3D visuals | `src/components/three/` |
| Panels/table | `src/components/*Drawer.tsx`, `ArchiveTableView.tsx` |
| UI primitives | `src/components/ui/` |
| Colours/spacing tokens | `src/index.css` (`@theme`) |
| Tests | `src/engine/engines.test.ts` |

---

## 4. Deep Dive (Theory + Practice)

### A. 3D Terrain & Geomorphology
**Theory:** Terrain ஒரு vertex grid. ஒவ்வொரு lat/lng-க்கும் `terrainMath.ts` முடிவு செய்யும்: land-ஆ sea-ஆ? எவ்வளவு height? எந்த Thinai biome? Coastline piecewise lines + Gaussian "era corrections". அதனால் Early Sangam mode-ல் Korkai-க்கு கடல் west-ஆ நகரும், Pūmpukār shelf east-ஆ தெரியும், ஆனால் site markers நகராது. Real DEM ship பண்ணினா bundle பெரிசாகும், license issue-ம் வரும்; அதனால் procedural.

**Practice:**
- `src/engine/terrainMath.ts` → `getWestCoastLng`, `getEastCoastLng`, `sampleTerrainElevation`, `classifyTerrainBiome`, `latLngToWorld`.
- `src/components/three/terrainBuilder.ts` → `buildTamilakamTerrainScene(initialEra, maxAnisotropy)`, `updateEra(era)`.

**Extend (coast நகர்த்த):** `getEastCoastLng`-ல் early-sangam block edit பண்ணுங்க:
```ts
const korkaiBay = Math.exp(-Math.pow((lat - 8.6333) / 0.24, 2));
lng -= 0.085 * korkaiBay; // value அதிகரித்தா early coast இன்னும் west
```
`npm test` run பண்ணுங்க (Korkai west shift + Pūmpukār east shift assert இருக்கு).

### B. Knowledge Graph & Analytics
**Theory:** Startup-ல் `buildKnowledgeGraph()` static catalogs-ஐ nodes + typed edges ஆக மாற்றும். Positions deterministic (seeded hash offset around five Thinai centres), அதனால் reload பண்ணாலும் same graph. Analytics அதை undirected graph-ஆ treat பண்ணி BFS shortest path, degree hubs கணக்கிடும்.

**Practice:**
- `src/data/corpus.ts` → `buildKnowledgeGraph()`, `KNOWLEDGE_GRAPH`, `nodeMap`.
- `src/engine/graphAnalytics.ts` → `findShortestPath`, `computeAnthologyProfiles`, `getTopCentralityHubs`.
- `src/components/three/graphBuilder.ts` → instanced glyphs + one edge buffer, `updateLens()`.

**Extend (புதிய edge type):**
1. `GraphEdgeType`-ல் சேர்க்கவும் (`src/data/types.ts`).
2. `buildKnowledgeGraph()`-ல் unique `id`, `source`, `target`, `weight` உடன் emit பண்ணுங்க.
3. `graphBuilder.ts:edgeMatchesLens`-ல் lens filter update பண்ணுங்க.

### C. Explorer State & Deep Links
**Theory:** பத்து `useState` வேண்டாம்; ஒரு reducer navigation state-ஐ வைத்திருக்கும். `useEffect` அதை URL-க்கு mirror பண்ணும். First sync `replaceState` (deep link normalize), அடுத்த changes `pushState`, `popstate` என்றால் `restore`. அதனால் shared link + Back button சரியாக வேலை செய்யும்.

**Practice:** `src/hooks/useExplorerState.ts` (`ExplorerState`, `ExplorerActions`, `reducer`), `src/engine/urlState.ts` (`parseUrlState`, `serializeUrlState`, `DEFAULT_URL_STATE`).

**உதாரணம்:** `?view=graph&node=kuruntokai-003&lens=ullurai` → graph view, கவிதை selected, Uḷḷuṟai lens.

**Extend (புதிய URL field):** `UrlExplorerState`, `DEFAULT_URL_STATE`, parse, serialize, initial state, `restore`, effect deps, test எல்லாத்தையும் update பண்ணுங்க.

### D. Poetic Linter
**Theory:** Rule engine ஒவ்வொரு `PoemRecord`-ஐயும் படித்து diagnostics push பண்ணும். இரண்டு family: **classical grammar** (Tolkāppiyam-inspired) மற்றும் **provenance** (open licence, real ids). `error` = கண்டிப்பா fix, `warning` = probably unintended, `info` = documented exception.

**Practice:** `src/engine/poeticLinter.ts` → `lintPoem`, `lintCorpus`. Canonical data `src/data/tolkappiyamMatrix.ts`.

**Extend (புதிய rule):** `lintPoem`-ல் `return diagnostics`-க்கு முன்:
```ts
if (poem.moolam.length === 0) {
  diagnostics.push({
    poemId: poem.id, ruleId: 'EMPTY_MOOLAM',
    citation: 'Corpus Governance Gate', severity: 'error',
    message: 'Poem has no Tamil source lines.',
  });
}
```
`src/engine/engines.test.ts`-ல் test add பண்ணி `npm test` run பண்ணுங்க.

### E. Bilingual Search
**Theory:** தமிழுக்கு வேற tokenizer. `Intl.Segmenter('ta', {granularity:'word'})` use ஆகும், Tamil vowel signs பாதுகாக்கப்படும், Latin diacritics மட்டும் fold ஆகும் (`kuṟiñci → kurinci`). Score: exact token > prefix > substring, title + alias boost.

**Practice:** `src/engine/bilingualSearch.ts` (`foldSearchTerm`, `tokenizeBilingual`, `buildSearchIndex`, `searchCorpus`), UI `src/components/SearchDrawer.tsx`.

**உதாரணம்:**
```ts
searchCorpus('korkai')[0].doc.id;
foldSearchTerm('Uḷḷuṟai'); // 'ullurai'
```

**Extend (புதிய filter):** `GraphNodeType`-ல் type சேர்க்கவும், index-ல் documents சேர்க்கவும், `SearchDrawer.tsx` `FILTER_TABS`-ல் tab சேர்க்கவும்.

### F. Paṇ Soundscape
**Theory:** Audio file இல்லை. Web Audio API oscillators-ல் drone + scheduled plucks. Frequency rational Just-Intonation ratios-ல் இருந்து வரும், Sa = 261.6 Hz. ஒவ்வொரு Thinai-க்கும் scale `tolkappiyamMatrix.ts`-ல். iOS codec பிரச்சினை தவிர்க்கப்படும், bundle சிறியதாக இருக்கும்.

**Practice:** `src/engine/panAudio.ts` (`PanSoundscapeEngine`), `src/data/tolkappiyamMatrix.ts` (`pan`), UI `src/components/AudioDrawer.tsx`.

**உதாரணம்:** `getJustIntonationFrequencies('kurinji')[4]` → `392.4` Hz (Pa = 3/2 × 261.6).

**Extend (scale retune):** Thinai `pan.ratios` மாற்றுங்க; `frequenciesHz` தானாக derive ஆகும். Asserted value மாறினா test update பண்ணுங்க.

### G. Interface Layer (Table, Drawers, Primitives)
**Theory:** ஒரு modal primitive (`Drawer`) + சிறிய controls (`SegmentedControl`, `IconButton`, `Select`, `EmptyState`, `EntityLinkList`). ஒரே drawer implementation இருந்தா எல்லாத்துக்கும் ஒரே focus trap, scrim, scroll lock, mobile bottom-sheet behaviour.

**Practice:** `src/components/ui/Drawer.tsx`, `SegmentedControl.tsx`, `VerseDrawer.tsx`, `verse/PoemFolio.tsx`, `ArchiveTableView.tsx`, `src/index.css`.

**Extend (புதிய themed colour):**
```css
@theme { --color-lagoon: #24637F; }
```
பிறகு `className="bg-lagoon text-on-accent"`.

---

## 5. Troubleshooting & FAQ

| பிரச்சினை | ஏன் | தீர்வு |
|---|---|---|
| Port 3000 busy | `dev` script port hardcoded | மற்ற process-ஐ நிறுத்துங்க அல்லது script edit பண்ணுங்க |
| 3D blank / slow | WebGL2 இல்லை, software renderer | Archive Table use பண்ணுங்க; GPU driver update |
| சத்தம் இல்லை | Autoplay policy / default mute | **Start Soundscape** click; tab audio permission பாருங்க |
| `Cannot find type definition file for 'vite/client'` | Dependencies install ஆகலை | `bun install` / `npm install` |
| Data edit பண்ணா `npm test` fail | Linter உண்மையான violation பிடிச்சிருக்கு | Failure `ruleId` பார்த்து poem record fix பண்ணுங்க |
| Offline font வேற மாதிரி | Google Fonts load ஆகலை | ஒரு முறை connect பண்ணுங்க / local Tamil font install |
| `three` chunk > 500 kB warning | Three.js பெரிசு | Expected; தனி cacheable chunk |
| URL change effect இல்லை | URL contract-ல் ஒரு பகுதி மட்டும் edit பண்ணிருக்கீங்க | parse + serialize + defaults + reducer + tests எல்லாம் update |
| `DISABLE_HMR` change effect இல்லை | Vite startup-ல் env படிக்கும் | `npm run dev` restart |

**அடுத்து:** `AGENTS.md` (agent rules), `docs/ai/*.md` (dense architecture notes), `README.md` (human overview).

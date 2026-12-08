# API & Schemas

No HTTP API, server, or database exists. "Interfaces" here = TypeScript module exports, URL state, and the imperative 3D handle.

## Data models
All schemas: `src/data/types.ts`. Static instances: `src/data/corpus.ts`, `src/data/gazetteer.ts`, `src/data/tolkappiyamMatrix.ts`.

| Entity | Key fields (type) | Relations | File |
|---|---|---|---|
| `PoemRecord` | `id`, `corpusDivision: 'akam'\|'puram'`, `work`, `poemNumber`, `thinai: ThinaiId`, `purathinai \| null`, `poetId`, `patronId \| null`, `speaker`, `thurai`, `moolam[]`, `transliteration[]`, `translation`, `textSource`, `translationLicense`, `mutalporul{land,secondaryLand?,perumpoluthu,sirupoluthu}`, `uriporul \| null`, `karupporul{deity,flora,fauna,water,percussion?,harp?}`, `attestedPlaces[]`, `archetypalRegionAnchor{region,coords}`, `ullurai \| null`, `iraicchi \| null`, `resonatesWith[]` | -> `Poet`, `Patron?`, `Place*`, `Karupporul*`, `Thinai`, `Poem*` | `types.ts` |
| `PlaceRecord` | `id`, `label`, `tamilName`, `classicalNames`, `names[{toponym,lang,source}]`, `dynasty`, `thinai`, `coords[lat,lng]`, `elevationM`, `geomorphologyNote`, `archaeologyNote`, `certainty: 'certain'\|'probable'\|'contested'`, `coastalShift`, `whenSpan`, `landmarkType` | -> `Thinai` | `types.ts` / `gazetteer.ts` |
| `KarupporulRecord` | `id`, `label`, `tamilName`, `category: deity\|flora\|fauna\|water\|percussion\|harp`, `canonicalThinai`, `secondaryThinai?[]`, `aliases[]`, `description` | -> `Thinai` | `types.ts` |
| `PoetRecord` | `id`, `name`, `tamilName`, `era`, `biography` | <- `Poem` | `types.ts` |
| `PatronRecord` | `id`, `name`, `tamilName`, `dynasty`, `seatPlaceId`, `biography` | -> `Place`; <- `Poem` | `types.ts` |
| `GraphNode` | `id`, `type: poem\|thinai\|place\|karupporul\|poet\|patron`, `thinai: ThinaiId\|'puram'`, `glyph`, `position[x,y,z]`, `degree`, `summary` | <- `GraphEdge` | `types.ts` |
| `GraphEdge` | `id`, `source`, `target`, `type: GraphEdgeType`, `weight`, `label?` | -> `GraphNode` x2 | `types.ts` |
| `KnowledgeGraphData` | `nodes[]`, `edges[]`, `nodeMap` | derived by `buildKnowledgeGraph()` | `types.ts` |
| `LintDiagnostic` | `poemId`, `ruleId`, `citation`, `severity: error\|warning\|info`, `message` | -> `Poem` | `types.ts` |
| `LintReport` | `totalPoems`, `passedCount`, `errorCount`, `warningCount`, `infoCount`, `diagnostics[]`, `byPoem` | aggregate | `types.ts` |
| `ThinaiMatrixEntry` | `id`, `name`, `tamilName`, `color`, `glyph`, `land`, `canonicalSeasons[]`, `allSeasonsExempt`, `canonicalSirupoluthu`, `uriporul`, `deity`, flora/fauna/water/percussion/harp summaries, `puramCounterpart`, `atmosphere`, `pan` | -> `Purathinai`, `PanScaleDefinition` | `tolkappiyamMatrix.ts` |
| `PanScaleDefinition` | `panName`, `tamilPanName`, `lineageNote`, `swaras[]`, `ratios[]`, `frequenciesHz[]`, `droneRatios[]`, `harpName`, `tempoMs` | Sa = 261.6 Hz | `tolkappiyamMatrix.ts` |
| `UrlExplorerState` | `view`, `node`, `era`, `lens`, `time`, `panel` | URL <-> reducer | `engine/urlState.ts` |
| `ExplorerState` | `viewMode`, `selectedNodeId`, `era`, `lens`, `timeOverride`, `activeThinai`, `activeDrawer`, `dockCollapsed`, `highlightedPathIds`, `pendingFocusId` | reducer state | `hooks/useExplorerState.ts` |

## URL interface
`?view=<map|graph|table>&node=<graphNodeId>&era=<early-sangam|modern>&lens=<literal|ullurai|iraicchi|resonance>&time=<auto|vaikarai|kalai|nanpakal|erpadu|malai|yamam>&panel=<none|search|linter|analytics|audio>`

| Param | Values | Default |
|---|---|---|
| `view` | `map` \| `graph` \| `table` | `map` |
| `node` | any `KNOWLEDGE_GRAPH.nodeMap` id; invalid -> ignored | `null` |
| `era` | `early-sangam` \| `modern` | `early-sangam` |
| `lens` | `literal` \| `ullurai` \| `iraicchi` \| `resonance` | `literal` |
| `time` | `auto` + 6 `SirupoluthuId` | `auto` |
| `panel` | `none` \| `search` \| `linter` \| `analytics` \| `audio` | `none` |

Serialization omits defaults. First sync uses `replaceState`; later changes `pushState`; `popstate` restores.

## Module interfaces
| Module:Export | Signature |
|---|---|
| `engine/bilingualSearch:foldSearchTerm` | `(term: string) => string` |
| `engine/bilingualSearch:tokenizeBilingual` | `(text: string) => string[]` |
| `engine/bilingualSearch:buildSearchIndex` | `() => SearchDocument[]` |
| `engine/bilingualSearch:searchCorpus` | `(query: string, filterType?: GraphNodeType\|'all', docs?: SearchDocument[]) => SearchResult[]` |
| `engine/poeticLinter:lintPoem` | `(poem: PoemRecord) => LintDiagnostic[]` |
| `engine/poeticLinter:lintCorpus` | `(poems: PoemRecord[]) => LintReport` |
| `engine/graphAnalytics:findShortestPath` | `(startId: string, targetId: string, graph?: KnowledgeGraphData) => ShortestPathResult` |
| `engine/graphAnalytics:computeAnthologyProfiles` | `(poems?: PoemRecord[]) => AnthologyThinaiProfile[]` |
| `engine/graphAnalytics:computeOverallThinaiCounts` | `(poems?: PoemRecord[]) => {thinai,count,ratio}[]` |
| `engine/graphAnalytics:getTopCentralityHubs` | `(limit?: number, graph?: KnowledgeGraphData) => HubNodeMetric[]` |
| `engine/terrainMath:latLngToWorld` | `(lat: number, lng: number) => [number, number]` |
| `engine/terrainMath:worldToLatLng` | `(x: number, z: number) => [number, number]` |
| `engine/terrainMath:getWestCoastLng` / `getEastCoastLng` | `(lat: number, era: EraMode) => number` |
| `engine/terrainMath:getCoastSignedDistance` | `(lat, lng, era) => number` (+ land, - ocean, degrees) |
| `engine/terrainMath:sampleTerrainElevation` | `(lat, lng, era) => number` (world Y; 0 = sea) |
| `engine/terrainMath:classifyTerrainBiome` | `(lat, lng, elevation, coastDist) => ThinaiId` |
| `engine/panAudio:getJustIntonationFrequencies` | `(thinai: ThinaiId) => number[]` |
| `engine/panAudio:PanSoundscapeEngine` | class: `start(thinai)`, `stop()`, `setThinai()`, `setVolume()`, `setLayers()`, `pluckSwara(i)`, `dispose()` |
| `engine/urlState:parseUrlState` | `(search: string) => UrlExplorerState` |
| `engine/urlState:serializeUrlState` | `(state: UrlExplorerState) => string` |
| `data/corpus:buildKnowledgeGraph` | `() => KnowledgeGraphData` |
| `data/corpus` constants | `FLAGSHIP_POEMS`, `KNOWLEDGE_GRAPH`, `POEM_MAP`, `PLACE_MAP`, `KARU_MAP`, `POET_MAP`, `PATRON_MAP` |
| `hooks/useExplorerState:useExplorerState` | `() => { state: ExplorerState; actions: ExplorerActions }` |
| `components/three/Viewport3D:Viewport3DHandle` | `pan(dx,dz)`, `zoom(delta)`, `tilt(deltaRad)`, `resetView()`, `focusNode(id)` |

## Linter rule IDs
| ruleId | Severity | Trigger |
|---|---|---|
| `PROVENANCE_TEXT_SOURCE` | error | missing `textSource` |
| `PROVENANCE_LICENSE` | error | missing/restricted `translationLicense` |
| `PURAM_TAXONOMY` | error | puram poem without valid `purathinai` |
| `PURAM_THURAI` | error | puram poem without `thurai` |
| `AKAM_URIPORUL_REQUIRED` | error | akam poem without `uriporul` |
| `NAMBI_URIPORUL_OVERRIDE` | info | `uriporul` mismatch with declared Nambi override |
| `URIPORUL_MAYAKKAM_FORBIDDEN` | error | `uriporul` mismatch without override |
| `NILAM_MAYAKKAM_FORBIDDEN` | error | `secondaryLand` differs from `land` |
| `SEASONAL_MAYAKKAM` | warning | season outside canonical set (non-exempt Thinai) |
| `UNKNOWN_KARUPPORUL` | error | broken karupporuḷ id |
| `DOCUMENTED_TINAI_MAYAKKAM` | info | cross-Thinai motif/time listed in `thinaiMayakkam` |
| `UNDOCUMENTED_TINAI_MAYAKKAM` | warning | cross-Thinai motif/time not listed |
| `ULLURAI_UNKNOWN_ELEMENT` | error | broken ullurai element id |
| `ULLURAI_DEITY_FORBIDDEN` | error | deity in `ullurai.literalElements` |
| `UNKNOWN_ATTESTED_PLACE` | error | `attestedPlaces` id not in gazetteer |

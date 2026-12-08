export type ThinaiId = 'kurinji' | 'mullai' | 'marutam' | 'neytal' | 'palai';

export type PurathinaiId =
  | 'vetci'
  | 'vanci'
  | 'ulinai'
  | 'tumpai'
  | 'vakai'
  | 'kanci'
  | 'padan'
  | 'karantai'
  | 'nocci'
  | 'potuviyal';

export type CorpusDivision = 'akam' | 'puram';

export type PerumpoluthuId =
  | 'kar'
  | 'koothir'
  | 'munpani'
  | 'pinpani'
  | 'ilavenil'
  | 'mutuvenil';

export type SirupoluthuId =
  | 'vaikarai'
  | 'kalai'
  | 'nanpakal'
  | 'erpadu'
  | 'malai'
  | 'yamam';

export type UriporulId =
  | 'Punartal'
  | 'Iruttal'
  | 'Oodal'
  | 'Irangal'
  | 'Pirital';

export type SpeakerRole =
  | 'Thalaivi'
  | 'Thalaivan'
  | 'Thozhi'
  | 'Sevili'
  | 'Mother'
  | 'Parattai'
  | 'Poet'
  | 'Bard';

export type ShapeGlyph = 'peak' | 'leaf' | 'field' | 'wave' | 'arid' | 'crest';

export type ViewMode = 'map' | 'graph' | 'table';
export type EraMode = 'early-sangam' | 'modern';
export type GraphLens = 'literal' | 'ullurai' | 'iraicchi' | 'resonance';
export type DrawerMode = 'none' | 'search' | 'linter' | 'analytics' | 'audio' | 'settings';

export type KarupporulCategory =
  | 'deity'
  | 'flora'
  | 'fauna'
  | 'water'
  | 'percussion'
  | 'harp';

export interface UlluraiBlock {
  subtype: string;
  literalElements: string[];
  impliedMeaning: string;
}

export interface IraicchiBlock {
  ecologicalCue: string;
  elements: string[];
  emotionalResonance: string;
}

export interface ArchetypalRegionAnchor {
  region: string;
  coords: [number, number]; // [lat, lng]
}

export interface ResonanceLink {
  targetPoemId: string;
  score: number; // 0..1 blended 70% bilingual semantic + 30% ecological Jaccard
  reason: string;
}

export interface PoemRecord {
  id: string;
  corpusDivision: CorpusDivision;
  work: string;
  workTamil: string;
  poemNumber: number;
  title: string;
  titleTamil: string;
  thinai: ThinaiId;
  purathinai: PurathinaiId | null;
  thinaiMayakkam: ThinaiId[];
  nambiAkapporulOverride?: boolean;
  poetId: string;
  patronId: string | null;
  speaker: SpeakerRole;
  thurai: string;
  era: string;
  textSource: string;
  translationLicense: string;
  moolam: string[];
  transliteration: string[];
  translation: string;
  mutalporul: {
    land: ThinaiId;
    secondaryLand?: ThinaiId | null;
    perumpoluthu: PerumpoluthuId | null;
    sirupoluthu: SirupoluthuId | null;
  };
  uriporul: UriporulId | null;
  karupporul: {
    deity: string[];
    flora: string[];
    fauna: string[];
    water: string[];
    percussion?: string[];
    harp?: string[];
  };
  attestedPlaces: string[];
  archetypalRegionAnchor: ArchetypalRegionAnchor;
  ullurai: UlluraiBlock | null;
  iraicchi: IraicchiBlock | null;
  resonatesWith: ResonanceLink[];
}

export interface PlaceNameAttestation {
  toponym: string;
  lang: 'ta' | 'grc' | 'en' | 'sa';
  source: string;
}

export type CoastalShiftType =
  | 'prograded-west'
  | 'submerged-east'
  | 'prograded-mild'
  | 'stable';

export interface PlaceRecord {
  id: string;
  label: string;
  tamilName: string;
  classicalNames: string;
  names: PlaceNameAttestation[];
  dynasty: string;
  thinai: ThinaiId;
  coords: [number, number]; // [lat, lng] fixed verified coordinates
  elevationM: number;
  geomorphologyNote: string;
  archaeologyNote: string;
  certainty: 'certain' | 'probable' | 'contested';
  certaintyDetail: string;
  coastalShift: CoastalShiftType;
  whenSpan: string;
  landmarkType: 'peak' | 'fort' | 'capital' | 'port' | 'industrial';
}

export interface KarupporulRecord {
  id: string;
  label: string;
  tamilName: string;
  category: KarupporulCategory;
  canonicalThinai: ThinaiId;
  secondaryThinai?: ThinaiId[];
  aliases: string[];
  description: string;
}

export interface PoetRecord {
  id: string;
  name: string;
  tamilName: string;
  era: string;
  biography: string;
}

export interface PatronRecord {
  id: string;
  name: string;
  tamilName: string;
  dynasty: string;
  seatPlaceId: string;
  biography: string;
}

export type GraphNodeType =
  | 'poem'
  | 'thinai'
  | 'place'
  | 'karupporul'
  | 'poet'
  | 'patron';

export type GraphEdgeType =
  | 'BELONGS_TO_THINAI'
  | 'COMPOSED_BY'
  | 'PRAISES_PATRON'
  | 'ATTESTED_AT'
  | 'CONTAINS_KARU'
  | 'ULLURAI_MAPS'
  | 'IRAICCHI_RESONATES'
  | 'THINAI_MAYAKKAM_WITH'
  | 'RESONATES_WITH';

export interface GraphNode {
  id: string;
  type: GraphNodeType;
  label: string;
  tamilLabel: string;
  thinai: ThinaiId | 'puram';
  glyph: ShapeGlyph;
  position: [number, number, number];
  degree: number;
  summary: string;
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  type: GraphEdgeType;
  weight: number;
  label?: string;
}

export interface KnowledgeGraphData {
  nodes: GraphNode[];
  edges: GraphEdge[];
  nodeMap: Record<string, GraphNode>;
}

export type LintSeverity = 'error' | 'warning' | 'info';

export interface LintDiagnostic {
  poemId: string;
  ruleId: string;
  citation: string;
  severity: LintSeverity;
  message: string;
}

export interface LintReport {
  totalPoems: number;
  passedCount: number;
  errorCount: number;
  warningCount: number;
  infoCount: number;
  diagnostics: LintDiagnostic[];
  byPoem: Record<string, LintDiagnostic[]>;
}

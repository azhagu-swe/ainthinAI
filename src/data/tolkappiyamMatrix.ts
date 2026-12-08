import type {
  PerumpoluthuId,
  PurathinaiId,
  ShapeGlyph,
  SirupoluthuId,
  ThinaiId,
  UriporulId,
} from './types';

export interface AtmospherePalette {
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  fogDensity: number;
  keyLightColor: string;
  keyLightIntensity: number;
  hemiSkyColor: string;
  hemiGroundColor: string;
  hemiIntensity: number;
  sunDirection: [number, number, number];
  uiAccent: string;
  uiTint: string;
}

export interface PanScaleDefinition {
  panName: string;
  tamilPanName: string;
  lineageNote: string;
  swaras: string[];
  ratios: number[];
  frequenciesHz: number[]; // Sa = C4 = 261.6 Hz
  droneRatios: number[];
  harpName: string;
  tempoMs: number;
}

export interface ThinaiMatrixEntry {
  id: ThinaiId;
  name: string;
  tamilName: string;
  isoName: string;
  color: string;
  glyph: ShapeGlyph;
  glyphLabel: string;
  land: string;
  canonicalSeasons: PerumpoluthuId[];
  allSeasonsExempt: boolean;
  canonicalSirupoluthu: SirupoluthuId;
  sirupoluthuLabel: string;
  uriporul: UriporulId;
  uriporulMeaning: string;
  deity: string;
  floraSummary: string;
  faunaSummary: string;
  waterSummary: string;
  percussionSummary: string;
  harpSummary: string;
  puramCounterpart: PurathinaiId;
  atmosphere: AtmospherePalette;
  pan: PanScaleDefinition;
}

export interface SirupoluthuMeta {
  id: SirupoluthuId;
  label: string;
  tamilLabel: string;
  hours: string;
  description: string;
  skyTop: string;
  skyHorizon: string;
  fogColor: string;
  keyLightColor: string;
  keyLightIntensity: number;
  hemiSkyColor: string;
  hemiIntensity: number;
  sunDirection: [number, number, number];
}

export interface PurathinaiMeta {
  id: PurathinaiId;
  name: string;
  tamilName: string;
  tradition: 'Tolkāppiyam (7-fold)' | 'Purapporuḷ Veṇpāmālai (12-fold)';
  akamCounterpart: ThinaiId;
  theme: string;
  turaiCount: number;
}

export const SA_BASE_HZ = 261.6;

export const PERUMPOLUTHU_LABELS: Record<
  PerumpoluthuId,
  { name: string; tamil: string; months: string }
> = {
  kar: { name: 'Kār (Monsoon)', tamil: 'கார்', months: 'Aug–Sep' },
  koothir: { name: 'Kūtir (Cool Autumn)', tamil: 'கூதிர்', months: 'Oct–Nov' },
  munpani: { name: 'Muṉpaṉi (Early Dew)', tamil: 'முன்பனி', months: 'Dec–Jan' },
  pinpani: { name: 'Piṉpaṉi (Late Dew)', tamil: 'பின்பனி', months: 'Feb–Mar' },
  ilavenil: { name: 'Iḷavēṉil (Early Summer)', tamil: 'இளவேனில்', months: 'Apr–May' },
  mutuvenil: { name: 'Mutuvēṉil (High Summer)', tamil: 'முதுவேனில்', months: 'Jun–Jul' },
};

export const ALL_SIX_SEASONS: PerumpoluthuId[] = [
  'kar',
  'koothir',
  'munpani',
  'pinpani',
  'ilavenil',
  'mutuvenil',
];

export const SIRUPOLUTHU_MATRIX: Record<SirupoluthuId, SirupoluthuMeta> = {
  vaikarai: {
    id: 'vaikarai',
    label: 'Vaikaṟai',
    tamilLabel: 'வைகறை',
    hours: '02:00–06:00',
    description: 'Pre-dawn rose-gold mist over riverine plains',
    skyTop: '#4A5D78',
    skyHorizon: '#E8C4A0',
    fogColor: '#DEC4AA',
    keyLightColor: '#FFD6A5',
    keyLightIntensity: 1.55,
    hemiSkyColor: '#98AFC7',
    hemiIntensity: 0.72,
    sunDirection: [18, 9, -8],
  },
  kalai: {
    id: 'kalai',
    label: 'Kālai',
    tamilLabel: 'காலை',
    hours: '06:00–10:00',
    description: 'Clear morning warmth across Sangam valleys',
    skyTop: '#6C97B8',
    skyHorizon: '#EFE6D5',
    fogColor: '#E8DFCF',
    keyLightColor: '#FFF0D4',
    keyLightIntensity: 1.9,
    hemiSkyColor: '#C5DDF0',
    hemiIntensity: 0.85,
    sunDirection: [14, 18, 6],
  },
  nanpakal: {
    id: 'nanpakal',
    label: 'Naṇpakal',
    tamilLabel: 'நண்பகல்',
    hours: '10:00–14:00',
    description: 'High arid zenith sun over parched interior tracks',
    skyTop: '#96876B',
    skyHorizon: '#EAD7B7',
    fogColor: '#E5CFAF',
    keyLightColor: '#FFE5B4',
    keyLightIntensity: 2.25,
    hemiSkyColor: '#EFE3C8',
    hemiIntensity: 0.88,
    sunDirection: [3, 28, 4],
  },
  erpadu: {
    id: 'erpadu',
    label: 'Eṟpāṭu',
    tamilLabel: 'எற்பாடு',
    hours: '14:00–18:00',
    description: 'Descending coastal sunset amber over the littoral',
    skyTop: '#3C647E',
    skyHorizon: '#DF9F70',
    fogColor: '#D8A684',
    keyLightColor: '#FFAC6E',
    keyLightIntensity: 1.75,
    hemiSkyColor: '#84AAC4',
    hemiIntensity: 0.7,
    sunDirection: [-18, 10, 8],
  },
  malai: {
    id: 'malai',
    label: 'Mālai',
    tamilLabel: 'மாலை',
    hours: '18:00–22:00',
    description: 'Monsoon dusk and jasmine twilight over pastoral groves',
    skyTop: '#29403F',
    skyHorizon: '#8A897A',
    fogColor: '#76827B',
    keyLightColor: '#D6B88D',
    keyLightIntensity: 1.25,
    hemiSkyColor: '#698A82',
    hemiIntensity: 0.65,
    sunDirection: [-14, 7, -10],
  },
  yamam: {
    id: 'yamam',
    label: 'Yāmam',
    tamilLabel: 'யாமம்',
    hours: '22:00–02:00',
    description: 'Deep nocturnal mountain mist beneath cool moonlight',
    skyTop: '#162834',
    skyHorizon: '#3B5868',
    fogColor: '#2D4858',
    keyLightColor: '#B8D4E8',
    keyLightIntensity: 1.15,
    hemiSkyColor: '#4A6E82',
    hemiIntensity: 0.62,
    sunDirection: [-6, 20, -14],
  },
};

function roundHz(ratio: number): number {
  return Math.round(SA_BASE_HZ * ratio * 10) / 10;
}

export const TOLKAPPIYAM_MATRIX: Record<ThinaiId, ThinaiMatrixEntry> = {
  kurinji: {
    id: 'kurinji',
    name: 'Kuriñci',
    tamilName: 'குறிஞ்சி',
    isoName: 'kuṟiñci',
    color: '#264653',
    glyph: 'peak',
    glyphLabel: 'Peak Triangle',
    land: 'Mountain and mountain slopes',
    canonicalSeasons: ['koothir', 'munpani'],
    allSeasonsExempt: false,
    canonicalSirupoluthu: 'yamam',
    sirupoluthuLabel: 'Yāmam (22:00–02:00)',
    uriporul: 'Punartal',
    uriporulMeaning: 'Secret union and its causes',
    deity: 'Cēyōṉ / Murukaṉ',
    floraSummary: 'Vēṅkai, Akil, Kuriñci, Kāntaḷ',
    faunaSummary: 'Elephant, tiger, bear; parrot, peacock, honeybee',
    waterSummary: 'Mountain spring (cuṉai), waterfall (aruvi)',
    percussionSummary: 'Toṇṭakam, Veṟiyāṭṭuppaṟai',
    harpSummary: 'Kuriñciyāḻ / Kuriñcippaṇ',
    puramCounterpart: 'vetci',
    atmosphere: {
      skyTop: '#1A313E',
      skyHorizon: '#4D6D7D',
      fogColor: '#3B5969',
      fogDensity: 0.011,
      keyLightColor: '#C9DFEE',
      keyLightIntensity: 1.35,
      hemiSkyColor: '#668BA0',
      hemiGroundColor: '#283630',
      hemiIntensity: 0.72,
      sunDirection: [-8, 19, -12],
      uiAccent: '#264653',
      uiTint: '#E9EFEF',
    },
    pan: {
      panName: 'Kuriñcippaṇ',
      tamilPanName: 'குறிஞ்சிப் பண்',
      lineageNote:
        'Mapped in Tamil Isai Sangam tradition to Śaṅkarābharaṇam janya Kuriñci (S R2 G3 M1 P D2 N3); alternate Cilappatikāram lineages align with Harikāmbhōji or Naṭabhairavi.',
      swaras: ['S', 'R2', 'G3', 'M1', 'P', 'D2', 'N3'],
      ratios: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8],
      frequenciesHz: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8].map(roundHz),
      droneRatios: [0.5, 1, 1.5],
      harpName: 'Kuriñciyāḻ',
      tempoMs: 2400,
    },
  },
  mullai: {
    id: 'mullai',
    name: 'Mullai',
    tamilName: 'முல்லை',
    isoName: 'mullai',
    color: '#2F664A',
    glyph: 'leaf',
    glyphLabel: 'Leaf Diamond',
    land: 'Forest and pastoral uplands',
    canonicalSeasons: ['kar'],
    allSeasonsExempt: false,
    canonicalSirupoluthu: 'malai',
    sirupoluthuLabel: 'Mālai (18:00–22:00)',
    uriporul: 'Iruttal',
    uriporulMeaning: 'Patient waiting through monsoon dusk',
    deity: 'Māyōṉ / Tirumāl',
    floraSummary: 'Koṉṟai, Kuruntam, Mullai jasmine, Piṭavu',
    faunaSummary: 'Deer, hare, cattle; jungle fowl',
    waterSummary: 'Forest stream (kāṉyāṟu)',
    percussionSummary: 'Ēṟukōṭpaṟai',
    harpSummary: 'Mullaiyāḻ / Cātāri',
    puramCounterpart: 'vanci',
    atmosphere: {
      skyTop: '#2E4A42',
      skyHorizon: '#9FA38F',
      fogColor: '#8B9687',
      fogDensity: 0.01,
      keyLightColor: '#E5CFA3',
      keyLightIntensity: 1.5,
      hemiSkyColor: '#86A396',
      hemiGroundColor: '#3B4A32',
      hemiIntensity: 0.78,
      sunDirection: [-14, 11, -8],
      uiAccent: '#2F664A',
      uiTint: '#EAF0EC',
    },
    pan: {
      panName: 'Mullai / Cātāri',
      tamilPanName: 'முல்லைப் பண் (சாதாரி)',
      lineageNote:
        'Pentatonic Mullaitīmpāṇi / Mōhaṉam lineage (S R2 G3 P D2) documented in Cilappatikāram pastoral yāḻ tuning.',
      swaras: ['S', 'R2', 'G3', 'P', 'D2'],
      ratios: [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3],
      frequenciesHz: [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3].map(roundHz),
      droneRatios: [0.5, 1, 1.5],
      harpName: 'Mullaiyāḻ',
      tempoMs: 2200,
    },
  },
  marutam: {
    id: 'marutam',
    name: 'Marutam',
    tamilName: 'மருதம்',
    isoName: 'marutam',
    color: '#A57222',
    glyph: 'field',
    glyphLabel: 'Field Square',
    land: 'Fertile riverine plains and paddy fields',
    canonicalSeasons: ALL_SIX_SEASONS,
    allSeasonsExempt: true,
    canonicalSirupoluthu: 'vaikarai',
    sirupoluthuLabel: 'Vaikaṟai (02:00–06:00)',
    uriporul: 'Oodal',
    uriporulMeaning: 'Lovers’ sulking and domestic infidelity',
    deity: 'Vēntaṉ / Intiraṉ',
    floraSummary: 'Marutam tree, Vañci, Tāmarai lotus, Kaḻunīr',
    faunaSummary: 'Buffalo, otter; heron (nārai), waterfowl',
    waterSummary: 'River (āṟu), lotus pond (poykai)',
    percussionSummary: 'Maṇamuḻavu, Nellaripaṟai',
    harpSummary: 'Marutayāḻ / Marutappaṇ',
    puramCounterpart: 'ulinai',
    atmosphere: {
      skyTop: '#5B7692',
      skyHorizon: '#EBCCA7',
      fogColor: '#E3CBAF',
      fogDensity: 0.0085,
      keyLightColor: '#FFE0AE',
      keyLightIntensity: 1.85,
      hemiSkyColor: '#B8CDE0',
      hemiGroundColor: '#5B5538',
      hemiIntensity: 0.85,
      sunDirection: [16, 14, -4],
      uiAccent: '#A57222',
      uiTint: '#F4EFE3',
    },
    pan: {
      panName: 'Marutappaṇ',
      tamilPanName: 'மருதப் பண்',
      lineageNote:
        'Aligned in Tamil Isai scholarship with Harikāmbhōji (S R2 G3 M1 P D2 N2), suited to dawn riverine plains.',
      swaras: ['S', 'R2', 'G3', 'M1', 'P', 'D2', 'N2'],
      ratios: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 9 / 5],
      frequenciesHz: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 9 / 5].map(roundHz),
      droneRatios: [0.5, 1, 1.5],
      harpName: 'Marutayāḻ',
      tempoMs: 2050,
    },
  },
  neytal: {
    id: 'neytal',
    name: 'Neytal',
    tamilName: 'நெய்தல்',
    isoName: 'neytal',
    color: '#24637F',
    glyph: 'wave',
    glyphLabel: 'Wave Circle',
    land: 'Seashore, salt-pans, and coastal littoral',
    canonicalSeasons: ALL_SIX_SEASONS,
    allSeasonsExempt: true,
    canonicalSirupoluthu: 'erpadu',
    sirupoluthuLabel: 'Eṟpāṭu (14:00–18:00)',
    uriporul: 'Irangal',
    uriporulMeaning: 'Anxious longing by the receding tide',
    deity: 'Varuṇaṉ',
    floraSummary: 'Puṉṉai, Ñāḻal, Neytal waterlily, Tāḻai',
    faunaSummary: 'Shark, crocodile, salt-bullock; seabird (kaṭaṟkākkai)',
    waterSummary: 'Sand-well (maṇaṟkiṇaṟu), salt-marsh',
    percussionSummary: 'Mīṉkōṭpaṟai, Nāvāyppaṟai',
    harpSummary: 'Viḷariyāḻ / Cevvaḻi',
    puramCounterpart: 'tumpai',
    atmosphere: {
      skyTop: '#355D77',
      skyHorizon: '#DFA67B',
      fogColor: '#CFA88B',
      fogDensity: 0.009,
      keyLightColor: '#FFB67E',
      keyLightIntensity: 1.75,
      hemiSkyColor: '#8FB2C9',
      hemiGroundColor: '#3A4E59',
      hemiIntensity: 0.78,
      sunDirection: [-17, 11, 9],
      uiAccent: '#24637F',
      uiTint: '#E9F0F3',
    },
    pan: {
      panName: 'Neytal / Cevvaḻi',
      tamilPanName: 'செவ்வழிப் பண் (நெய்தல்)',
      lineageNote:
        'Evocative dusk-littoral mode aligned with Hanumatōḍi / Cevvaḻi intervals (S R1 G2 M1 P D1 N2) expressing anxious coastal longing.',
      swaras: ['S', 'R1', 'G2', 'M1', 'P', 'D1', 'N2'],
      ratios: [1, 16 / 15, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5],
      frequenciesHz: [1, 16 / 15, 6 / 5, 4 / 3, 3 / 2, 8 / 5, 9 / 5].map(roundHz),
      droneRatios: [0.5, 1, 4 / 3],
      harpName: 'Viḷariyāḻ',
      tempoMs: 2600,
    },
  },
  palai: {
    id: 'palai',
    name: 'Pālai',
    tamilName: 'பாலை',
    isoName: 'pālai',
    color: '#A84A28',
    glyph: 'arid',
    glyphLabel: 'Arid Hexagon',
    land: 'No fixed land; Kuriñci and Mullai parched by summer drought',
    canonicalSeasons: ['ilavenil', 'mutuvenil', 'pinpani'],
    allSeasonsExempt: false,
    canonicalSirupoluthu: 'nanpakal',
    sirupoluthuLabel: 'Naṇpakal (10:00–14:00)',
    uriporul: 'Pirital',
    uriporulMeaning: 'Separation across arid wilderness or elopement',
    deity: 'Koṟṟavai',
    floraSummary: 'Iruppai, Pālai, Marām, Kurā, Yā tree',
    faunaSummary: 'Parched elephant, tiger, red dog (ceṅnāy); eagle, kite',
    waterSummary: 'Dried spring (vaṟṟiya cuṉai), brackish well',
    percussionSummary: 'Āṟalaippaṟai, Niraikōṭpaṟai',
    harpSummary: 'Pālaiyāḻ / Pañcuram',
    puramCounterpart: 'vakai',
    atmosphere: {
      skyTop: '#8C7A5E',
      skyHorizon: '#E8D1AF',
      fogColor: '#E1C8A3',
      fogDensity: 0.008,
      keyLightColor: '#FFE0A8',
      keyLightIntensity: 2.15,
      hemiSkyColor: '#E8D9BC',
      hemiGroundColor: '#7A5437',
      hemiIntensity: 0.85,
      sunDirection: [4, 26, 6],
      uiAccent: '#A84A28',
      uiTint: '#F5ECE5',
    },
    pan: {
      panName: 'Pālai / Pañcuram',
      tamilPanName: 'பாலைப் பண் (பஞ்சுரம்)',
      lineageNote:
        'Classical Pālaiyāḻ / Pañcuram modal scale (S R2 G3 M1 P D2 N3) rendered with sparse midday resonance.',
      swaras: ['S', 'R2', 'G3', 'M1', 'P', 'D2', 'N3'],
      ratios: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8],
      frequenciesHz: [1, 9 / 8, 5 / 4, 4 / 3, 3 / 2, 5 / 3, 15 / 8].map(roundHz),
      droneRatios: [0.5, 1, 1.5],
      harpName: 'Pālaiyāḻ',
      tempoMs: 2500,
    },
  },
};

export const PURATHINAI_MATRIX: Record<PurathinaiId, PurathinaiMeta> = {
  vetci: {
    id: 'vetci',
    name: 'Veṭci',
    tamilName: 'வெட்சி',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'kurinji',
    theme: 'Nocturnal cattle raid heralding border conflict',
    turaiCount: 14,
  },
  vanci: {
    id: 'vanci',
    name: 'Vañci',
    tamilName: 'வஞ்சி',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'mullai',
    theme: 'Expedition and march through forest borderlands',
    turaiCount: 13,
  },
  ulinai: {
    id: 'ulinai',
    name: 'Uḻiñai',
    tamilName: 'உழிஞை',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'marutam',
    theme: 'Siege of a fortified hill or riverine citadel',
    turaiCount: 8,
  },
  tumpai: {
    id: 'tumpai',
    name: 'Tumpai',
    tamilName: 'தும்பை',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'neytal',
    theme: 'Pitched battle testing valor on the open plain',
    turaiCount: 12,
  },
  vakai: {
    id: 'vakai',
    name: 'Vākai',
    tamilName: 'வாகை',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'palai',
    theme: 'Triumph and mastery across martial and scholarly life',
    turaiCount: 18,
  },
  kanci: {
    id: 'kanci',
    name: 'Kāñci',
    tamilName: 'காஞ்சி',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'palai',
    theme: 'Impermanence of life, ethical reflection, and stoic wisdom',
    turaiCount: 20,
  },
  padan: {
    id: 'padan',
    name: 'Pāṭāṇ',
    tamilName: 'பாடாண்',
    tradition: 'Tolkāppiyam (7-fold)',
    akamCounterpart: 'marutam',
    theme: 'Praise of a patron’s munificence, fame, and bardic hospitality',
    turaiCount: 24,
  },
  karantai: {
    id: 'karantai',
    name: 'Karantai',
    tamilName: 'கரந்தை',
    tradition: 'Purapporuḷ Veṇpāmālai (12-fold)',
    akamCounterpart: 'kurinji',
    theme: 'Recovery of raided cattle by defenders',
    turaiCount: 13,
  },
  nocci: {
    id: 'nocci',
    name: 'Nocci',
    tamilName: 'நொச்சி',
    tradition: 'Purapporuḷ Veṇpāmālai (12-fold)',
    akamCounterpart: 'marutam',
    theme: 'Defense of a besieged fortress from within its ramparts',
    turaiCount: 8,
  },
  potuviyal: {
    id: 'potuviyal',
    name: 'Potuviyal',
    tamilName: 'பொதுவியல்',
    tradition: 'Purapporuḷ Veṇpāmālai (12-fold)',
    akamCounterpart: 'mullai',
    theme: 'Shared civic elegies, hero-stone tributes, and moral counsel',
    turaiCount: 12,
  },
};

export const THINAI_ORDER: ThinaiId[] = [
  'kurinji',
  'mullai',
  'marutam',
  'neytal',
  'palai',
];

export const PURAM_COLOR = '#7A2E4D';

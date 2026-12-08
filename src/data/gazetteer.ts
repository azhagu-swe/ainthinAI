import type { PlaceRecord } from './types';

export interface PolityRegion {
  id: string;
  name: string;
  tamilName: string;
  center: [number, number]; // [lat, lng]
  radiusDeg: number;
  color: string;
  summary: string;
}

/**
 * Verified Sangam Gazetteer in Linked Places Format (LPF v1.3 / GeoJSON-T).
 * Excavated archaeological port coordinates stay geographically fixed across eras;
 * regional paleocoastline polygons shift independently (Korkai sea ~6 km west;
 * Poompuhar submerged precinct exposed east offshore).
 */
export const SANGAM_GAZETTEER: PlaceRecord[] = [
  {
    id: 'place-agasthyamalai',
    label: 'Podhigai (Agasthyamalai)',
    tamilName: 'பொதிகை மலை',
    classicalNames: 'Podhigai / Pothiyil / Agasthyamalai',
    names: [
      { toponym: 'பொதிகை', lang: 'ta', source: 'Sangam Corpus (Akanānūru, Puranānūru)' },
      { toponym: 'Bettigo', lang: 'grc', source: 'Ptolemy Geographia (2nd c. CE)' },
      { toponym: 'Agasthyamalai', lang: 'en', source: 'Modern Western Ghats Toponym' },
    ],
    dynasty: 'Āy / Pāṇḍya',
    thinai: 'kurinji',
    coords: [8.6163, 77.2457],
    elevationM: 1868,
    geomorphologyNote:
      '1,868–1,869 m southern Western Ghats massif forming the headwaters of the Thamirabarani (Porunai) River.',
    archaeologyNote:
      'Celebrated in Sangam verse as the seat of Āy chieftains and sage Agastya; dense montane shola and kurinji slopes.',
    certainty: 'certain',
    certaintyDetail: 'Unambiguously identified peak and watershed.',
    coastalShift: 'stable',
    whenSpan: 'c. 300 BCE–present',
    landmarkType: 'peak',
  },
  {
    id: 'place-parambu',
    label: 'Parambu (Piranmalai)',
    tamilName: 'பறம்பு மலை',
    classicalNames: 'Parambu Malai / Piranmalai',
    names: [
      { toponym: 'பறம்பு மலை', lang: 'ta', source: 'Puranānūru 105–119 (Kapilar)' },
      { toponym: 'Piranmalai', lang: 'en', source: 'Sivagangai District Survey' },
    ],
    dynasty: 'Vēḷ Pāri (Vēḷir)',
    thinai: 'kurinji',
    coords: [10.2359, 78.438],
    elevationM: 760,
    geomorphologyNote:
      '~760 m isolated granite hill massif in Sivagangai rising sharply above surrounding dry-forest plains.',
    archaeologyNote:
      'Fortified hill polity of Vēḷ Pāri praised by Kapilar in Puranānūru 109 as self-sustaining during the Three-Crowned siege.',
    certainty: 'certain',
    certaintyDetail: 'Epigraphically and geographically corroborated at Piranmalai.',
    coastalShift: 'stable',
    whenSpan: 'c. 200 BCE–200 CE',
    landmarkType: 'fort',
  },
  {
    id: 'place-kolli',
    label: 'Kolli Hills',
    tamilName: 'கொல்லி மலை',
    classicalNames: 'Kolli Malai',
    names: [
      { toponym: 'கொல்லி மலை', lang: 'ta', source: 'Kuruntokai, Akanānūru, Naṟṟiṇai' },
      { toponym: 'Kolli Hills', lang: 'en', source: 'Namakkal District Toponym' },
    ],
    dynasty: 'Valvil Ori (Vēḷir)',
    thinai: 'kurinji',
    coords: [11.32, 78.38],
    elevationM: 1403,
    geomorphologyNote:
      'Discontinuous Eastern Ghats massif (11.19°–11.45°N), rising to 1,403 m with steep mist-clad escarpments.',
    archaeologyNote:
      'Sung by over 11 Sangam poets for its hillside guardian sculpture (Kollipāvai) and abundant honey waterfalls.',
    certainty: 'certain',
    certaintyDetail: 'Continuous historical toponym.',
    coastalShift: 'stable',
    whenSpan: 'c. 300 BCE–present',
    landmarkType: 'peak',
  },
  {
    id: 'place-madurai',
    label: 'Madurai & Keezhadi',
    tamilName: 'மதுரை (கூடல்) · கீழடி',
    classicalNames: 'Kūṭal / Maturai / Modoura',
    names: [
      { toponym: 'மதுரை / கூடல்', lang: 'ta', source: 'Maturaikkāñci, Paripāṭal' },
      { toponym: 'Modoura', lang: 'grc', source: 'Ptolemy Geographia' },
      { toponym: 'Keezhadi (9.8631°N, 78.1821°E)', lang: 'en', source: 'Vaigai Urban Excavations' },
    ],
    dynasty: 'Pāṇḍya',
    thinai: 'marutam',
    coords: [9.9252, 78.1198],
    elevationM: 134,
    geomorphologyNote:
      '134 m elevation along the fertile Vaigai alluvial plain; paired with Keezhadi 12 km southeast on the ancient Vaigai course.',
    archaeologyNote:
      'Pāṇḍya inland capital paired with Keezhadi urban brick structures and Tamil-Brahmi pottery dated c. 600–200 BCE.',
    certainty: 'certain',
    certaintyDetail: 'Continuously occupied capital plus radiocarbon-dated Vaigai industrial settlement.',
    coastalShift: 'stable',
    whenSpan: 'c. 600 BCE–present',
    landmarkType: 'capital',
  },
  {
    id: 'place-uraiyur',
    label: 'Uraiyur (Uṟantai)',
    tamilName: 'உறையூர் (உறந்தை)',
    classicalNames: 'Uṟantai / Kōḻiyūr / Argaru',
    names: [
      { toponym: 'உறையூர் / உறந்தை', lang: 'ta', source: 'Puranānūru, Paṭṭiṉappālai' },
      { toponym: 'Argaru', lang: 'grc', source: 'Periplus of the Erythraean Sea (§59)' },
      { toponym: 'Uraiyur', lang: 'en', source: 'Tiruchirappalli Historic Quarter' },
    ],
    dynasty: 'Cōḻa',
    thinai: 'marutam',
    coords: [10.8308, 78.6799],
    elevationM: 88,
    geomorphologyNote:
      '~80–97 m on the upper Kaveri deltaic plain overlooking rich irrigated rice basins.',
    archaeologyNote:
      'Early Cōḻa capital noted in 3rd c. BCE Ashokan edicts; excavations uncovered brick dyeing vats, Rouletted Ware, and Tamil-Brahmi sherds.',
    certainty: 'certain',
    certaintyDetail: 'Excavated early historic urban layers matching Periplus Argaru cotton trade.',
    coastalShift: 'stable',
    whenSpan: 'c. 300 BCE–300 CE',
    landmarkType: 'capital',
  },
  {
    id: 'place-karur',
    label: 'Karur (Vañci)',
    tamilName: 'கருவூர் (வஞ்சி)',
    classicalNames: 'Karuvūr / Vañci / Karoura',
    names: [
      { toponym: 'கருவூர் / வஞ்சி', lang: 'ta', source: 'Patirruppattu, Puranānūru' },
      { toponym: 'Karoura', lang: 'grc', source: 'Ptolemy Geographia (Seat of Kerobothros)' },
      { toponym: 'Karur', lang: 'en', source: 'Amaravati River Basin' },
    ],
    dynasty: 'Cēra',
    thinai: 'marutam',
    coords: [10.95, 78.08],
    elevationM: 115,
    geomorphologyNote:
      '~101–129 m on the Amaravati (Āṉporunai) River linking the Kongu uplands to the Kaveri corridor.',
    archaeologyNote:
      'Corroborated by 2nd c. CE Pugalur Irumporai Tamil-Brahmi inscriptions, Chera silver portrait coins, and Roman aurei hoards.',
    certainty: 'probable',
    certaintyDetail:
      'Karur is certain as inland Cēra capital; scholarly debate continues over whether Vañci also denoted coastal Kodungallur.',
    coastalShift: 'stable',
    whenSpan: 'c. 200 BCE–300 CE',
    landmarkType: 'capital',
  },
  {
    id: 'place-kodumanal',
    label: 'Kodumanal (Koṭumaṇam)',
    tamilName: 'கொடுமணம்',
    classicalNames: 'Koṭumaṇam / Kodumanal',
    names: [
      { toponym: 'கொடுமணம்', lang: 'ta', source: 'Patirruppattu 67 & 74' },
      { toponym: 'Kodumanal', lang: 'en', source: 'Erode District Excavation Site' },
    ],
    dynasty: 'Cēra (Kongu)',
    thinai: 'palai',
    coords: [11.0125, 78.16],
    elevationM: 170,
    geomorphologyNote:
      'Northern bank of the Noyyal River along the semi-arid Kongu caravan corridor between Palghat Gap and Karur.',
    archaeologyNote:
      'Major Sangam industrial hub yielding crucible wootz steel furnaces, beryl/carnelian bead workshops, and hundreds of Tamil-Brahmi inscribed sherds.',
    certainty: 'certain',
    certaintyDetail: 'Directly attested in Patirruppattu and extensively excavated.',
    coastalShift: 'stable',
    whenSpan: 'c. 500 BCE–200 CE',
    landmarkType: 'industrial',
  },
  {
    id: 'place-korkai',
    label: 'Korkai (Kolchi)',
    tamilName: 'கொற்கை',
    classicalNames: 'Koṟkai / Kolchi / Kolkhoi',
    names: [
      { toponym: 'கொற்கை', lang: 'ta', source: 'Akanānūru 27, Naṟṟiṇai 23, Maturaikkāñci' },
      { toponym: 'Kolchi', lang: 'grc', source: 'Periplus of the Erythraean Sea (§59)' },
      { toponym: 'Korkai', lang: 'en', source: 'Thoothukudi District Excavation' },
    ],
    dynasty: 'Pāṇḍya',
    thinai: 'neytal',
    coords: [8.6333, 78.0667],
    elevationM: 8,
    geomorphologyNote:
      'Excavated site now sits ~6 km inland west of today’s shoreline, 3 km north of the Thamirabarani River. In the Early Sangam era the sea reached Korkai before ~6 km of eastward delta progradation stranded the harbor.',
    archaeologyNote:
      '1968–69 Tamil Nadu Archaeology excavations yielded TIFR radiocarbon-dated charcoal to 785 BCE, pearl oyster beds, Tamil-Brahmi sherds, and 9 stacked terracotta drainage pipes (2021).',
    certainty: 'certain',
    certaintyDetail: 'Excavated port pinned at fixed coordinates; paleocoastline shifts ~6 km west in Early Sangam mode.',
    coastalShift: 'prograded-west',
    whenSpan: 'c. 785 BCE–300 CE',
    landmarkType: 'port',
  },
  {
    id: 'place-alagankulam',
    label: 'Alagankulam',
    tamilName: 'அழகன்குளம் (மருங்கூர்?)',
    classicalNames: 'Alagankulam / Maruṅkūrpaṭṭiṉam?',
    names: [
      { toponym: 'அழகன்குளம்', lang: 'ta', source: 'Ramanathapuram Coastal Excavation' },
      { toponym: 'மருங்கூர்', lang: 'ta', source: 'Akanānūru 227 (probable match)' },
    ],
    dynasty: 'Pāṇḍya',
    thinai: 'neytal',
    coords: [9.3547, 78.9692],
    elevationM: 6,
    geomorphologyNote:
      '3 km inland on the southern bank of the Vaigai delta mouth overlooking Palk Strait.',
    archaeologyNote:
      'Radiocarbon dates back to 345 BCE; rich stratigraphy with Northern Black Polished Ware, indigenous Rouletted Ware, Roman amphorae, and a ship-graffiti sherd.',
    certainty: 'probable',
    certaintyDetail: 'Archaeological port site is certain; identification with classical Maruṅkūr is probable.',
    coastalShift: 'prograded-mild',
    whenSpan: 'c. 345 BCE–500 CE',
    landmarkType: 'port',
  },
  {
    id: 'place-poompuhar',
    label: 'Poompuhar (Kāvērippūmpaṭṭiṉam)',
    tamilName: 'பூம்புகார் (காவிரிப்பூம்பட்டினம்)',
    classicalNames: 'Pukār / Kāvērippūmpaṭṭiṉam / Khaberis',
    names: [
      { toponym: 'பூம்புகார் / புகார்', lang: 'ta', source: 'Paṭṭiṉappālai, Cilappatikāram' },
      { toponym: 'Khaberis Emporion', lang: 'grc', source: 'Ptolemy Geographia' },
      { toponym: 'Poompuhar', lang: 'en', source: 'Mayiladuthurai Coast' },
    ],
    dynasty: 'Cōḻa',
    thinai: 'neytal',
    coords: [11.144, 79.855],
    elevationM: 4,
    geomorphologyNote:
      'At the Kaveri mouth; opposite to Korkai, coastal erosion and marine submergence moved the shoreline westward over 2,000 years, submerging Sangam port precincts offshore in the Bay of Bengal.',
    archaeologyNote:
      'Excavated 2nd c. BCE–4th c. CE brick wharf at Kilaiyur and submerged offshore masonry retraced by NIO (1990s) and Tamil Nadu Archaeology underwater surveys (Oct 2025).',
    certainty: 'certain',
    certaintyDetail: 'Fixed site marker; Early Sangam mode extends the shoreline east offshore to expose the ancient harbor shelf.',
    coastalShift: 'submerged-east',
    whenSpan: 'c. 200 BCE–400 CE',
    landmarkType: 'port',
  },
  {
    id: 'place-muziris',
    label: 'Muziris (Pattanam)',
    tamilName: 'முசிறி (பட்டணம்)',
    classicalNames: 'Muciṟi / Muziris / Pattanam',
    names: [
      { toponym: 'முசிறி', lang: 'ta', source: 'Akanānūru 149, Puranānūru 343' },
      { toponym: 'Muziris', lang: 'grc', source: 'Periplus (§53–56) & Vienna Papyrus' },
      { toponym: 'Pattanam', lang: 'en', source: 'Periyar Delta Excavations' },
    ],
    dynasty: 'Cēra',
    thinai: 'neytal',
    coords: [10.1568, 76.2093],
    elevationM: 5,
    geomorphologyNote:
      'Periyar deltaic channel ~4 km inland from the modern Arabian Sea coast; historic shifts in Periyar river channels altered the ancient lagoon harbor.',
    archaeologyNote:
      'Iron Age occupation from ~1000 BCE peaking 1st c. BCE–5th c. CE; 6,029 Mediterranean amphora sherds, brick wharf, dugout canoe, and West Asian glass recovered from <1% of the site.',
    certainty: 'probable',
    certaintyDetail: 'Strongest archaeological candidate for classical Muziris on the Periyar delta.',
    coastalShift: 'prograded-mild',
    whenSpan: 'c. 1000 BCE–500 CE',
    landmarkType: 'port',
  },
  {
    id: 'place-thondi-pandya',
    label: 'Thondi (Pāṇḍya East)',
    tamilName: 'தொண்டி (பாண்டிய)',
    classicalNames: 'Toṇṭi (East Coast Palk Bay)',
    names: [
      { toponym: 'தொண்டி', lang: 'ta', source: 'Cilappatikāram, East-Coast Trade Notices' },
      { toponym: 'Thondi (Ramanathapuram)', lang: 'en', source: 'Modern Palk Bay Harbor' },
    ],
    dynasty: 'Pāṇḍya',
    thinai: 'neytal',
    coords: [9.7438, 79.0185],
    elevationM: 4,
    geomorphologyNote:
      'Shallow Palk Bay coastal littoral on Tamilakam’s eastern shore.',
    archaeologyNote:
      'Distinct eastern Pāṇḍya port—explicitly separated in this gazetteer from the unexcavated Cēra west-coast port of Tyndis (Toṇṭi, contested between Kadalundi and Ponnani).',
    certainty: 'contested',
    certaintyDetail:
      'East-coast Pāṇḍya Thondi location is certain; literary cross-identification with Cēra west-coast Tyndis (Kadalundi/Ponnani) remains distinct and contested.',
    coastalShift: 'stable',
    whenSpan: 'c. 100 BCE–present',
    landmarkType: 'port',
  },
];

export const POLITY_SPHERES: PolityRegion[] = [
  {
    id: 'polity-chera',
    name: 'Cēra Sphere',
    tamilName: 'சேர நாடு',
    center: [10.55, 76.85],
    radiusDeg: 1.45,
    color: '#2F664A',
    summary: 'Western Ghats, Malabar littoral (Muziris), and Kongu corridor (Karur, Kodumanal).',
  },
  {
    id: 'polity-chola',
    name: 'Cōḻa Sphere',
    tamilName: 'சோழ நாடு',
    center: [10.95, 79.22],
    radiusDeg: 1.15,
    color: '#A57222',
    summary: 'Fertile Kaveri riverine delta anchored by Uraiyur and coastal Poompuhar.',
  },
  {
    id: 'polity-pandya',
    name: 'Pāṇḍya Sphere',
    tamilName: 'பாண்டிய நாடு',
    center: [9.35, 78.25],
    radiusDeg: 1.35,
    color: '#7A2E4D',
    summary: 'Vaigai and Thamirabarani basins spanning Madurai, Keezhadi, Korkai, and Alagankulam.',
  },
  {
    id: 'polity-velir',
    name: 'Vēḷir Uplands',
    tamilName: 'வேளிர் மலைநாடு',
    center: [10.82, 78.38],
    radiusDeg: 0.72,
    color: '#264653',
    summary: 'Mountain chieftaincies of Parambu (Vēḷ Pāri) and Kolli Hills (Valvil Ori).',
  },
];

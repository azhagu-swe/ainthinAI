import test from 'node:test';
import assert from 'node:assert/strict';
import { FLAGSHIP_POEMS, POEM_MAP } from '../data/corpus';
import { PLACE_MAP } from '../data/corpus';
import { lintCorpus, lintPoem } from './poeticLinter';
import { foldSearchTerm, searchCorpus, tokenizeBilingual } from './bilingualSearch';
import {
  getCoastSignedDistance,
  getEastCoastLng,
  sampleTerrainElevation,
} from './terrainMath';
import {
  computeAnthologyProfiles,
  findShortestPath,
  getTopCentralityHubs,
} from './graphAnalytics';
import { getJustIntonationFrequencies } from './panAudio';
import { parseUrlState, serializeUrlState } from './urlState';
import { resolveNodeId } from '../hooks/useExplorerState';

test('Poetic Linter: entire flagship corpus passes with zero errors', () => {
  const report = lintCorpus(FLAGSHIP_POEMS);
  assert.equal(report.totalPoems, FLAGSHIP_POEMS.length);
  assert.equal(report.errorCount, 0);
  assert.equal(report.passedCount, FLAGSHIP_POEMS.length);
});

test('Poetic Linter: Kuruntokai 3 has strict empty attestedPlaces and valid non-deity Ullurai', () => {
  const k3 = POEM_MAP['kuruntokai-003'];
  assert.ok(k3);
  assert.deepEqual(k3.attestedPlaces, []);
  assert.deepEqual(k3.karupporul.deity, []);
  assert.equal(lintPoem(k3).filter((d) => d.severity === 'error').length, 0);
});

test('Poetic Linter: rejects Deity placed inside Ullurai (Akattinaiyiyal 50)', () => {
  const base = POEM_MAP['kuruntokai-003'];
  const mutated = {
    ...base,
    ullurai: {
      subtype: 'Illegal Test',
      literalElements: ['karu-kurinji-flower', 'karu-seyon'],
      impliedMeaning: 'Test violation',
    },
  };
  const diags = lintPoem(mutated);
  assert.ok(diags.some((d) => d.ruleId === 'ULLURAI_DEITY_FORBIDDEN' && d.severity === 'error'));
});

test('Poetic Linter: forbids Uripporul mismatch unless Nambi Akapporul override is set', () => {
  const base = POEM_MAP['kuruntokai-003'];
  const invalid = { ...base, uriporul: 'Oodal' as const };
  assert.ok(
    lintPoem(invalid).some(
      (d) => d.ruleId === 'URIPORUL_MAYAKKAM_FORBIDDEN' && d.severity === 'error',
    ),
  );

  const overridden = { ...invalid, nambiAkapporulOverride: true };
  const diags = lintPoem(overridden);
  assert.equal(diags.filter((d) => d.severity === 'error').length, 0);
  assert.ok(diags.some((d) => d.ruleId === 'NAMBI_URIPORUL_OVERRIDE'));
});

test('Poetic Linter: exempts Marutam and Neytal from seasonal warnings and rejects copyrighted license', () => {
  const marutamPoem = POEM_MAP['ainkurunuru-061'];
  assert.equal(
    lintPoem(marutamPoem).filter((d) => d.ruleId === 'SEASONAL_MAYAKKAM').length,
    0,
  );

  const badLicense = {
    ...marutamPoem,
    translationLicense: '© All Rights Reserved',
  };
  assert.ok(
    lintPoem(badLicense).some(
      (d) => d.ruleId === 'PROVENANCE_LICENSE' && d.severity === 'error',
    ),
  );
});

test('Bilingual Search: Intl.Segmenter preserves Tamil combining signs and folds ISO-15919 diacritics', () => {
  const tamilTokens = tokenizeBilingual('நிலத்தினும் பெரிதே குறிஞ்சிப் பூக்கொண்டு');
  assert.ok(tamilTokens.includes('நிலத்தினும்'));
  assert.ok(tamilTokens.includes('குறிஞ்சிப்') || tamilTokens.some((t) => t.startsWith('குறிஞ்சி')));

  assert.equal(foldSearchTerm('Kuṟiñci · Pālai · Uḷḷuṟai'), 'kurinci · palai · ullurai');

  const resTamil = searchCorpus('நிலத்தினும்');
  assert.ok(resTamil.length > 0);
  assert.equal(resTamil[0].doc.id, 'kuruntokai-003');

  const resFolded = searchCorpus('kurinci');
  assert.ok(resFolded.some((r) => r.doc.id === 'kuruntokai-003'));
});

test('Geomorphology Math: Korkai paleocoast shifts west in Early Sangam; Poompuhar shelf emerges east', () => {
  const korkai = PLACE_MAP['place-korkai'];
  const poompuhar = PLACE_MAP['place-poompuhar'];

  // Korkai coastline in Early Sangam sits WEST of Modern coastline
  const korkaiEastModern = getEastCoastLng(korkai.coords[0], 'modern');
  const korkaiEastSangam = getEastCoastLng(korkai.coords[0], 'early-sangam');
  assert.ok(
    korkaiEastSangam < korkaiEastModern - 0.05,
    `Expected Early Sangam coast at Korkai (${korkaiEastSangam}) to shift west of Modern (${korkaiEastModern})`,
  );

  // At a point ~3 km east of Korkai (between Korkai and modern sea), Modern is land while Early Sangam is sea
  const midKorkaiLng = 78.105;
  assert.ok(getCoastSignedDistance(korkai.coords[0], midKorkaiLng, 'modern') > 0);
  assert.ok(getCoastSignedDistance(korkai.coords[0], midKorkaiLng, 'early-sangam') < 0);

  // Poompuhar coastline in Early Sangam sits EAST offshore compared to Modern
  const pookModern = getEastCoastLng(poompuhar.coords[0], 'modern');
  const pookSangam = getEastCoastLng(poompuhar.coords[0], 'early-sangam');
  assert.ok(
    pookSangam > pookModern + 0.08,
    `Expected Early Sangam coast at Poompuhar (${pookSangam}) to extend east of Modern (${pookModern})`,
  );

  // Offshore submerged Poompuhar precinct is above sea level in Early Sangam and below sea level in Modern
  const offshorePoompuharLng = 79.92;
  assert.ok(sampleTerrainElevation(poompuhar.coords[0], offshorePoompuharLng, 'early-sangam') > 0);
  assert.ok(sampleTerrainElevation(poompuhar.coords[0], offshorePoompuharLng, 'modern') < 0);
});

test('Graph Analytics: shortest path and normalized 5-Thinai anthology profiles', () => {
  const path = findShortestPath('kuruntokai-003', 'purananuru-109');
  assert.equal(path.found, true);
  assert.ok(path.hops >= 1 && path.nodeIds[0] === 'kuruntokai-003');
  assert.equal(path.nodeIds[path.nodeIds.length - 1], 'purananuru-109');

  const profiles = computeAnthologyProfiles();
  assert.ok(profiles.length >= 4);
  for (const prof of profiles) {
    const sum = Object.values(prof.proportions).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(sum - 1) < 0.001);
  }

  const hubs = getTopCentralityHubs(5);
  assert.equal(hubs.length, 5);
  assert.ok(hubs[0].degree >= hubs[4].degree);
});

test('Just Intonation Pan frequencies match rational ratios relative to Sa = 261.6 Hz', () => {
  const kurinjiFreqs = getJustIntonationFrequencies('kurinji');
  assert.equal(kurinjiFreqs[0], 261.6); // Sa (1/1)
  assert.equal(kurinjiFreqs[4], 392.4); // Pa (3/2 = 261.6 * 1.5)
  const mullaiFreqs = getJustIntonationFrequencies('mullai');
  assert.equal(mullaiFreqs.length, 5); // Pentatonic Mullai/Catari
});

test('URL State bridge round-trips cleanly', () => {
  const qs = serializeUrlState({
    view: 'graph',
    node: 'kuruntokai-003',
    era: 'modern',
    lens: 'ullurai',
    time: 'yamam',
    panel: 'search',
  });
  const parsed = parseUrlState(qs);
  assert.deepEqual(parsed, {
    view: 'graph',
    node: 'kuruntokai-003',
    era: 'modern',
    lens: 'ullurai',
    time: 'yamam',
    panel: 'search',
  });
});

test('URL State bridge omits default values from serialized URLs', () => {
  const qs = serializeUrlState({
    view: 'map',
    node: null,
    era: 'early-sangam',
    lens: 'literal',
    time: 'auto',
    panel: 'none',
  });
  assert.equal(qs, '');
  assert.deepEqual(parseUrlState(qs), {
    view: 'map',
    node: null,
    era: 'early-sangam',
    lens: 'literal',
    time: 'auto',
    panel: 'none',
  });
});

test('URL State & Node Resolution reject prototype keys and oversized node IDs', () => {
  for (const dangerous of ['constructor', '__proto__', 'prototype', 'toString']) {
    assert.equal(resolveNodeId(dangerous), null);
  }
  assert.equal(parseUrlState('?node=constructor').node, null);
  assert.equal(parseUrlState('?node=__proto__').node, null);
  assert.equal(parseUrlState(`?node=${'a'.repeat(200)}`).node, null);
  assert.equal(parseUrlState('?node=kuruntokai-003').node, 'kuruntokai-003');
  assert.equal(resolveNodeId('kuruntokai-003'), 'kuruntokai-003');
});

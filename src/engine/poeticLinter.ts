import { KARU_MAP, PLACE_MAP } from '../data/corpus';
import {
  PURATHINAI_MATRIX,
  TOLKAPPIYAM_MATRIX,
} from '../data/tolkappiyamMatrix';
import type {
  LintDiagnostic,
  LintReport,
  PoemRecord,
  ThinaiId,
} from '../data/types';

const RESTRICTED_LICENSE_RE = /all rights reserved|copyrighted|unlicensed|proprietary/i;

/**
 * Validates a single Sangam poem record against canonical Tolkāppiyam rules,
 * commentarial exceptions (Nambi Akapporuḷ v. 251), and provenance constraints.
 */
export function lintPoem(poem: PoemRecord): LintDiagnostic[] {
  const diagnostics: LintDiagnostic[] = [];
  const thinaiEntry = TOLKAPPIYAM_MATRIX[poem.thinai];

  // Rule 1: Provenance & Licensing Gate (Zero copyrighted translation ingestion)
  if (!poem.textSource || poem.textSource.trim().length < 3) {
    diagnostics.push({
      poemId: poem.id,
      ruleId: 'PROVENANCE_TEXT_SOURCE',
      citation: 'Corpus Governance Gate',
      severity: 'error',
      message: 'Missing textSource provenance for Tamil moolam.',
    });
  }
  if (
    !poem.translationLicense ||
    poem.translationLicense.trim().length < 3 ||
    RESTRICTED_LICENSE_RE.test(poem.translationLicense)
  ) {
    diagnostics.push({
      poemId: poem.id,
      ruleId: 'PROVENANCE_LICENSE',
      citation: 'Corpus Governance Gate',
      severity: 'error',
      message:
        'Translation license must be an open license (CC BY 4.0 / CC0 / verified PD); rights-restricted or missing licenses cannot merge.',
    });
  }

  // Rule 2: Corpus Division & Puram Grammar
  if (poem.corpusDivision === 'puram') {
    if (!poem.purathinai || !PURATHINAI_MATRIX[poem.purathinai]) {
      diagnostics.push({
        poemId: poem.id,
        ruleId: 'PURAM_TAXONOMY',
        citation: 'Tolkāppiyam Purattiṇaiyiyal',
        severity: 'error',
        message: 'Puram poem must declare a valid Purattiṇai (7 Tolkāppiyam or 3 expanded Purapporuḷ classes).',
      });
    }
    if (!poem.thurai || poem.thurai.trim().length < 3) {
      diagnostics.push({
        poemId: poem.id,
        ruleId: 'PURAM_THURAI',
        citation: 'Tolkāppiyam Purattiṇaiyiyal',
        severity: 'error',
        message: 'Puram poem must specify a classical tuṟai colophon.',
      });
    }
  } else {
    // Akam poem requires canonical Uripporuḷ
    if (!poem.uriporul) {
      diagnostics.push({
        poemId: poem.id,
        ruleId: 'AKAM_URIPORUL_REQUIRED',
        citation: 'Tolkāppiyam Akattiṇaiyiyal 3',
        severity: 'error',
        message: 'Uripporuḷ is indispensable in Akam poetry and governs the poem’s Tiṇai.',
      });
    } else if (poem.uriporul !== thinaiEntry.uriporul) {
      // Rule 3: Akattiṇaiyiyal 14–15 — Uripporuḷ cannot blend unless Nambi Akapporuḷ v. 251 override declared
      if (poem.nambiAkapporulOverride) {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'NAMBI_URIPORUL_OVERRIDE',
          citation: 'Nambi Akapporuḷ v. 251 / Ilampūraṇar',
          severity: 'info',
          message: `Uripporuḷ ${poem.uriporul} differs from ${thinaiEntry.name}’s canonical ${thinaiEntry.uriporul}; explicitly permitted via Nambi Akapporuḷ commentarial override.`,
        });
      } else {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'URIPORUL_MAYAKKAM_FORBIDDEN',
          citation: 'Tolkāppiyam Akattiṇaiyiyal 15',
          severity: 'error',
          message: `Uripporuḷ "${poem.uriporul}" violates ${thinaiEntry.name} (canonical: ${thinaiEntry.uriporul}). Everything except Uripporuḷ may blend unless a Nambi Akapporuḷ override is declared.`,
        });
      }
    }
  }

  // Rule 4: Akattiṇaiyiyal 14 — Two physical lands never merge
  if (
    poem.mutalporul.secondaryLand &&
    poem.mutalporul.secondaryLand !== poem.mutalporul.land
  ) {
    diagnostics.push({
      poemId: poem.id,
      ruleId: 'NILAM_MAYAKKAM_FORBIDDEN',
      citation: 'Tolkāppiyam Akattiṇaiyiyal 14',
      severity: 'error',
      message: `Physical lands "${poem.mutalporul.land}" and "${poem.mutalporul.secondaryLand}" cannot merge (nilaṉ oruṅku mayakkutal illena moḻipa).`,
    });
  }

  // Rule 5: Seasonal Perumpoluthu validation (Marutam & Neytal exempt — all 6 seasons canonical)
  if (
    poem.corpusDivision === 'akam' &&
    poem.mutalporul.perumpoluthu &&
    !thinaiEntry.allSeasonsExempt &&
    !thinaiEntry.canonicalSeasons.includes(poem.mutalporul.perumpoluthu)
  ) {
    diagnostics.push({
      poemId: poem.id,
      ruleId: 'SEASONAL_MAYAKKAM',
      citation: 'Tolkāppiyam Akattiṇaiyiyal 6–12',
      severity: 'warning',
      message: `Season "${poem.mutalporul.perumpoluthu}" lies outside ${thinaiEntry.name}’s canonical seasons (${thinaiEntry.canonicalSeasons.join(', ')}).`,
    });
  }

  // Rule 6: Akattiṇaiyiyal 21 — Cross-Thinai Karupporuḷ / Sirupoluthu Tiṇai Mayakkam detection
  const allKaruIds = [
    ...poem.karupporul.deity,
    ...poem.karupporul.flora,
    ...poem.karupporul.fauna,
    ...poem.karupporul.water,
  ];
  const detectedCrossThinais = new Set<ThinaiId>();

  for (const karuId of allKaruIds) {
    const karu = KARU_MAP[karuId];
    if (!karu) {
      diagnostics.push({
        poemId: poem.id,
        ruleId: 'UNKNOWN_KARUPPORUL',
        citation: 'Vault Schema Validation',
        severity: 'error',
        message: `Broken Karupporuḷ reference "${karuId}".`,
      });
      continue;
    }
    const matchesPrimary = karu.canonicalThinai === poem.thinai;
    const matchesSecondary = karu.secondaryThinai?.includes(poem.thinai) ?? false;
    if (!matchesPrimary && !matchesSecondary) {
      detectedCrossThinais.add(karu.canonicalThinai);
    }
  }

  if (
    poem.corpusDivision === 'akam' &&
    poem.mutalporul.sirupoluthu &&
    poem.mutalporul.sirupoluthu !== thinaiEntry.canonicalSirupoluthu
  ) {
    // Find which Thinai owns this Sirupoluthu
    for (const entry of Object.values(TOLKAPPIYAM_MATRIX)) {
      if (entry.canonicalSirupoluthu === poem.mutalporul.sirupoluthu) {
        detectedCrossThinais.add(entry.id);
      }
    }
  }

  if (poem.corpusDivision === 'akam') {
    for (const crossThinai of detectedCrossThinais) {
      if (poem.thinaiMayakkam.includes(crossThinai)) {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'DOCUMENTED_TINAI_MAYAKKAM',
          citation: 'Tolkāppiyam Akattiṇaiyiyal 21',
          severity: 'info',
          message: `Documented Tiṇai Mayakkam: ${TOLKAPPIYAM_MATRIX[crossThinai].name} motif/time blended cleanly into ${thinaiEntry.name}.`,
        });
      } else {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'UNDOCUMENTED_TINAI_MAYAKKAM',
          citation: 'Tolkāppiyam Akattiṇaiyiyal 21',
          severity: 'warning',
          message: `Undocumented Tiṇai Mayakkam detected with ${TOLKAPPIYAM_MATRIX[crossThinai].name}; list "${crossThinai}" in thinaiMayakkam if intentional.`,
        });
      }
    }
  }

  // Rule 7: Akattiṇaiyiyal 50 — Deities are strictly excluded from Uḷḷuṟai Uvamam
  if (poem.ullurai) {
    for (const elemId of poem.ullurai.literalElements) {
      const karu = KARU_MAP[elemId];
      if (!karu) {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'ULLURAI_UNKNOWN_ELEMENT',
          citation: 'Tolkāppiyam Akattiṇaiyiyal 50',
          severity: 'error',
          message: `Unknown Uḷḷuṟai element "${elemId}".`,
        });
      } else if (karu.category === 'deity') {
        diagnostics.push({
          poemId: poem.id,
          ruleId: 'ULLURAI_DEITY_FORBIDDEN',
          citation: 'Tolkāppiyam Akattiṇaiyiyal 50',
          severity: 'error',
          message: `Deity "${karu.label}" is strictly forbidden inside Uḷḷuṟai Uvamam (uḷḷuṟai teyvam oḻintatai nilam eṉak koḷḷum).`,
        });
      }
    }
  }

  // Rule 8: Attested places must resolve to verified gazetteer entries
  for (const placeId of poem.attestedPlaces) {
    if (!PLACE_MAP[placeId]) {
      diagnostics.push({
        poemId: poem.id,
        ruleId: 'UNKNOWN_ATTESTED_PLACE',
        citation: 'Textual Provenance Gate',
        severity: 'error',
        message: `Unverified attested place reference "${placeId}".`,
      });
    }
  }

  return diagnostics;
}

export function lintCorpus(poems: PoemRecord[]): LintReport {
  const diagnostics: LintDiagnostic[] = [];
  const byPoem: Record<string, LintDiagnostic[]> = {};
  let passedCount = 0;
  let errorCount = 0;
  let warningCount = 0;
  let infoCount = 0;

  for (const poem of poems) {
    const poemDiags = lintPoem(poem);
    byPoem[poem.id] = poemDiags;
    let hasError = false;
    for (const d of poemDiags) {
      diagnostics.push(d);
      if (d.severity === 'error') {
        errorCount++;
        hasError = true;
      } else if (d.severity === 'warning') {
        warningCount++;
      } else {
        infoCount++;
      }
    }
    if (!hasError) passedCount++;
  }

  return {
    totalPoems: poems.length,
    passedCount,
    errorCount,
    warningCount,
    infoCount,
    diagnostics,
    byPoem,
  };
}

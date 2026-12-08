import {
  ALIAS_DICTIONARY,
  FLAGSHIP_POEMS,
  KARUPPORUL_CATALOG,
  PATRONS_CATALOG,
  POETS_CATALOG,
} from '../data/corpus';
import { SANGAM_GAZETTEER } from '../data/gazetteer';
import { TOLKAPPIYAM_MATRIX } from '../data/tolkappiyamMatrix';
import type { GraphNodeType, ThinaiId } from '../data/types';

export interface SearchDocument {
  id: string;
  type: GraphNodeType;
  title: string;
  tamilTitle: string;
  thinai: ThinaiId | 'puram';
  subtitle: string;
  searchableText: string;
  tokens: string[];
}

export interface SearchResult {
  doc: SearchDocument;
  score: number;
  matchedTokens: string[];
}

const CHUNK_LIMIT = 8000;

let sharedSegmenter: Intl.Segmenter | null = null;
function getTamilSegmenter(): Intl.Segmenter | null {
  if (sharedSegmenter) return sharedSegmenter;
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    sharedSegmenter = new Intl.Segmenter('ta', { granularity: 'word' });
    return sharedSegmenter;
  }
  return null;
}

/**
 * Fold ISO-15919 Latin diacritics (kuṟiñci -> kurinci, pālai -> palai)
 * while keeping Unicode NFC Tamil combining vowel signs intact.
 */
export function foldSearchTerm(term: string): string {
  const nfc = term.normalize('NFC').replace(/[\u200C\u200D]/g, '');
  // Only decompose Latin characters; preserve Tamil script range (\u0B80-\u0BFF) untouched
  let out = '';
  for (const ch of nfc) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 0x0b80 && code <= 0x0bff) {
      out += ch;
    } else {
      out += ch
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
    }
  }
  return out.normalize('NFC');
}

/**
 * Tamil-safe tokenizer using Intl.Segmenter('ta', { granularity: 'word' })
 * with stanza/line chunking (< 8k chars) to avoid RangeError call-stack limits
 * on long Pattuppāṭṭu idylls.
 */
export function tokenizeBilingual(text: string): string[] {
  const nfc = text.normalize('NFC').replace(/[\u200C\u200D]/g, '');
  const segmenter = getTamilSegmenter();
  const tokens: string[] = [];

  const processChunk = (chunk: string) => {
    if (segmenter) {
      for (const seg of segmenter.segment(chunk)) {
        if (seg.isWordLike) {
          const folded = foldSearchTerm(seg.segment);
          if (folded.length > 0) tokens.push(folded);
        }
      }
    } else {
      for (const part of chunk.split(/[\s,.;:!?()[\]"'—–-]+/)) {
        const folded = foldSearchTerm(part);
        if (folded.length > 0) tokens.push(folded);
      }
    }
  };

  if (nfc.length <= CHUNK_LIMIT) {
    processChunk(nfc);
  } else {
    const lines = nfc.split(/\r?\n/);
    let buffer = '';
    for (const line of lines) {
      if (buffer.length + line.length + 1 > CHUNK_LIMIT) {
        if (buffer.length > 0) processChunk(buffer);
        buffer = line.length > CHUNK_LIMIT ? line.slice(0, CHUNK_LIMIT) : line;
      } else {
        buffer = buffer ? `${buffer}\n${line}` : line;
      }
    }
    if (buffer.length > 0) processChunk(buffer);
  }

  return tokens;
}

export function buildSearchIndex(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const poem of FLAGSHIP_POEMS) {
    const text = [
      poem.work,
      poem.workTamil,
      String(poem.poemNumber),
      poem.title,
      poem.titleTamil,
      poem.thinai,
      poem.purathinai ?? '',
      poem.thurai,
      poem.speaker,
      poem.moolam.join(' '),
      poem.transliteration.join(' '),
      poem.translation,
      poem.ullurai?.impliedMeaning ?? '',
      poem.iraicchi?.emotionalResonance ?? '',
    ].join(' ');
    docs.push({
      id: poem.id,
      type: 'poem',
      title: `${poem.work} ${poem.poemNumber} — ${poem.title}`,
      tamilTitle: poem.titleTamil,
      thinai: poem.corpusDivision === 'puram' ? 'puram' : poem.thinai,
      subtitle: `${poem.corpusDivision === 'puram' ? 'Puram' : 'Akam'} · ${TOLKAPPIYAM_MATRIX[poem.thinai].name}`,
      searchableText: foldSearchTerm(text),
      tokens: Array.from(new Set(tokenizeBilingual(text))),
    });
  }

  for (const place of SANGAM_GAZETTEER) {
    const text = [
      place.label,
      place.tamilName,
      place.classicalNames,
      place.dynasty,
      place.thinai,
      place.geomorphologyNote,
      place.archaeologyNote,
      ...place.names.map((n) => n.toponym),
    ].join(' ');
    docs.push({
      id: place.id,
      type: 'place',
      title: place.label,
      tamilTitle: place.tamilName,
      thinai: place.thinai,
      subtitle: `${place.dynasty} · ${place.certainty} (${place.elevationM} m)`,
      searchableText: foldSearchTerm(text),
      tokens: Array.from(new Set(tokenizeBilingual(text))),
    });
  }

  for (const karu of KARUPPORUL_CATALOG) {
    const text = [
      karu.label,
      karu.tamilName,
      karu.category,
      karu.canonicalThinai,
      ...karu.aliases,
      karu.description,
    ].join(' ');
    docs.push({
      id: karu.id,
      type: 'karupporul',
      title: karu.label,
      tamilTitle: karu.tamilName,
      thinai: karu.canonicalThinai,
      subtitle: `Karupporuḷ · ${karu.category}`,
      searchableText: foldSearchTerm(text),
      tokens: Array.from(new Set(tokenizeBilingual(text))),
    });
  }

  for (const poet of POETS_CATALOG) {
    const text = [poet.name, poet.tamilName, poet.era, poet.biography].join(' ');
    docs.push({
      id: poet.id,
      type: 'poet',
      title: poet.name,
      tamilTitle: poet.tamilName,
      thinai: 'puram',
      subtitle: `Sangam Poet · ${poet.era}`,
      searchableText: foldSearchTerm(text),
      tokens: Array.from(new Set(tokenizeBilingual(text))),
    });
  }

  for (const patron of PATRONS_CATALOG) {
    const text = [
      patron.name,
      patron.tamilName,
      patron.dynasty,
      patron.biography,
    ].join(' ');
    docs.push({
      id: patron.id,
      type: 'patron',
      title: patron.name,
      tamilTitle: patron.tamilName,
      thinai: 'puram',
      subtitle: `Patron · ${patron.dynasty}`,
      searchableText: foldSearchTerm(text),
      tokens: Array.from(new Set(tokenizeBilingual(text))),
    });
  }

  return docs;
}

export const SEARCH_INDEX = buildSearchIndex();

const MAX_SEARCH_QUERY_LENGTH = 256;

export function searchCorpus(
  query: string,
  filterType: GraphNodeType | 'all' = 'all',
  docs: SearchDocument[] = SEARCH_INDEX,
  limit = 24,
): SearchResult[] {
  const trimmed = query.trim().slice(0, MAX_SEARCH_QUERY_LENGTH);
  const filteredDocs =
    filterType === 'all' ? docs : docs.filter((d) => d.type === filterType);

  if (!trimmed) {
    return filteredDocs.slice(0, limit).map((doc) => ({
      doc,
      score: 1,
      matchedTokens: [],
    }));
  }

  const queryTokens = tokenizeBilingual(trimmed);
  if (queryTokens.length === 0) return [];

  // Resolve any canonical taxonomy aliases
  const aliasBoostIds = new Set<string>();
  for (const qt of queryTokens) {
    if (Object.hasOwn(ALIAS_DICTIONARY, qt)) {
      aliasBoostIds.add(ALIAS_DICTIONARY[qt]);
    }
  }

  const foldedTitle = (d: SearchDocument) =>
    foldSearchTerm(`${d.title} ${d.tamilTitle}`);

  const results: SearchResult[] = [];
  for (const doc of filteredDocs) {
    let score = 0;
    const matched = new Set<string>();
    const titleFolded = foldedTitle(doc);

    if (aliasBoostIds.has(doc.id)) {
      score += 12;
    }

    for (const qt of queryTokens) {
      let tokenScore = 0;
      if (doc.tokens.includes(qt)) {
        tokenScore = 6;
      } else if (doc.tokens.some((t) => t.startsWith(qt))) {
        tokenScore = 4;
      } else if (doc.searchableText.includes(qt)) {
        tokenScore = 2.5;
      }

      if (tokenScore > 0) {
        if (titleFolded.includes(qt)) tokenScore *= 1.8;
        score += tokenScore;
        matched.add(qt);
      }
    }

    if (score > 0 && matched.size >= Math.min(1, queryTokens.length)) {
      if (matched.size === queryTokens.length) score += 4;
      results.push({
        doc,
        score,
        matchedTokens: Array.from(matched),
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}

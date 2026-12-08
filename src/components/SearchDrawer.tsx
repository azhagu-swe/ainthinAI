import { useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import type { GraphNodeType } from '../data/types';
import { searchCorpus } from '../engine/bilingualSearch';
import { TamilText } from './TamilText';
import { ThinaiGlyph } from './ThinaiGlyph';
import { Drawer } from './ui/Drawer';
import { EmptyState } from './ui/EmptyState';
import { SegmentedControl } from './ui/SegmentedControl';

interface SearchDrawerProps {
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
}

const FILTER_TABS: { id: GraphNodeType | 'all'; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'poem', label: 'Poems' },
  { id: 'place', label: 'Places' },
  { id: 'karupporul', label: 'Karupporuḷ' },
  { id: 'poet', label: 'Poets' },
  { id: 'patron', label: 'Patrons' },
];

const ENTITY_TYPES: GraphNodeType[] = [
  'poem',
  'place',
  'karupporul',
  'poet',
  'patron',
];

const QUICK_QUERIES = [
  'நிலத்தினும்',
  'kurinci',
  'korkai',
  'poompuhar',
  'kapilar',
  'parambu',
];

export function SearchDrawer({ onClose, onSelectNode }: SearchDrawerProps) {
  const [query, setQuery] = useState('');
  const [filterType, setFilterType] = useState<GraphNodeType | 'all'>('all');
  const inputRef = useRef<HTMLInputElement | null>(null);
  const resultRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const results = useMemo(
    () => searchCorpus(query, filterType),
    [query, filterType],
  );

  // Exact counts per entity type (uncapped) so the filter tabs never lie.
  const counts = useMemo(() => {
    const map: Record<string, number> = {
      all: searchCorpus(query, 'all', undefined, 999).length,
    };
    for (const type of ENTITY_TYPES) {
      map[type] = searchCorpus(query, type, undefined, 999).length;
    }
    return map;
  }, [query]);

  const focusResult = (index: number) => {
    const list = resultRefs.current.filter(
      (el): el is HTMLButtonElement => el !== null,
    );
    if (list.length === 0) return;
    const next = ((index % list.length) + list.length) % list.length;
    list[next]?.focus();
  };

  return (
    <Drawer
      id="drawer-search"
      title="Bilingual Corpus Search"
      subtitle="Intl.Segmenter Tamil tokenization · ISO-15919 diacritic folding"
      onClose={onClose}
    >
      <div className="border-b border-divider px-5 py-4">
        <label htmlFor="bilingual-search-input" className="sr-only">
          Search Tamil verses, transliteration, places, or poets
        </label>
        <div className="relative flex items-center">
          <Search
            className="pointer-events-none absolute left-3 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            id="bilingual-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'ArrowDown') {
                event.preventDefault();
                focusResult(0);
              }
            }}
            placeholder="Search தமிழ், kuṟiñci, Korkai, Kapilar..."
            autoFocus
            className="min-h-[44px] w-full border border-line-strong bg-surface pl-9 pr-3 text-sm text-ink transition-colors placeholder:text-ink-muted focus:border-accent"
          />
        </div>

        <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
          <span>Try:</span>
          {QUICK_QUERIES.map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => setQuery(quick)}
              className="min-h-[28px] font-medium text-accent underline-offset-2 hover:underline"
            >
              {quick}
            </button>
          ))}
        </div>

        <SegmentedControl
          ariaLabel="Filter results by entity type"
          value={filterType}
          onChange={setFilterType}
          size="sm"
          className="mt-3"
          items={FILTER_TABS.map((tab) => ({
            ...tab,
            count: counts[tab.id],
          }))}
        />

        <p aria-live="polite" className="mt-2 text-xs text-ink-muted">
          {query.trim()
            ? `${results.length} matching record${results.length === 1 ? '' : 's'}`
            : `Showing ${results.length} suggested record${results.length === 1 ? '' : 's'}`}
        </p>
      </div>

      <div className="divide-y divide-divider px-5">
        {results.length === 0 ? (
          <EmptyState
            icon={<Search className="h-4 w-4" aria-hidden="true" />}
            title="No matching records found"
            description="Try Tamil script, ISO-15919 transliteration without diacritics (e.g. kurinci), or a Sangam place name."
          />
        ) : (
          results.map(({ doc, matchedTokens }, index) => (
            <button
              key={doc.id}
              ref={(el) => {
                resultRefs.current[index] = el;
              }}
              type="button"
              onClick={() => {
                onSelectNode(doc.id);
                onClose();
              }}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown') {
                  event.preventDefault();
                  focusResult(index + 1);
                } else if (event.key === 'ArrowUp') {
                  event.preventDefault();
                  if (index === 0) inputRef.current?.focus();
                  else focusResult(index - 1);
                }
              }}
              className="block min-h-[44px] w-full py-3 text-left transition-colors hover:bg-surface active:translate-y-px"
            >
              <div className="flex items-center gap-2">
                <ThinaiGlyph thinai={doc.thinai} size={13} />
                <span className="truncate text-sm font-medium text-ink">
                  {doc.title}
                </span>
              </div>
              <div className="mt-0.5 flex items-center justify-between gap-2 pl-5 text-xs text-ink-muted">
                <TamilText className="truncate text-accent">
                  {doc.tamilTitle}
                </TamilText>
                <span className="shrink-0">{doc.subtitle}</span>
              </div>
              {matchedTokens.length > 0 && (
                <div className="mt-1 flex flex-wrap gap-1 pl-5">
                  {matchedTokens.slice(0, 4).map((token) => (
                    <span
                      key={token}
                      className="border border-line bg-surface-folio px-1.5 py-0.5 font-mono text-[10px] text-ink-muted"
                    >
                      {token}
                    </span>
                  ))}
                </div>
              )}
            </button>
          ))
        )}
      </div>
    </Drawer>
  );
}

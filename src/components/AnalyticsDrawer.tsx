import { ArrowRight, Network } from 'lucide-react';
import { useMemo, useState } from 'react';
import { KNOWLEDGE_GRAPH } from '../data/corpus';
import { THINAI_ORDER, TOLKAPPIYAM_MATRIX } from '../data/tolkappiyamMatrix';
import {
  computeAnthologyProfiles,
  findShortestPath,
  getTopCentralityHubs,
} from '../engine/graphAnalytics';
import { ThinaiGlyph } from './ThinaiGlyph';
import { Drawer } from './ui/Drawer';

interface AnalyticsDrawerProps {
  onClose: () => void;
  onSelectNode: (nodeId: string) => void;
  onHighlightPath: (nodeIds: string[]) => void;
  onSwitchToGraph: () => void;
}

export function AnalyticsDrawer({
  onClose,
  onSelectNode,
  onHighlightPath,
  onSwitchToGraph,
}: AnalyticsDrawerProps) {
  const [startId, setStartId] = useState('kuruntokai-003');
  const [targetId, setTargetId] = useState('purananuru-109');

  const selectableNodes = useMemo(
    () =>
      [...KNOWLEDGE_GRAPH.nodes]
        .filter((n) => n.type !== 'thinai')
        .sort((a, b) => a.label.localeCompare(b.label)),
    [],
  );

  const pathResult = useMemo(
    () => findShortestPath(startId, targetId),
    [startId, targetId],
  );

  const anthologyProfiles = useMemo(() => computeAnthologyProfiles(), []);
  const hubs = useMemo(() => getTopCentralityHubs(6), []);

  return (
    <Drawer
      id="drawer-analytics"
      title="Corpus Analytics & Paths"
      subtitle="Shortest-path traversal · 5-bar normalized ecological profiles"
      onClose={onClose}
      className="md:max-w-md"
    >
      <div className="space-y-6 px-5 py-4">
        {/* 1. Shortest Path Explorer */}
        <section>
          <h3 className="text-xs font-semibold text-ink-muted">
            Poetic Network Shortest Path
          </h3>
          <div className="mt-2.5 grid grid-cols-1 gap-2">
            <div>
              <label
                htmlFor="path-start"
                className="block text-xs text-ink-muted"
              >
                Origin Entity
              </label>
              <select
                id="path-start"
                value={startId}
                onChange={(e) => setStartId(e.target.value)}
                className="mt-0.5 min-h-[36px] w-full border border-line-strong bg-surface px-2 text-xs text-ink"
              >
                {selectableNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    [{n.type}] {n.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="path-target"
                className="block text-xs text-ink-muted"
              >
                Target Entity
              </label>
              <select
                id="path-target"
                value={targetId}
                onChange={(e) => setTargetId(e.target.value)}
                className="mt-0.5 min-h-[36px] w-full border border-line-strong bg-surface px-2 text-xs text-ink"
              >
                {selectableNodes.map((n) => (
                  <option key={n.id} value={n.id}>
                    [{n.type}] {n.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 border border-line bg-surface p-3">
            {pathResult.found ? (
              <>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink">
                    Path Found ({pathResult.hops}{' '}
                    {pathResult.hops === 1 ? 'hop' : 'hops'})
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onHighlightPath(pathResult.nodeIds);
                      onSwitchToGraph();
                    }}
                    className="flex items-center gap-1 font-medium text-accent hover:underline"
                  >
                    <Network className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show in 3D Graph</span>
                  </button>
                </div>
                <ol className="mt-2.5 space-y-1.5 text-xs">
                  {pathResult.nodeIds.map((nid, idx) => {
                    const node = KNOWLEDGE_GRAPH.nodeMap[nid];
                    const edge = pathResult.edges[idx];
                    return (
                      <li key={nid}>
                        <button
                          type="button"
                          onClick={() => onSelectNode(nid)}
                          className="flex items-center gap-1.5 font-medium text-ink hover:text-accent"
                        >
                          <ThinaiGlyph thinai={node.thinai} size={11} />
                          <span>{node.label}</span>
                        </button>
                        {edge && (
                          <div className="ml-4 flex items-center gap-1 text-xs text-ink-muted">
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                            <span>{edge.type.replace(/_/g, ' ').toLowerCase()}</span>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </>
            ) : (
              <p className="text-xs text-ink-muted">
                No connecting path found between these two entities.
              </p>
            )}
          </div>
        </section>

        {/* 2. Normalized 5-Bar Horizontal Ecological Profiles per Anthology */}
        <section className="border-t border-line pt-5">
          <h3 className="text-xs font-semibold text-ink-muted">
            5-Thinai Ecological Profile by Anthology
          </h3>
          <p className="mt-1 text-xs text-ink-muted">
            Normalized horizontal bars compare landscape distributions accurately across books.
          </p>

          {/* Compact Legend */}
          <div className="mt-2.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-ink-muted">
            {THINAI_ORDER.map((tId) => (
              <span key={tId} className="inline-flex items-center gap-1">
                <ThinaiGlyph thinai={tId} size={10} />
                <span>{TOLKAPPIYAM_MATRIX[tId].name}</span>
              </span>
            ))}
          </div>

          <div className="mt-3 space-y-3.5">
            {anthologyProfiles.map((prof) => (
              <div key={prof.work} className="space-y-1">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-medium text-ink">{prof.work}</span>
                  <span className="font-mono-tabular text-xs text-ink-muted">
                    {prof.totalPoems} {prof.totalPoems === 1 ? 'poem' : 'poems'}
                  </span>
                </div>
                <div
                  className="flex h-3 w-full overflow-hidden border border-line bg-surface-folio"
                  role="img"
                  aria-label={`${prof.work} Thinai distribution`}
                >
                  {THINAI_ORDER.map((tId) => {
                    const pct = Math.round(prof.proportions[tId] * 100);
                    if (pct === 0) return null;
                    return (
                      <div
                        key={tId}
                        style={{
                          width: `${pct}%`,
                          backgroundColor: TOLKAPPIYAM_MATRIX[tId].color,
                        }}
                        title={`${TOLKAPPIYAM_MATRIX[tId].name}: ${pct}%`}
                      />
                    );
                  })}
                </div>
                <div className="flex flex-wrap gap-x-2.5 text-xs font-mono-tabular text-ink-muted">
                  {THINAI_ORDER.filter((tId) => prof.counts[tId] > 0).map((tId) => (
                    <span key={tId}>
                      {TOLKAPPIYAM_MATRIX[tId].name}{' '}
                      {Math.round(prof.proportions[tId] * 100)}%
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Degree Centrality Hubs */}
        <section className="border-t border-line pt-5">
          <h3 className="text-xs font-semibold text-ink-muted">
            Highest-Degree Network Hubs
          </h3>
          <div className="mt-2 divide-y divide-divider border-y border-divider">
            {hubs.map(({ node, degree }) => (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectNode(node.id)}
                className="flex w-full items-center justify-between py-2 text-left text-xs hover:text-accent"
              >
                <span className="flex items-center gap-2 font-medium text-ink">
                  <ThinaiGlyph thinai={node.thinai} size={11} />
                  <span>{node.label}</span>
                </span>
                <span className="font-mono-tabular text-ink-muted">
                  {degree} links
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>
    </Drawer>
  );
}

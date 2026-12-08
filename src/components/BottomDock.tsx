import { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Compass,
  Minus,
  Plus,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import { SIRUPOLUTHU_MATRIX, TOLKAPPIYAM_MATRIX } from '../data/tolkappiyamMatrix';
import type { GraphLens, SirupoluthuId, ViewMode } from '../data/types';
import type { ExplorerActions, ExplorerState } from '../hooks/useExplorerState';
import { ThinaiGlyph } from './ThinaiGlyph';
import { TamilText } from './TamilText';
import { IconButton } from './ui/IconButton';
import { SegmentedControl } from './ui/SegmentedControl';
import { Select } from './ui/Select';

interface BottomDockProps {
  explorer: ExplorerState;
  actions: ExplorerActions;
  hasLeftDrawer: boolean;
  hasRightDrawer: boolean;
  onPan: (dx: number, dz: number) => void;
  onZoom: (delta: number) => void;
  onCyclePoem: (dir: 1 | -1) => void;
  onResetView: () => void;
}

const SIRUPOLUTHU_OPTIONS: { id: SirupoluthuId | 'auto'; label: string }[] = [
  { id: 'auto', label: 'Auto' },
  { id: 'vaikarai', label: 'Vaikaṟai' },
  { id: 'kalai', label: 'Kālai' },
  { id: 'nanpakal', label: 'Naṇpakal' },
  { id: 'erpadu', label: 'Eṟpāṭu' },
  { id: 'malai', label: 'Mālai' },
  { id: 'yamam', label: 'Yāmam' },
];

const VIEW_OPTIONS: { id: ViewMode; label: string }[] = [
  { id: 'map', label: '3D Map' },
  { id: 'graph', label: '3D Graph' },
  { id: 'table', label: 'Archive' },
];

const LENS_OPTIONS: { id: GraphLens; label: string }[] = [
  { id: 'literal', label: 'Literal' },
  { id: 'ullurai', label: 'Uḷḷuṟai' },
  { id: 'iraicchi', label: 'Iṟaicchi' },
  { id: 'resonance', label: 'Resonance' },
];

export function BottomDock({
  explorer,
  actions,
  hasLeftDrawer,
  hasRightDrawer,
  onPan,
  onZoom,
  onCyclePoem,
  onResetView,
}: BottomDockProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);
  const thinaiInfo = TOLKAPPIYAM_MATRIX[explorer.activeThinai];
  const activeTimeLabel =
    explorer.timeOverride === 'auto'
      ? thinaiInfo.sirupoluthuLabel
      : `${SIRUPOLUTHU_MATRIX[explorer.timeOverride].label} (${SIRUPOLUTHU_MATRIX[explorer.timeOverride].hours})`;

  const anyDrawerOpen = hasLeftDrawer || hasRightDrawer;
  const positionClass = [
    'pointer-events-none fixed bottom-2.5 z-20 flex-col items-center px-3 md:bottom-3',
    anyDrawerOpen ? 'hidden md:flex' : 'flex',
    hasLeftDrawer ? 'left-0 md:left-[var(--drawer-left-width)]' : 'left-0',
    hasRightDrawer ? 'right-0 md:right-[var(--drawer-right-width)]' : 'right-0',
  ].join(' ');

  const showsCamera = explorer.viewMode !== 'table';

  return (
    <div className={positionClass}>
      {/* Collapse / Expand Zenith Mode Toggle */}
      <button
        type="button"
        onClick={actions.toggleDock}
        aria-expanded={!explorer.dockCollapsed}
        aria-label={explorer.dockCollapsed ? 'Show explorer controls' : 'Hide explorer controls'}
        className="pointer-events-auto mb-1 flex min-h-[44px] items-center gap-1.5 border border-line-strong bg-surface-elevated px-2.5 py-0.5 text-xs font-medium text-ink shadow-sm transition-colors hover:border-accent hover:text-accent active:translate-y-px md:min-h-[28px]"
      >
        {explorer.dockCollapsed ? (
          <>
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Show Controls</span>
          </>
        ) : (
          <>
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Hide Controls</span>
          </>
        )}
      </button>

      {/* Main Dock Panel — opaque archival parchment (no backdrop-filter over WebGL) */}
      {!explorer.dockCollapsed && (
        <div
          role="region"
          aria-label="Explorer Controls"
          className="pointer-events-auto w-full max-w-[1060px] border border-line-strong bg-surface-elevated px-2.5 py-2 shadow-sm md:px-3.5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Always-visible primary controls */}
            <SegmentedControl
              ariaLabel="Explorer view mode"
              value={explorer.viewMode}
              onChange={actions.setView}
              tone="accent"
              items={VIEW_OPTIONS}
            />

            {explorer.viewMode === 'map' && (
              <SegmentedControl
                ariaLabel="Paleocoastline Era"
                value={explorer.era}
                onChange={actions.setEra}
                size="sm"
                items={[
                  { id: 'early-sangam', label: 'Early Sangam' },
                  { id: 'modern', label: 'Modern Coast' },
                ]}
              />
            )}

            {explorer.viewMode === 'graph' && (
              <SegmentedControl
                ariaLabel="Knowledge Graph Lens"
                value={explorer.lens}
                onChange={actions.setLens}
                size="sm"
                wrap
                items={LENS_OPTIONS}
              />
            )}

            {showsCamera && (
              <button
                type="button"
                onClick={() => setShowAdvanced((value) => !value)}
                aria-expanded={showAdvanced}
                className="flex min-h-[44px] items-center gap-1.5 border border-line bg-surface px-2.5 text-xs font-medium text-ink-muted transition-colors hover:border-accent hover:text-ink active:translate-y-px md:min-h-[36px]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{showAdvanced ? 'Fewer controls' : 'More controls'}</span>
              </button>
            )}
          </div>

          {/* Secondary controls, revealed on demand (Hick's Law) */}
          {showsCamera && showAdvanced && (
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-divider pt-2">
              <Select
                id="sirupoluthu-select"
                label="Sirupoḻutu Time of Day"
                hideLabel
                value={explorer.timeOverride}
                onChange={(value) =>
                  actions.setTime(value as SirupoluthuId | 'auto')
                }
                options={SIRUPOLUTHU_OPTIONS.map((option) => ({
                  value: option.id,
                  label: option.label,
                }))}
                className="w-auto"
              />

              <div
                role="group"
                aria-label="Camera and node navigation"
                className="flex flex-wrap items-center gap-1"
              >
                <IconButton
                  label="Pan West"
                  onClick={() => onPan(-1, 0)}
                  icon={<ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <IconButton
                  label="Pan North"
                  onClick={() => onPan(0, -1)}
                  icon={<ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <IconButton
                  label="Pan South"
                  onClick={() => onPan(0, 1)}
                  icon={<ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <IconButton
                  label="Pan East"
                  onClick={() => onPan(1, 0)}
                  icon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <IconButton
                  label="Zoom In"
                  onClick={() => onZoom(-1)}
                  icon={<Plus className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <IconButton
                  label="Zoom Out"
                  onClick={() => onZoom(1)}
                  icon={<Minus className="h-3.5 w-3.5" aria-hidden="true" />}
                />
                <button
                  type="button"
                  onClick={() => onCyclePoem(-1)}
                  aria-label="Previous poem"
                  className="flex min-h-[44px] items-center gap-1 border border-line bg-surface px-2 text-xs font-medium text-ink transition-colors hover:border-accent active:translate-y-px md:min-h-[32px]"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>
                <button
                  type="button"
                  onClick={() => onCyclePoem(1)}
                  aria-label="Next poem"
                  className="flex min-h-[44px] items-center gap-1 border border-line bg-surface px-2 text-xs font-medium text-ink transition-colors hover:border-accent active:translate-y-px md:min-h-[32px]"
                >
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Next Poem</span>
                </button>
                <IconButton
                  label="Reset camera view"
                  onClick={onResetView}
                  icon={<RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
                />
              </div>
            </div>
          )}

          {/* Quiet Unboxed Editorial Metadata Strip (Zero Pills) */}
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-divider pt-1.5 text-xs text-ink-muted">
            <div className="flex flex-wrap items-center gap-2">
              <ThinaiGlyph thinai={explorer.activeThinai} size={12} />
              <span className="font-medium text-ink">
                {thinaiInfo.name} (<TamilText>{thinaiInfo.tamilName}</TamilText>)
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{activeTimeLabel}</span>
              <span aria-hidden="true">·</span>
              <span>Uripporuḷ: {thinaiInfo.uriporul}</span>
            </div>
            <div className="hidden text-xs text-ink-muted md:block">
              {explorer.viewMode === 'map'
                ? explorer.era === 'early-sangam'
                  ? 'Early Sangam Paleocoastline: Korkai bay shifted ~6 km west · Poompuhar shelf exposed east'
                  : 'Modern Shoreline: Korkai stranded ~6 km inland · Poompuhar brick wharf submerged offshore'
                : explorer.viewMode === 'graph'
                  ? `Active Lens: ${explorer.lens.charAt(0).toUpperCase() + explorer.lens.slice(1)} · Non-color 3D silhouettes active`
                  : 'WCAG 2.2 AA 2D Archive Table · Keyboard & screen-reader catalog'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

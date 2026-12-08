import type {
  DrawerMode,
  EraMode,
  GraphLens,
  SirupoluthuId,
  ViewMode,
} from '../data/types';

export interface UrlExplorerState {
  view: ViewMode;
  node: string | null;
  era: EraMode;
  lens: GraphLens;
  time: SirupoluthuId | 'auto';
  panel: DrawerMode;
}

const VALID_VIEWS = new Set<ViewMode>(['map', 'graph', 'table']);
const VALID_ERAS = new Set<EraMode>(['early-sangam', 'modern']);
const VALID_LENSES = new Set<GraphLens>([
  'literal',
  'ullurai',
  'iraicchi',
  'resonance',
]);
const VALID_TIMES = new Set<SirupoluthuId | 'auto'>([
  'auto',
  'vaikarai',
  'kalai',
  'nanpakal',
  'erpadu',
  'malai',
  'yamam',
]);
const VALID_PANELS = new Set<DrawerMode>([
  'none',
  'search',
  'linter',
  'analytics',
  'audio',
  'settings',
]);

const VALID_NODE_ID_RE = /^[a-z0-9][a-z0-9_-]{0,127}$/i;

function sanitizeNodeParam(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!VALID_NODE_ID_RE.test(trimmed)) return null;
  if (
    trimmed === '__proto__' ||
    trimmed === 'constructor' ||
    trimmed === 'prototype'
  ) {
    return null;
  }
  return trimmed;
}

export function parseUrlState(search: string): UrlExplorerState {
  const params = new URLSearchParams(search);
  const rawView = params.get('view') as ViewMode | null;
  const rawEra = params.get('era') as EraMode | null;
  const rawLens = params.get('lens') as GraphLens | null;
  const rawTime = params.get('time') as (SirupoluthuId | 'auto') | null;
  const rawPanel = params.get('panel') as DrawerMode | null;
  const node = sanitizeNodeParam(params.get('node'));

  return {
    view: rawView && VALID_VIEWS.has(rawView) ? rawView : 'map',
    node,
    era: rawEra && VALID_ERAS.has(rawEra) ? rawEra : 'early-sangam',
    lens: rawLens && VALID_LENSES.has(rawLens) ? rawLens : 'literal',
    time: rawTime && VALID_TIMES.has(rawTime) ? rawTime : 'auto',
    panel: rawPanel && VALID_PANELS.has(rawPanel) ? rawPanel : 'none',
  };
}

export const DEFAULT_URL_STATE: UrlExplorerState = {
  view: 'map',
  node: null,
  era: 'early-sangam',
  lens: 'literal',
  time: 'auto',
  panel: 'none',
};

export function serializeUrlState(state: UrlExplorerState): string {
  const params = new URLSearchParams();
  // Only encode non-default state so shared URLs stay short and readable.
  if (state.view !== DEFAULT_URL_STATE.view) params.set('view', state.view);
  if (state.node) params.set('node', state.node);
  if (state.era !== DEFAULT_URL_STATE.era) params.set('era', state.era);
  if (state.lens !== DEFAULT_URL_STATE.lens) params.set('lens', state.lens);
  if (state.time !== DEFAULT_URL_STATE.time) params.set('time', state.time);
  if (state.panel !== DEFAULT_URL_STATE.panel) params.set('panel', state.panel);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/**
 * Shared palette for the WebGL scene. Kept in one place so the 3D world and
 * the DOM design tokens cannot drift apart.
 */
export const SCENE_COLORS = {
  archivalWash: '#EAE1D2',
  graphBackground: '#EFE9DC',
  fogBase: '#E4DACB',
  hemiSky: '#C5DDF0',
  hemiGround: '#5A4E3B',
  warmKey: '#FFE5BC',
  coolRim: '#8FAEC2',
  selection: '#8C3B1F',
} as const;

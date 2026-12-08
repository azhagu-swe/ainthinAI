export type ThemeId = 'light' | 'dark' | 'paper' | 'abyss';
export type ThemePreference = ThemeId | 'system';

export interface ThemeSwatches {
  bg: string;
  card: string;
  border: string;
  text: string;
  accent: string;
}

export interface ThemeMeta {
  id: ThemeId;
  isDark: boolean;
  themeColor: string;
  swatches: ThemeSwatches;
}

export const THEME_ORDER: readonly ThemeId[] = [
  'light',
  'dark',
  'paper',
  'abyss',
];

export const THEME_META: Record<ThemeId, ThemeMeta> = {
  light: {
    id: 'light',
    isDark: false,
    themeColor: '#FFFFFF',
    swatches: {
      bg: '#FFFFFF',
      card: '#F1F5F9',
      border: '#CBD5E1',
      text: '#0F172A',
      accent: '#9A3412',
    },
  },
  dark: {
    id: 'dark',
    isDark: true,
    themeColor: '#111318',
    swatches: {
      bg: '#111318',
      card: '#1E222B',
      border: '#3B4252',
      text: '#F1F5F9',
      accent: '#EA8C55',
    },
  },
  paper: {
    id: 'paper',
    isDark: false,
    themeColor: '#F7F3E8',
    swatches: {
      bg: '#F7F3E8',
      card: '#EFE9D8',
      border: '#C6BAA4',
      text: '#292524',
      accent: '#8C3B1F',
    },
  },
  abyss: {
    id: 'abyss',
    isDark: true,
    themeColor: '#04070D',
    swatches: {
      bg: '#04070D',
      card: '#0C1220',
      border: '#24324D',
      text: '#E2E8F0',
      accent: '#38BDF8',
    },
  },
};

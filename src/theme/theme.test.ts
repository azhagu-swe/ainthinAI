import assert from 'node:assert/strict';
import test from 'node:test';
import {
  getNextTheme,
  isThemeId,
  isThemePreference,
  resolveTheme,
} from './ThemeProvider';
import { THEME_META, THEME_ORDER } from './types';

test('resolveTheme maps system preference to paper (light) or dark', () => {
  assert.equal(resolveTheme('system', false), 'paper');
  assert.equal(resolveTheme('system', true), 'dark');
});

test('resolveTheme preserves explicit themes regardless of OS color scheme', () => {
  for (const id of THEME_ORDER) {
    assert.equal(resolveTheme(id, false), id);
    assert.equal(resolveTheme(id, true), id);
  }
});

test('getNextTheme cycles deterministically through all 4 themes', () => {
  assert.equal(getNextTheme('light'), 'dark');
  assert.equal(getNextTheme('dark'), 'paper');
  assert.equal(getNextTheme('paper'), 'abyss');
  assert.equal(getNextTheme('abyss'), 'light');
});

test('theme guards and metadata cover all 4 modes', () => {
  assert.equal(isThemeId('abyss'), true);
  assert.equal(isThemeId('system'), false);
  assert.equal(isThemePreference('system'), true);
  assert.equal(isThemePreference('unknown'), false);
  assert.equal(THEME_META.light.isDark, false);
  assert.equal(THEME_META.paper.isDark, false);
  assert.equal(THEME_META.dark.isDark, true);
  assert.equal(THEME_META.abyss.isDark, true);
});

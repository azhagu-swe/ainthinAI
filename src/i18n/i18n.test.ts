import test from 'node:test';
import assert from 'node:assert/strict';
import { interpolate, pluralKey, resolveTranslation } from './format';
import { en } from './locales/en';
import { ta } from './locales/ta';

test('interpolate replaces named variables and keeps unknown placeholders', () => {
  assert.equal(
    interpolate('Language changed to {{language}}.', { language: 'தமிழ்' }),
    'Language changed to தமிழ்.',
  );
  assert.equal(interpolate('Hi {{name}} {{missing}}', { name: 'A' }), 'Hi A {{missing}}');
});

test('Tamil dictionary never defines a key missing from English', () => {
  const englishKeys = new Set(Object.keys(en));
  for (const key of Object.keys(ta)) {
    assert.ok(englishKeys.has(key), `unknown Tamil key: ${key}`);
  }
});

test('missing Tamil key falls back to English (never a raw key)', () => {
  const partial: Record<string, string> = {};
  assert.equal(
    resolveTranslation(partial, en, 'settings.title'),
    'Settings',
  );
});

test('plural keys follow each locale’s plural rules', () => {
  assert.equal(pluralKey('search.results', 'en', 1), 'search.results_one');
  assert.equal(pluralKey('search.results', 'en', 2), 'search.results_other');
  assert.equal(pluralKey('search.results', 'ta', 1), 'search.results_one');
  assert.equal(pluralKey('search.results', 'ta', 5), 'search.results_other');
});

test('English has one/other forms for every plural base used in the UI', () => {
  const bases = [
    'search.results',
    'search.suggestions',
    'common.poems',
    'analytics.pathFound',
    'linter.blocked',
    'table.tabPoems',
  ];
  for (const base of bases) {
    assert.ok(`${base}_one` in en, `missing ${base}_one`);
    assert.ok(`${base}_other` in en, `missing ${base}_other`);
  }
});

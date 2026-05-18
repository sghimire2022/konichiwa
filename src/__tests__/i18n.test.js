/**
 * Tests for src/utils/i18n.js
 *
 * Validates: Requirements 12.3, 12.5
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { LABELS, t } from '../utils/i18n.js';

// ─── Unit tests ───────────────────────────────────────────────────────────────

describe('LABELS map', () => {
  it('exports a non-empty object', () => {
    expect(typeof LABELS).toBe('object');
    expect(Object.keys(LABELS).length).toBeGreaterThan(0);
  });

  it('every entry has both en and ja translations', () => {
    for (const [key, entry] of Object.entries(LABELS)) {
      expect(typeof entry.en, `LABELS['${key}'].en should be a string`).toBe('string');
      expect(typeof entry.ja, `LABELS['${key}'].ja should be a string`).toBe('string');
      expect(entry.en.length, `LABELS['${key}'].en should not be empty`).toBeGreaterThan(0);
      expect(entry.ja.length, `LABELS['${key}'].ja should not be empty`).toBeGreaterThan(0);
    }
  });

  it('covers all 7 navigation tabs', () => {
    const navTabs = ['home', 'study', 'grammar', 'kana', 'kanji', 'exam', 'me'];
    for (const tab of navTabs) {
      expect(LABELS[`nav.${tab}`], `nav.${tab} should be in LABELS`).toBeDefined();
    }
  });
});

describe('t() function', () => {
  it('returns English label for known key with language "en"', () => {
    expect(t('nav.home', 'en')).toBe('Home');
    expect(t('nav.study', 'en')).toBe('Review');
    expect(t('rating.again', 'en')).toBe('Again');
    expect(t('rating.good', 'en')).toBe('Good');
  });

  it('returns Japanese label for known key with language "ja"', () => {
    expect(t('nav.home', 'ja')).toBe('ホーム');
    expect(t('nav.study', 'ja')).toBe('復習');
    expect(t('rating.again', 'ja')).toBe('もう一度');
  });

  it('defaults to English when language is omitted', () => {
    expect(t('nav.home')).toBe('Home');
    expect(t('common.words')).toBe('Words');
  });

  it('returns the key itself for unknown keys', () => {
    expect(t('nonexistent.key', 'en')).toBe('nonexistent.key');
    expect(t('nonexistent.key', 'ja')).toBe('nonexistent.key');
  });

  it('falls back to English for an unsupported language code', () => {
    expect(t('nav.home', 'fr')).toBe('Home');
    expect(t('nav.home', 'zh')).toBe('Home');
  });
});

// ─── Property tests ───────────────────────────────────────────────────────────

describe('Property: t() always returns a non-empty string for valid keys', () => {
  /**
   * **Validates: Requirements 12.3, 12.5**
   *
   * For every key in LABELS and every supported language,
   * t(key, language) must return a non-empty string.
   */
  it('returns a non-empty string for all LABELS keys in en and ja', () => {
    const allKeys = Object.keys(LABELS);
    const languages = ['en', 'ja'];

    fc.assert(
      fc.property(
        fc.constantFrom(...allKeys),
        fc.constantFrom(...languages),
        (key, lang) => {
          const result = t(key, lang);
          expect(typeof result).toBe('string');
          expect(result.length).toBeGreaterThan(0);
        },
      ),
      { numRuns: 200 },
    );
  });

  /**
   * **Validates: Requirements 12.3, 12.5**
   *
   * For any unknown key, t() must return the key itself (never throws,
   * never returns empty string or undefined).
   */
  it('returns the key for any unknown key string', () => {
    fc.assert(
      fc.property(
        // Generate keys that are unlikely to exist in LABELS
        fc.string({ minLength: 1, maxLength: 30 }).filter(
          (s) => !(s in LABELS) && s.length > 0,
        ),
        fc.constantFrom('en', 'ja'),
        (unknownKey, lang) => {
          const result = t(unknownKey, lang);
          expect(typeof result).toBe('string');
          expect(result).toBe(unknownKey);
        },
      ),
      { numRuns: 100 },
    );
  });
});

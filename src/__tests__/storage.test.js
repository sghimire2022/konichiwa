/**
 * Property tests for storage utilities
 *
 * Property 29: Reset progress clears only namespaced keys
 * Property 36: Persistence layer namespace invariant
 *
 * Validates: Requirements 1.5, 12.7
 *
 * Note: The test environment uses jsdom. The storage module uses an in-memory
 * fallback when localStorage is unavailable. We force the in-memory path by
 * directly manipulating the module's internal state via the exported API.
 */

import { describe, it, expect, beforeEach, vi } from 'vitest';
import * as fc from 'fast-check';

// ---------------------------------------------------------------------------
// We need to control whether the storage module uses localStorage or the
// in-memory fallback. In jsdom, localStorage exists but may behave differently.
// We reset state between tests by calling clearNamespace and setItem/removeItem.
// ---------------------------------------------------------------------------

// Import the storage module under test
import {
  KEYS,
  setItem,
  getItem,
  removeItem,
  clearNamespace,
  isStoragePersisted,
} from '../utils/storage.js';

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const NAMESPACE = 'konichiwa.v2.';

/**
 * Write a set of key-value pairs using setItem, then return the keys written.
 */
function writeAll(pairs) {
  for (const [k, v] of pairs) {
    setItem(k, v);
  }
}

/**
 * Check whether a key is currently readable (non-null) via getItem.
 */
function isPresent(key) {
  // We stored values as JSON; getItem returns parsed value or null.
  // We use a sentinel fallback that differs from null to detect absence.
  const ABSENT = '__absent__';
  return getItem(key, ABSENT) !== ABSENT;
}

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------

/**
 * Generates a safe key string: alphanumeric + dots, no leading dot.
 * Avoids the namespace prefix so we can control which keys are namespaced.
 */
const safeKeySegment = fc.stringMatching(/^[a-z][a-z0-9]{0,15}$/);

/** A key that does NOT start with the konichiwa.v2. namespace */
const nonNamespacedKey = safeKeySegment.map((s) => `other.${s}`);

/** A key that DOES start with the konichiwa.v2. namespace */
const namespacedKey = safeKeySegment.map((s) => `${NAMESPACE}${s}`);

/** A simple JSON-serialisable value */
const simpleValue = fc.oneof(
  fc.integer(),
  fc.string({ maxLength: 20 }),
  fc.boolean(),
);

// ---------------------------------------------------------------------------
// Property 29: Reset progress clears only namespaced keys
//
// Validates: Requirements 1.5, 12.7
//
// Generate arbitrary key-value pairs, some with the `konichiwa.v2.` prefix
// and some without. After calling clearNamespace('konichiwa.v2.'), verify
// that all `konichiwa.v2.*` keys are gone but non-namespaced keys remain.
// ---------------------------------------------------------------------------

describe('Property 29: Reset progress clears only namespaced keys', () => {
  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * For any combination of namespaced and non-namespaced keys:
   * - After clearNamespace('konichiwa.v2.'), every namespaced key must be absent.
   * - Every non-namespaced key must still be present.
   */
  it('clears konichiwa.v2.* keys and leaves other keys intact', () => {
    fc.assert(
      fc.property(
        // Generate 1–8 namespaced keys with values
        fc.array(fc.tuple(namespacedKey, simpleValue), { minLength: 1, maxLength: 8 }),
        // Generate 1–8 non-namespaced keys with values
        fc.array(fc.tuple(nonNamespacedKey, simpleValue), { minLength: 1, maxLength: 8 }),
        (namespacedPairs, otherPairs) => {
          // Deduplicate keys within each group to avoid aliasing issues
          const nsMap = new Map(namespacedPairs);
          const otherMap = new Map(otherPairs);

          // Remove any overlap between the two maps (edge case where generator
          // produces the same key in both groups — extremely unlikely but safe)
          for (const k of nsMap.keys()) {
            otherMap.delete(k);
          }

          // Write all pairs to the active store
          writeAll(nsMap);
          writeAll(otherMap);

          // Verify all keys are present before the clear
          for (const k of nsMap.keys()) {
            expect(isPresent(k)).toBe(true);
          }
          for (const k of otherMap.keys()) {
            expect(isPresent(k)).toBe(true);
          }

          // Perform the namespace clear
          clearNamespace(NAMESPACE);

          // All namespaced keys must now be absent
          for (const k of nsMap.keys()) {
            expect(isPresent(k)).toBe(false);
          }

          // All non-namespaced keys must still be present
          for (const k of otherMap.keys()) {
            expect(isPresent(k)).toBe(true);
          }

          // Cleanup: remove the non-namespaced keys so they don't bleed into
          // the next iteration
          for (const k of otherMap.keys()) {
            removeItem(k);
          }
        },
      ),
      { numRuns: 50 },
    );
  });

  it('is idempotent: calling clearNamespace twice leaves the same state', () => {
    fc.assert(
      fc.property(
        fc.array(fc.tuple(namespacedKey, simpleValue), { minLength: 1, maxLength: 6 }),
        (pairs) => {
          const pairMap = new Map(pairs);
          writeAll(pairMap);

          clearNamespace(NAMESPACE);
          // Second call should not throw and should leave state unchanged
          clearNamespace(NAMESPACE);

          for (const k of pairMap.keys()) {
            expect(isPresent(k)).toBe(false);
          }
        },
      ),
      { numRuns: 30 },
    );
  });

  it('does not clear keys with a different prefix that starts similarly', () => {
    // Edge case: a key like 'konichiwa.v3.foo' must NOT be cleared
    const differentNamespace = 'konichiwa.v3.';
    const testKey = `${differentNamespace}testkey`;
    const testValue = 42;

    setItem(testKey, testValue);
    clearNamespace(NAMESPACE); // clears konichiwa.v2.* only

    expect(isPresent(testKey)).toBe(true);

    // Cleanup
    removeItem(testKey);
  });
});

// ---------------------------------------------------------------------------
// Property 36: Persistence layer namespace invariant
//
// Validates: Requirements 1.5, 12.7
//
// All keys written via the KEYS constants must start with `konichiwa.v2.`.
// ---------------------------------------------------------------------------

describe('Property 36: Persistence layer namespace invariant', () => {
  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * Every string-valued key in the KEYS object must start with 'konichiwa.v2.'.
   */
  it('all static KEYS constants start with konichiwa.v2.', () => {
    const stringKeys = Object.entries(KEYS).filter(
      ([, v]) => typeof v === 'string',
    );

    // There must be at least some string keys
    expect(stringKeys.length).toBeGreaterThan(0);

    for (const [name, key] of stringKeys) {
      expect(key, `KEYS.${name} should start with '${NAMESPACE}'`).toMatch(
        new RegExp(`^${NAMESPACE.replace(/\./g, '\\.')}`),
      );
    }
  });

  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * The KEYS.srs function key, when called with any JLPT level string,
   * must produce a key starting with 'konichiwa.v2.'.
   */
  it('KEYS.srs(level) always produces a konichiwa.v2.* key', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 10 }),
        (level) => {
          const key = KEYS.srs(level);
          expect(typeof key).toBe('string');
          expect(key.startsWith(NAMESPACE)).toBe(true);
        },
      ),
      { numRuns: 100 },
    );
  });

  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * The KEYS.quests function key, when called with any date string,
   * must produce a key starting with 'konichiwa.v2.'.
   */
  it('KEYS.quests(date) always produces a konichiwa.v2.* key', () => {
    fc.assert(
      fc.property(
        // Generate ISO-like date strings
        fc.date({ min: new Date('2020-01-01'), max: new Date('2030-12-31') })
          .filter((d) => !isNaN(d.getTime()))
          .map((d) => d.toISOString().slice(0, 10)),
        (dateISO) => {
          const key = KEYS.quests(dateISO);
          expect(typeof key).toBe('string');
          expect(key.startsWith(NAMESPACE)).toBe(true);
        },
      ),
      { numRuns: 100 },
    );
  });

  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * All function-valued keys in KEYS, when called with arbitrary string
   * arguments, must produce keys starting with 'konichiwa.v2.'.
   */
  it('all function KEYS produce konichiwa.v2.* keys for arbitrary arguments', () => {
    const functionKeys = Object.entries(KEYS).filter(
      ([, v]) => typeof v === 'function',
    );

    // There must be at least some function keys (srs and quests)
    expect(functionKeys.length).toBeGreaterThan(0);

    fc.assert(
      fc.property(
        fc.string({ minLength: 1, maxLength: 20 }),
        (arg) => {
          for (const [name, fn] of functionKeys) {
            const key = fn(arg);
            expect(typeof key, `KEYS.${name}(arg) should return a string`).toBe('string');
            expect(
              key.startsWith(NAMESPACE),
              `KEYS.${name}('${arg}') = '${key}' should start with '${NAMESPACE}'`,
            ).toBe(true);
          }
        },
      ),
      { numRuns: 100 },
    );
  });

  /**
   * **Validates: Requirements 1.5, 12.7**
   *
   * The complete set of KEYS covers all expected persistence schema entries
   * defined in the design document.
   */
  it('KEYS covers all expected persistence schema entries', () => {
    const expectedKeys = [
      'level',
      'xp',
      'streak',
      'longestStreak',
      'lastActiveDate',
      'dailyGoal',
      'language',
      'notifications',
      'srs',           // function key
      'grammarStudied',
      'kanaLearned',
      'kanaPrereqDone',
      'kanaPrereqSkipped',
      'quests',        // function key
      'examBest',
      'milestones',
      'reviewHistory',
    ];

    for (const k of expectedKeys) {
      expect(KEYS, `KEYS should have property '${k}'`).toHaveProperty(k);
    }
  });
});

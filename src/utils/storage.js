// ---------------------------------------------------------------------------
// Persistence Layer — storage.js
// All keys are namespaced under `konichiwa.v2.` to avoid collisions.
// When localStorage is unavailable (private browsing / quota exceeded) the
// module transparently falls back to an in-memory map so the rest of the app
// can continue to function without any changes at the call sites.
// ---------------------------------------------------------------------------

// ── Namespace key constants ─────────────────────────────────────────────────
export const KEYS = {
  level:          'konichiwa.v2.level',
  xp:             'konichiwa.v2.xp',
  streak:         'konichiwa.v2.streak',
  longestStreak:  'konichiwa.v2.longestStreak',
  lastActiveDate: 'konichiwa.v2.lastActiveDate',
  dailyGoal:      'konichiwa.v2.dailyGoal',
  language:       'konichiwa.v2.language',
  notifications:  'konichiwa.v2.notifications',
  /** @param {string} level e.g. 'N5' */
  srs:            (level) => `konichiwa.v2.srs.${level}`,
  grammarStudied: 'konichiwa.v2.grammar.studied',
  kanaLearned:    'konichiwa.v2.kana.learned',
  kanaPrereqDone: 'konichiwa.v2.kana.prereqDone',
  kanaPrereqSkipped: 'konichiwa.v2.kana.prereqSkipped',
  /** @param {string} date ISO date string e.g. '2024-01-15' */
  quests:         (date) => `konichiwa.v2.quests.${date}`,
  examBest:       'konichiwa.v2.exam.best',
  milestones:     'konichiwa.v2.milestones',
  reviewHistory:  'konichiwa.v2.reviewHistory',
};

// ── In-memory fallback ──────────────────────────────────────────────────────
/** @type {Record<string, string>} */
let memoryStore = {};

/** @type {boolean} */
let useMemory = false;

/**
 * Probe whether localStorage is available and writable.
 * Called once at module load time.
 * @returns {boolean}
 */
function storageAvailable() {
  try {
    const k = '__konichiwa_probe__';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

// Initialise the flag immediately when the module is first imported.
useMemory = !storageAvailable();

// ── Public API ──────────────────────────────────────────────────────────────

/**
 * Returns `true` when data is being written to real localStorage (i.e. it
 * will survive a page reload).  Returns `false` when the in-memory fallback
 * is active — the `StorageWarningBanner` component reads this to decide
 * whether to show the warning.
 * @returns {boolean}
 */
export function isStoragePersisted() {
  return !useMemory;
}

/**
 * Remove all keys that start with `prefix` from whichever store is active.
 * Used by the "Reset all progress" action to clear only `konichiwa.v2.*` keys.
 * @param {string} prefix
 */
export function clearNamespace(prefix) {
  if (useMemory) {
    Object.keys(memoryStore)
      .filter((k) => k.startsWith(prefix))
      .forEach((k) => delete memoryStore[k]);
    return;
  }
  Object.keys(localStorage)
    .filter((k) => k.startsWith(prefix))
    .forEach((k) => localStorage.removeItem(k));
}

/**
 * Read and JSON-parse a value from the active store.
 * @template T
 * @param {string} key
 * @param {T} [fallback=null]
 * @returns {T}
 */
export function getItem(key, fallback = null) {
  try {
    const raw = useMemory ? memoryStore[key] : localStorage.getItem(key);
    if (raw === undefined || raw === null) return fallback;
    return JSON.parse(raw) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * JSON-stringify and write a value to the active store.
 * @param {string} key
 * @param {unknown} value
 */
export function setItem(key, value) {
  try {
    const serialised = JSON.stringify(value);
    if (useMemory) {
      memoryStore[key] = serialised;
    } else {
      localStorage.setItem(key, serialised);
    }
  } catch {
    // quota exceeded or private mode — silently ignore
  }
}

/**
 * Remove a single key from the active store.
 * @param {string} key
 */
export function removeItem(key) {
  try {
    if (useMemory) {
      delete memoryStore[key];
    } else {
      localStorage.removeItem(key);
    }
  } catch {
    // noop
  }
}

// ── Session storage helpers (unchanged) ────────────────────────────────────
// These always use sessionStorage because session-scoped data (e.g. the kana
// prerequisite skip flag) intentionally does not survive a page reload.

/**
 * @template T
 * @param {string} key
 * @param {T} [fallback=null]
 * @returns {T}
 */
export function getSessionItem(key, fallback = null) {
  try {
    return JSON.parse(sessionStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

/**
 * @param {string} key
 * @param {unknown} value
 */
export function setSessionItem(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or private mode
  }
}

/**
 * @param {string} key
 */
export function removeSessionItem(key) {
  try {
    sessionStorage.removeItem(key);
  } catch {
    // noop
  }
}

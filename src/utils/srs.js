/**
 * SM-2 Spaced-Repetition Engine — pure functions, no side effects.
 * All persistence is handled by the calling context (StudyContext).
 *
 * Requirements: 2.1–2.8
 */

import { todayISO } from './dateUtils.js';

// ── Constants ────────────────────────────────────────────────────────────────

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;

/**
 * XP awarded per rating.
 * Requirements: 7.4
 */
export const XP_BY_RATING = {
  again: 2,
  hard:  6,
  good:  10,
  easy:  14,
};

// ── Helpers ──────────────────────────────────────────────────────────────────

/**
 * Clamp a number to [min, max].
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

/**
 * Compute the due date ISO string for a given interval in days.
 * For sub-day intervals (e.g. 'again' = 1/1440 of a day) the due date is
 * still today — the card is re-inserted into the current session queue by
 * the calling hook rather than scheduled for a future date.
 *
 * @param {number} intervalDays
 * @returns {string} ISO-8601 date string 'YYYY-MM-DD'
 */
function computeDueDate(intervalDays) {
  const roundedDays = Math.round(intervalDays);
  if (roundedDays <= 0) {
    // Sub-day interval — due today
    return todayISO();
  }
  const ms = Date.now() + roundedDays * 86400000;
  return new Date(ms).toISOString().slice(0, 10);
}

// ── Public API ────────────────────────────────────────────────────────────────

/**
 * Create a new SRS_Card with default scheduling metadata.
 *
 * @param {number|string} id   - Matches the vocab/kanji entry id
 * @param {'vocab'|'kanji'} type
 * @param {'N5'|'N4'|'N3'|'N2'|'N1'} level
 * @returns {import('../types').SRS_Card}
 */
export function newCard(id, type, level) {
  return {
    id,
    type,
    level,
    interval:     0,
    easeFactor:   2.5,
    repetitions:  0,
    dueDate:      todayISO(),
    lastRating:   null,
    reviewCount:  0,
    correctCount: 0,
  };
}

/**
 * Apply the SM-2 algorithm to a card given a user rating.
 * Returns a new card object — the input is never mutated.
 *
 * Rating rules:
 *   'again' — interval = 1/1440 (1 min as fraction of a day)
 *             easeFactor -= 0.20  (min 1.3)
 *             repetitions = 0
 *
 *   'hard'  — interval = card.interval * 1.2
 *             easeFactor -= 0.15  (min 1.3)
 *             repetitions += 1
 *
 *   'good'  — interval = (card.interval === 0 ? 1 : card.interval * card.easeFactor)
 *             easeFactor unchanged
 *             repetitions += 1
 *
 *   'easy'  — interval = (card.interval === 0 ? 4 : card.interval * card.easeFactor * 1.3)
 *             easeFactor += 0.15  (max 3.0)
 *             repetitions += 1
 *
 * dueDate is today + Math.round(interval) days.
 * For sub-day intervals ('again') dueDate = today.
 *
 * reviewCount is always incremented.
 * correctCount is incremented for hard / good / easy.
 *
 * Requirements: 2.1–2.6
 *
 * @param {import('../types').SRS_Card} card
 * @param {'again'|'hard'|'good'|'easy'} rating
 * @returns {import('../types').SRS_Card}
 */
export function computeNextCard(card, rating) {
  const ef = card.easeFactor;
  let interval;
  let easeFactor;
  let repetitions;

  switch (rating) {
    case 'again':
      interval    = 1 / 1440;
      easeFactor  = clamp(ef - 0.20, MIN_EASE, MAX_EASE);
      repetitions = 0;
      break;

    case 'hard':
      interval    = card.interval * 1.2;
      easeFactor  = clamp(ef - 0.15, MIN_EASE, MAX_EASE);
      repetitions = card.repetitions + 1;
      break;

    case 'good':
      interval    = card.interval === 0 ? 1 : card.interval * card.easeFactor;
      easeFactor  = ef; // unchanged
      repetitions = card.repetitions + 1;
      break;

    case 'easy':
      interval    = card.interval === 0 ? 4 : card.interval * card.easeFactor * 1.3;
      easeFactor  = clamp(ef + 0.15, MIN_EASE, MAX_EASE);
      repetitions = card.repetitions + 1;
      break;

    default:
      throw new Error(`computeNextCard: unknown rating "${rating}"`);
  }

  const isCorrect = rating !== 'again';

  return {
    ...card,
    interval,
    easeFactor,
    repetitions,
    dueDate:      computeDueDate(interval),
    lastRating:   rating,
    reviewCount:  card.reviewCount + 1,
    correctCount: card.correctCount + (isCorrect ? 1 : 0),
  };
}

/**
 * Build the review queue for a study session.
 *
 * For each entry in `vocabArray`:
 *   - If srsMap[entry.id] exists and dueDate <= todayISO → include
 *   - If no srsMap entry exists → create a new card (dueDate = today) → include
 *
 * The returned array is sorted by dueDate ascending (oldest due first) and
 * each element is a merged object: { ...vocabEntry, ...srsCard }.
 *
 * Requirements: 2.7
 *
 * @param {Record<string|number, import('../types').SRS_Card>} srsMap
 * @param {Array<{id: number|string}>} vocabArray
 * @param {string} todayISOStr - Today's date as 'YYYY-MM-DD'
 * @returns {Array<Object>}
 */
export function buildQueue(srsMap, vocabArray, todayISOStr) {
  const queue = [];

  for (const entry of vocabArray) {
    const existing = srsMap[entry.id];

    if (existing) {
      // Only include cards that are due today or overdue
      if (existing.dueDate <= todayISOStr) {
        queue.push({ ...entry, ...existing });
      }
    } else {
      // New card — due today
      const card = newCard(entry.id, entry.type ?? 'vocab', entry.level ?? 'N5');
      queue.push({ ...entry, ...card });
    }
  }

  // Sort by dueDate ascending (oldest due first)
  queue.sort((a, b) => {
    if (a.dueDate < b.dueDate) return -1;
    if (a.dueDate > b.dueDate) return 1;
    return 0;
  });

  return queue;
}

/**
 * Convert a numeric interval in days to a human-readable label.
 * Used by RatingBar to show the next review time on each rating button.
 *
 * Rules:
 *   < 1/60  → "< 1 min"
 *   < 1     → "${Math.round(intervalDays * 1440)} min"
 *   === 1   → "1 day"
 *   > 1     → "${Math.round(intervalDays)} days"
 *
 * Requirements: 2.7 (display helper)
 *
 * @param {number} intervalDays
 * @returns {string}
 */
export function getIntervalLabel(intervalDays) {
  if (intervalDays < 1 / 60) {
    return '< 1 min';
  }
  if (intervalDays < 1) {
    return `${Math.round(intervalDays * 1440)} min`;
  }
  if (Math.round(intervalDays) === 1) {
    return '1 day';
  }
  return `${Math.round(intervalDays)} days`;
}

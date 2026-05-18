/**
 * UTC date helpers for streak tracking and Word of the Day.
 * All functions use UTC to avoid timezone drift.
 *
 * Requirements: 7.1, 7.2, 7.3, 10.2, 10.6
 */

/**
 * Returns today's UTC date as a 'YYYY-MM-DD' string.
 * @returns {string}
 */
export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

/**
 * Computes the number of integer days elapsed since the Unix epoch (1970-01-01 UTC)
 * for a given ISO date string.
 *
 * @param {string} dateISO - A date string in 'YYYY-MM-DD' format
 * @returns {number} Integer days since epoch
 */
export function daysSinceEpoch(dateISO) {
  return Math.floor(new Date(dateISO).getTime() / 86400000);
}

/**
 * Returns the Word of the Day from a vocab array, deterministically selected
 * by the given date. The same date always returns the same word; the word
 * changes at midnight UTC.
 *
 * @param {Array} vocabArray - Array of vocabulary entries
 * @param {string} dateISO - A date string in 'YYYY-MM-DD' format
 * @returns {*} The vocab entry for that day
 */
export function getWordOfTheDay(vocabArray, dateISO) {
  const idx = daysSinceEpoch(dateISO) % vocabArray.length;
  return vocabArray[idx];
}

/**
 * Computes the streak update given the last active date, the current date,
 * and the current streak count.
 *
 * Actions:
 *   'init'      — no prior activity; streak starts at 0
 *   'same-day'  — user already active today (or clock skew); streak unchanged
 *   'continue'  — consecutive day; streak maintained (incremented when review completes)
 *   'reset'     — gap of 2+ days; streak broken and reset to 0
 *
 * @param {string|null} lastActiveDate - ISO date of last review session, or null
 * @param {string} currentDate - ISO date of current session
 * @param {number} currentStreak - Current streak count
 * @returns {{ streak: number, action: string }}
 */
export function computeStreakUpdate(lastActiveDate, currentDate, currentStreak) {
  if (!lastActiveDate) {
    return { streak: 0, action: 'init' };
  }

  const daysDiff = daysSinceEpoch(currentDate) - daysSinceEpoch(lastActiveDate);

  if (daysDiff === 0) {
    // Already active today, or clock skew protection for negative diff
    return { streak: currentStreak, action: 'same-day' };
  }

  if (daysDiff === 1) {
    // Consecutive day — streak maintained; will increment when review is completed
    return { streak: currentStreak, action: 'continue' };
  }

  if (daysDiff < 0) {
    // Clock skew protection: treat as same-day
    return { streak: currentStreak, action: 'same-day' };
  }

  // daysDiff >= 2: streak broken
  return { streak: 0, action: 'reset' };
}

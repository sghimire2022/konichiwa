/**
 * Stats aggregation from SRS card metadata.
 * Computes cumulative learning statistics from persisted SRS maps and review history.
 *
 * Requirements: 11.1–11.5
 */

import { daysSinceEpoch, todayISO } from './dateUtils.js';

/** Minimum interval (in days) for a card to be considered "mastered". */
const MASTERED_INTERVAL_DAYS = 21;

/** All JLPT levels in display order. */
const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

/**
 * Builds an array of exactly 7 `{ date, count }` objects covering the 7
 * calendar days ending on (and including) `todayISOStr`.
 *
 * Index 0 = 6 days ago, index 6 = today.
 * Days with no entry in `reviewHistory` are zero-filled.
 *
 * @param {Object.<string, number>} reviewHistory - Map of 'YYYY-MM-DD' → review count
 * @param {string} todayISOStr - Today's date as 'YYYY-MM-DD'
 * @returns {{ date: string, count: number }[]} Exactly 7 entries, oldest first
 */
export function compute7DayChart(reviewHistory, todayISOStr) {
  const todayEpoch = daysSinceEpoch(todayISOStr);
  const chart = [];

  for (let i = 6; i >= 0; i--) {
    // Compute the date for (today - i) days
    const epochDay = todayEpoch - i;
    // Convert epoch day back to ISO date string
    const dateISO = new Date(epochDay * 86400000).toISOString().slice(0, 10);
    const count = (reviewHistory && reviewHistory[dateISO] != null)
      ? reviewHistory[dateISO]
      : 0;
    chart.push({ date: dateISO, count });
  }

  return chart;
}

/**
 * Computes the full StatsObject from SRS card maps, review history, and
 * optional vocab counts per level.
 *
 * @param {Object.<string, Object.<string, import('../utils/srs.js').SRS_Card>>} srsMapsByLevel
 *   Map of level → (card id → SRS_Card). E.g. `{ N5: { '1': {...}, '2': {...} }, N4: {...} }`
 * @param {Object.<string, number>} reviewHistory
 *   Map of 'YYYY-MM-DD' → review count for the last 30 days.
 * @param {Object.<string, number>} [vocabCountsByLevel]
 *   Map of level → total vocabulary count for that level.
 *   Defaults to 0 for any missing level (coverage will be 0).
 * @returns {{
 *   totalReviewed: number,
 *   accuracy: number,
 *   mastered: number,
 *   sevenDayChart: { date: string, count: number }[],
 *   byLevel: Object.<string, { seen: number, mastered: number, total: number, coverage: number }>
 * }}
 */
export function computeStats(srsMapsByLevel, reviewHistory, vocabCountsByLevel = {}) {
  let totalReviewCount = 0;
  let totalCorrectCount = 0;
  let totalMastered = 0;

  const byLevel = {};

  for (const level of LEVELS) {
    const srsMap = (srsMapsByLevel && srsMapsByLevel[level]) ? srsMapsByLevel[level] : {};
    const cards = Object.values(srsMap);

    let levelMastered = 0;

    for (const card of cards) {
      totalReviewCount += card.reviewCount ?? 0;
      totalCorrectCount += card.correctCount ?? 0;

      if ((card.interval ?? 0) >= MASTERED_INTERVAL_DAYS) {
        levelMastered++;
        totalMastered++;
      }
    }

    const seen = cards.filter(card => (card.reviewCount ?? 0) > 0).length;
    const total = (vocabCountsByLevel && vocabCountsByLevel[level] != null)
      ? vocabCountsByLevel[level]
      : cards.length;
    const coverage = total > 0 ? seen / total : 0;

    byLevel[level] = {
      seen,
      mastered: levelMastered,
      total,
      coverage,
    };
  }

  // accuracy = sum(correctCount) / sum(reviewCount), 0 if no reviews
  const accuracy = totalReviewCount > 0
    ? totalCorrectCount / totalReviewCount
    : 0;

  const sevenDayChart = compute7DayChart(reviewHistory ?? {}, todayISO());

  return {
    totalReviewed: totalReviewCount,
    accuracy,
    mastered: totalMastered,
    sevenDayChart,
    byLevel,
  };
}

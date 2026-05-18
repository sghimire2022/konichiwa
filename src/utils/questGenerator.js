/**
 * Daily quest generation algorithm.
 * Generates exactly 5 Daily_Quest objects per day, covering at least 3 distinct
 * activity types.
 *
 * Requirements: 9.1, 9.2
 */

import { shuffle } from './shuffle.js';
import { todayISO } from './dateUtils.js';

/**
 * XP rewards per quest type.
 * Requirements: 9.2
 */
export const QUEST_XP = {
  vocab: 30,
  kanji: 25,
  grammar: 40,
  kana: 20,
  exam: 35,
};

/**
 * Total number of kana characters (46 hiragana + 46 katakana).
 * Used to determine whether kana is "fully learned".
 */
const TOTAL_KANA = 92;

/**
 * Generates exactly 5 Daily_Quest objects based on the user's current state.
 *
 * Algorithm:
 * 1. Build candidate pool:
 *    - Always include vocab-review (target = min(srsQueueSize, dailyGoal || 30))
 *    - Always include kanji-practice (target = 3–5)
 *    - Add grammar-study if grammar points are available (grammarStudied defined)
 *    - Add kana-quiz if kana is not fully learned (kanaLearned < TOTAL_KANA)
 *    - Add exam-question (target = 5)
 *    - Add vocab-new filler if pool would otherwise be too small
 * 2. Shuffle pool using Fisher-Yates (via shared shuffle utility)
 * 3. Pick first 5, ensuring at least 3 distinct types; swap in candidates from
 *    remaining pool if needed
 * 4. Append date suffix to each quest ID to make them day-unique
 * 5. Return 5 quests each with progress: 0 and done: false
 *
 * @param {Object} userState
 * @param {string} [userState.level]          - Current JLPT level (e.g. 'N5')
 * @param {number} [userState.srsQueueSize]   - Number of SRS cards due today
 * @param {number} [userState.dailyGoal]      - User's daily review target
 * @param {number} [userState.grammarStudied] - Count of grammar points studied (undefined = none available)
 * @param {number} [userState.kanaLearned]    - Count of kana characters learned
 * @param {Object} [userState.reviewHistory]  - Map of ISO date → review count
 * @returns {Array<Object>} Exactly 5 Daily_Quest objects
 *
 * Requirements: 9.1, 9.2
 */
export function generateDailyQuests(userState = {}) {
  const { srsQueueSize, dailyGoal, grammarStudied, kanaLearned } = userState;
  const dateISO = todayISO();

  // Step 1: Build candidate pool
  const pool = [];

  // Always include vocab-review
  pool.push({
    id: 'vocab-review',
    type: 'vocab',
    label: 'Review flashcards',
    target: Math.min(srsQueueSize || 10, dailyGoal || 30),
    xpReward: QUEST_XP.vocab,
  });

  // Always include kanji-practice (target 3–5)
  pool.push({
    id: 'kanji-practice',
    type: 'kanji',
    label: 'Practice kanji',
    target: 3 + Math.floor(Math.random() * 3), // 3, 4, or 5
    xpReward: QUEST_XP.kanji,
  });

  // Add grammar-study only if grammar points are available
  if (grammarStudied !== undefined) {
    pool.push({
      id: 'grammar-study',
      type: 'grammar',
      label: 'Study grammar points',
      target: 1 + Math.floor(Math.random() * 2), // 1 or 2
      xpReward: QUEST_XP.grammar,
    });
  }

  // Add kana-quiz only if kana is not fully learned
  if ((kanaLearned ?? 0) < TOTAL_KANA) {
    pool.push({
      id: 'kana-quiz',
      type: 'kana',
      label: 'Complete kana quiz',
      target: 10,
      xpReward: QUEST_XP.kana,
    });
  }

  // Add exam-question
  pool.push({
    id: 'exam-question',
    type: 'exam',
    label: 'Answer exam questions',
    target: 5,
    xpReward: QUEST_XP.exam,
  });

  // Filler: vocab-new to ensure pool has enough candidates
  pool.push({
    id: 'vocab-new',
    type: 'vocab',
    label: 'Learn new vocabulary',
    target: 5,
    xpReward: QUEST_XP.vocab,
  });

  // Step 2: Shuffle pool using Fisher-Yates (shared utility)
  const shuffled = shuffle(pool);

  // Step 3: Pick first 5, ensuring at least 3 distinct types
  const selected = shuffled.slice(0, 5);
  const remaining = shuffled.slice(5);

  const distinctTypes = () => new Set(selected.map(q => q.type)).size;

  // Swap in candidates from remaining pool if needed to reach 3+ distinct types
  if (distinctTypes() < 3) {
    for (let i = 0; i < remaining.length && distinctTypes() < 3; i++) {
      const candidate = remaining[i];
      const currentTypes = new Set(selected.map(q => q.type));
      // Only useful if it introduces a new type
      if (!currentTypes.has(candidate.type)) {
        // Find a quest in selected whose type is already represented more than once
        const typeCount = {};
        selected.forEach(q => { typeCount[q.type] = (typeCount[q.type] || 0) + 1; });
        const swapIdx = selected.findIndex(q => typeCount[q.type] > 1);
        if (swapIdx !== -1) {
          selected[swapIdx] = candidate;
        }
      }
    }
  }

  // Step 4: Append date suffix to IDs and add progress/done fields
  return selected.map(quest => ({
    ...quest,
    id: `${quest.id}-${dateISO}`,
    progress: 0,
    done: false,
  }));
}

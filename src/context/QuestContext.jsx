import { createContext, useState, useEffect } from 'react';
import { getItem, setItem, KEYS } from '@/utils/storage';
import { todayISO } from '@/utils/dateUtils';

/**
 * QuestContext — provides daily quest state and completion tracking.
 * Generates quests for the current day and persists completion state.
 * Validates: Requirements 9.1–9.7
 */
export const QuestContext = createContext({
  quests: [],
  completeQuest: () => {},
  allDone: false,
});

/**
 * Default quests used when the quest generator is not yet wired up
 * or when no level is selected.
 */
function getDefaultQuests(today) {
  return [
    { id: `quest-${today}-vocab-10`, type: 'vocab', label: 'Review 10 flashcards', target: 10, progress: 0, xpReward: 30, done: false },
    { id: `quest-${today}-kanji-3`, type: 'kanji', label: 'Practice 3 kanji', target: 3, progress: 0, xpReward: 25, done: false },
    { id: `quest-${today}-grammar-1`, type: 'grammar', label: 'Study 1 grammar point', target: 1, progress: 0, xpReward: 40, done: false },
    { id: `quest-${today}-kana-10`, type: 'kana', label: 'Answer 10 kana quiz questions', target: 10, progress: 0, xpReward: 20, done: false },
    { id: `quest-${today}-exam-5`, type: 'exam', label: 'Answer 5 exam questions', target: 5, progress: 0, xpReward: 35, done: false },
  ];
}

export function QuestProvider({ children }) {
  const today = todayISO();
  const questKey = KEYS.quests(today);

  const [quests, setQuests] = useState(() => {
    const stored = getItem(questKey, null);
    if (stored && Array.isArray(stored) && stored.length === 5) {
      return stored;
    }
    return getDefaultQuests(today);
  });

  // Persist quests whenever they change
  useEffect(() => {
    setItem(questKey, quests);
  }, [quests, questKey]);

  const completeQuest = (id) => {
    setQuests(prev =>
      prev.map(q => q.id === id ? { ...q, done: true, progress: q.target } : q)
    );
  };

  const allDone = quests.every(q => q.done);

  return (
    <QuestContext.Provider value={{ quests, completeQuest, allDone }}>
      {children}
    </QuestContext.Provider>
  );
}

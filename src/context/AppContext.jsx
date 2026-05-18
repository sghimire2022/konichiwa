import { createContext, useContext, useEffect, useState } from 'react';
import { getSessionItem, setSessionItem } from '@/utils/storage';

const AppContext = createContext(null);
const DAILY_REVIEW_GOAL = 30;
const DAILY_REVIEW_STORAGE_KEY = 'konichiwa.dailyReviewedCards';
const LEVEL_STORAGE_KEY = 'konichiwa.studyLevel';

export function AppProvider({ children }) {
  const [tab,                setTab]                = useState('home');
  const [level,              setLevelState]         = useState(() => getSessionItem(LEVEL_STORAGE_KEY, ''));
  const [dailyReviewedCards, setDailyReviewedCards] = useState(() => {
    const storedCount = getSessionItem(DAILY_REVIEW_STORAGE_KEY, 0);
    return Math.min(Math.max(Number(storedCount) || 0, 0), DAILY_REVIEW_GOAL);
  });

  useEffect(() => {
    setSessionItem(DAILY_REVIEW_STORAGE_KEY, dailyReviewedCards);
  }, [dailyReviewedCards]);

  useEffect(() => {
    setSessionItem(LEVEL_STORAGE_KEY, level);
  }, [level]);

  const setLevel = (nextLevel) => {
    setLevelState(currentLevel => {
      if (currentLevel && currentLevel !== nextLevel) {
        setDailyReviewedCards(0);
      }
      return nextLevel;
    });
  };

  const incrementDailyReviewedCards = () => {
    setDailyReviewedCards(count => Math.min(count + 1, DAILY_REVIEW_GOAL));
  };

  const resetDailyReviewedCards = () => setDailyReviewedCards(0);

  return (
    <AppContext.Provider
      value={{
        tab,
        setTab,
        level,
        setLevel,
        dailyReviewGoal: DAILY_REVIEW_GOAL,
        dailyReviewedCards,
        incrementDailyReviewedCards,
        resetDailyReviewedCards,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

import { createContext, useContext, useEffect, useState } from 'react';
import { getItem, setItem, clearNamespace, isStoragePersisted, KEYS } from '@/utils/storage';
import { todayISO, computeStreakUpdate } from '@/utils/dateUtils';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [tab, setTab] = useState('home');
  const [level, setLevelState] = useState(() => getItem(KEYS.level, ''));
  const [xp, setXp] = useState(() => getItem(KEYS.xp, 0));
  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(() => getItem(KEYS.longestStreak, 0));
  const [lastActiveDate, setLastActiveDate] = useState(() => getItem(KEYS.lastActiveDate, null));
  const [dailyGoal, setDailyGoalState] = useState(() => getItem(KEYS.dailyGoal, 30));
  const [language, setLanguageState] = useState(() => getItem(KEYS.language, 'en'));
  const [notifications, setNotificationsState] = useState(() =>
    getItem(KEYS.notifications, { enabled: false, hour: 19, minute: 30 })
  );
  const [reviewHistory, setReviewHistory] = useState(() => getItem(KEYS.reviewHistory, {}));
  const [storageAvailable] = useState(() => isStoragePersisted());

  // Compute streak on mount
  useEffect(() => {
    const today = todayISO();
    const { streak: computedStreak, action } = computeStreakUpdate(lastActiveDate, today, getItem(KEYS.streak, 0));
    setStreak(computedStreak);
    if (action === 'reset') {
      setItem(KEYS.streak, 0);
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Persist state changes
  useEffect(() => { setItem(KEYS.level, level); }, [level]);
  useEffect(() => { setItem(KEYS.xp, xp); }, [xp]);
  useEffect(() => { setItem(KEYS.streak, streak); }, [streak]);
  useEffect(() => { setItem(KEYS.longestStreak, longestStreak); }, [longestStreak]);
  useEffect(() => { setItem(KEYS.lastActiveDate, lastActiveDate); }, [lastActiveDate]);
  useEffect(() => { setItem(KEYS.dailyGoal, dailyGoal); }, [dailyGoal]);
  useEffect(() => { setItem(KEYS.language, language); }, [language]);
  useEffect(() => { setItem(KEYS.notifications, notifications); }, [notifications]);
  useEffect(() => { setItem(KEYS.reviewHistory, reviewHistory); }, [reviewHistory]);

  // Derive daily reviewed cards from today's review history
  const today = todayISO();
  const dailyReviewedCards = reviewHistory[today] ?? 0;

  const setLevel = (nextLevel) => {
    setLevelState(currentLevel => {
      if (currentLevel && currentLevel !== nextLevel) {
        // Reset today's review count when changing level
        setReviewHistory(prev => ({ ...prev, [todayISO()]: 0 }));
      }
      return nextLevel;
    });
  };

  const addXp = (amount) => {
    setXp(prev => prev + amount);
  };

  const setDailyGoal = (n) => {
    const clamped = Math.min(200, Math.max(5, Math.round(n)));
    setDailyGoalState(clamped);
  };

  const setLanguage = (lang) => {
    if (lang === 'en' || lang === 'ja') {
      setLanguageState(lang);
    }
  };

  const setNotifications = (settings) => {
    setNotificationsState(prev => ({ ...prev, ...settings }));
  };

  const incrementDailyReviewedCards = () => {
    const todayKey = todayISO();
    setReviewHistory(prev => ({
      ...prev,
      [todayKey]: (prev[todayKey] ?? 0) + 1,
    }));
  };

  const resetDailyReviewedCards = () => {
    setReviewHistory(prev => ({ ...prev, [todayISO()]: 0 }));
  };

  const resetAllProgress = () => {
    clearNamespace('konichiwa.v2.');
    window.location.reload();
  };

  return (
    <AppContext.Provider
      value={{
        tab,
        setTab,
        level,
        setLevel,
        xp,
        addXp,
        streak,
        longestStreak,
        lastActiveDate,
        dailyGoal,
        dailyReviewGoal: dailyGoal,
        dailyReviewedCards,
        setDailyGoal,
        language,
        setLanguage,
        notifications,
        setNotifications,
        incrementDailyReviewedCards,
        resetDailyReviewedCards,
        resetAllProgress,
        reviewHistory,
        storageAvailable,
      }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}

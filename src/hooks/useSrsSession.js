import { useState, useCallback, useMemo } from 'react';
import { VOCAB_BY_LEVEL } from '@/data/vocab';
import { buildQueue, computeNextCard, XP_BY_RATING } from '@/utils/srs';
import { todayISO } from '@/utils/dateUtils';
import { getItem, setItem } from '@/utils/storage';

const KEYS = {
  srs: (level) => `konichiwa.v2.srs.${level}`,
  reviewHistory: 'konichiwa.v2.reviewHistory',
};

/**
 * Hook that replaces useStudySession with full SRS queue management and rating support.
 * Provides: card, flipped, setFlipped, exiting, handleRate(rating), sessionDone, sessionStats, queue, enterKey
 *
 * Requirements: 14.1–14.5
 */
export function useSrsSession(level, { onXpAward } = {}) {
  const today = todayISO();

  // Load SRS map and build queue
  const [srsMap, setSrsMap] = useState(() => getItem(KEYS.srs(level), {}));
  const vocab = useMemo(() => VOCAB_BY_LEVEL[level] || VOCAB_BY_LEVEL.N5, [level]);

  const [queue, setQueue] = useState(() => buildQueue(srsMap, vocab, today));
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [enterKey, setEnterKey] = useState(0);
  const [sessionDone, setSessionDone] = useState(false);
  const [sessionStats, setSessionStats] = useState({
    reviewed: 0,
    again: 0,
    hard: 0,
    good: 0,
    easy: 0,
    xpEarned: 0,
  });

  const card = queue[currentIdx] || null;

  // Count cards due tomorrow (for "No cards due" state)
  const tomorrowCount = useMemo(() => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().slice(0, 10);
    return Object.values(srsMap).filter(c => c.dueDate === tomorrow).length;
  }, [srsMap]);

  const handleRate = useCallback((rating) => {
    if (!card || exiting || sessionDone) return;

    // Compute updated card
    const updated = computeNextCard(card, rating);

    // Persist to SRS map
    const newMap = { ...srsMap, [card.id]: updated };
    setSrsMap(newMap);
    setItem(KEYS.srs(level), newMap);

    // Update review history
    const history = getItem(KEYS.reviewHistory, {});
    history[today] = (history[today] || 0) + 1;
    setItem(KEYS.reviewHistory, history);

    // Award XP
    const xp = XP_BY_RATING[rating];
    onXpAward?.(xp);

    // Update session stats
    setSessionStats(prev => ({
      ...prev,
      reviewed: prev.reviewed + 1,
      [rating]: prev[rating] + 1,
      xpEarned: prev.xpEarned + xp,
    }));

    // Animate exit then advance
    setExiting(true);
    setTimeout(() => {
      if (rating === 'again') {
        // Re-insert card at random position within next 1–5 cards
        const newQueue = [...queue];
        const insertPos = currentIdx + 1 + Math.floor(Math.random() * Math.min(5, newQueue.length - currentIdx - 1));
        newQueue.splice(currentIdx, 1);
        const clampedPos = Math.min(insertPos - 1, newQueue.length);
        newQueue.splice(clampedPos, 0, { ...card, ...updated });
        setQueue(newQueue);
        // currentIdx stays the same (next card slides in)
      } else {
        // Advance to next card
        setCurrentIdx(i => i + 1);
      }

      setFlipped(false);
      setExiting(false);
      setEnterKey(k => k + 1);

      // Check if session is done
      const nextIdx = rating === 'again' ? currentIdx : currentIdx + 1;
      if (nextIdx >= queue.length || (rating !== 'again' && currentIdx + 1 >= queue.length)) {
        if (rating !== 'again') {
          setSessionDone(true);
        }
      }
    }, 280);
  }, [card, exiting, sessionDone, srsMap, level, today, queue, currentIdx, onXpAward]);

  // Review ahead: load all cards regardless of due date
  const reviewAhead = useCallback(() => {
    const allCards = vocab.map(entry => {
      const existing = srsMap[entry.id];
      return existing ? { ...entry, ...existing } : { ...entry, interval: 0, easeFactor: 2.5, repetitions: 0, dueDate: today, lastRating: null, reviewCount: 0, correctCount: 0 };
    });
    setQueue(allCards);
    setCurrentIdx(0);
    setFlipped(false);
    setSessionDone(false);
    setSessionStats({ reviewed: 0, again: 0, hard: 0, good: 0, easy: 0, xpEarned: 0 });
  }, [vocab, srsMap, today]);

  return {
    card,
    flipped,
    setFlipped,
    exiting,
    enterKey,
    handleRate,
    sessionDone,
    sessionStats,
    queue,
    tomorrowCount,
    reviewAhead,
    queueEmpty: queue.length === 0,
  };
}

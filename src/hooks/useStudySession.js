import { useState, useEffect } from 'react';
import { getXp, getInterval } from '@/utils/scoring';

export function useStudySession(deck) {
  const [idx,      setIdx]      = useState(0);
  const [flipped,  setFlipped]  = useState(false);
  const [reviewed, setReviewed] = useState(0);
  const [toast,    setToast]    = useState(null);
  const [exiting,  setExiting]  = useState(false);
  const [enterKey, setEnterKey] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1300);
    return () => clearTimeout(t);
  }, [toast]);

  const card = deck[idx % deck.length];

  const handleRate = (rate) => {
    setToast({ rate, msg: `+${getXp(rate)} XP · ${getInterval(rate)}` });
    setExiting(true);
    setTimeout(() => {
      setIdx(i => i + 1);
      setFlipped(false);
      setReviewed(r => r + 1);
      setExiting(false);
      setEnterKey(k => k + 1);
    }, 280);
  };

  return { card, idx, flipped, setFlipped, reviewed, toast, exiting, enterKey, handleRate };
}

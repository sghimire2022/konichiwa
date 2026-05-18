import { useState, useEffect } from 'react';

export function useStudySession(deck, { onReviewCard } = {}) {
  const [idx,      setIdx]      = useState(0);
  const [flipped,  setFlipped]  = useState(false);
  const [toast,    setToast]    = useState(null);
  const [exiting,  setExiting]  = useState(false);
  const [enterKey, setEnterKey] = useState(0);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 1300);
    return () => clearTimeout(t);
  }, [toast]);

  const card = deck[idx % deck.length];

  const handleNext = () => {
    if (exiting) return;
    setToast({ msg: 'Card reviewed' });
    setExiting(true);
    setTimeout(() => {
      setIdx(i => i + 1);
      setFlipped(false);
      onReviewCard?.();
      setExiting(false);
      setEnterKey(k => k + 1);
    }, 280);
  };

  return { card, idx, flipped, setFlipped, toast, exiting, enterKey, handleNext };
}

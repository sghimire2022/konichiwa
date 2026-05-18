import { useState } from 'react';

export function useStudySession(deck, { onReviewCard } = {}) {
  const [idx,      setIdx]      = useState(0);
  const [flipped,  setFlipped]  = useState(false);
  const [exiting,  setExiting]  = useState(false);
  const [enterKey, setEnterKey] = useState(0);

  const card = deck[idx % deck.length];

  const handleNext = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(() => {
      setIdx(i => i + 1);
      setFlipped(false);
      onReviewCard?.();
      setExiting(false);
      setEnterKey(k => k + 1);
    }, 280);
  };

  return { card, idx, flipped, setFlipped, exiting, enterKey, handleNext };
}

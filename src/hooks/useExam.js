import { useState, useEffect } from 'react';

export function useExam(questions) {
  const [qIdx,     setQIdx]     = useState(0);
  const [picks,    setPicks]    = useState({});
  const [revealed, setRevealed] = useState({});
  const [secs,     setSecs]     = useState(168 * 60); // 2h 48m of 3h

  useEffect(() => {
    const t = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);

  const q          = questions[qIdx];
  const pick       = picks[qIdx];
  const isRevealed = !!revealed[qIdx];

  const hh = String(Math.floor(secs / 3600)).padStart(2, '0');
  const mm = String(Math.floor(secs / 60) % 60).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  const onPick = (id) => {
    if (isRevealed) return;
    setPicks(p => ({ ...p, [qIdx]: id }));
  };

  const submit = () => {
    if (pick) setRevealed(r => ({ ...r, [qIdx]: true }));
  };

  const next = () => {
    if (qIdx >= questions.length - 1) {
      setQIdx(0); setPicks({}); setRevealed({});
      return;
    }
    setQIdx(i => i + 1);
  };

  return { q, qIdx, pick, isRevealed, picks, revealed, hh, mm, ss, onPick, submit, next };
}

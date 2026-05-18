import { useState, useCallback, useMemo } from 'react';
import { Icon, CX } from '../ui/Shared';
import { useApp } from '@/context/AppContext';

/**
 * KanaQuiz — quiz mode component for the Kana screen.
 * Displays a large kana character and 4 romaji choice buttons.
 * Tracks running accuracy percentage and provides a "Learned" toggle.
 *
 * Props:
 *   kanaData        — array of Kana_Character objects ({ id, char, romaji, type, row, ... })
 *   learnedIds      — Set or array of learned character IDs
 *   onAnswer        — callback with boolean (true if correct)
 *   onToggleLearned — callback with kana id to toggle learned state
 *
 * Awards 5 XP per correct answer via AppContext.addXp.
 *
 * Validates: Requirements 6.5, 6.6, 7.4
 */
export default function KanaQuiz({ kanaData, learnedIds, onAnswer, onToggleLearned }) {
  const { addXp } = useApp();

  const [currentIndex, setCurrentIndex] = useState(() => Math.floor(Math.random() * kanaData.length));
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const currentChar = kanaData[currentIndex];

  // Convert learnedIds to a Set for O(1) lookup
  const learnedSet = useMemo(
    () => (learnedIds instanceof Set ? learnedIds : new Set(learnedIds || [])),
    [learnedIds]
  );

  const isLearned = learnedSet.has(currentChar?.id);

  // Generate 4 options: correct romaji + 3 random wrong romaji from kanaData
  const options = useMemo(() => {
    if (!currentChar || kanaData.length < 4) return [];

    const correct = currentChar.romaji;
    const wrongPool = kanaData
      .filter((k) => k.romaji !== correct)
      .map((k) => k.romaji);

    // Deduplicate wrong options
    const uniqueWrong = [...new Set(wrongPool)];

    // Pick 3 random wrong answers
    const wrong = [];
    const available = [...uniqueWrong];
    while (wrong.length < 3 && available.length > 0) {
      const idx = Math.floor(Math.random() * available.length);
      wrong.push(available[idx]);
      available.splice(idx, 1);
    }

    // Combine and shuffle
    const allOptions = [correct, ...wrong];
    for (let i = allOptions.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allOptions[i], allOptions[j]] = [allOptions[j], allOptions[i]];
    }

    return allOptions;
  }, [currentChar, kanaData]);

  const accuracy = sessionTotal > 0 ? Math.round((sessionCorrect / sessionTotal) * 100) : 0;

  const handleSelect = (optionIndex) => {
    if (submitted) return;
    setSelected(optionIndex);
  };

  const handleSubmit = () => {
    if (selected === null || submitted) return;

    const isCorrect = options[selected] === currentChar.romaji;
    setSubmitted(true);
    setSessionTotal((t) => t + 1);

    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
      if (addXp) addXp(5);
    }

    if (onAnswer) onAnswer(isCorrect);
  };

  const handleNext = () => {
    // Advance to a random next character (different from current if possible)
    let nextIndex = currentIndex;
    if (kanaData.length > 1) {
      do {
        nextIndex = Math.floor(Math.random() * kanaData.length);
      } while (nextIndex === currentIndex);
    }
    setCurrentIndex(nextIndex);
    setSelected(null);
    setSubmitted(false);
  };

  const handleToggleLearned = () => {
    if (onToggleLearned && currentChar) {
      onToggleLearned(currentChar.id);
    }
  };

  if (!currentChar || kanaData.length < 4) {
    return (
      <div className="text-center py-8 text-chalk-mute text-[14px]">
        Not enough kana data for quiz mode.
      </div>
    );
  }

  return (
    <div className="animate-fade-up flex flex-col gap-4">
      {/* Accuracy bar */}
      <div className="flex items-center justify-between px-1">
        <div className={CX.pill}>
          <Icon name="sparkle" size={14} />
          <span>{accuracy}% accuracy</span>
        </div>
        <div className="text-[12px] text-chalk-dim font-semibold tracking-wide">
          {sessionCorrect}/{sessionTotal}
        </div>
      </div>

      {/* Large character display */}
      <div className={`${CX.card} flex flex-col items-center py-10`}>
        <div className="font-jp text-[72px] leading-none font-bold text-chalk mb-2">
          {currentChar.char}
        </div>
        <div className="text-[12px] text-chalk-dim tracking-wider uppercase font-semibold">
          {currentChar.type === 'hiragana' ? 'Hiragana' : 'Katakana'}
        </div>
      </div>

      {/* 4 romaji choice buttons */}
      <div className="grid grid-cols-2 gap-2.5">
        {options.map((option, idx) => {
          const isSelected = selected === idx;
          const isCorrectOption = option === currentChar.romaji;

          let state = '';
          if (!submitted) {
            if (isSelected) {
              state = '!border-accent !bg-accent/[0.18]';
            }
          } else if (isCorrectOption) {
            state = '!border-neon-green/60 !bg-neon-green/[0.12] !text-[#BAFADD]';
          } else if (isSelected && !isCorrectOption) {
            state = '!border-neon-red/60 !bg-neon-red/[0.12] !text-[#FFB8BE]';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSelect(idx)}
              disabled={submitted}
              className={`
                bg-surface-2 border-[0.5px] border-border-1 rounded-xl py-4 px-3
                flex items-center justify-center
                font-mono text-[18px] font-semibold text-chalk
                transition cursor-pointer hover:bg-white/[0.08] active:scale-[0.97]
                ${state}
                ${submitted ? 'cursor-default' : ''}
              `}
            >
              {option}
              {submitted && isCorrectOption && (
                <Icon name="check" size={16} stroke="#1FE49C" strokeWidth={2.5} className="ml-2" />
              )}
              {submitted && isSelected && !isCorrectOption && (
                <Icon name="close" size={16} stroke="#FF4D5E" strokeWidth={2.5} className="ml-2" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback after submission */}
      {submitted && (
        <div
          className={`animate-fade-up px-4 py-3 rounded-xl border-[0.5px] ${
            options[selected] === currentChar.romaji
              ? 'bg-neon-green/[0.08] border-neon-green/35'
              : 'bg-neon-red/[0.08] border-neon-red/35'
          }`}
        >
          <div
            className={`${CX.eyebrow} ${
              options[selected] === currentChar.romaji ? '!text-neon-green' : '!text-neon-red'
            }`}
          >
            {options[selected] === currentChar.romaji ? 'CORRECT · +5 XP' : `ANSWER: ${currentChar.romaji}`}
          </div>
        </div>
      )}

      {/* Submit / Next button */}
      <div>
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={selected === null}
            className={`${CX.btnBase} ${CX.btnPrimary} w-full ${
              selected === null ? 'opacity-40 saturate-50 cursor-not-allowed' : ''
            }`}
          >
            Submit
          </button>
        ) : (
          <button
            type="button"
            onClick={handleNext}
            className={`${CX.btnBase} ${CX.btnPrimary} w-full`}
          >
            Next character
            <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4} />
          </button>
        )}
      </div>

      {/* Learned toggle */}
      <button
        type="button"
        onClick={handleToggleLearned}
        className={`${CX.btnBase} w-full ${
          isLearned
            ? 'bg-neon-green/[0.12] text-[#BAFADD] border-[0.5px] border-neon-green/40'
            : CX.btnGhost
        }`}
      >
        <Icon
          name="check"
          size={18}
          stroke={isLearned ? '#1FE49C' : 'currentColor'}
          strokeWidth={2.2}
        />
        {isLearned ? 'Learned' : 'Mark as learned'}
      </button>
    </div>
  );
}

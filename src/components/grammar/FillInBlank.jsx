import { useState } from 'react';
import { Icon, CX } from '../ui/Shared';
import { useApp } from '@/context/AppContext';

/**
 * FillInBlank — grammar practice component.
 * Renders a sentence with a blank (___), 4 choice buttons, and an explanation after submission.
 *
 * Props:
 *   item       — practiceItem object { sentence, choices: string[], correct: number, explanation: string }
 *   onComplete — callback called with boolean (true if correct, false otherwise)
 *
 * Awards 25 XP via AppContext.addXp on correct answer.
 *
 * Validates: Requirements 5.5
 */
export default function FillInBlank({ item, onComplete }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const { addXp } = useApp();

  const isCorrect = selected === item.correct;

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    if (selected === item.correct && addXp) {
      addXp(25);
    }
  };

  const handleContinue = () => {
    onComplete(isCorrect);
  };

  // Split sentence on ___ to render the blank inline
  const parts = item.sentence.split('___');

  return (
    <div className="animate-fade-up">
      {/* Sentence with blank */}
      <div className="px-4 py-4 rounded-xl bg-surface-1 border-[0.5px] border-border-2 mb-3.5">
        <div className="font-jp text-[20px] leading-relaxed font-medium tracking-wide">
          {parts.map((part, i) => (
            <span key={i}>
              {part}
              {i < parts.length - 1 && (
                <span
                  className={`inline-block min-w-[3em] border-b-2 mx-1 px-1 text-center ${
                    submitted
                      ? isCorrect
                        ? 'border-neon-green text-[#BAFADD]'
                        : 'border-neon-red text-[#FFB8BE]'
                      : selected !== null
                        ? 'border-accent text-accent'
                        : 'border-chalk-dim text-chalk-dim'
                  }`}
                  style={submitted && isCorrect ? { textShadow: '0 0 8px rgba(31,228,156,0.4)' } : {}}
                >
                  {selected !== null ? item.choices[selected] : '___'}
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* Choice buttons */}
      <div className="flex flex-col gap-2 mb-3.5">
        {item.choices.map((choice, idx) => {
          const isSelected = selected === idx;
          const isCorrectChoice = idx === item.correct;
          const letter = String.fromCharCode(65 + idx); // A, B, C, D

          let state = '';
          let letterStyle = {};

          if (!submitted) {
            if (isSelected) {
              state = '!border-accent !bg-accent/[0.18]';
              letterStyle = { background: 'rgb(var(--accent-rgb))', color: '#0A0C18' };
            }
          } else if (isCorrectChoice) {
            state = '!border-neon-green/60 !bg-neon-green/[0.12] !text-[#BAFADD]';
          } else if (isSelected) {
            state = '!border-neon-red/60 !bg-neon-red/[0.12] !text-[#FFB8BE]';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => !submitted && setSelected(idx)}
              disabled={submitted}
              className={`${CX.answer} ${state} ${submitted ? 'cursor-default' : ''}`}
            >
              <span className={CX.answerLetter} style={letterStyle}>
                {letter}
              </span>
              <span className="font-jp text-[16px] flex-1">{choice}</span>
              {submitted && isCorrectChoice && (
                <Icon name="check" size={18} stroke="#1FE49C" strokeWidth={2.5} />
              )}
              {submitted && isSelected && !isCorrectChoice && (
                <Icon name="close" size={18} stroke="#FF4D5E" strokeWidth={2.5} />
              )}
            </button>
          );
        })}
      </div>

      {/* Explanation (shown after submission) */}
      {submitted && (
        <div
          className={`animate-fade-up px-4 py-3.5 rounded-xl border-[0.5px] mb-3.5 ${
            isCorrect
              ? 'bg-neon-green/[0.08] border-neon-green/35'
              : 'bg-neon-red/[0.08] border-neon-red/35'
          }`}
        >
          <div
            className={`${CX.eyebrow} mb-1.5 ${
              isCorrect ? '!text-neon-green' : '!text-neon-red'
            }`}
          >
            {isCorrect ? 'CORRECT · +25 XP' : 'NOT QUITE'}
          </div>
          <div className="text-[13px] leading-relaxed text-chalk-mute">
            {item.explanation}
          </div>
        </div>
      )}

      {/* Submit / Continue button */}
      <div className="mt-[18px]">
        {!submitted ? (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={selected === null}
            className={`${CX.btnBase} ${CX.btnPrimary} w-full ${
              selected === null ? 'opacity-40 saturate-50 cursor-not-allowed' : ''
            }`}
          >
            Submit answer
          </button>
        ) : (
          <button
            type="button"
            onClick={handleContinue}
            className={`${CX.btnBase} ${CX.btnPrimary} w-full`}
          >
            Continue
            <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4} />
          </button>
        )}
      </div>
    </div>
  );
}

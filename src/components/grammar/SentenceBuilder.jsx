import { useState, useMemo } from 'react';
import { shuffle } from '../../utils/shuffle';
import { useApp } from '../../context/AppContext';
import { CX } from '../ui/Shared';

/**
 * SentenceBuilder — tile-drag sentence assembly exercise.
 *
 * Props:
 *   item       — { english: string, tiles: string[] } where tiles is the correct order
 *   onComplete — callback invoked when the user answers correctly
 *
 * State:
 *   pool       — remaining tiles available to place
 *   answer     — tiles placed by the user (in tapped order)
 *   attempts   — number of submit attempts
 *   result     — 'correct' | 'incorrect' | null
 *   wrongIndex — index of first wrong tile position (when incorrect)
 *
 * Validates: Requirements 13.1–13.7
 */
export default function SentenceBuilder({ item, onComplete }) {
  const { addXp } = useApp();

  // Shuffle tiles on mount into the pool
  const shuffledTiles = useMemo(() => shuffle(item.tiles), [item.tiles]);

  const [pool, setPool] = useState(shuffledTiles);
  const [answer, setAnswer] = useState([]);
  const [attempts, setAttempts] = useState(0);
  const [result, setResult] = useState(null);
  const [wrongIndex, setWrongIndex] = useState(null);

  // Tap a pool tile → move to answer area
  const handlePoolTap = (index) => {
    if (result === 'correct') return;
    const tile = pool[index];
    setPool((prev) => prev.filter((_, i) => i !== index));
    setAnswer((prev) => [...prev, tile]);
    setResult(null);
    setWrongIndex(null);
  };

  // Tap an answer tile → return to pool
  const handleAnswerTap = (index) => {
    if (result === 'correct') return;
    const tile = answer[index];
    setAnswer((prev) => prev.filter((_, i) => i !== index));
    setPool((prev) => [...prev, tile]);
    setResult(null);
    setWrongIndex(null);
  };

  // Submit: compare answer to correct order
  const handleSubmit = () => {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    // Check if answer matches correct tile order
    const isCorrect = answer.length === item.tiles.length &&
      answer.every((tile, i) => tile === item.tiles[i]);

    if (isCorrect) {
      setResult('correct');
      setWrongIndex(null);
      // Award XP: 15 for first attempt, 5 for subsequent
      const xp = newAttempts === 1 ? 15 : 5;
      if (addXp) addXp(xp);
      if (onComplete) onComplete();
    } else {
      setResult('incorrect');
      // Find first wrong tile position
      const firstWrong = answer.findIndex((tile, i) => tile !== item.tiles[i]);
      setWrongIndex(firstWrong >= 0 ? firstWrong : null);
    }
  };

  const allPlaced = pool.length === 0 && answer.length > 0;

  return (
    <div className="flex flex-col gap-4">
      {/* Target English sentence */}
      <div className={`${CX.card} px-4 py-3.5`}>
        <div className={`${CX.eyebrow} mb-1.5`}>Translate to Japanese</div>
        <p className="text-[15px] text-chalk leading-relaxed m-0">
          {item.english}
        </p>
      </div>

      {/* Answer area — placed tiles */}
      <div>
        <div className={`${CX.eyebrow} mb-2`}>Your Answer</div>
        <div
          className="min-h-[52px] flex flex-wrap gap-2 p-3 rounded-xl border-[0.5px] border-border-1 bg-surface-1"
        >
          {answer.length === 0 && (
            <span className="text-[13px] text-chalk-dim italic">
              Tap tiles below to build your sentence
            </span>
          )}
          {answer.map((tile, i) => (
            <button
              key={`answer-${i}`}
              type="button"
              onClick={() => handleAnswerTap(i)}
              className={`
                inline-flex items-center h-9 px-3 rounded-lg
                font-ui text-[14px] font-medium cursor-pointer
                transition active:scale-[0.95]
                ${wrongIndex === i
                  ? 'bg-red-500/20 border-[0.5px] border-red-400 text-red-300'
                  : result === 'correct'
                    ? 'bg-accent/20 border-[0.5px] border-accent text-accent'
                    : 'bg-accent/10 border-[0.5px] border-accent/40 text-chalk'
                }
              `}
            >
              {tile}
            </button>
          ))}
        </div>
      </div>

      {/* Pool area — remaining tiles */}
      <div>
        <div className={`${CX.eyebrow} mb-2`}>Tiles</div>
        <div className="flex flex-wrap gap-2 p-3 rounded-xl border-[0.5px] border-border-1 bg-surface-2">
          {pool.length === 0 && (
            <span className="text-[13px] text-chalk-dim italic">
              All tiles placed
            </span>
          )}
          {pool.map((tile, i) => (
            <button
              key={`pool-${i}`}
              type="button"
              onClick={() => handlePoolTap(i)}
              className="
                inline-flex items-center h-9 px-3 rounded-lg
                bg-white/[0.06] border-[0.5px] border-border-1
                font-ui text-[14px] font-medium text-chalk
                cursor-pointer transition
                hover:bg-white/[0.10] active:scale-[0.95]
              "
            >
              {tile}
            </button>
          ))}
        </div>
      </div>

      {/* Result feedback */}
      {result === 'correct' && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-accent/10 border-[0.5px] border-accent/40">
          <span className="text-accent text-[14px] font-semibold">
            ✓ Correct! +{attempts === 1 ? 15 : 5} XP
          </span>
        </div>
      )}
      {result === 'incorrect' && (
        <div className="flex items-center gap-2 px-4 py-3 rounded-xl bg-red-500/10 border-[0.5px] border-red-400/40">
          <span className="text-red-300 text-[14px] font-semibold">
            ✗ Not quite — check the highlighted tile and try again
          </span>
        </div>
      )}

      {/* Submit button — enabled only when all tiles are placed */}
      {result !== 'correct' && (
        <button
          type="button"
          onClick={handleSubmit}
          disabled={!allPlaced}
          className={`
            ${CX.btnBase} w-full
            ${allPlaced ? CX.btnPrimary : 'bg-surface-2 text-chalk-dim border-[0.5px] border-border-1 cursor-not-allowed opacity-60'}
          `}
        >
          Submit
        </button>
      )}
    </div>
  );
}

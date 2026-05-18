import { useState } from 'react';
import { Icon, CX } from '../ui/Shared';

/**
 * WordOfTheDay — expandable card showing the daily vocabulary word.
 * Displays kanji, kana, romaji, meaning, and POS tag.
 * On tap, expands to show the example sentence and "Add to review deck" button.
 * Validates: Requirements 10.1, 10.2, 10.3, 10.4, 10.5
 */
export default function WordOfTheDay({ word, onAddToReview }) {
  const [expanded, setExpanded] = useState(false);
  const [added, setAdded] = useState(false);

  if (!word) return null;

  const handleAdd = (e) => {
    e.stopPropagation();
    if (added) return;
    setAdded(true);
    onAddToReview?.(word);
  };

  return (
    <div
      className={`${CX.card} px-4 py-3.5 cursor-pointer transition-all`}
      onClick={() => setExpanded(open => !open)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setExpanded(o => !o); }}
      aria-expanded={expanded}
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className={CX.eyebrow}>Word of the Day</div>
        <span className={CX.tag}>{word.tag || 'vocab'}</span>
      </div>

      <div className="flex items-baseline gap-2 mb-1">
        <span className="text-[22px] font-display font-semibold text-chalk">
          {word.kanji}
        </span>
        <span className="text-[14px] text-chalk-mute">{word.kana}</span>
        <span className="text-[12px] text-chalk-dim">{word.romaji}</span>
      </div>

      <div className="text-[14px] text-chalk-mute leading-snug">
        {word.meaning}
      </div>

      {expanded && (
        <div className="mt-3 pt-3 border-t-[0.5px] border-border-1 animate-fade-up">
          {word.example && (
            <div className="mb-2">
              <div className="text-[13px] text-chalk leading-relaxed">{word.example}</div>
              {word.exampleEn && (
                <div className="text-[12px] text-chalk-dim mt-1 leading-relaxed italic">
                  {word.exampleEn}
                </div>
              )}
            </div>
          )}

          <button
            onClick={handleAdd}
            disabled={added}
            className={`mt-2 w-full h-9 rounded-lg text-[13px] font-semibold flex items-center justify-center gap-1.5 transition ${
              added
                ? 'bg-accent/[0.10] text-accent border-[0.5px] border-accent/30 cursor-default'
                : 'bg-accent text-ink-1 active:scale-[0.98]'
            }`}
          >
            {added ? (
              <>
                <Icon name="check" size={14} />
                Added to review deck
              </>
            ) : (
              <>
                <Icon name="plus" size={14} />
                Add to review deck
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

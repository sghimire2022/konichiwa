import { useMemo } from 'react';
import { Icon, CX } from '../ui/Shared';

/**
 * KanaDetailCard — displays detailed information for a single kana character.
 * Shows large character (centered, big font), romaji below, stroke order hints,
 * and example words list. Pre-loads content via useMemo for fast transitions.
 *
 * Props:
 *   kana    — Kana_Character object { id, char, romaji, type, row, strokeHints[], exampleWords[{word, reading, meaning}] }
 *   onClose — callback invoked when the close/back button is tapped
 *
 * Validates: Requirement 6.4
 */
export default function KanaDetailCard({ kana, onClose }) {
  // Pre-load and memoize content for fast transitions
  const content = useMemo(() => {
    if (!kana) return null;
    return {
      char: kana.char,
      romaji: kana.romaji,
      type: kana.type,
      strokeHints: kana.strokeHints || [],
      exampleWords: kana.exampleWords || [],
    };
  }, [kana]);

  if (!content) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink-1/80 backdrop-blur-sm">
      <div className={`${CX.card} w-[calc(100%-32px)] max-w-[360px] max-h-[85vh] overflow-y-auto`}>
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-surface-2 border-[0.5px] border-border-1 flex items-center justify-center cursor-pointer hover:bg-white/[0.08] transition"
          aria-label="Close"
        >
          <Icon name="close" size={18} />
        </button>

        {/* Large character display */}
        <div className="flex flex-col items-center pt-6 pb-4">
          <div className="text-[80px] leading-none font-display font-bold text-chalk">
            {content.char}
          </div>
          <div className="mt-2 text-[20px] font-semibold text-accent tracking-wide">
            {content.romaji}
          </div>
          <span className={`${CX.tag} mt-2`}>
            {content.type === 'hiragana' ? 'Hiragana' : 'Katakana'}
          </span>
        </div>

        {/* Stroke order hints */}
        {content.strokeHints.length > 0 && (
          <div className="mt-4 pt-4 border-t-[0.5px] border-border-1">
            <div className={`${CX.eyebrow} mb-2`}>Stroke Order</div>
            <ol className="list-none m-0 p-0 flex flex-col gap-1.5">
              {content.strokeHints.map((hint, i) => (
                <li key={i} className="flex items-start gap-2.5 text-[13px] text-chalk-mute leading-snug">
                  <span className="w-5 h-5 rounded-md bg-surface-2 border-[0.5px] border-border-1 inline-flex items-center justify-center text-[11px] font-bold text-chalk-dim flex-shrink-0">
                    {i + 1}
                  </span>
                  {hint}
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Example words */}
        {content.exampleWords.length > 0 && (
          <div className="mt-4 pt-4 border-t-[0.5px] border-border-1 pb-2">
            <div className={`${CX.eyebrow} mb-2`}>Example Words</div>
            <div className="flex flex-col gap-2">
              {content.exampleWords.map((word, i) => (
                <div key={i} className="bg-surface-2 border-[0.5px] border-border-1 rounded-lg px-3 py-2.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[16px] font-semibold text-chalk">{word.word}</span>
                    <span className="text-[12px] text-chalk-mute">{word.reading}</span>
                  </div>
                  <div className="text-[12px] text-chalk-dim mt-0.5">{word.meaning}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

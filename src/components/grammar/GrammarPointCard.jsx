import { Icon, CX } from '../ui/Shared';

/**
 * GrammarPointCard — expandable grammar point card.
 * Collapsed: title, level tag, pattern formula, completion checkmark (if studied).
 * Expanded: explanation, examples (jp + en), common mistakes, "Practice" button.
 *
 * Props:
 *   point      — Grammar_Point object { id, level, title, pattern, explanation, examples: [{jp, en}], mistakes: string[] }
 *   isStudied  — boolean, whether the user has completed practice for this point
 *   isExpanded — boolean, whether the card is currently expanded
 *   onToggle   — callback invoked when the card header is tapped
 *   onPractice — callback invoked with (point) when "Practice" button is tapped
 *
 * Validates: Requirements 5.4, 5.5, 5.6
 */
export default function GrammarPointCard({ point, isStudied, isExpanded, onToggle, onPractice }) {
  return (
    <div className={`${CX.card} px-4 py-3.5 transition-all`}>
      {/* Collapsed header — always visible */}
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center gap-3 text-left cursor-pointer bg-transparent border-none p-0"
      >
        {/* Completion checkmark */}
        <div
          className={`${CX.questCheck} flex-shrink-0 ${isStudied ? 'bg-accent border-accent' : ''}`}
        >
          {isStudied && <Icon name="check" size={14} stroke="#0A0C18" strokeWidth={3} />}
        </div>

        {/* Title + pattern */}
        <div className="flex-1 min-w-0">
          <div className="text-[15px] font-semibold text-chalk leading-tight truncate">
            {point.title}
          </div>
          <div className="text-[12px] font-mono text-chalk-mute mt-0.5 truncate">
            {point.pattern}
          </div>
        </div>

        {/* Level tag */}
        <span className={CX.tag}>{point.level}</span>

        {/* Chevron indicator */}
        <Icon
          name="chevron"
          size={16}
          className={`text-chalk-dim transition-transform ${isExpanded ? 'rotate-90' : ''}`}
        />
      </button>

      {/* Expanded detail view */}
      {isExpanded && (
        <div className="mt-3.5 pt-3.5 border-t-[0.5px] border-border-1">
          {/* Explanation */}
          <p className="text-[14px] text-chalk leading-relaxed m-0 mb-3">
            {point.explanation}
          </p>

          {/* Examples */}
          <div className="flex flex-col gap-2 mb-3">
            <div className={`${CX.eyebrow} mb-0.5`}>Examples</div>
            {point.examples.map((ex, i) => (
              <div key={i} className="bg-surface-2 border-[0.5px] border-border-1 rounded-lg px-3 py-2.5">
                <div className="text-[14px] text-chalk font-medium leading-snug">{ex.jp}</div>
                <div className="text-[12px] text-chalk-mute mt-1">{ex.en}</div>
              </div>
            ))}
          </div>

          {/* Common mistakes */}
          {point.mistakes && point.mistakes.length > 0 && (
            <div className="mb-3.5">
              <div className={`${CX.eyebrow} mb-1.5`}>Common Mistakes</div>
              <ul className="list-none m-0 p-0 flex flex-col gap-1.5">
                {point.mistakes.map((mistake, i) => (
                  <li key={i} className="flex items-start gap-2 text-[13px] text-chalk-mute leading-snug">
                    <span className="text-red-400 flex-shrink-0 mt-0.5">✗</span>
                    {mistake}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Practice button */}
          <button
            type="button"
            onClick={() => onPractice(point)}
            className={`${CX.btnBase} ${CX.btnPrimary} w-full mt-1`}
          >
            <Icon name="pen" size={18} />
            Practice
          </button>
        </div>
      )}
    </div>
  );
}

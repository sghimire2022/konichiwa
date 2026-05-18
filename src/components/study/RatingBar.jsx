import { CX } from '@/components/ui/Shared';
import { computeNextCard, getIntervalLabel, XP_BY_RATING } from '@/utils/srs';

/**
 * Rating bar with Again / Hard / Good / Easy buttons.
 * Each button shows the next review interval and XP award.
 *
 * Props:
 *   card   — current SRS card (used to compute intervals)
 *   onRate — callback(rating) when user taps a button
 *
 * Requirements: 14.1, 14.3
 */
const RATINGS = [
  { key: 'again', label: 'Again', color: 'text-red-400' },
  { key: 'hard',  label: 'Hard',  color: 'text-orange-400' },
  { key: 'good',  label: 'Good',  color: 'text-green-400' },
  { key: 'easy',  label: 'Easy',  color: 'text-neon-cyan' },
];

export default function RatingBar({ card, onRate }) {
  if (!card) return null;

  return (
    <div className="flex gap-2">
      {RATINGS.map(({ key, label, color }) => {
        const next = computeNextCard(card, key);
        const intervalText = getIntervalLabel(next.interval);
        const xp = XP_BY_RATING[key];

        return (
          <button
            key={key}
            onClick={() => onRate(key)}
            className={CX.rate}
          >
            <span className={`text-[13px] font-semibold ${color}`}>{label}</span>
            <span className="text-[10px] text-chalk-dim font-mono">{intervalText}</span>
            <span className="text-[10px] text-chalk-mute font-mono">+{xp} XP</span>
          </button>
        );
      })}
    </div>
  );
}

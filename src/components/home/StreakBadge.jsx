import { Icon } from '../ui/Shared';

/**
 * StreakBadge — displays the current streak (flame icon) and total XP (bolt icon)
 * inline with the TODAY header on the Home screen.
 * Validates: Requirements 7.5
 */
export default function StreakBadge({ streak, xp }) {
  return (
    <div className="flex items-center gap-3">
      {/* Streak */}
      <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-chalk">
        <Icon name="flame" size={16} />
        <span>{streak}</span>
      </span>

      {/* XP */}
      <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-accent">
        <Icon name="bolt" size={16} />
        <span>{xp}</span>
      </span>
    </div>
  );
}

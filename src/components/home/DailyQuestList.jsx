import { useContext } from 'react';
import { QuestContext } from '../../context/QuestContext.jsx';
import { Icon, CX } from '../ui/Shared';

/**
 * DailyQuestList — renders 5 daily quest rows with checkbox, label, XP reward,
 * and progress indicator. Shows a celebration state when all quests are done.
 * Validates: Requirements 9.4, 9.5
 */
export default function DailyQuestList() {
  const { quests, allDone } = useContext(QuestContext);

  if (allDone) {
    return (
      <div className={`${CX.cardGlow} px-4 py-5`}>
        <div className="flex flex-col items-center text-center gap-2">
          <span className="text-[32px]">🎉</span>
          <h3 className="text-[18px] font-semibold text-chalk m-0">Daily goal complete</h3>
          <p className="text-[13px] text-chalk-mute m-0 leading-snug">
            All quests finished! You earned{' '}
            <span className="text-accent font-semibold">
              {quests.reduce((sum, q) => sum + q.xpReward, 0)} XP
            </span>{' '}
            today.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${CX.card} px-4 py-3.5`}>
      <div className="flex items-center justify-between mb-2.5">
        <div className={CX.eyebrow}>Daily Quests</div>
        <span className="text-[11px] font-semibold text-chalk-mute">
          {quests.filter(q => q.done).length}/{quests.length} done
        </span>
      </div>
      {quests.map((quest, i) => (
        <div
          key={quest.id}
          className={`flex items-center gap-3 py-2.5 ${i > 0 ? 'border-t-[0.5px] border-border-1' : ''}`}
        >
          {/* Checkbox */}
          <div
            className={`${CX.questCheck} ${quest.done ? 'bg-accent border-accent' : ''}`}
          >
            {quest.done && <Icon name="check" size={14} stroke="#0A0C18" strokeWidth={3} />}
          </div>

          {/* Label */}
          <div className={`flex-1 min-w-0 text-[14px] ${quest.done ? 'text-chalk-dim line-through' : 'text-chalk'}`}>
            {quest.label}
          </div>

          {/* Progress indicator (current/target) for numeric quests */}
          {quest.target > 1 && (
            <span className="text-[12px] font-mono text-chalk-mute flex-shrink-0">
              {quest.progress}/{quest.target}
            </span>
          )}

          {/* XP reward badge */}
          <span className="inline-flex items-center gap-1 h-[22px] px-2 rounded-md bg-accent/[0.10] border-[0.5px] border-accent/30 text-[11px] font-semibold text-accent flex-shrink-0">
            <Icon name="bolt" size={12} />
            {quest.xpReward}
          </span>
        </div>
      ))}
    </div>
  );
}

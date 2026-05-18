import { Icon, CX } from '@/components/ui/Shared';

/**
 * End-of-session stats overlay.
 * Shows cards reviewed, breakdown by rating, total XP earned.
 *
 * Props:
 *   sessionStats — { reviewed, again, hard, good, easy, xpEarned }
 *   onDone       — callback to exit to Home
 *
 * Requirements: 14.5
 */
export default function SessionSummary({ sessionStats, onDone }) {
  const { reviewed, again, hard, good, easy, xpEarned } = sessionStats;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-ink-1/80 backdrop-blur-md animate-fade-up">
      <div className="w-[90%] max-w-[360px] bg-surface-1 border-[0.5px] border-border-1 rounded-2xl p-6 flex flex-col gap-5">
        {/* Header */}
        <div className="text-center">
          <div className="text-3xl mb-2">🎉</div>
          <h2 className="font-display text-xl font-medium text-chalk">Session Complete</h2>
          <p className="text-sm text-chalk-mute mt-1">Great work! Here's your summary.</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatBox label="Reviewed" value={reviewed} />
          <StatBox label="XP Earned" value={`+${xpEarned}`} accent />
          <StatBox label="Again" value={again} color="text-red-400" />
          <StatBox label="Hard" value={hard} color="text-orange-400" />
          <StatBox label="Good" value={good} color="text-green-400" />
          <StatBox label="Easy" value={easy} color="text-neon-cyan" />
        </div>

        {/* Done button */}
        <button
          onClick={onDone}
          className={`${CX.btnBase} ${CX.btnPrimary} w-full`}
        >
          Done
          <Icon name="check" size={16} stroke="#0A0C18" strokeWidth={2.4} />
        </button>
      </div>
    </div>
  );
}

function StatBox({ label, value, color = 'text-chalk', accent = false }) {
  return (
    <div className="flex flex-col items-center gap-1 py-2.5 px-3 bg-white/[0.03] rounded-xl border-[0.5px] border-border-1">
      <span className={`font-display text-lg font-bold ${accent ? 'text-accent' : color}`}>
        {value}
      </span>
      <span className="text-[10px] font-bold tracking-[0.12em] uppercase text-chalk-dim">
        {label}
      </span>
    </div>
  );
}

/**
 * LevelProgressTable — displays per-level JLPT progress as a table.
 * Columns: Level | Seen | Mastered | Coverage %
 *
 * Accepts `byLevel` prop from `useStats` hook with shape:
 * {
 *   N5: { seen: number, mastered: number, total: number, coverage: number },
 *   N4: { ... }, N3: { ... }, N2: { ... }, N1: { ... }
 * }
 *
 * Requirements: 11.4
 */

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

const levelTagClass = {
  N5: 'tag-n5',
  N4: 'tag-n4',
  N3: 'tag-n3',
  N2: 'tag-n2',
  N1: 'tag-n1',
};

export default function LevelProgressTable({ byLevel = {} }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border-[0.5px] border-border-1 bg-surface-1">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-[10px] font-bold tracking-[0.12em] uppercase text-chalk-dim">
            <th className="px-4 py-3">Level</th>
            <th className="px-4 py-3 text-right">Seen</th>
            <th className="px-4 py-3 text-right">Mastered</th>
            <th className="px-4 py-3 text-right">Coverage</th>
          </tr>
        </thead>
        <tbody>
          {LEVELS.map((level) => {
            const data = byLevel[level] || { seen: 0, mastered: 0, total: 0, coverage: 0 };
            const coveragePct = Math.round(data.coverage * 100);

            return (
              <tr
                key={level}
                className="border-t border-border-1/40 text-[14px] text-chalk transition hover:bg-white/[0.03]"
              >
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center justify-center h-6 px-2.5 rounded-lg border-[0.5px] font-mono text-[11px] font-semibold tracking-wider ${levelTagClass[level]}`}
                  >
                    {level}
                  </span>
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {data.seen}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {data.mastered}
                </td>
                <td className="px-4 py-3 text-right font-mono tabular-nums">
                  {coveragePct}%
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

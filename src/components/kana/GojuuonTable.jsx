/**
 * GojuuonTable — renders a hiragana or katakana grid organised by vowel row.
 *
 * Props:
 *   rows     — object keyed by row name (a, ka, sa, ta, na, ha, ma, ya, ra, wa, n),
 *              values are arrays of kana character strings (some rows have fewer than 5)
 *   onSelect — callback invoked with the kana character string when a cell is tapped
 *
 * Layout: each row has a label and 5 character cells. Rows with fewer characters
 * (ya: 3, wa: 2, n: 1) render empty/disabled cells for the missing positions.
 *
 * Validates: Requirement 6.3
 */

const ROW_ORDER = ['a', 'ka', 'sa', 'ta', 'na', 'ha', 'ma', 'ya', 'ra', 'wa', 'n'];
const VOWELS = ['a', 'i', 'u', 'e', 'o'];

export default function GojuuonTable({ rows, onSelect }) {
  return (
    <div className="w-full overflow-x-auto">
      <table className="w-full border-collapse">
        {/* Column headers — vowel labels */}
        <thead>
          <tr>
            <th className="w-10" />
            {VOWELS.map((v) => (
              <th
                key={v}
                className="text-[11px] font-bold tracking-[0.12em] uppercase text-chalk-dim pb-2 text-center"
              >
                {v}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {ROW_ORDER.map((rowName) => {
            const chars = rows[rowName] || [];
            // Pad to 5 cells so the grid stays aligned
            const cells = Array.from({ length: 5 }, (_, i) => chars[i] || null);

            return (
              <tr key={rowName}>
                {/* Row label */}
                <td className="text-[11px] font-bold tracking-[0.12em] uppercase text-chalk-dim pr-2 py-1 text-right align-middle">
                  {rowName}
                </td>

                {/* Character cells */}
                {cells.map((char, i) => (
                  <td key={i} className="p-0.5 text-center">
                    {char ? (
                      <button
                        type="button"
                        onClick={() => onSelect(char)}
                        className="
                          w-full aspect-square min-w-[40px] max-w-[52px]
                          rounded-xl bg-surface-2 border-[0.5px] border-border-1
                          text-chalk text-[20px] font-medium
                          flex items-center justify-center
                          cursor-pointer transition
                          hover:bg-white/[0.08] active:scale-[0.95]
                        "
                      >
                        {char}
                      </button>
                    ) : (
                      <div
                        className="
                          w-full aspect-square min-w-[40px] max-w-[52px]
                          rounded-xl bg-white/[0.02] border-[0.5px] border-border-1/30
                        "
                      />
                    )}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/**
 * BarChart — Pure SVG/CSS 7-day review activity bar chart.
 *
 * Accepts `data: [{ date, count }]` prop (exactly 7 entries).
 * Renders zero-height bar for days with count = 0.
 * Each bar is proportional to the max count in the dataset.
 *
 * Requirements: 11.2, 11.3
 */

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getDayLabel(dateISO) {
  const d = new Date(dateISO + 'T00:00:00Z');
  return DAY_NAMES[d.getUTCDay()];
}

export default function BarChart({ data = [] }) {
  const maxCount = Math.max(...data.map(d => d.count), 1);

  const chartHeight = 120;
  const barWidth = 28;
  const barGap = 8;
  const topPadding = 24; // space for count labels above bars
  const bottomPadding = 24; // space for day labels below bars
  const totalWidth = data.length * (barWidth + barGap) - barGap;
  const svgHeight = chartHeight + topPadding + bottomPadding;

  return (
    <div className="w-full flex justify-center">
      <svg
        width={totalWidth}
        height={svgHeight}
        viewBox={`0 0 ${totalWidth} ${svgHeight}`}
        role="img"
        aria-label="7-day review activity chart"
      >
        {data.map((entry, i) => {
          const barHeight = maxCount > 0
            ? (entry.count / maxCount) * chartHeight
            : 0;
          const x = i * (barWidth + barGap);
          const barY = topPadding + (chartHeight - barHeight);

          return (
            <g key={entry.date || i}>
              {/* Count label above bar */}
              <text
                x={x + barWidth / 2}
                y={barY - 6}
                textAnchor="middle"
                fill="rgb(255 255 255 / 0.7)"
                fontSize="11"
                fontWeight="600"
                fontFamily="inherit"
              >
                {entry.count}
              </text>

              {/* Bar */}
              <rect
                x={x}
                y={barY}
                width={barWidth}
                height={Math.max(barHeight, 0)}
                rx={4}
                fill={entry.count > 0
                  ? 'rgb(var(--accent-rgb))'
                  : 'rgb(255 255 255 / 0.06)'}
                style={{
                  transition: 'height 0.4s ease, y 0.4s ease',
                }}
              />

              {/* Zero-height indicator line for days with 0 count */}
              {entry.count === 0 && (
                <rect
                  x={x}
                  y={topPadding + chartHeight - 2}
                  width={barWidth}
                  height={2}
                  rx={1}
                  fill="rgb(255 255 255 / 0.1)"
                />
              )}

              {/* Day label below bar */}
              <text
                x={x + barWidth / 2}
                y={svgHeight - 4}
                textAnchor="middle"
                fill="rgb(255 255 255 / 0.5)"
                fontSize="10"
                fontWeight="600"
                fontFamily="inherit"
                style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                {getDayLabel(entry.date)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { KANJI, KANJI_BY_LEVEL, STROKE_LIB } from '@/data/kanji';
import { useKanji } from '@/hooks/useKanji';

export default function Kanji({ level }) {
  const [idx, setIdx] = useState(0);
  const deck = useMemo(() => {
    return level && KANJI_BY_LEVEL[level]?.length ? KANJI_BY_LEVEL[level] : KANJI;
  }, [level]);
  const current = deck[idx] || deck[0];
  const strokes = STROKE_LIB[current.char] || [];

  useEffect(() => {
    setIdx(0);
  }, [level]);

  const goNext = () => setIdx(i => (i + 1) % deck.length);

  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow={level ? `${level} kanji practice` : 'Kanji practice'}
        title="Learn one kanji"
        action={<span className={CX.tag}>{idx + 1}/{deck.length}</span>}
      />

      <div className="px-[var(--pad-x)] pb-3">
        <div className="flex items-center justify-between mb-2 px-1">
          <div className={CX.eyebrow}>Choose a kanji</div>
          <div className="flex items-center gap-1.5 text-chalk-dim">
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-35"/>
            <span className="w-5 h-1.5 rounded-full bg-current opacity-70"/>
            <span className="w-1.5 h-1.5 rounded-full bg-current opacity-35"/>
          </div>
        </div>
        <div className="relative -mx-[var(--pad-x)] px-[var(--pad-x)] overflow-hidden">
          <div className="flex gap-2 overflow-x-auto no-scrollbar pr-10 snap-x snap-mandatory">
          {deck.map((item, i) => {
            const active = i === idx;
            return (
              <button key={`${item.char}-${i}`} onClick={() => setIdx(i)}
                className={`snap-start flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-display text-[27px] transition ${
                  active
                    ? 'border-[1.5px] border-accent bg-accent/[0.16] text-accent'
                    : 'border-[0.5px] border-border-1 bg-surface-1 text-chalk'
                }`}>
                {item.char}
              </button>
            );
          })}
          </div>
          <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-ink-1 to-transparent"/>
        </div>
      </div>

      <div className="px-[var(--pad-x)]">
        <div className={`${CX.cardGlow} text-center`}>
          <div className={`inline-flex mb-3 ${CX.tag} tag-${current.level.toLowerCase()}`}>{current.level}</div>
          <div className="font-display text-[76px] leading-none text-chalk">{current.char}</div>
          <div className="mt-2 text-[19px] font-semibold">{current.meaning}</div>
          <button onClick={goNext} className={`${CX.btnBase} ${CX.btnPrimary} w-full h-11 text-sm mt-4`}>
            Next kanji
            <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4}/>
          </button>
        </div>
      </div>

      <div className="px-[var(--pad-x)] pt-3 grid grid-cols-2 gap-2.5">
        <ReadingCard label="Onyomi" value={current.onyomi.length ? current.onyomi.join(', ') : 'No common reading'}/>
        <ReadingCard label="Kunyomi" value={current.kunyomi.length ? current.kunyomi.join(', ') : 'No common reading'}/>
      </div>

      <div className="px-[var(--pad-x)] pt-3">
        <StrokePractice char={current.char} strokes={strokes}/>
      </div>

      <div className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Common Words</div>
        <div className="flex flex-col gap-2">
          {current.compounds.map((compound, i) => (
            <div key={i} className={`${CX.card} px-4 py-3 flex items-center gap-3`}>
              <div className="font-display text-[26px] leading-none min-w-[58px]">
                {compound.w.split('').map((ch, j) => (
                  <span key={`${ch}-${j}`} className={ch === current.char ? 'text-accent' : 'text-chalk'}>
                    {ch}
                  </span>
                ))}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-jp text-[13px] text-chalk-mute">{compound.k}</div>
                <div className="text-[14px] mt-0.5">{compound.m}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="h-6"/>
    </div>
  );
}

function ReadingCard({ label, value }) {
  return (
    <div className={`${CX.card} px-4 py-3.5`}>
      <div className={CX.eyebrow}>{label}</div>
      <div className="font-jp text-[17px] font-semibold mt-1.5 leading-snug">{value}</div>
    </div>
  );
}

function StrokePractice({ char, strokes }) {
  const { shown, setShown, playing, trace, traceMode, svgRef, replay, toggleTrace, onDown, onMove } =
    useKanji(strokes);

  const hasStrokeData = strokes.length > 0;

  return (
    <div className={`${CX.card} px-4 py-3.5`}>
      <div className="flex items-center justify-between gap-3 mb-3">
        <div>
          <div className={CX.eyebrow}>Stroke Practice</div>
          <div className="text-[13px] text-chalk-mute mt-1">
            {hasStrokeData ? `${shown} of ${strokes.length} strokes shown` : 'Readings and words available'}
          </div>
        </div>
        {hasStrokeData && <span className={CX.tag}>{strokes.length} strokes</span>}
      </div>

      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-[0.5px] border-border-2"
           style={{ background: 'linear-gradient(180deg, #182033 0%, #0F1424 100%)' }}>
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-display font-medium leading-none"
             style={{ color: hasStrokeData ? 'rgba(255,255,255,0.025)' : 'rgba(255,255,255,0.08)', fontSize: 170 }}>
          {char}
        </div>

        {hasStrokeData ? (
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"
               ref={svgRef}
               onMouseDown={onDown} onMouseMove={onMove}
               onTouchStart={onDown} onTouchMove={onMove}
               className={`w-full h-full block ${traceMode ? 'cursor-crosshair' : ''}`}>
            <defs>
              <linearGradient id="strokeGrad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0" stopColor="#38BDF8"/>
                <stop offset="1" stopColor="rgb(var(--accent-rgb))"/>
              </linearGradient>
            </defs>
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.3" strokeDasharray="1.5 1.5">
              <line x1="50" y1="4" x2="50" y2="96"/>
              <line x1="4" y1="50" x2="96" y2="50"/>
            </g>
            <rect x="6" y="6" width="88" height="88" rx="4"
                  fill="none" stroke="rgba(255,255,255,0.07)" strokeDasharray="2 2"/>
            {strokes.map((d, i) => (
              <path key={i} d={d}
                    stroke={i < shown ? 'url(#strokeGrad)' : 'rgba(255,255,255,0.07)'}
                    strokeWidth={i < shown ? 4.5 : 3.5}
                    fill="none" strokeLinecap="round" strokeLinejoin="round"
                    style={{ transition: 'stroke 0.25s, stroke-width 0.25s' }}/>
            ))}
            {trace.map((segment, i) => (
              <polyline key={`trace-${i}`} points={segment.join(' ')}
                fill="none" stroke="#FFE940" strokeWidth="3"
                strokeLinecap="round" strokeLinejoin="round"/>
            ))}
          </svg>
        ) : (
          <div className="absolute inset-x-4 bottom-4 text-center text-[13px] leading-relaxed text-chalk-mute">
            Stroke animation is coming for this kanji. Use the readings and common words for now.
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <button onClick={replay} disabled={!hasStrokeData}
          className={`${CX.btnBase} ${CX.btnGhost} flex-1 h-11 text-sm ${!hasStrokeData ? 'opacity-40 cursor-not-allowed' : ''}`}>
          Replay
        </button>
        <button onClick={() => setShown(strokes.length)} disabled={!hasStrokeData}
          className={`${CX.btnBase} ${CX.btnGhost} flex-1 h-11 text-sm ${!hasStrokeData ? 'opacity-40 cursor-not-allowed' : ''}`}>
          Show all
        </button>
        <button onClick={toggleTrace} disabled={!hasStrokeData}
          className={`${CX.btnBase} flex-1 h-11 text-sm ${traceMode ? CX.btnPrimary : CX.btnGhost} ${!hasStrokeData ? 'opacity-40 cursor-not-allowed' : ''}`}>
          Trace
        </button>
      </div>
    </div>
  );
}

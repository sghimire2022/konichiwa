import { useEffect, useMemo, useState } from 'react';
import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { KANJI, KANJI_BY_LEVEL, STROKE_LIB } from '@/data/kanji';
import { useKanji } from '@/hooks/useKanji';

export default function Kanji({ level }) {
  const [idx, setIdx] = useState(0);
  const deck = useMemo(() => {
    return level && KANJI_BY_LEVEL[level]?.length ? KANJI_BY_LEVEL[level] : KANJI;
  }, [level]);
  const k       = deck[idx] || deck[0];
  const strokes = STROKE_LIB[k.char] || [];

  useEffect(() => {
    setIdx(0);
  }, [level]);

  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow={`${level || 'ALL'} · KANJI`}
        title="Stroke order"
        action={<span className={CX.pillNeon}><Icon name="sparkle" size={12}/>{strokes.length} strokes</span>}
      />

      {/* Carousel chips */}
      <div className="px-[var(--pad-x)] pb-3.5 flex gap-2 overflow-x-auto no-scrollbar">
        {deck.map((it, i) => {
          const on = i === idx;
          return (
            <button key={i} onClick={() => setIdx(i)}
              className={`flex-shrink-0 w-14 h-14 rounded-xl flex items-center justify-center font-display text-[30px] text-chalk cursor-pointer transition ${
                on
                  ? 'border-[1.5px] border-accent bg-[linear-gradient(135deg,rgb(var(--accent-rgb)/0.18),rgb(255_255_255/0.04))] shadow-[0_0_16px_rgb(var(--accent-rgb)/0.45)]'
                  : 'border-[0.5px] border-border-1 bg-surface-1'
              }`}>
              {it.char}
            </button>
          );
        })}
        <button className="flex-shrink-0 w-14 h-14 rounded-xl border-[0.5px] border-dashed border-border-2 bg-transparent text-chalk-dim text-2xl cursor-pointer">
          ＋
        </button>
      </div>

      {/* Stroke canvas */}
      <div className="px-[var(--pad-x)]">
        <StrokeCanvas char={k.char} strokes={strokes} key={k.char}/>
      </div>

      {/* On/Kun yomi */}
      <div className="px-[var(--pad-x)] pt-3.5 grid grid-cols-2 gap-2.5">
        <div className={`${CX.card} px-4 py-3.5`}>
          <div className={`${CX.eyebrow} !text-neon-cyan`}>音 ONYOMI</div>
          <div className="font-jp text-lg font-semibold mt-1.5">{k.onyomi.join(', ')}</div>
        </div>
        <div className={`${CX.card} px-4 py-3.5`}>
          <div className={`${CX.eyebrow} text-accent`}>訓 KUNYOMI</div>
          <div className="font-jp text-lg font-semibold mt-1.5">{k.kunyomi.join(', ')}</div>
        </div>
      </div>

      {/* Meaning */}
      <div className="px-[var(--pad-x)] pt-2.5">
        <div className={`${CX.card} flex items-center justify-between`}>
          <div>
            <div className={CX.eyebrow}>MEANING</div>
            <div className="text-[17px] font-semibold mt-1">{k.meaning}</div>
          </div>
          <span className={`${CX.tag} tag-${k.level.toLowerCase()}`}>{k.level}</span>
        </div>
      </div>

      {/* Compounds */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>COMPOUNDS</div>
        <div className="flex flex-col gap-2">
          {k.compounds.map((c, i) => (
            <div key={i} className={`${CX.card} px-4 py-3 flex items-center gap-3.5`}>
              <div className="font-display text-[26px] leading-none text-chalk min-w-[56px]">
                {c.w.split('').map((ch, j) => (
                  <span key={j}
                    className={ch === k.char ? 'text-accent' : ''}
                    style={ch === k.char ? { textShadow: '0 0 6px rgb(var(--accent-rgb) / 0.45)' } : {}}>
                    {ch}
                  </span>
                ))}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-jp text-[13px] text-chalk-mute">{c.k}</div>
                <div className="text-[14px] mt-0.5">{c.m}</div>
              </div>
              <button className="w-8 h-8 rounded-lg bg-neon-cyan/[0.10] border-[0.5px] border-neon-cyan/30 text-neon-cyan cursor-pointer flex items-center justify-center">
                <Icon name="speaker" size={16} stroke="#38BDF8"/>
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="h-6"/>
    </div>
  );
}

function StrokeCanvas({ char, strokes }) {
  const { shown, setShown, playing, trace, traceMode, svgRef, replay, toggleTrace, onDown, onMove } =
    useKanji(strokes);

  return (
    <div>
      <div className="relative w-full aspect-square rounded-xl overflow-hidden border-[0.5px] border-border-2"
           style={{ background: 'radial-gradient(60% 50% at 50% 50%, rgba(56, 189, 248, 0.08), transparent 70%), linear-gradient(180deg, #182033 0%, #0F1424 100%)' }}>
        {/* Decorative giant kana */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none font-display font-medium leading-none"
             style={{ color: 'rgba(255,255,255,0.025)', fontSize: 240 }}>
          {char}
        </div>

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
            <filter id="strokeGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="0.8" result="b"/>
              <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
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
                  filter={i === shown - 1 && playing ? 'url(#strokeGlow)' : undefined}
                  style={{ transition: 'stroke 0.25s, stroke-width 0.25s' }}/>
          ))}
          {strokes.map((d, i) => {
            if (i >= shown) return null;
            const m = d.match(/M\s*([\d.]+)\s+([\d.]+)/);
            if (!m) return null;
            return (
              <g key={`n${i}`} transform={`translate(${parseFloat(m[1]) - 4} ${parseFloat(m[2]) - 4})`}>
                <circle r="3" fill="rgb(var(--accent-rgb))"/>
                <text fontSize="3.6" fill="#0A0C18" fontWeight="700"
                      textAnchor="middle" dominantBaseline="central"
                      fontFamily="JetBrains Mono, monospace">{i + 1}</text>
              </g>
            );
          })}
          {trace.map((s, i) => (
            <polyline key={`t${i}`} points={s.join(' ')}
              fill="none" stroke="#FFE940" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round"
              style={{ filter: 'drop-shadow(0 0 4px rgba(255, 233, 64, 0.6))' }}/>
          ))}
        </svg>

        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/55 backdrop-blur border-[0.5px] border-border-1 font-mono text-[11px] font-bold text-chalk tracking-wide">
          {shown}/{strokes.length}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-2.5 flex gap-2">
        <button onClick={replay}
          className={`${CX.btnBase} ${CX.btnGhost} flex-1 h-11 text-sm`}>
          <Icon name="play" size={14} stroke="#F2F4FA"/>Replay
        </button>
        <button onClick={() => setShown(strokes.length)}
          className={`${CX.btnBase} ${CX.btnGhost} flex-1 h-11 text-sm`}>
          <Icon name="eye" size={14} stroke="#F2F4FA"/>Show all
        </button>
        <button onClick={toggleTrace}
          className={`${CX.btnBase} flex-1 h-11 text-sm ${traceMode ? CX.btnPrimary : CX.btnGhost}`}>
          <Icon name="pen" size={14} stroke={traceMode ? '#0A0C18' : '#F2F4FA'}/>
          {traceMode ? 'Tracing' : 'Trace'}
        </button>
      </div>
    </div>
  );
}

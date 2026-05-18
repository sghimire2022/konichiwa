// ─── Icons — minimal stroke icons, 24×24 ─────────────────────
export function Icon({ name, size = 22, stroke = 'currentColor', strokeWidth = 1.8, className = '' }) {
  const p = { fill: 'none', stroke, strokeWidth, strokeLinecap: 'round', strokeLinejoin: 'round' };
  const paths = {
    home:      <><path d="M3 11.5 12 4l9 7.5" {...p}/><path d="M5 10v9h14v-9" {...p}/></>,
    cards:     <><rect x="4" y="6" width="14" height="14" rx="2" {...p}/><path d="M7 3h14v14" {...p}/></>,
    brush:     <><path d="M16 4c2 0 4 2 4 4l-9 9-5 1 1-5 9-9z" {...p}/><path d="M3 21l4-4" {...p}/></>,
    exam:      <><path d="M5 4h11l3 3v13H5z" {...p}/><path d="M8 10h8M8 14h8M8 18h5" {...p}/></>,
    user:      <><circle cx="12" cy="8" r="4" {...p}/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" {...p}/></>,
    play:      <path d="M7 5l11 7-11 7z" fill={stroke} stroke="none"/>,
    speaker:   <><path d="M4 9h4l5-4v14l-5-4H4z" {...p}/><path d="M17 8c1.5 1 1.5 7 0 8" {...p}/></>,
    close:     <path d="M6 6l12 12M18 6L6 18" {...p}/>,
    flame:     <path d="M12 3c1 4 5 5 5 10a5 5 0 11-10 0c0-2 1-3 2-4-1 3 1 4 2 4-2-3 0-7 1-10z" {...p} fill={stroke} fillOpacity="0.18"/>,
    bolt:      <path d="M13 3L5 14h6l-1 7 8-11h-6z" {...p} fill={stroke} fillOpacity="0.18"/>,
    check:     <path d="M5 12l5 5 9-11" {...p}/>,
    arrow:     <path d="M5 12h14M14 6l6 6-6 6" {...p}/>,
    arrowL:    <path d="M19 12H5M10 6l-6 6 6 6" {...p}/>,
    clock:     <><circle cx="12" cy="12" r="9" {...p}/><path d="M12 7v5l3 2" {...p}/></>,
    settings:  <><circle cx="12" cy="12" r="3" {...p}/><path d="M19 12a7 7 0 00-.2-1.6l2-1.5-2-3.4-2.4.8a7 7 0 00-2.8-1.6L13 2h-2l-.6 2.7a7 7 0 00-2.8 1.6l-2.4-.8-2 3.4 2 1.5A7 7 0 005 12c0 .5.07 1.07.2 1.6l-2 1.5 2 3.4 2.4-.8a7 7 0 002.8 1.6L11 22h2l.6-2.7a7 7 0 002.8-1.6l2.4.8 2-3.4-2-1.5c.13-.53.2-1.07.2-1.6z" {...p}/></>,
    sparkle:   <path d="M12 3l1.5 5L19 9.5 13.5 11 12 16l-1.5-5L5 9.5 10.5 8z" {...p} fill={stroke} fillOpacity="0.2"/>,
    bell:      <><path d="M6 16V11a6 6 0 1112 0v5l1 2H5z" {...p}/><path d="M10 21h4" {...p}/></>,
    pen:       <><path d="M14 4l6 6-10 10H4v-6z" {...p}/><path d="M13 5l6 6" {...p}/></>,
    eye:       <><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" {...p}/><circle cx="12" cy="12" r="3" {...p}/></>,
    headphone: <><path d="M4 14v-2a8 8 0 1116 0v2" {...p}/><path d="M4 14h4v6H5a1 1 0 01-1-1z" {...p}/><path d="M20 14h-4v6h3a1 1 0 001-1z" {...p}/></>,
    chevron:   <path d="M9 6l6 6-6 6" {...p}/>,
    plus:      <path d="M12 5v14M5 12h14" {...p}/>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={`block ${className}`}>
      {paths[name]}
    </svg>
  );
}

// ─── Progress ring ────────────────────────────────────────────
export function ProgressRing({ size = 96, stroke = 8, value = 0, max = 100, children, color = 'rgb(var(--accent-rgb))' }) {
  const r  = (size - stroke) / 2;
  const C  = 2 * Math.PI * r;
  const off = C - (value / max) * C;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r}
                stroke="rgb(255 255 255 / 0.08)" strokeWidth={stroke} fill="none"/>
        <circle cx={size / 2} cy={size / 2} r={r}
                stroke={color} strokeWidth={stroke} strokeLinecap="round" fill="none"
                strokeDasharray={C} strokeDashoffset={off}
                style={{
                  transition: 'stroke-dashoffset 0.6s cubic-bezier(.2,.7,.2,1)',
                  filter: `drop-shadow(0 0 6px ${color})`,
                }}/>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

// ─── Bottom nav — floating glass dock ─────────────────────────
export function BottomNav({ tab, onTab }) {
  const items = [
    { id: 'home',  label: 'Home',   icon: 'home' },
    { id: 'study', label: 'Review', icon: 'cards' },
    { id: 'kanji', label: 'Kanji',  icon: 'brush' },
    { id: 'exam',  label: 'Quiz',   icon: 'exam' },
    { id: 'blog',  label: 'Blog',   icon: 'pen' },
    { id: 'me',    label: 'Me',     icon: 'user' },
  ];
  return (
    <nav aria-label="Primary navigation">
      <div className="
          fixed left-1/2 -translate-x-1/2 z-30
          w-[calc(100%-24px)] max-w-[428px] h-16
          rounded-[18px] px-1.5
          bg-ink-1/70 backdrop-blur-xl
          border border-border-2
          shadow-[0_12px_32px_rgba(0,0,0,0.34),inset_0_0.5px_0_rgb(255_255_255/0.08)]
          flex items-center justify-around"
        style={{ bottom: 'max(env(safe-area-inset-bottom), 16px)' }}>
        {items.map((it) => {
          const active = tab === it.id;
          return (
            <button key={it.id} onClick={() => onTab(it.id)}
              className={`relative flex-1 h-[52px] rounded-xl flex flex-col items-center justify-center gap-0.5 transition-colors ${active ? 'text-accent' : 'text-chalk-dim'}`}>
              {active && (
                <span className="absolute top-1 w-[22px] h-[3px] rounded-sm bg-accent"
                      style={{ boxShadow: '0 0 8px rgb(var(--accent-rgb))' }}/>
              )}
              <Icon name={it.icon} size={22}/>
              <span className="text-[9.5px] font-semibold tracking-wider uppercase">{it.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}

// ─── Screen header ─────────────────────────────────────────────
export function ScreenHeader({ eyebrow, title, action, children }) {
  return (
    <div className="px-[var(--pad-x)] pt-2 pb-[var(--gap)] flex items-end justify-between gap-3">
      <div className="flex-1 min-w-0">
        {eyebrow && <div className={`${CX.eyebrow} mb-1.5`}>{eyebrow}</div>}
        {title && <h1 className="font-display font-medium text-[26px] tracking-tight leading-tight m-0">{title}</h1>}
        {children}
      </div>
      {action}
    </div>
  );
}

// ─── Class preset helpers ──────────────────────────────────────
export const CX = {
  card:
    'relative bg-surface-1 border-[0.5px] border-border-1 rounded-xl px-[var(--pad-x)] py-[var(--pad-y)]',
  cardGlow:
    'relative rounded-xl px-[var(--pad-x)] py-[var(--pad-y)] ' +
    'border-[0.5px] border-accent ' +
    'bg-[linear-gradient(135deg,rgb(var(--accent-rgb)/0.14),rgb(255_255_255/0.025)_72%)] ' +
    'shadow-[0_8px_28px_-10px_rgb(var(--accent-rgb)/0.4),inset_0_0_0_1px_rgb(var(--accent-rgb)/0.14)]',
  pill:
    'inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-full bg-surface-2 border-[0.5px] border-border-1 ' +
    'text-[11px] font-semibold tracking-wider uppercase text-chalk-mute',
  pillNeon:
    'inline-flex items-center gap-1.5 h-[26px] px-2.5 rounded-full ' +
    'text-[11px] font-semibold tracking-wider uppercase ' +
    'text-neon-cyan border-[0.5px] border-neon-cyan/40 bg-neon-cyan/[0.08]',
  tag:
    'inline-flex items-center gap-1.5 h-6 px-2.5 rounded-lg ' +
    'border-[0.5px] border-border-1 bg-white/[0.04] font-mono ' +
    'text-[11px] font-semibold tracking-wider text-chalk-mute',
  eyebrow: 'text-[11px] font-bold tracking-[0.18em] uppercase text-chalk-dim',
  btnBase:
    'inline-flex items-center justify-center gap-2 h-[52px] px-[22px] rounded-xl ' +
    'font-ui font-semibold text-[16px] tracking-tight cursor-pointer active:scale-[0.98] transition',
  btnPrimary:
    'bg-accent text-ink-1 ' +
    'shadow-[0_6px_24px_-6px_rgb(var(--accent-rgb)/0.45),inset_0_0_0_1px_rgb(255_255_255/0.06)] ' +
    'hover:shadow-[0_10px_32px_-6px_rgb(var(--accent-rgb)/0.45)]',
  btnGhost: 'bg-surface-2 text-chalk border-[0.5px] border-border-1 hover:bg-white/[0.09]',
  progress: 'w-full h-1.5 bg-white/[0.08] rounded-full overflow-hidden',
  quest:      'flex items-center gap-3 py-3 cursor-pointer',
  questCheck: 'w-[22px] h-[22px] rounded-md border-[1.5px] border-border-2 flex items-center justify-center flex-shrink-0',
  stat:      'flex flex-col gap-1 px-3.5 py-3 bg-surface-1 border-[0.5px] border-border-1 rounded-xl',
  statLabel: 'text-[10px] font-bold tracking-[0.12em] uppercase text-chalk-dim',
  statValue: 'font-display font-bold text-2xl tracking-tight flex items-baseline gap-1',
  rate:
    'flex-1 bg-surface-2 border-[0.5px] border-border-1 rounded-xl py-2.5 ' +
    'flex flex-col items-center gap-0.5 text-chalk transition active:scale-[0.97] cursor-pointer hover:bg-white/[0.08]',
  answer:
    'w-full bg-surface-2 border-[0.5px] border-border-1 rounded-xl px-4 py-3.5 ' +
    'font-ui text-[16px] text-chalk text-left flex items-center gap-3 ' +
    'transition cursor-pointer hover:bg-white/[0.08] active:scale-[0.99]',
  answerLetter:
    'w-7 h-7 rounded-lg bg-white/[0.06] inline-flex items-center justify-center ' +
    'font-mono text-[13px] font-semibold text-chalk-mute flex-shrink-0',
};

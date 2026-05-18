import { useState } from 'react';
import { Icon, ProgressRing, CX } from '@/components/ui/Shared';
import { QUESTS } from '@/data/constants';

export default function Home({ onStartStudy, onTab, level }) {
  const [quests, setQuests] = useState(QUESTS);
  const doneCount = quests.filter(q => q.done).length;
  const toggleQuest = (id) =>
    setQuests(qs => qs.map(q => q.id === id ? { ...q, done: !q.done } : q));

  return (
    <div className="animate-fade-up">
      {/* Greeting */}
      <div className="px-[var(--pad-x)] pt-2 pb-1.5 flex items-center justify-between">
        <div>
          <div className={`${CX.eyebrow} mb-1`}>FRIDAY · MAY 22</div>
          <h1 className="font-display font-medium text-[30px] tracking-tight m-0">
            こんにちは、<span className="text-accent">Aiko</span>
          </h1>
        </div>
        <button className="relative w-11 h-11 rounded-[14px] bg-surface-2 border-[0.5px] border-border-1 text-chalk cursor-pointer flex items-center justify-center">
          <Icon name="bell" size={20}/>
          <span className="absolute top-[10px] right-[11px] w-2 h-2 rounded-full bg-accent ring-2 ring-ink-1"/>
        </button>
      </div>

      {/* Today's plan hero */}
      <div className="px-[var(--pad-x)] pt-3">
        <div className={`${CX.cardGlow} flex items-center gap-4`}>
          <ProgressRing size={92} stroke={9} value={12} max={30}>
            <div className="text-center leading-none">
              <div className="font-display font-bold text-[22px]">12</div>
              <div className="text-[10px] text-chalk-dim mt-1 tracking-widest">OF 30</div>
            </div>
          </ProgressRing>
          <div className="flex-1 min-w-0">
            <div className={`${CX.eyebrow} text-accent mb-1.5`}>TODAY'S PLAN</div>
            <div className="text-[18px] font-semibold mb-2.5 leading-tight">18 reviews left</div>
            <button onClick={onStartStudy}
              className={`${CX.btnBase} ${CX.btnPrimary} h-10 px-4 text-sm`}>
              Resume
              <Icon name="arrow" size={16} strokeWidth={2.2}/>
            </button>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div className="px-[var(--pad-x)] pt-3 grid grid-cols-4 gap-2">
        <div className={CX.stat}>
          <div className={`${CX.statLabel} !text-neon-orange`}>STREAK</div>
          <div className={CX.statValue}>
            <span className="animate-flame inline-block text-lg mr-1">🔥</span>
            <span className="text-neon-orange">47</span>
          </div>
        </div>
        <div className={CX.stat}>
          <div className={`${CX.statLabel} !text-neon-cyan`}>LEVEL</div>
          <div className={CX.statValue}>{level}</div>
        </div>
        <div className={CX.stat}>
          <div className={CX.statLabel}>XP</div>
          <div className={CX.statValue}>2,4<wbr/>80</div>
        </div>
        <div className={CX.stat}>
          <div className={CX.statLabel}>RANK</div>
          <div className={CX.statValue}><span className="text-neon-yellow">柔</span></div>
        </div>
      </div>

      {/* Weekly chart */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={CX.card}>
          <div className="flex justify-between items-baseline mb-3.5">
            <div>
              <div className={CX.eyebrow}>THIS WEEK</div>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-display text-2xl font-semibold">3h 12m</span>
                <span className="text-chalk-mute text-[13px]">+22%</span>
              </div>
            </div>
            <span className={CX.pillNeon}>
              <Icon name="sparkle" size={12}/>
              On pace
            </span>
          </div>
          <WeekChart/>
        </div>
      </div>

      {/* Daily quests */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={CX.card}>
          <div className="flex justify-between items-center mb-1">
            <div className={CX.eyebrow}>DAILY QUESTS</div>
            <div className="text-xs font-mono text-chalk-mute">{doneCount}/{quests.length}</div>
          </div>
          {quests.map((q, i) => (
            <div key={q.id} onClick={() => toggleQuest(q.id)}
              className={`${CX.quest} ${i > 0 ? 'border-t-[0.5px] border-border-1' : ''}`}>
              <div className={`${CX.questCheck} ${q.done ? 'bg-accent border-accent' : ''}`}>
                {q.done && <Icon name="check" size={14} stroke="#0A0C18" strokeWidth={3}/>}
              </div>
              <div className={`flex-1 text-[14px] font-medium ${q.done ? 'text-chalk-dim line-through' : ''}`}>
                {q.label}
              </div>
              <div className="text-[11px] font-mono font-bold text-neon-yellow">{q.reward}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Kanji of the day */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={`${CX.card} flex gap-4 items-center cursor-pointer`}
             onClick={() => onTab('kanji')}>
          <div className="w-[88px] h-[88px] rounded-2xl border-[0.5px] border-border-2 flex items-center justify-center flex-shrink-0 font-display text-[56px] text-neon-cyan"
               style={{
                 background: 'radial-gradient(60% 60% at 50% 50%, rgba(0,229,255,0.18), transparent 70%), linear-gradient(180deg, #0F1330, #0A0C1F)',
                 textShadow: '0 0 14px rgba(0, 229, 255, 0.6)',
               }}>道</div>
          <div className="flex-1 min-w-0">
            <div className={`${CX.eyebrow} !text-neon-cyan mb-1`}>KANJI OF THE DAY</div>
            <div className="text-[17px] font-semibold mb-1">road, way, path</div>
            <div className="flex gap-1.5 flex-wrap">
              <span className={`${CX.tag} tag-n4`}>N4</span>
              <span className={CX.tag}>12 strokes</span>
            </div>
          </div>
          <Icon name="chevron" size={18} stroke="rgb(242 244 250 / 0.38)"/>
        </div>
      </div>

      {/* Mode tiles */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>JUMP IN</div>
        <div className="grid grid-cols-2 gap-2.5">
          <ModeTile color="#00E5FF" icon="brush"     title="Kanji"     sub="Stroke order"  onClick={() => onTab('kanji')}/>
          <ModeTile color="#FFE940" icon="headphone" title="Listening" sub="N3 · 14 clips" onClick={() => {}}/>
          <ModeTile color="#8B5CF6" icon="pen"       title="Grammar"   sub="Today: ～ため"  onClick={() => {}}/>
          <ModeTile color="#FF2E6E" icon="exam"      title="Mock JLPT" sub="N3 · 180 min"  onClick={() => onTab('exam')}/>
        </div>
      </div>

      <div className="h-6"/>
    </div>
  );
}

function ModeTile({ color, icon, title, sub, onClick }) {
  return (
    <button onClick={onClick}
      className="text-left p-4 rounded-2xl bg-surface-1 border-[0.5px] border-border-1 flex flex-col gap-2.5 relative overflow-hidden text-chalk transition cursor-pointer"
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = color; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = ''; }}>
      <div className="w-9 h-9 rounded-xl flex items-center justify-center border-[0.5px]"
           style={{ background: `linear-gradient(135deg, ${color}28, transparent)`, borderColor: `${color}55`, color }}>
        <Icon name={icon} size={20} stroke={color}/>
      </div>
      <div>
        <div className="font-semibold text-[15px]">{title}</div>
        <div className="text-[11px] text-chalk-dim mt-0.5 font-mono">{sub}</div>
      </div>
    </button>
  );
}

function WeekChart() {
  const data = [
    { d: 'M', v: 0.45 },
    { d: 'T', v: 0.72 },
    { d: 'W', v: 0.30 },
    { d: 'T', v: 0.88 },
    { d: 'F', v: 0.55, today: true },
    { d: 'S', v: 0.0,  future: true },
    { d: 'S', v: 0.0,  future: true },
  ];
  return (
    <div className="grid grid-cols-7 gap-2 items-end h-[88px]">
      {data.map((b, i) => (
        <div key={i} className="flex flex-col items-center gap-1.5 h-full">
          <div className="flex-1 w-full flex items-end">
            <div className="w-full rounded-md transition-[height] duration-500"
              style={{
                height: `${Math.max(b.v * 100, b.future ? 0 : 6)}%`,
                background: b.future
                  ? 'rgba(255,255,255,0.04)'
                  : b.today
                    ? 'linear-gradient(180deg, rgb(var(--accent-rgb)), rgb(var(--accent-rgb) / 0.4))'
                    : 'linear-gradient(180deg, rgba(0,229,255,0.6), rgba(0,229,255,0.15))',
                border:    b.future ? '0.5px dashed rgb(255 255 255 / 0.08)' : 'none',
                boxShadow: b.today  ? '0 0 12px rgb(var(--accent-rgb) / 0.45)' : 'none',
              }}/>
          </div>
          <div className={`text-[10px] font-mono font-bold tracking-wide ${b.today ? 'text-accent' : 'text-chalk-dim'}`}>
            {b.d}
          </div>
        </div>
      ))}
    </div>
  );
}

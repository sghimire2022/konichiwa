import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { KANJI_BY_LEVEL } from '@/data/kanji';
import { VOCAB_BY_LEVEL } from '@/data/vocab';

export default function Me({ level, setLevel }) {
  const vocabCount = level ? VOCAB_BY_LEVEL[level]?.length ?? 0 : '--';
  const kanjiCount = level ? KANJI_BY_LEVEL[level]?.length ?? 0 : '--';

  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow="ACCOUNT"
        title="Learning settings"
        action={
          <button className="w-10 h-10 rounded-xl bg-surface-2 border-[0.5px] border-border-1 text-chalk cursor-pointer flex items-center justify-center">
            <Icon name="settings" size={18}/>
          </button>
        }
      />

      {/* Profile card */}
      <div className="px-[var(--pad-x)]">
        <div className={`${CX.card} flex items-center gap-3.5`}>
          <div className="relative w-16 h-16 rounded-[18px] flex items-center justify-center font-display text-3xl text-white flex-shrink-0"
               style={{
                 background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), #6366F1)',
                 boxShadow:  '0 0 20px rgb(var(--accent-rgb) / 0.45)',
               }}>
            学
            <span className="absolute -bottom-0.5 -right-0.5 w-[22px] h-[22px] rounded-full bg-neon-yellow border-2 border-ink-1 flex items-center justify-center font-mono font-extrabold text-[11px] text-ink-1">
              {level || '?'}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-bold mb-0.5">Your Japanese plan</div>
            <div className="text-xs text-chalk-mute leading-relaxed">
              Everything in Konichiwa is free: vocabulary, kanji, and JLPT-style quizzes.
            </div>
            <div className="mt-2 flex gap-1.5">
              <span className={CX.tag}>No paywalls</span>
              <span className={`${CX.tag} tag-n5`}>
                <Icon name="check" size={10} stroke="#1FE49C" strokeWidth={2.4}/>Free
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Level switcher */}
      <div className="px-[var(--pad-x)] pt-3.5">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>STUDYING FOR</div>
        <div className="flex gap-1.5">
          {['N5','N4','N3','N2','N1'].map(lv => {
            const active = lv === level;
            return (
              <button key={lv} onClick={() => setLevel(lv)}
                className={`flex-1 h-14 rounded-xl flex items-center justify-center font-mono font-bold text-base cursor-pointer transition text-chalk ${
                  active
                    ? 'border-[1.5px] border-accent bg-[linear-gradient(180deg,rgb(var(--accent-rgb)/0.18),rgb(255_255_255/0.02))] shadow-[0_0_16px_rgb(var(--accent-rgb)/0.45)]'
                    : 'border-[0.5px] border-border-1 bg-surface-1'
                }`}>
                {lv}
              </button>
            );
          })}
        </div>
        <div className="text-[11px] text-chalk-dim mt-2 text-center font-mono">
          {level ? 'Switch any time. Content stays unlocked for every level.' : 'Choose a level to personalize your study deck.'}
        </div>
      </div>

      {/* Stats */}
      <div className="px-[var(--pad-x)] pt-[18px]">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>CURRENT LEVEL CONTENT</div>
        <div className="grid grid-cols-3 gap-2">
          <div className={CX.stat}><div className={CX.statLabel}>VOCAB</div><div className={CX.statValue}>{vocabCount}</div></div>
          <div className={CX.stat}><div className={CX.statLabel}>KANJI</div><div className={CX.statValue}>{kanjiCount}</div></div>
          <div className={CX.stat}>
            <div className={CX.statLabel}>LEVEL</div>
            <div className={CX.statValue}>{level || '--'}</div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="px-[var(--pad-x)] pt-[18px]">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>SETTINGS</div>
        <div className="bg-surface-1 border-[0.5px] border-border-1 rounded-xl overflow-hidden">
          {[
            { label: 'Daily goal',    val: '30 reviews' },
            { label: 'Notifications', val: '7:30 PM' },
            { label: 'Audio voice',   val: 'Aki' },
            { label: 'Language',      val: 'English' },
          ].map((row, i, arr) => (
            <div key={i}
              className={`px-4 py-3.5 flex justify-between items-center cursor-pointer ${i < arr.length - 1 ? 'border-b-[0.5px] border-border-1' : ''}`}>
              <span className="text-sm font-medium">{row.label}</span>
              <span className="flex items-center gap-2 text-[13px] text-chalk-mute font-mono">
                {row.val}
                <Icon name="chevron" size={14} stroke="rgb(242 244 250 / 0.18)"/>
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="h-9"/>
    </div>
  );
}

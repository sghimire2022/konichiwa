import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { BusinessLogicPlaceholder } from '@/components/ui/Premium';

export default function Me({ level, setLevel }) {
  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow="ACCOUNT"
        title="My profile"
        action={
          <button className="w-10 h-10 rounded-xl bg-surface-2 border-[0.5px] border-border-1 text-chalk cursor-pointer flex items-center justify-center">
            <Icon name="settings" size={18}/>
          </button>
        }
      />

      {/* Profile card */}
      <div className="px-[var(--pad-x)]">
        <div className={`${CX.card} flex items-center gap-3.5`}>
          <div className="relative w-16 h-16 rounded-[20px] flex items-center justify-center font-display text-3xl text-white flex-shrink-0"
               style={{
                 background: 'linear-gradient(135deg, rgb(var(--accent-rgb)), #8B5CF6)',
                 boxShadow:  '0 0 20px rgb(var(--accent-rgb) / 0.45)',
               }}>
            愛
            <span className="absolute -bottom-0.5 -right-0.5 w-[22px] h-[22px] rounded-full bg-neon-yellow border-2 border-ink-1 flex items-center justify-center font-mono font-extrabold text-[11px] text-ink-1">
              {level}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-lg font-bold mb-0.5">Aiko Tanaka</div>
            <div className="text-xs text-chalk-mute font-mono">aiko@konichiwa.app</div>
            <div className="mt-2 flex gap-1.5">
              <span className={CX.tag}>Joined Feb '26</span>
              <span className={`${CX.tag} tag-n5`}>
                <Icon name="flame" size={10} stroke="#1FE49C" strokeWidth={2.4}/>47d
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
                className={`flex-1 h-14 rounded-2xl flex items-center justify-center font-mono font-bold text-base cursor-pointer transition text-chalk ${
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
          All five levels — free for everyone in the MVP
        </div>
      </div>

      {/* Stats */}
      <div className="px-[var(--pad-x)] pt-[18px]">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>LIFETIME</div>
        <div className="grid grid-cols-3 gap-2">
          <div className={CX.stat}><div className={CX.statLabel}>VOCAB</div><div className={CX.statValue}>1,2<wbr/>40</div></div>
          <div className={CX.stat}><div className={CX.statLabel}>KANJI</div><div className={CX.statValue}>386</div></div>
          <div className={CX.stat}>
            <div className={CX.statLabel}>HOURS</div>
            <div className={CX.statValue}>82<span className="text-xs text-chalk-mute font-ui font-medium">h</span></div>
          </div>
        </div>
      </div>

      {/* Business logic placeholder */}
      <div className="px-[var(--pad-x)] pt-[18px]">
        <BusinessLogicPlaceholder/>
      </div>

      {/* Settings */}
      <div className="px-[var(--pad-x)] pt-[18px]">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>SETTINGS</div>
        <div className="bg-surface-1 border-[0.5px] border-border-1 rounded-2xl overflow-hidden">
          {[
            { label: 'Daily goal',    val: '30 reviews' },
            { label: 'Notifications', val: '7:30 PM' },
            { label: 'Audio voice',   val: 'Aki (女性)' },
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

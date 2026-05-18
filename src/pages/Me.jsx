import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { LEVEL_CURRICULUM } from '@/data/curriculum';
import { JLPT_LEVELS } from '@/data/constants';
import { KANJI_BY_LEVEL } from '@/data/kanji';
import { VOCAB_BY_LEVEL } from '@/data/vocab';

export default function Me({ level, setLevel }) {
  const selected = level ? JLPT_LEVELS.find(item => item.id === level) : null;
  const curriculum = level ? LEVEL_CURRICULUM[level] : null;
  const vocabCount = level ? VOCAB_BY_LEVEL[level]?.length ?? 0 : 0;
  const kanjiCount = level ? KANJI_BY_LEVEL[level]?.length ?? 0 : 0;
  const dailyCards = curriculum ? curriculum.dailyMix.vocab : '--';

  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow="MY STUDY PLAN"
        title="Settings"
      />

      <div className="px-[var(--pad-x)]">
        <div className={CX.cardGlow}>
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-xl bg-accent text-ink-1 flex items-center justify-center font-display text-3xl flex-shrink-0">
              学
            </div>
            <div className="flex-1 min-w-0">
              <div className={CX.eyebrow}>Current goal</div>
              <div className="mt-1 text-[22px] font-semibold leading-tight">
                {level ? `${level} · ${selected.description}` : 'Choose a JLPT level'}
              </div>
              <div className="mt-2 text-[13px] text-chalk-mute leading-relaxed">
                {curriculum ? curriculum.audience : 'Pick a level to personalize your vocabulary, kanji, and daily review plan.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Study Level</div>
        <div className="grid grid-cols-5 gap-1.5">
          {JLPT_LEVELS.map((item) => {
            const active = item.id === level;
            return (
              <button key={item.id} onClick={() => setLevel(item.id)}
                className={`h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm transition ${
                  active
                    ? 'border-[1.5px] border-accent bg-accent/[0.16] text-accent'
                    : 'border-[0.5px] border-border-1 bg-surface-1 text-chalk'
                }`}>
                {item.id}
              </button>
            );
          })}
        </div>
        <div className="text-[12px] text-chalk-dim mt-2 text-center">
          You can switch anytime. Changing level resets today&apos;s review progress.
        </div>
      </section>

      <section className="px-[var(--pad-x)] pt-4 grid grid-cols-3 gap-2">
        <Stat label="Words" value={level ? vocabCount : '--'}/>
        <Stat label="Kanji" value={level ? kanjiCount : '--'}/>
        <Stat label="Daily" value={dailyCards} suffix="cards"/>
      </section>

      {curriculum && (
        <>
          <section className="px-[var(--pad-x)] pt-4">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Daily Mix</div>
            <div className="grid grid-cols-2 gap-2">
              <PlanItem label="Vocabulary" value={`${curriculum.dailyMix.vocab} cards`}/>
              <PlanItem label="Kanji" value={`${curriculum.dailyMix.kanji} characters`}/>
              <PlanItem label="Grammar" value={`${curriculum.dailyMix.grammar} point`}/>
              <PlanItem label="Reading" value={`${curriculum.dailyMix.reading} passage`}/>
            </div>
          </section>

          <section className="px-[var(--pad-x)] pt-4">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Focus Areas</div>
            <div className="flex flex-wrap gap-2">
              {curriculum.grammarFocus.map((item) => (
                <span key={item} className={CX.tag}>{item}</span>
              ))}
            </div>
          </section>
        </>
      )}

      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Preferences</div>
        <div className="bg-surface-1 border-[0.5px] border-border-1 rounded-xl overflow-hidden">
          {[
            { label: 'Daily goal', val: '30 reviews' },
            { label: 'Notifications', val: '7:30 PM' },
            { label: 'Audio voice', val: 'Aki' },
            { label: 'Interface language', val: 'English' },
          ].map((row, i, arr) => (
            <div key={row.label}
              className={`px-4 py-3.5 flex justify-between items-center ${i < arr.length - 1 ? 'border-b-[0.5px] border-border-1' : ''}`}>
              <span className="text-sm font-medium">{row.label}</span>
              <span className="text-[13px] text-chalk-mute font-mono">{row.val}</span>
            </div>
          ))}
        </div>
      </section>

      <div className="h-9"/>
    </div>
  );
}

function Stat({ label, value, suffix }) {
  return (
    <div className={CX.stat}>
      <div className={CX.statLabel}>{label}</div>
      <div className={CX.statValue}>
        {value}
        {suffix && <span className="text-[10px] text-chalk-mute font-ui font-medium">{suffix}</span>}
      </div>
    </div>
  );
}

function PlanItem({ label, value }) {
  return (
    <div className={`${CX.card} px-4 py-3.5`}>
      <div className={CX.statLabel}>{label}</div>
      <div className="mt-1 text-[15px] font-semibold">{value}</div>
    </div>
  );
}

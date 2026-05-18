import { Icon, ProgressRing, CX } from '@/components/ui/Shared';
import { LEVEL_CURRICULUM } from '@/data/curriculum';
import { JLPT_LEVELS, QUESTS } from '@/data/constants';
import { KANJI_BY_LEVEL } from '@/data/kanji';
import { VOCAB_BY_LEVEL } from '@/data/vocab';

const planItems = QUESTS.filter(q => q.type === 'daily').slice(0, 3);

function todayLabel() {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());
}

export default function Home({ onStartStudy, onTab, level, setLevel, dailyReviewGoal, dailyReviewedCards }) {
  const remainingCards = Math.max(dailyReviewGoal - dailyReviewedCards, 0);
  const reviewSummary = remainingCards > 0
    ? `${dailyReviewedCards} of ${dailyReviewGoal} cards reviewed today. ${remainingCards} left, about ${Math.ceil(remainingCards / 3)} minutes.`
    : `${dailyReviewGoal} cards reviewed today. Daily goal complete.`;
  const selectedLevel = level || 'Choose level';
  const vocabCount = level ? VOCAB_BY_LEVEL[level]?.length ?? 0 : 0;
  const kanjiCount = level ? KANJI_BY_LEVEL[level]?.length ?? 0 : 0;

  return (
    <div className="animate-fade-up">
      <header className="px-[var(--pad-x)] pt-2 pb-2">
        <div className={`${CX.eyebrow} mb-2`}>{todayLabel()}</div>
        <h1 className="font-display font-medium text-[32px] tracking-tight leading-tight m-0">
          Learn Japanese in small daily steps.
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-chalk-mute max-w-[340px]">
          Free vocabulary, kanji, and JLPT-style practice for every learner.
        </p>
      </header>

      <section className="px-[var(--pad-x)] pt-3">
        <div className={`${CX.cardGlow} flex items-center gap-4`}>
          <ProgressRing size={90} stroke={9} value={dailyReviewedCards} max={dailyReviewGoal}>
            <div className="text-center leading-none">
              <div className="font-display font-bold text-[24px]">{dailyReviewedCards}</div>
              <div className="text-[10px] text-chalk-dim mt-1 tracking-widest">CARDS</div>
            </div>
          </ProgressRing>

          <div className="flex-1 min-w-0">
            <div className={`${CX.eyebrow} text-accent mb-1.5`}>TODAY</div>
            <div className="text-[18px] font-semibold mb-1 leading-tight">
              {selectedLevel} vocabulary review
            </div>
            <div className="text-[13px] text-chalk-mute mb-3 leading-snug">
              {level ? reviewSummary : 'Pick your JLPT goal first so your review deck matches your level.'}
            </div>
            <button onClick={onStartStudy} disabled={!level}
              className={`${CX.btnBase} ${CX.btnPrimary} h-11 px-4 text-sm w-full ${!level ? 'opacity-40 saturate-50 cursor-not-allowed' : ''}`}>
              Start learning
              <Icon name="arrow" size={16} strokeWidth={2.2}/>
            </button>
          </div>
        </div>
      </section>

      {!level && (
        <section className="px-[var(--pad-x)] pt-4">
          <div className={`${CX.card} px-4 py-3.5`}>
            <div className={`${CX.eyebrow} mb-2.5`}>What are you studying for?</div>
            <div className="grid grid-cols-1 gap-2">
              {JLPT_LEVELS.slice().reverse().map((item) => (
                <button key={item.id} onClick={() => setLevel(item.id)}
                  className="w-full text-left px-3.5 py-3 rounded-xl bg-surface-2 border-[0.5px] border-border-1 flex items-center gap-3 text-chalk active:scale-[0.99] transition">
                  <span className={`w-11 h-11 rounded-xl flex items-center justify-center font-mono font-bold tag-${item.id.toLowerCase()}`}>
                    {item.id}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[14px] font-semibold">{item.description}</span>
                    <span className="block text-[12px] text-chalk-mute mt-0.5">
                      {LEVEL_CURRICULUM[item.id].audience}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="px-[var(--pad-x)] pt-3 grid grid-cols-3 gap-2">
        <Stat label="Level" value={level || '--'}/>
        <Stat label="Words" value={level ? vocabCount : '--'}/>
        <Stat label="Kanji" value={level ? kanjiCount : '--'}/>
      </section>

      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Practice</div>
        <div className="grid grid-cols-1 gap-2.5">
          <ActionRow
            icon="cards"
            title="Review vocabulary"
            sub={level ? `${vocabCount} words available for ${level}` : 'Choose your JLPT goal first'}
            onClick={onStartStudy}
            disabled={!level}
          />
          <ActionRow
            icon="brush"
            title="Practice kanji"
            sub="Stroke order, readings, and compounds"
            onClick={() => onTab('kanji')}
          />
          <ActionRow
            icon="exam"
            title="Take a quick quiz"
            sub="JLPT-style reading, grammar, and vocabulary"
            onClick={() => onTab('exam')}
          />
        </div>
      </section>

      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.card} px-4 py-3.5`}>
          <div className="flex items-center justify-between mb-2.5">
            <div className={CX.eyebrow}>Daily Plan</div>
            <span className={CX.tag}>Free access</span>
          </div>
          {planItems.map((q, i) => (
            <div key={q.id}
              className={`flex items-center gap-3 py-2.5 ${i > 0 ? 'border-t-[0.5px] border-border-1' : ''}`}>
              <div className={`${CX.questCheck} ${q.done ? 'bg-accent border-accent' : ''}`}>
                {q.done && <Icon name="check" size={14} stroke="#0A0C18" strokeWidth={3}/>}
              </div>
              <div className={`flex-1 text-[14px] ${q.done ? 'text-chalk-dim line-through' : 'text-chalk'}`}>
                {q.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="h-6"/>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className={CX.stat}>
      <div className={CX.statLabel}>{label}</div>
      <div className={CX.statValue}>{value}</div>
    </div>
  );
}

function ActionRow({ icon, title, sub, onClick, disabled = false }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className={`w-full text-left px-4 py-3.5 rounded-xl bg-surface-1 border-[0.5px] border-border-1 flex items-center gap-3.5 text-chalk transition active:scale-[0.99] ${disabled ? 'opacity-45 cursor-not-allowed' : ''}`}>
      <span className="w-11 h-11 rounded-xl bg-white/[0.055] border-[0.5px] border-border-1 flex items-center justify-center text-accent flex-shrink-0">
        <Icon name={icon} size={21}/>
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-[15px] font-semibold">{title}</span>
        <span className="block text-[12px] text-chalk-mute mt-0.5 leading-snug">{sub}</span>
      </span>
      <Icon name="chevron" size={16} stroke="rgb(242 244 250 / 0.38)"/>
    </button>
  );
}

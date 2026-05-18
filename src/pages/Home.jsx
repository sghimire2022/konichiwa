import { useState } from 'react';
import { Icon, ProgressRing, CX } from '@/components/ui/Shared';
import { LEVEL_CURRICULUM } from '@/data/curriculum';
import { JLPT_LEVELS } from '@/data/constants';
import { KANJI_BY_LEVEL } from '@/data/kanji';
import { VOCAB_BY_LEVEL } from '@/data/vocab';
import { todayISO, getWordOfTheDay } from '@/utils/dateUtils';
import { getItem, setItem, KEYS } from '@/utils/storage';
import StreakBadge from '@/components/home/StreakBadge';
import WordOfTheDay from '@/components/home/WordOfTheDay';
import DailyQuestList from '@/components/home/DailyQuestList';

function todayLabel() {
  return new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());
}

export default function Home({ onStartStudy, onTab, level, setLevel, dailyReviewGoal, dailyReviewedCards }) {
  const [isChangingLevel, setIsChangingLevel] = useState(false);
  const [kanaSkipped, setKanaSkipped] = useState(false);

  const remainingCards = Math.max(dailyReviewGoal - dailyReviewedCards, 0);
  const reviewSummary = remainingCards > 0
    ? `${dailyReviewedCards} of ${dailyReviewGoal} cards reviewed today. ${remainingCards} left, about ${Math.ceil(remainingCards / 3)} minutes.`
    : `${dailyReviewGoal} cards reviewed today. Daily goal complete.`;
  const selectedLevel = level || 'Choose level';
  const vocabCount = level ? VOCAB_BY_LEVEL[level]?.length ?? 0 : 0;
  const kanjiCount = level ? KANJI_BY_LEVEL[level]?.length ?? 0 : 0;
  const levelOptions = JLPT_LEVELS;
  const primaryActionLabel = dailyReviewedCards > 0 ? 'Continue learning' : 'Start learning';

  // Streak and XP from persistence
  const streak = getItem(KEYS.streak, 0);
  const xp = getItem(KEYS.xp, 0);

  // Word of the Day
  const wotd = level ? getWordOfTheDay(VOCAB_BY_LEVEL[level] || [], todayISO()) : null;

  // Kana prerequisite check for N5 first-timers
  const kanaPrereqDone = getItem(KEYS.kanaPrereqDone, false);
  const showKanaPrompt = level === 'N5' && !kanaPrereqDone && !kanaSkipped;

  const handleAddToReview = (word) => {
    // Add word to SRS queue with due date of today
    const srsKey = KEYS.srs(level);
    const srsMap = getItem(srsKey, {});
    if (!srsMap[word.id]) {
      srsMap[word.id] = {
        id: word.id,
        type: 'vocab',
        level,
        interval: 0,
        easeFactor: 2.5,
        repetitions: 0,
        dueDate: todayISO(),
        lastRating: null,
        reviewCount: 0,
        correctCount: 0,
      };
      setItem(srsKey, srsMap);
    }
  };

  return (
    <div className="animate-fade-up">
      <header className="px-[var(--pad-x)] pt-2 pb-2">
        <div className="flex items-center justify-between mb-2">
          <div className={CX.eyebrow}>{todayLabel()}</div>
          {level && <StreakBadge streak={streak} xp={xp} />}
        </div>
        <h1 className="font-display font-medium text-[32px] tracking-tight leading-tight m-0">
          Learn Japanese in small daily steps.
        </h1>
        <p className="mt-2 text-[14px] leading-relaxed text-chalk-mute max-w-[340px]">
          Free vocabulary, kanji, and JLPT-style practice for every learner.
        </p>
      </header>

      {!level && (
        <>
          <section className="px-[var(--pad-x)] pt-3">
            <div className={`${CX.cardGlow} px-4 py-4`}>
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-accent text-ink-1 flex items-center justify-center flex-shrink-0 font-mono font-bold text-lg">
                  1
                </div>
                <div className="flex-1 min-w-0">
                  <div className={`${CX.eyebrow} text-accent mb-1.5`}>Required first step</div>
                  <h2 className="m-0 text-[21px] leading-tight font-semibold">
                    Choose your JLPT level to begin.
                  </h2>
                  <p className="mt-2 text-[13px] leading-relaxed text-chalk-mute">
                    This picks the right vocabulary deck, kanji list, and daily review plan.
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2">
                {levelOptions.map((item) => (
                  <button key={item.id} onClick={() => setLevel(item.id)}
                    className="w-full text-left px-3.5 py-3.5 rounded-xl bg-ink-1/70 border-[1.5px] border-border-2 flex items-center gap-3 text-chalk active:scale-[0.99] transition">
                    <span className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-base tag-${item.id.toLowerCase()}`}>
                      {item.id}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-[15px] font-semibold">{item.description}</span>
                      <span className="block text-[12px] text-chalk-mute mt-0.5 leading-snug">
                        {LEVEL_CURRICULUM[item.id].audience}
                      </span>
                    </span>
                    <Icon name="chevron" size={16} stroke="rgb(242 244 250 / 0.50)"/>
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="px-[var(--pad-x)] pt-3">
            <div className="px-4 py-3 rounded-xl bg-surface-1 border-[0.5px] border-border-1 text-[13px] text-chalk-mute leading-relaxed">
              After you choose a level, your daily review plan and learning button will appear.
            </div>
          </section>

          <div className="h-6"/>
        </>
      )}

      {level && (
        <>
          <section className="px-[var(--pad-x)] pt-3">
            <div className={CX.cardGlow}>
              <div className="flex items-center gap-4">
                <ProgressRing size={90} stroke={9} value={dailyReviewedCards} max={dailyReviewGoal}>
                  <div className="text-center leading-none">
                    <div className="font-display font-bold text-[24px]">{dailyReviewedCards}</div>
                    <div className="text-[10px] text-chalk-dim mt-1 tracking-widest">CARDS</div>
                  </div>
                </ProgressRing>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <div className={`${CX.eyebrow} text-accent`}>TODAY · {level}</div>
                    <button onClick={() => setIsChangingLevel(open => !open)}
                      className="text-[12px] font-semibold text-accent px-2 py-1 rounded-lg bg-accent/[0.10] border-[0.5px] border-accent/30">
                      Change
                    </button>
                  </div>
                  <div className="text-[18px] font-semibold mb-1 leading-tight">
                    {selectedLevel} vocabulary review
                  </div>
                  <div className="text-[13px] text-chalk-mute mb-3 leading-snug">
                    {reviewSummary}
                  </div>
                  <button onClick={onStartStudy}
                    className={`${CX.btnBase} ${CX.btnPrimary} h-11 px-4 text-sm w-full`}>
                    {primaryActionLabel}
                    <Icon name="arrow" size={16} strokeWidth={2.2}/>
                  </button>
                </div>
              </div>

              {isChangingLevel && (
                <div className="mt-3 pt-3 border-t-[0.5px] border-border-1 grid grid-cols-5 gap-1.5">
                  {levelOptions.map((item) => {
                    const active = item.id === level;
                    return (
                      <button key={item.id} onClick={() => {
                        setLevel(item.id);
                        setIsChangingLevel(false);
                      }}
                        className={`h-10 rounded-lg flex items-center justify-center font-mono font-bold text-xs transition ${
                          active
                            ? 'border-[1.5px] border-accent bg-accent/[0.16] text-accent'
                            : 'border-[0.5px] border-border-1 bg-surface-2 text-chalk'
                        }`}>
                        {item.id}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="px-[var(--pad-x)] pt-3 grid grid-cols-3 gap-2">
            <Stat label="Level" value={level}/>
            <Stat label="Words" value={vocabCount}/>
            <Stat label="Kanji" value={kanjiCount}/>
          </section>

          {/* Word of the Day */}
          <section className="px-[var(--pad-x)] pt-3">
            <WordOfTheDay word={wotd} onAddToReview={handleAddToReview} />
          </section>

          {/* Kana prerequisite prompt for N5 first-timers */}
          {showKanaPrompt && (
            <section className="px-[var(--pad-x)] pt-3">
              <div className={`${CX.cardGlow} px-4 py-4`}>
                <div className="flex items-start gap-3">
                  <span className="text-[28px] flex-shrink-0">あ</span>
                  <div className="flex-1 min-w-0">
                    <div className={`${CX.eyebrow} text-accent mb-1`}>Recommended</div>
                    <h3 className="m-0 text-[16px] font-semibold leading-tight">
                      Learn Hiragana &amp; Katakana first
                    </h3>
                    <p className="mt-1.5 text-[13px] text-chalk-mute leading-snug">
                      Knowing kana will help you read flashcard readings. Complete the kana quiz before starting vocabulary review.
                    </p>
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => onTab('kana')}
                        className={`${CX.btnBase} ${CX.btnPrimary} h-9 px-4 text-[13px]`}
                      >
                        Start Kana
                        <Icon name="arrow" size={14} strokeWidth={2.2}/>
                      </button>
                      <button
                        onClick={() => setKanaSkipped(true)}
                        className="text-[12px] font-semibold text-chalk-mute px-3 py-2 rounded-lg hover:text-chalk transition"
                      >
                        Skip for now
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          <section className="px-[var(--pad-x)] pt-4">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Practice</div>
            <div className="grid grid-cols-1 gap-2.5">
              <ActionRow
                icon="cards"
                title="Review vocabulary"
                sub={`${vocabCount} words available for ${level}`}
                onClick={onStartStudy}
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

          {/* Daily Quests — replaces static Daily Plan */}
          <section className="px-[var(--pad-x)] pt-4">
            <DailyQuestList />
          </section>

          <div className="h-6"/>
        </>
      )}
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

import { Fragment } from 'react';
import { Icon, CX } from '@/components/ui/Shared';
import { VOCAB_BY_LEVEL } from '@/data/vocab';
import { useStudySession } from '@/hooks/useStudySession';

export default function Study({ onExit, level, dailyReviewGoal, dailyReviewedCards, onReviewCard }) {
  const { card, flipped, setFlipped, toast, exiting, enterKey, handleNext } =
    useStudySession(VOCAB_BY_LEVEL[level] || VOCAB_BY_LEVEL.N5, { onReviewCard });

  const progress = Math.min(dailyReviewedCards, dailyReviewGoal);

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="px-[var(--pad-x)] pt-2 pb-3.5 flex items-center gap-3">
        <button onClick={onExit}
          className="w-9 h-9 rounded-xl bg-surface-2 border-[0.5px] border-border-1 text-chalk cursor-pointer flex items-center justify-center">
          <Icon name="close" size={18}/>
        </button>
        <div className="flex-1">
          <div className={CX.progress}>
            <i className="block h-full rounded-full transition-[width] duration-500 ease-out"
               style={{
                 width: `${(progress / dailyReviewGoal) * 100}%`,
                 background: 'linear-gradient(90deg, rgb(var(--accent-rgb)), #38BDF8)',
                 boxShadow:  '0 0 12px rgb(var(--accent-rgb) / 0.45)',
               }}/>
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] font-mono text-chalk-mute">
            <span>{level} · Core Vocabulary</span>
            <span><b className="text-chalk">{progress}</b> / {dailyReviewGoal}</span>
          </div>
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 px-[var(--pad-x)] pt-1">
        <div key={enterKey} className="animate-fade-up">
          <div className="flip-scene relative w-full aspect-[3/4] max-h-[560px] cursor-pointer transition"
               onClick={() => {
                 if (!flipped) setFlipped(true);
               }}
               style={{
                 opacity:   exiting ? 0 : 1,
                 transform: exiting ? 'translateX(-30px) rotate(-3deg)' : 'translateX(0)',
                 transitionDuration: '280ms',
               }}>
            <div className={`flip-card relative w-full h-full ${flipped ? 'is-flipped' : ''}`}>
              {/* Front */}
              <FlipFace>
                <CardCornerMotif/>
                <div className="flex justify-between items-center">
                  <span className={`${CX.tag} tag-${card.level.toLowerCase()}`}>{card.level}</span>
                  <span className={CX.tag}>{card.tag}</span>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center gap-2">
                  <div className="font-display font-medium leading-none text-chalk"
                       style={{
                         fontSize: card.kanji.length > 2 ? 86 : 104,
                         letterSpacing: '0.02em',
                         textShadow: '0 4px 30px rgba(0,229,255,0.15)',
                       }}>
                    {card.kanji}
                  </div>
                  <div className="font-jp text-lg text-chalk-mute tracking-wide">{card.kana}</div>
                </div>
                <div className="text-center text-xs text-chalk-dim tracking-widest uppercase font-semibold">
                  Tap to reveal
                </div>
              </FlipFace>

              {/* Back */}
              <FlipFace back>
                <CardCornerMotif color="rgb(var(--accent-rgb) / 0.2)"/>
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-[32px] leading-none">{card.kanji}</span>
                    <span className="font-jp text-sm text-chalk-mute">{card.kana}</span>
                  </div>
                  <button onClick={(e) => e.stopPropagation()}
                    className="w-9 h-9 rounded-xl bg-neon-cyan/[0.12] border-[0.5px] border-neon-cyan/35 text-neon-cyan cursor-pointer flex items-center justify-center">
                    <Icon name="speaker" size={18} stroke="#38BDF8"/>
                  </button>
                </div>
                <div className="flex-1 flex flex-col justify-center gap-[18px]">
                  <div>
                    <div className={`${CX.eyebrow} mb-2`}>MEANING</div>
                    <div className="font-display text-[34px] font-medium tracking-tight leading-tight text-accent">
                      {card.meaning}
                    </div>
                    <div className="font-mono text-xs text-chalk-dim mt-1 tracking-wide">
                      /{card.romaji}/
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-white/[0.04] border-[0.5px] border-border-1">
                    <div className={`${CX.eyebrow} mb-1.5 !text-neon-cyan`}>EXAMPLE</div>
                    <div className="font-jp text-[16px] leading-relaxed mb-1.5">
                      {highlightInSentence(card.example, card.kanji)}
                    </div>
                    <div className="text-xs text-chalk-mute leading-snug">{card.exampleEn}</div>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center gap-1.5 text-[11px] text-chalk-dim font-mono">
                    <Icon name="bolt" size={13} stroke="#FFE940"/>
                    Streak {card.streak}
                  </span>
                  <span className="text-[11px] text-chalk-dim tracking-widest uppercase font-semibold">
                    Continue below
                  </span>
                </div>
              </FlipFace>
            </div>
          </div>
        </div>
      </div>

      {/* Continue action */}
      <div className="px-[var(--pad-x)] pt-5">
        <button onClick={handleNext} disabled={!flipped || exiting}
          className={`${CX.btnBase} ${CX.btnPrimary} w-full ${!flipped || exiting ? 'opacity-40 saturate-50 cursor-not-allowed' : ''}`}>
          Next card
          <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4}/>
        </button>
      </div>
      <div className="text-center text-[11px] text-chalk-faint tracking-widest uppercase font-semibold pt-2.5 pb-3.5">
        {flipped ? "Next card updates today's progress" : 'Tap the card to reveal the answer'}
      </div>

      {toast && (
        <div className="fixed left-1/2 -translate-x-1/2 z-40 w-[calc(100%-32px)] max-w-[428px] px-5 py-3.5 rounded-xl text-center text-sm font-semibold backdrop-blur-md text-chalk border-[0.5px] animate-fade-up bg-neon-green/[0.16] border-neon-green/40"
             style={{ bottom: 110 }}>
          {toast.msg}
        </div>
      )}
    </div>
  );
}

function FlipFace({ back = false, children }) {
  return (
    <div className={`flip-face absolute inset-0 rounded-[20px] overflow-hidden flex flex-col p-[24px] border-[0.5px] border-border-2 ${back ? 'flip-back' : ''}`}
         style={{
           background: 'radial-gradient(120% 70% at 50% 0%, rgba(255,255,255,0.045), transparent 70%), linear-gradient(180deg, #182033 0%, #0F1424 100%)',
           boxShadow:  '0 24px 48px -22px rgba(0,0,0,0.62), inset 0 0.5px 0 rgba(255,255,255,0.08)',
         }}>
      {children}
    </div>
  );
}

function CardCornerMotif({ color = 'rgba(255,255,255,0.06)' }) {
  return (
    <>
      <div className="absolute top-0 right-0 w-[90px] h-[90px] pointer-events-none"
           style={{ background: `radial-gradient(circle at top right, ${color}, transparent 70%)` }}/>
      <div className="absolute bottom-0 left-0 w-[70px] h-[70px] pointer-events-none"
           style={{ background: `radial-gradient(circle at bottom left, ${color}, transparent 70%)` }}/>
    </>
  );
}

function highlightInSentence(sentence, target) {
  const parts = sentence.split(target);
  return parts.map((p, i) => (
    <Fragment key={i}>
      {p}
      {i < parts.length - 1 && (
        <span className="text-accent font-semibold"
              style={{ textShadow: '0 0 8px rgb(var(--accent-rgb) / 0.45)' }}>
          {target}
        </span>
      )}
    </Fragment>
  ));
}

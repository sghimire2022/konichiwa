import { Fragment } from 'react';
import { Icon, CX } from '@/components/ui/Shared';
import { EXAM_QUESTIONS } from '@/data/constants';
import { useExam } from '@/hooks/useExam';

export default function Exam() {
  const { q, qIdx, pick, isRevealed, picks, revealed, hh, mm, ss, onPick, submit, next } =
    useExam(EXAM_QUESTIONS);

  return (
    <div className="animate-fade-up pt-1">
      {/* Header */}
      <div className="px-[var(--pad-x)] pt-1 pb-3">
        <div className="flex justify-between items-center mb-2.5">
          <span className={CX.eyebrow}>MOCK · N3</span>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neon-red/[0.10] border-[0.5px] border-neon-red/35 text-[#FFB8BE] font-mono font-bold text-[13px] tracking-wider">
            <Icon name="clock" size={14} stroke="#FFB8BE" strokeWidth={2}/>
            {hh}:{mm}:{ss}
          </div>
        </div>
        <div className={CX.progress}>
          <i className="block h-full rounded-full transition-[width] duration-500"
             style={{
               width:      `${((qIdx + (isRevealed ? 1 : 0)) / EXAM_QUESTIONS.length) * 100}%`,
               background: 'linear-gradient(90deg, rgb(var(--accent-rgb)), #00E5FF)',
               boxShadow:  '0 0 12px rgb(var(--accent-rgb) / 0.45)',
             }}/>
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-mono text-chalk-mute">
          <span>{q.section} · {q.sectionEn}</span>
          <span><b className="text-chalk">{qIdx + 1}</b> of {EXAM_QUESTIONS.length}</span>
        </div>
      </div>

      {/* Question */}
      <div className="px-[var(--pad-x)]">
        <div className="px-4 py-3.5 rounded-2xl bg-neon-cyan/[0.06] border-[0.5px] border-neon-cyan/25 text-[13px] leading-relaxed text-[#7CF0FF] font-jp">
          {q.prompt}
        </div>

        <div className="mt-3.5 px-[18px] pt-5 pb-[22px] rounded-2xl bg-surface-1 border-[0.5px] border-border-2 relative overflow-hidden">
          <div className="absolute -right-5 -bottom-12 font-display font-medium leading-none pointer-events-none select-none"
               style={{ fontSize: 180, color: 'rgba(255,255,255,0.025)' }}>問</div>
          <div className={`${CX.eyebrow} mb-2`}>{q.target}</div>
          <div className="font-jp text-[22px] leading-snug font-medium tracking-wide relative z-10">
            {q.sentence.split(q.target).map((p, i, arr) => (
              <Fragment key={i}>
                {p}
                {i < arr.length - 1 && (
                  <span className="text-accent border-b-2 border-accent px-1"
                        style={{ textShadow: '0 0 8px rgb(var(--accent-rgb) / 0.45)' }}>
                    {q.target}
                  </span>
                )}
              </Fragment>
            ))}
          </div>
        </div>

        {/* Choices */}
        <div className="mt-3.5 flex flex-col gap-2">
          {q.choices.map(c => {
            const isPick    = pick === c.id;
            const isCorrect = c.id === q.correct;
            let state = '';
            let letterStyle = {};
            if (!isRevealed) {
              if (isPick) {
                state = '!border-accent !bg-accent/[0.18]';
                letterStyle = { background: 'rgb(var(--accent-rgb))', color: '#0A0C18' };
              }
            } else if (isCorrect) {
              state = '!border-neon-green/60 !bg-neon-green/[0.12] !text-[#BAFADD]';
            } else if (isPick) {
              state = '!border-neon-red/60 !bg-neon-red/[0.12] !text-[#FFB8BE]';
            }
            return (
              <button key={c.id} onClick={() => onPick(c.id)} className={`${CX.answer} ${state}`}>
                <span className={CX.answerLetter} style={letterStyle}>{c.id.toUpperCase()}</span>
                <span className="font-jp text-[17px] flex-1">{c.text}</span>
                {isRevealed && isCorrect && <Icon name="check" size={18} stroke="#1FE49C" strokeWidth={2.5}/>}
                {isRevealed && isPick && !isCorrect && <Icon name="close" size={18} stroke="#FF4D5E" strokeWidth={2.5}/>}
              </button>
            );
          })}
        </div>

        {/* Explanation */}
        {isRevealed && (
          <div className={`mt-3.5 animate-fade-up px-4 py-3.5 rounded-2xl border-[0.5px] ${
            pick === q.correct ? 'bg-neon-green/[0.08] border-neon-green/35' : 'bg-neon-red/[0.08] border-neon-red/35'
          }`}>
            <div className={`${CX.eyebrow} mb-1.5 ${pick === q.correct ? '!text-neon-green' : '!text-neon-red'}`}>
              {pick === q.correct ? 'CORRECT · +12 XP' : 'NOT QUITE'}
            </div>
            <div className="text-[13px] leading-relaxed text-chalk-mute">
              The correct reading is{' '}
              <b className="font-jp text-chalk">{q.choices.find(c => c.id === q.correct).text}</b>.
              Tap the speaker on any answer to hear the pronunciation.
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="mt-[18px]">
          {!isRevealed ? (
            <button onClick={submit} disabled={!pick}
              className={`${CX.btnBase} ${CX.btnPrimary} w-full ${!pick ? 'opacity-40 saturate-50 cursor-not-allowed' : ''}`}>
              Submit answer
            </button>
          ) : (
            <button onClick={next} className={`${CX.btnBase} ${CX.btnPrimary} w-full`}>
              {qIdx >= EXAM_QUESTIONS.length - 1 ? 'Restart mock' : 'Next question'}
              <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4}/>
            </button>
          )}
        </div>

        {/* Pager dots */}
        <div className="mt-[18px] flex justify-center gap-1.5">
          {EXAM_QUESTIONS.map((_, i) => (
            <span key={i}
              className="h-2 rounded-full transition-[width,background-color] duration-300"
              style={{
                width:      i === qIdx ? 24 : 8,
                background: i === qIdx
                  ? 'rgb(var(--accent-rgb))'
                  : revealed[i]
                    ? (picks[i] === EXAM_QUESTIONS[i].correct ? '#1FE49C' : '#FF4D5E')
                    : 'rgba(255,255,255,0.12)',
                boxShadow: i === qIdx ? '0 0 8px rgb(var(--accent-rgb) / 0.45)' : 'none',
              }}/>
          ))}
        </div>
      </div>

      <div className="h-6"/>
    </div>
  );
}

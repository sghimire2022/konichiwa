import { Fragment, useState, useEffect, useRef } from 'react';
import { Icon, CX } from '@/components/ui/Shared';
import { EXAM_BY_LEVEL } from '@/data/examQuestions';
import { JLPT_LEVELS } from '@/data/constants';
import { shuffle } from '@/utils/shuffle';
import { getItem, setItem, KEYS } from '@/utils/storage';
import { useApp } from '@/context/AppContext';

/**
 * Exam screen with:
 * 1. Pre-exam level selector (grid pattern matching Home level picker)
 * 2. Quiz flow with timer, progress bar, question display
 * 3. Results summary with score, section breakdown, time, XP, personal best
 *
 * Validates: Requirements 8.1–8.8
 */
export default function Exam() {
  const { addXp } = useApp();
  const [phase, setPhase] = useState('select'); // 'select' | 'quiz' | 'results' | 'error'
  const [level, setLevel] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [picks, setPicks] = useState({});
  const [revealed, setRevealed] = useState({});
  const [secs, setSecs] = useState(0);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  // Timer effect — counts up from 0
  useEffect(() => {
    if (phase === 'quiz') {
      startTimeRef.current = Date.now();
      timerRef.current = setInterval(() => {
        setSecs(Math.floor((Date.now() - startTimeRef.current) / 1000));
      }, 1000);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase]);

  const hh = String(Math.floor(secs / 3600)).padStart(2, '0');
  const mm = String(Math.floor(secs / 60) % 60).padStart(2, '0');
  const ss = String(secs % 60).padStart(2, '0');

  // ── Level selection handler ─────────────────────────────────────────────
  const handleSelectLevel = (selectedLevel) => {
    const levelQuestions = EXAM_BY_LEVEL[selectedLevel];
    if (!levelQuestions || levelQuestions.length === 0) {
      setLevel(selectedLevel);
      setPhase('error');
      return;
    }
    setLevel(selectedLevel);
    setQuestions(shuffle(levelQuestions));
    setQIdx(0);
    setPicks({});
    setRevealed({});
    setSecs(0);
    setPhase('quiz');
  };

  // ── Quiz interaction handlers ───────────────────────────────────────────
  const q = questions[qIdx];
  const pick = picks[qIdx];
  const isRevealed = !!revealed[qIdx];

  const onPick = (id) => {
    if (isRevealed) return;
    setPicks(p => ({ ...p, [qIdx]: id }));
  };

  const submit = () => {
    if (!pick) return;
    setRevealed(r => ({ ...r, [qIdx]: true }));
    // Award XP for correct answer
    if (pick === q.correct && addXp) {
      addXp(12);
    }
  };

  const next = () => {
    if (qIdx >= questions.length - 1) {
      // Last question — go to results
      if (timerRef.current) clearInterval(timerRef.current);
      persistBestScores();
      setPhase('results');
      return;
    }
    setQIdx(i => i + 1);
  };

  // ── Results computation ─────────────────────────────────────────────────
  const computeResults = () => {
    const sections = ['文字・語彙', '文法', '読解'];
    let totalCorrect = 0;
    const breakdown = {};

    sections.forEach(sec => { breakdown[sec] = { correct: 0, total: 0 }; });

    questions.forEach((question, i) => {
      const section = question.section;
      if (!breakdown[section]) breakdown[section] = { correct: 0, total: 0 };
      breakdown[section].total++;
      if (picks[i] === question.correct) {
        breakdown[section].correct++;
        totalCorrect++;
      }
    });

    return {
      totalCorrect,
      totalQuestions: questions.length,
      percentage: Math.round((totalCorrect / questions.length) * 100),
      breakdown,
      timeTaken: secs,
      xpEarned: totalCorrect * 12,
    };
  };

  // ── Best score persistence ──────────────────────────────────────────────
  const persistBestScores = () => {
    const bestScores = getItem(KEYS.examBest, {});
    const sections = ['文字・語彙', '文法', '読解'];

    // Compute per-section scores for this attempt and persist if new best
    sections.forEach(sec => {
      const key = `${level}.${sec}`;
      const sectionQs = questions.filter(q2 => q2.section === sec);
      if (sectionQs.length === 0) return;
      const sectionCorrect = sectionQs.filter((q2) => {
        const idx = questions.indexOf(q2);
        return picks[idx] === q2.correct;
      }).length;
      const currentBest = bestScores[key]?.correct || 0;
      if (sectionCorrect > currentBest) {
        bestScores[key] = { correct: sectionCorrect, total: sectionQs.length };
      }
    });

    setItem(KEYS.examBest, bestScores);
  };

  const getBestScores = () => getItem(KEYS.examBest, {});

  // ── Restart & Change Level handlers ─────────────────────────────────────
  const handleRestart = () => {
    setQuestions(shuffle(EXAM_BY_LEVEL[level]));
    setQIdx(0);
    setPicks({});
    setRevealed({});
    setSecs(0);
    setPhase('quiz');
  };

  const handleChangeLevel = () => {
    setLevel(null);
    setQuestions([]);
    setQIdx(0);
    setPicks({});
    setRevealed({});
    setSecs(0);
    setPhase('select');
  };

  // ═══════════════════════════════════════════════════════════════════════════
  // RENDER
  // ═══════════════════════════════════════════════════════════════════════════

  // ── Error state ─────────────────────────────────────────────────────────
  if (phase === 'error') {
    return (
      <div className="animate-fade-up pt-1">
        <div className="px-[var(--pad-x)] pt-2 pb-3">
          <div className={`${CX.eyebrow} mb-2`}>PRACTICE QUIZ</div>
          <h1 className="font-display font-medium text-[26px] tracking-tight leading-tight m-0">
            No Questions Available
          </h1>
        </div>
        <div className="px-[var(--pad-x)]">
          <div className="px-4 py-5 rounded-xl bg-neon-red/[0.08] border-[0.5px] border-neon-red/35 text-center">
            <div className="text-[15px] text-[#FFB8BE] mb-2">
              Questions are not available for {level} yet.
            </div>
            <div className="text-[13px] text-chalk-mute">
              Please try a different level.
            </div>
          </div>
          <button onClick={handleChangeLevel}
            className={`${CX.btnBase} ${CX.btnGhost} w-full mt-4`}>
            <Icon name="arrowL" size={16}/>
            Choose another level
          </button>
        </div>
      </div>
    );
  }

  // ── Level selector screen ───────────────────────────────────────────────
  if (phase === 'select') {
    return (
      <div className="animate-fade-up pt-1">
        <div className="px-[var(--pad-x)] pt-2 pb-3">
          <div className={`${CX.eyebrow} mb-2`}>PRACTICE QUIZ</div>
          <h1 className="font-display font-medium text-[26px] tracking-tight leading-tight m-0">
            Choose your exam level
          </h1>
          <p className="mt-2 text-[13px] leading-relaxed text-chalk-mute">
            Select a JLPT level to start a timed practice quiz covering vocabulary, grammar, and reading.
          </p>
        </div>

        <div className="px-[var(--pad-x)] pt-2">
          <div className="grid grid-cols-1 gap-2">
            {JLPT_LEVELS.map((item) => (
              <button key={item.id} onClick={() => handleSelectLevel(item.id)}
                className="w-full text-left px-3.5 py-3.5 rounded-xl bg-surface-1 border-[0.5px] border-border-1 flex items-center gap-3 text-chalk active:scale-[0.99] transition hover:bg-white/[0.06]">
                <span className={`w-12 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-base tag-${item.id.toLowerCase()}`}>
                  {item.id}
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-[15px] font-semibold">{item.description}</span>
                  <span className="block text-[12px] text-chalk-mute mt-0.5 leading-snug">
                    {EXAM_BY_LEVEL[item.id]?.length || 0} questions · 3 sections
                  </span>
                </span>
                <Icon name="chevron" size={16} stroke="rgb(242 244 250 / 0.50)"/>
              </button>
            ))}
          </div>
        </div>
        <div className="h-6"/>
      </div>
    );
  }

  // ── Results summary screen ──────────────────────────────────────────────
  if (phase === 'results') {
    const results = computeResults();
    const bestScores = getBestScores();
    const formatTime = (s) => {
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return `${m}m ${sec}s`;
    };

    return (
      <div className="animate-fade-up pt-1">
        <div className="px-[var(--pad-x)] pt-2 pb-3">
          <div className={`${CX.eyebrow} mb-2`}>PRACTICE QUIZ · {level}</div>
          <h1 className="font-display font-medium text-[26px] tracking-tight leading-tight m-0">
            Results
          </h1>
        </div>

        <div className="px-[var(--pad-x)]">
          {/* Score card */}
          <div className={CX.cardGlow}>
            <div className="text-center">
              <div className="font-display font-bold text-[48px] tracking-tight text-accent">
                {results.percentage}%
              </div>
              <div className="text-[14px] text-chalk-mute mt-1">
                {results.totalCorrect} of {results.totalQuestions} correct
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className={CX.stat}>
              <div className={CX.statLabel}>Time</div>
              <div className="font-mono font-bold text-lg text-chalk">{formatTime(results.timeTaken)}</div>
            </div>
            <div className={CX.stat}>
              <div className={CX.statLabel}>XP Earned</div>
              <div className="font-mono font-bold text-lg text-accent">+{results.xpEarned}</div>
            </div>
            <div className={CX.stat}>
              <div className={CX.statLabel}>Score</div>
              <div className="font-mono font-bold text-lg text-chalk">{results.totalCorrect}/{results.totalQuestions}</div>
            </div>
          </div>

          {/* Section breakdown */}
          <div className="mt-3">
            <div className={`${CX.eyebrow} mb-2 pl-1`}>Section Breakdown</div>
            <div className="flex flex-col gap-2">
              {Object.entries(results.breakdown).map(([section, data]) => {
                const pct = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
                const bestKey = `${level}.${section}`;
                const best = bestScores[bestKey];
                const isNewBest = best && data.correct >= best.correct && data.correct > 0;
                return (
                  <div key={section} className="px-4 py-3 rounded-xl bg-surface-1 border-[0.5px] border-border-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-[13px] font-semibold text-chalk">{section}</span>
                      <span className="text-[12px] font-mono text-chalk-mute">{data.correct}/{data.total}</span>
                    </div>
                    <div className={CX.progress}>
                      <i className="block h-full rounded-full transition-[width] duration-500"
                         style={{
                           width: `${pct}%`,
                           background: pct >= 80 ? '#1FE49C' : pct >= 50 ? '#FBBF24' : '#FF4D5E',
                         }}/>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between">
                      <span className="text-[11px] text-chalk-dim">{pct}%</span>
                      {best && (
                        <span className={`text-[11px] ${isNewBest ? 'text-neon-green font-semibold' : 'text-chalk-dim'}`}>
                          {isNewBest ? '★ New best!' : `Best: ${best.correct}/${best.total}`}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-4 flex flex-col gap-2">
            <button onClick={handleRestart}
              className={`${CX.btnBase} ${CX.btnPrimary} w-full`}>
              Restart
              <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4}/>
            </button>
            <button onClick={handleChangeLevel}
              className={`${CX.btnBase} ${CX.btnGhost} w-full`}>
              Change Level
            </button>
          </div>
        </div>
        <div className="h-6"/>
      </div>
    );
  }

  // ── Quiz screen ─────────────────────────────────────────────────────────
  return (
    <div className="animate-fade-up pt-1">
      {/* Header */}
      <div className="px-[var(--pad-x)] pt-1 pb-3">
        <div className="flex justify-between items-center mb-2.5">
          <span className={CX.eyebrow}>PRACTICE QUIZ · {level}</span>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-neon-red/[0.10] border-[0.5px] border-neon-red/35 text-[#FFB8BE] font-mono font-bold text-[13px] tracking-wider">
            <Icon name="clock" size={14} stroke="#FFB8BE" strokeWidth={2}/>
            {hh}:{mm}:{ss}
          </div>
        </div>
        <div className={CX.progress}>
          <i className="block h-full rounded-full transition-[width] duration-500"
             style={{
               width:      `${((qIdx + (isRevealed ? 1 : 0)) / questions.length) * 100}%`,
               background: 'linear-gradient(90deg, rgb(var(--accent-rgb)), #38BDF8)',
               boxShadow:  '0 0 12px rgb(var(--accent-rgb) / 0.45)',
             }}/>
        </div>
        <div className="mt-2 flex justify-between text-[11px] font-mono text-chalk-mute">
          <span>{q.section} · {q.sectionEn}</span>
          <span><b className="text-chalk">{qIdx + 1}</b> of {questions.length}</span>
        </div>
      </div>

      {/* Question */}
      <div className="px-[var(--pad-x)]">
        <div className="px-4 py-3.5 rounded-xl bg-neon-cyan/[0.06] border-[0.5px] border-neon-cyan/25 text-[13px] leading-relaxed text-[#7CF0FF] font-jp">
          {q.prompt}
        </div>

        <div className="mt-3.5 px-[18px] pt-5 pb-[22px] rounded-xl bg-surface-1 border-[0.5px] border-border-2 relative overflow-hidden">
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
          <div className={`mt-3.5 animate-fade-up px-4 py-3.5 rounded-xl border-[0.5px] ${
            pick === q.correct ? 'bg-neon-green/[0.08] border-neon-green/35' : 'bg-neon-red/[0.08] border-neon-red/35'
          }`}>
            <div className={`${CX.eyebrow} mb-1.5 ${pick === q.correct ? '!text-neon-green' : '!text-neon-red'}`}>
              {pick === q.correct ? 'CORRECT · +12 XP' : 'NOT QUITE'}
            </div>
            <div className="text-[13px] leading-relaxed text-chalk-mute">
              {q.explanation}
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
              {qIdx >= questions.length - 1 ? 'See results' : 'Next question'}
              <Icon name="arrow" size={16} stroke="#0A0C18" strokeWidth={2.4}/>
            </button>
          )}
        </div>

        {/* Pager dots */}
        <div className="mt-[18px] flex justify-center gap-1.5 flex-wrap">
          {questions.map((_, i) => (
            <span key={i}
              className="h-2 rounded-full transition-[width,background-color] duration-300"
              style={{
                width:      i === qIdx ? 24 : 8,
                background: i === qIdx
                  ? 'rgb(var(--accent-rgb))'
                  : revealed[i]
                    ? (picks[i] === questions[i].correct ? '#1FE49C' : '#FF4D5E')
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

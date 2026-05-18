import { useState, useCallback, useMemo } from 'react';
import { ScreenHeader, Icon, CX } from '@/components/ui/Shared';
import { JLPT_LEVELS } from '@/data/constants';
import { useApp } from '@/context/AppContext';
import { getItem, setItem, KEYS } from '@/utils/storage';
import GrammarPointCard from '@/components/grammar/GrammarPointCard';
import FillInBlank from '@/components/grammar/FillInBlank';
import SentenceBuilder from '@/components/grammar/SentenceBuilder';

// Grammar data — imported when src/data/grammar.js exists (task 5.1)
// Fallback to empty structure until the data file is created
const GRAMMAR_BY_LEVEL = { N5: [], N4: [], N3: [], N2: [], N1: [] };

/**
 * Grammar — grammar lessons screen.
 * Displays grammar points filtered by JLPT level with expandable cards,
 * fill-in-blank practice, and sentence builder exercises.
 *
 * Validates: Requirements 5.1–5.6, 13.1
 */
export default function Grammar() {
  const { level: userLevel } = useApp();

  // ── State ──────────────────────────────────────────────────────────────────
  const [selectedLevel, setSelectedLevel] = useState(userLevel || 'N5');
  const [expandedId, setExpandedId] = useState(null);
  const [practiceMode, setPracticeMode] = useState(null); // null | 'fill-in-blank' | 'sentence-builder'
  const [practicePoint, setPracticePoint] = useState(null);
  const [studiedIds, setStudiedIds] = useState(() => {
    const stored = getItem(KEYS.grammarStudied, []);
    return new Set(stored);
  });
  const [isChangingLevel, setIsChangingLevel] = useState(false);

  // ── Derived ────────────────────────────────────────────────────────────────
  const grammarPoints = useMemo(
    () => GRAMMAR_BY_LEVEL[selectedLevel] || [],
    [selectedLevel]
  );

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleToggle = useCallback((pointId) => {
    setExpandedId((prev) => (prev === pointId ? null : pointId));
    // Close practice mode when collapsing
    setPracticeMode(null);
    setPracticePoint(null);
  }, []);

  const handlePractice = useCallback((point) => {
    setPracticePoint(point);
    setPracticeMode('fill-in-blank');
  }, []);

  const handlePracticeComplete = useCallback((isCorrect) => {
    if (isCorrect && practicePoint) {
      setStudiedIds((prev) => {
        const next = new Set(prev);
        next.add(practicePoint.id);
        setItem(KEYS.grammarStudied, [...next]);
        return next;
      });
    }
    // Reset practice mode after completion
    setPracticeMode(null);
    setPracticePoint(null);
  }, [practicePoint]);

  const handleSentenceBuilderComplete = useCallback(() => {
    if (practicePoint) {
      setStudiedIds((prev) => {
        const next = new Set(prev);
        next.add(practicePoint.id);
        setItem(KEYS.grammarStudied, [...next]);
        return next;
      });
    }
    // Reset practice mode after completion
    setPracticeMode(null);
    setPracticePoint(null);
  }, [practicePoint]);

  const handleClosePractice = useCallback(() => {
    setPracticeMode(null);
    setPracticePoint(null);
  }, []);

  // ── Sentence Builder overlay ───────────────────────────────────────────────
  if (practiceMode === 'sentence-builder' && practicePoint) {
    const sbItems = practicePoint.sentenceBuilderItems || [];
    const item = sbItems[0]; // Use first sentence builder item

    if (!item) {
      // No sentence builder items available, fall back
      setPracticeMode(null);
      return null;
    }

    return (
      <div className="animate-fade-up">
        <header className="px-[var(--pad-x)] pt-2 pb-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleClosePractice}
            className="w-9 h-9 rounded-lg bg-surface-2 border-[0.5px] border-border-1 flex items-center justify-center"
          >
            <Icon name="arrowL" size={18} />
          </button>
          <div className="flex-1 min-w-0">
            <div className={CX.eyebrow}>SENTENCE BUILDER</div>
            <div className="text-[15px] font-semibold text-chalk truncate mt-0.5">
              {practicePoint.title}
            </div>
          </div>
        </header>

        <div className="px-[var(--pad-x)]">
          <SentenceBuilder item={item} onComplete={handleSentenceBuilderComplete} />
        </div>
      </div>
    );
  }

  // ── Fill-in-blank practice view ────────────────────────────────────────────
  if (practiceMode === 'fill-in-blank' && practicePoint) {
    const practiceItems = practicePoint.practiceItems || [];
    const item = practiceItems[0]; // Use first practice item

    if (!item) {
      // No practice items available, fall back
      setPracticeMode(null);
      return null;
    }

    return (
      <div className="animate-fade-up">
        <header className="px-[var(--pad-x)] pt-2 pb-3 flex items-center gap-3">
          <button
            type="button"
            onClick={handleClosePractice}
            className="w-9 h-9 rounded-lg bg-surface-2 border-[0.5px] border-border-1 flex items-center justify-center"
          >
            <Icon name="arrowL" size={18} />
          </button>
          <div className="flex-1 min-w-0">
            <div className={CX.eyebrow}>PRACTICE · {selectedLevel}</div>
            <div className="text-[15px] font-semibold text-chalk truncate mt-0.5">
              {practicePoint.title}
            </div>
          </div>
        </header>

        <div className="px-[var(--pad-x)]">
          <FillInBlank item={item} onComplete={handlePracticeComplete} />

          {/* Sentence Builder button */}
          {practicePoint.sentenceBuilderItems && practicePoint.sentenceBuilderItems.length > 0 && (
            <button
              type="button"
              onClick={() => setPracticeMode('sentence-builder')}
              className={`${CX.btnBase} ${CX.btnGhost} w-full mt-3`}
            >
              <Icon name="pen" size={18} />
              Sentence Builder
            </button>
          )}
        </div>
      </div>
    );
  }

  // ── Main grammar list view ─────────────────────────────────────────────────
  return (
    <div className="animate-fade-up">
      <ScreenHeader
        eyebrow={`GRAMMAR · ${selectedLevel}`}
        title="Grammar Lessons"
        action={
          <button
            type="button"
            onClick={() => setIsChangingLevel((open) => !open)}
            className="text-[12px] font-semibold text-accent px-2 py-1 rounded-lg bg-accent/[0.10] border-[0.5px] border-accent/30"
          >
            {selectedLevel}
          </button>
        }
      />

      {/* Level switcher — inline 5-button row */}
      {isChangingLevel && (
        <div className="px-[var(--pad-x)] pb-3">
          <div className="grid grid-cols-5 gap-1.5">
            {JLPT_LEVELS.map((item) => {
              const active = item.id === selectedLevel;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedLevel(item.id);
                    setIsChangingLevel(false);
                    setExpandedId(null);
                    setPracticeMode(null);
                    setPracticePoint(null);
                  }}
                  className={`h-10 rounded-lg flex items-center justify-center font-mono font-bold text-xs transition ${
                    active
                      ? 'border-[1.5px] border-accent bg-accent/[0.16] text-accent'
                      : 'border-[0.5px] border-border-1 bg-surface-2 text-chalk'
                  }`}
                >
                  {item.id}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Grammar points list */}
      <div className="px-[var(--pad-x)] flex flex-col gap-2.5 pb-24">
        {grammarPoints.length === 0 && (
          <div className="px-4 py-8 text-center">
            <div className="text-[14px] text-chalk-mute">
              No grammar points available for {selectedLevel} yet.
            </div>
          </div>
        )}

        {grammarPoints.map((point) => (
          <GrammarPointCard
            key={point.id}
            point={point}
            isStudied={studiedIds.has(point.id)}
            isExpanded={expandedId === point.id}
            onToggle={() => handleToggle(point.id)}
            onPractice={handlePractice}
          />
        ))}

        {grammarPoints.length > 0 && (
          <div className="text-center pt-2 pb-4">
            <span className={CX.pill}>
              {studiedIds.size} / {grammarPoints.length} studied
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

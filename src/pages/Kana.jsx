import { useState, useEffect, useCallback } from 'react';
import { ScreenHeader, CX } from '@/components/ui/Shared';
import GojuuonTable from '@/components/kana/GojuuonTable';
import KanaDetailCard from '@/components/kana/KanaDetailCard';
import KanaQuiz from '@/components/kana/KanaQuiz';
import { useApp } from '@/context/AppContext';
import { getItem, setItem, KEYS } from '@/utils/storage';

import { HIRAGANA_DATA, KATAKANA_DATA, HIRAGANA_ROWS, KATAKANA_ROWS } from '@/data/kana';

/**
 * Kana page — Hiragana & Katakana learning module.
 *
 * Features:
 *  - Tab switcher: Hiragana / Katakana
 *  - Mode switcher: Table / Quiz
 *  - Table mode: GojuuonTable grid → tap → KanaDetailCard overlay
 *  - Quiz mode: KanaQuiz component
 *
 * Validates: Requirements 6.1–6.7, 15.1
 */
export default function Kana() {
  const { addXp } = useApp();

  // ── State ──────────────────────────────────────────────────────────────────
  const [kanaType, setKanaType] = useState('hiragana');
  const [mode, setMode] = useState('table');
  const [selectedChar, setSelectedChar] = useState(null);
  const [learnedIds, setLearnedIds] = useState(() => {
    const stored = getItem(KEYS.kanaLearned, []);
    return new Set(stored);
  });

  // Persist learnedIds whenever it changes
  useEffect(() => {
    setItem(KEYS.kanaLearned, [...learnedIds]);
  }, [learnedIds]);

  // ── Derived data ───────────────────────────────────────────────────────────
  const activeData = kanaType === 'hiragana' ? HIRAGANA_DATA : KATAKANA_DATA;
  const activeRows = kanaType === 'hiragana' ? HIRAGANA_ROWS : KATAKANA_ROWS;

  // ── Handlers ───────────────────────────────────────────────────────────────
  const handleTableSelect = useCallback(
    (char) => {
      // Find the full kana object from the data array
      const kanaObj = activeData.find((k) => k.char === char);
      if (kanaObj) {
        setSelectedChar(kanaObj);
      }
    },
    [activeData]
  );

  const handleCloseDetail = useCallback(() => {
    setSelectedChar(null);
  }, []);

  const handleQuizAnswer = useCallback(() => {
    // XP is awarded inside KanaQuiz via addXp; nothing extra needed here
  }, []);

  const handleToggleLearned = useCallback((id) => {
    setLearnedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader eyebrow="HIRAGANA · KATAKANA" title="Kana" />

      <div className="px-[var(--pad-x)]">
        {/* Tab switcher: Hiragana / Katakana */}
        <div className="flex gap-2 mb-3">
          <button
            type="button"
            onClick={() => setKanaType('hiragana')}
            className={`${CX.btnBase} flex-1 h-11 text-sm ${
              kanaType === 'hiragana' ? CX.btnPrimary : CX.btnGhost
            }`}
          >
            Hiragana
          </button>
          <button
            type="button"
            onClick={() => setKanaType('katakana')}
            className={`${CX.btnBase} flex-1 h-11 text-sm ${
              kanaType === 'katakana' ? CX.btnPrimary : CX.btnGhost
            }`}
          >
            Katakana
          </button>
        </div>

        {/* Mode switcher: Table / Quiz */}
        <div className="flex gap-2 mb-4">
          <button
            type="button"
            onClick={() => setMode('table')}
            className={`${CX.pill} cursor-pointer transition ${
              mode === 'table'
                ? '!bg-accent/[0.16] !border-accent/40 !text-accent'
                : 'hover:bg-white/[0.06]'
            }`}
          >
            Table
          </button>
          <button
            type="button"
            onClick={() => setMode('quiz')}
            className={`${CX.pill} cursor-pointer transition ${
              mode === 'quiz'
                ? '!bg-accent/[0.16] !border-accent/40 !text-accent'
                : 'hover:bg-white/[0.06]'
            }`}
          >
            Quiz
          </button>
        </div>

        {/* Content area */}
        {mode === 'table' ? (
          <GojuuonTable rows={activeRows} onSelect={handleTableSelect} />
        ) : (
          activeData.length >= 4 ? (
            <KanaQuiz
              kanaData={activeData}
              learnedIds={learnedIds}
              onAnswer={handleQuizAnswer}
              onToggleLearned={handleToggleLearned}
            />
          ) : (
            <div className="text-center py-8 text-chalk-mute text-[14px]">
              Not enough kana data for quiz mode.
            </div>
          )
        )}
      </div>

      {/* Detail card overlay */}
      {selectedChar && (
        <KanaDetailCard kana={selectedChar} onClose={handleCloseDetail} />
      )}

      <div className="h-6" />
    </div>
  );
}

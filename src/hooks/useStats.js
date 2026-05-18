/**
 * useStats — computes stats from persisted SRS metadata.
 *
 * Calls `computeStats` on mount and provides the full StatsObject.
 * Requirements: 11.1–11.5
 */

import { useState, useEffect } from 'react';
import { computeStats } from '@/utils/statsComputer';
import { getItem, KEYS } from '@/utils/storage';
import { VOCAB_BY_LEVEL } from '@/data/vocab';

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];

export default function useStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    // Read SRS maps for all levels from localStorage
    const srsMapsByLevel = {};
    for (const level of LEVELS) {
      srsMapsByLevel[level] = getItem(KEYS.srs(level), {});
    }

    // Read review history
    const reviewHistory = getItem(KEYS.reviewHistory, {});

    // Compute vocab counts per level for coverage calculation
    const vocabCountsByLevel = {};
    for (const level of LEVELS) {
      vocabCountsByLevel[level] = VOCAB_BY_LEVEL[level]?.length ?? 0;
    }

    const computed = computeStats(srsMapsByLevel, reviewHistory, vocabCountsByLevel);
    setStats(computed);
  }, []);

  return stats;
}

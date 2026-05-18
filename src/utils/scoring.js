const SRS_INTERVALS = { again: 'in 1 min', hard: 'in 8 min', good: 'in 1 day', easy: 'in 4 days' };
const SRS_XP        = { again: 2, hard: 6, good: 10, easy: 14 };

export function getXp(rate)      { return SRS_XP[rate] ?? 0; }
export function getInterval(rate){ return SRS_INTERVALS[rate] ?? ''; }

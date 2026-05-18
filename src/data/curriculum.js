export const LEVEL_CURRICULUM = {
  N5: {
    audience: 'Starting Japanese from the basics',
    outcomes: [
      'Read hiragana, katakana, and common beginner kanji',
      'Understand simple daily conversations',
      'Use basic particles, polite verbs, and time expressions',
    ],
    dailyMix: { vocab: 18, kanji: 3, grammar: 1, reading: 1 },
    grammarFocus: ['です / ます', 'は / が / を / に / で', 'い-adjectives', 'て-form basics', 'past tense'],
    themes: ['greetings', 'family', 'school', 'food', 'time', 'transportation'],
  },
  N4: {
    audience: 'Building everyday conversation skills',
    outcomes: [
      'Follow short conversations about daily life',
      'Use common compound verbs and helper expressions',
      'Read short notices, messages, and simple articles',
    ],
    dailyMix: { vocab: 20, kanji: 4, grammar: 1, reading: 1 },
    grammarFocus: ['可能形', 'ている', 'と思う', 'なければならない', 'ようになる'],
    themes: ['travel', 'health', 'shopping', 'work', 'plans', 'requests'],
  },
  N3: {
    audience: 'Moving into natural intermediate Japanese',
    outcomes: [
      'Understand everyday Japanese with context',
      'Recognize nuanced connectors and sentence endings',
      'Read short essays, emails, and practical explanations',
    ],
    dailyMix: { vocab: 22, kanji: 5, grammar: 2, reading: 1 },
    grammarFocus: ['ために', 'ように', 'ばかり', 'わけではない', 'ことになっている'],
    themes: ['workplace', 'relationships', 'society', 'opinions', 'problem solving', 'news'],
  },
  N2: {
    audience: 'Preparing for advanced real-world Japanese',
    outcomes: [
      'Read editorials, reports, and formal announcements',
      'Understand abstract vocabulary and written grammar',
      'Follow detailed explanations with implied meaning',
    ],
    dailyMix: { vocab: 24, kanji: 6, grammar: 2, reading: 2 },
    grammarFocus: ['に伴って', 'にもかかわらず', 'ざるを得ない', '一方で', 'に応じて'],
    themes: ['business', 'technology', 'policy', 'culture', 'research', 'public services'],
  },
  N1: {
    audience: 'Refining academic and professional Japanese',
    outcomes: [
      'Read dense formal writing with subtle argument structure',
      'Understand idiomatic, literary, and specialized expressions',
      'Distinguish close synonyms by tone and register',
    ],
    dailyMix: { vocab: 26, kanji: 7, grammar: 2, reading: 2 },
    grammarFocus: ['いかんによらず', 'を余儀なくされる', 'にたえる', 'べく', 'までもない'],
    themes: ['law', 'economics', 'ethics', 'literature', 'science', 'public debate'],
  },
};

export const DAILY_PLAN_TEMPLATE = [
  { id: 'review', label: 'Review due vocabulary', minutes: 6 },
  { id: 'kanji', label: 'Practice new kanji', minutes: 4 },
  { id: 'grammar', label: 'Study one grammar point', minutes: 5 },
  { id: 'reading', label: 'Read one short passage', minutes: 5 },
];

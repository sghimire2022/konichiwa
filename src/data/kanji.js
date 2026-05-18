// ─── Kanji data ───────────────────────────────────────────────────────────────
// Each entry: char, meaning, level, strokes count, onyomi[], kunyomi[], compounds[]
// STROKE_LIB maps char → ordered SVG path strings (illustrative, 100×100 box).
// Kanji without stroke paths still show full dictionary data; the canvas shows
// readings and compounds while stroke data is added.

export const KANJI = [
  // ── N5 ─────────────────────────────────────────────────────────────────────
  {
    char: '日', meaning: 'sun, day', level: 'N5', strokes: 4,
    onyomi: ['ニチ', 'ジツ'], kunyomi: ['ひ', 'か'],
    compounds: [
      { w: '日本', k: 'にほん',   m: 'Japan' },
      { w: '毎日', k: 'まいにち', m: 'every day' },
      { w: '日曜日', k: 'にちようび', m: 'Sunday' },
    ],
  },
  {
    char: '月', meaning: 'moon, month', level: 'N5', strokes: 4,
    onyomi: ['ゲツ', 'ガツ'], kunyomi: ['つき'],
    compounds: [
      { w: '月曜日', k: 'げつようび', m: 'Monday' },
      { w: '今月',   k: 'こんげつ',   m: 'this month' },
      { w: '月光',   k: 'げっこう',   m: 'moonlight' },
    ],
  },
  {
    char: '人', meaning: 'person, human', level: 'N5', strokes: 2,
    onyomi: ['ジン', 'ニン'], kunyomi: ['ひと'],
    compounds: [
      { w: '日本人', k: 'にほんじん', m: 'Japanese person' },
      { w: '人気',   k: 'にんき',     m: 'popularity' },
      { w: '人口',   k: 'じんこう',   m: 'population' },
    ],
  },
  {
    char: '山', meaning: 'mountain', level: 'N5', strokes: 3,
    onyomi: ['サン'], kunyomi: ['やま'],
    compounds: [
      { w: '山頂',  k: 'さんちょう', m: 'mountain top' },
      { w: '火山',  k: 'かざん',     m: 'volcano' },
      { w: '富士山', k: 'ふじさん',   m: 'Mt. Fuji' },
    ],
  },
  {
    char: '川', meaning: 'river', level: 'N5', strokes: 3,
    onyomi: ['セン'], kunyomi: ['かわ'],
    compounds: [
      { w: '川岸', k: 'かわぎし', m: 'riverbank' },
      { w: '小川', k: 'おがわ',   m: 'stream, brook' },
      { w: '河川', k: 'かせん',   m: 'rivers (formal)' },
    ],
  },
  {
    char: '口', meaning: 'mouth, opening', level: 'N5', strokes: 3,
    onyomi: ['コウ', 'ク'], kunyomi: ['くち'],
    compounds: [
      { w: '入口', k: 'いりぐち', m: 'entrance' },
      { w: '出口', k: 'でぐち',   m: 'exit' },
      { w: '窓口', k: 'まどぐち', m: 'counter, window' },
    ],
  },
  {
    char: '手', meaning: 'hand', level: 'N5', strokes: 4,
    onyomi: ['シュ'], kunyomi: ['て', 'た'],
    compounds: [
      { w: '手紙', k: 'てがみ',   m: 'letter' },
      { w: '握手', k: 'あくしゅ', m: 'handshake' },
      { w: '手術', k: 'しゅじゅつ', m: 'surgery' },
    ],
  },
  {
    char: '目', meaning: 'eye', level: 'N5', strokes: 5,
    onyomi: ['モク', 'ボク'], kunyomi: ['め', 'ま'],
    compounds: [
      { w: '目標', k: 'もくひょう', m: 'goal, target' },
      { w: '注目', k: 'ちゅうもく', m: 'attention' },
      { w: '目次', k: 'もくじ',     m: 'table of contents' },
    ],
  },
  {
    char: '花', meaning: 'flower', level: 'N5', strokes: 7,
    onyomi: ['カ'], kunyomi: ['はな'],
    compounds: [
      { w: '花火', k: 'はなび', m: 'fireworks' },
      { w: '花見', k: 'はなみ', m: 'flower viewing' },
      { w: '開花', k: 'かいか', m: 'blooming' },
    ],
  },
  {
    char: '学', meaning: 'study, learning', level: 'N5', strokes: 8,
    onyomi: ['ガク'], kunyomi: ['まな-ぶ'],
    compounds: [
      { w: '学校', k: 'がっこう', m: 'school' },
      { w: '学生', k: 'がくせい', m: 'student' },
      { w: '大学', k: 'だいがく', m: 'university' },
    ],
  },
  // ── N4 ─────────────────────────────────────────────────────────────────────
  {
    char: '心', meaning: 'heart, mind', level: 'N4', strokes: 4,
    onyomi: ['シン'], kunyomi: ['こころ'],
    compounds: [
      { w: '心配', k: 'しんぱい', m: 'worry' },
      { w: '安心', k: 'あんしん', m: 'peace of mind' },
      { w: '心理', k: 'しんり',   m: 'psychology' },
    ],
  },
  {
    char: '風', meaning: 'wind, style', level: 'N4', strokes: 9,
    onyomi: ['フウ', 'フ'], kunyomi: ['かぜ', 'かざ'],
    compounds: [
      { w: '台風', k: 'たいふう', m: 'typhoon' },
      { w: '風景', k: 'ふうけい', m: 'scenery' },
      { w: '和風', k: 'わふう',   m: 'Japanese style' },
    ],
  },
  {
    char: '時', meaning: 'time, hour', level: 'N4', strokes: 10,
    onyomi: ['ジ'], kunyomi: ['とき'],
    compounds: [
      { w: '時間', k: 'じかん', m: 'time, hour' },
      { w: '時代', k: 'じだい', m: 'era, period' },
      { w: '時計', k: 'とけい', m: 'clock, watch' },
    ],
  },
  {
    char: '道', meaning: 'road, way, path', level: 'N4', strokes: 12,
    onyomi: ['ドウ', 'トウ'], kunyomi: ['みち'],
    compounds: [
      { w: '道路', k: 'どうろ',     m: 'road' },
      { w: '柔道', k: 'じゅうどう', m: 'judo' },
      { w: '茶道', k: 'さどう',     m: 'tea ceremony' },
    ],
  },
  // ── N3 ─────────────────────────────────────────────────────────────────────
  {
    char: '業', meaning: 'work, business, industry', level: 'N3', strokes: 13,
    onyomi: ['ギョウ', 'ゴウ'], kunyomi: ['わざ'],
    compounds: [
      { w: '授業', k: 'じゅぎょう', m: 'class, lesson' },
      { w: '卒業', k: 'そつぎょう', m: 'graduation' },
      { w: '産業', k: 'さんぎょう', m: 'industry' },
    ],
  },
  {
    char: '感', meaning: 'feeling, sense', level: 'N3', strokes: 13,
    onyomi: ['カン'], kunyomi: [],
    compounds: [
      { w: '感謝', k: 'かんしゃ', m: 'gratitude' },
      { w: '感じる', k: 'かんじる', m: 'to feel' },
      { w: '感動', k: 'かんどう', m: 'deep emotion' },
    ],
  },
  {
    char: '情', meaning: 'feeling, condition, information', level: 'N3', strokes: 11,
    onyomi: ['ジョウ', 'セイ'], kunyomi: ['なさ-け'],
    compounds: [
      { w: '情報', k: 'じょうほう', m: 'information' },
      { w: '表情', k: 'ひょうじょう', m: 'facial expression' },
      { w: '友情', k: 'ゆうじょう', m: 'friendship' },
    ],
  },
  {
    char: '関', meaning: 'barrier, connection, related', level: 'N3', strokes: 14,
    onyomi: ['カン'], kunyomi: ['せき'],
    compounds: [
      { w: '関係', k: 'かんけい', m: 'relationship' },
      { w: '関心', k: 'かんしん', m: 'interest' },
      { w: '機関', k: 'きかん', m: 'institution' },
    ],
  },
  {
    char: '題', meaning: 'topic, subject, problem', level: 'N3', strokes: 18,
    onyomi: ['ダイ'], kunyomi: [],
    compounds: [
      { w: '問題', k: 'もんだい', m: 'problem' },
      { w: '話題', k: 'わだい', m: 'topic' },
      { w: '宿題', k: 'しゅくだい', m: 'homework' },
    ],
  },
  // ── N2 ─────────────────────────────────────────────────────────────────────
  {
    char: '夢', meaning: 'dream, vision', level: 'N2', strokes: 13,
    onyomi: ['ム'], kunyomi: ['ゆめ'],
    compounds: [
      { w: '夢中', k: 'むちゅう',   m: 'absorbed in' },
      { w: '初夢', k: 'はつゆめ',   m: 'first dream of the year' },
      { w: '悪夢', k: 'あくむ',     m: 'nightmare' },
    ],
  },
  {
    char: '策', meaning: 'plan, policy, measure', level: 'N2', strokes: 12,
    onyomi: ['サク'], kunyomi: [],
    compounds: [
      { w: '対策', k: 'たいさく', m: 'countermeasure' },
      { w: '政策', k: 'せいさく', m: 'policy' },
      { w: '解決策', k: 'かいけつさく', m: 'solution' },
    ],
  },
  {
    char: '基', meaning: 'foundation, basis', level: 'N2', strokes: 11,
    onyomi: ['キ'], kunyomi: ['もと', 'もとい'],
    compounds: [
      { w: '基本', k: 'きほん', m: 'basics' },
      { w: '基準', k: 'きじゅん', m: 'standard' },
      { w: '基礎', k: 'きそ', m: 'foundation' },
    ],
  },
  {
    char: '識', meaning: 'knowledge, awareness', level: 'N2', strokes: 19,
    onyomi: ['シキ'], kunyomi: [],
    compounds: [
      { w: '知識', k: 'ちしき', m: 'knowledge' },
      { w: '意識', k: 'いしき', m: 'consciousness' },
      { w: '常識', k: 'じょうしき', m: 'common sense' },
    ],
  },
  // ── N1 ─────────────────────────────────────────────────────────────────────
  {
    char: '概', meaning: 'outline, general idea', level: 'N1', strokes: 14,
    onyomi: ['ガイ'], kunyomi: ['おおむ-ね'],
    compounds: [
      { w: '概念', k: 'がいねん', m: 'concept' },
      { w: '概要', k: 'がいよう', m: 'overview' },
      { w: '概して', k: 'がいして', m: 'generally' },
    ],
  },
  {
    char: '懸', meaning: 'suspend, concern', level: 'N1', strokes: 20,
    onyomi: ['ケン', 'ケ'], kunyomi: ['か-ける', 'か-かる'],
    compounds: [
      { w: '懸念', k: 'けねん', m: 'concern' },
      { w: '懸命', k: 'けんめい', m: 'earnest' },
      { w: '一生懸命', k: 'いっしょうけんめい', m: 'with all effort' },
    ],
  },
  {
    char: '矛', meaning: 'spear, contradiction', level: 'N1', strokes: 5,
    onyomi: ['ム'], kunyomi: ['ほこ'],
    compounds: [
      { w: '矛盾', k: 'むじゅん', m: 'contradiction' },
      { w: '矛先', k: 'ほこさき', m: 'point of attack' },
      { w: '矛盾点', k: 'むじゅんてん', m: 'contradictory point' },
    ],
  },
];

// ─── Stroke paths (illustrative, 100×100 SVG viewBox) ─────────────────────────
// Paths are pedagogically approximate — they show the general stroke
// direction and order, not calligraphically precise bezier curves.

const STROKES_GAKU = [
  'M 18 22 L 30 14',
  'M 50 14 L 50 24',
  'M 70 14 L 82 22',
  'M 14 30 L 86 30',
  'M 32 38 L 26 50',
  'M 50 38 L 50 50',
  'M 68 38 L 74 50',
  'M 22 60 Q 50 76 78 60 L 60 88',
];

const STROKES_MICHI = [
  'M 28 16 L 40 12', 'M 60 12 L 72 16',
  'M 50 18 L 50 30',
  'M 30 32 L 70 32',
  'M 38 40 L 38 60', 'M 62 40 L 62 60',
  'M 30 50 L 70 50',
  'M 30 64 L 70 64',
  'M 50 72 L 50 84',
  'M 14 78 Q 22 86 36 86',
  'M 36 86 L 88 86',
  'M 88 86 L 84 92',
];

const STROKES_YUME = [
  'M 20 12 L 80 12',
  'M 30 18 L 30 28', 'M 50 18 L 50 28', 'M 70 18 L 70 28',
  'M 22 30 L 78 30',
  'M 28 36 L 72 36',
  'M 30 44 L 70 44',
  'M 22 52 L 78 52',
  'M 22 60 L 78 60',
  'M 28 66 L 72 78',
  'M 50 60 L 50 82',
  'M 30 82 Q 50 90 70 82',
  'M 50 86 L 56 94',
];

const STROKES_HANA = [
  'M 50 10 L 50 22',
  'M 50 22 Q 30 30 20 50',
  'M 50 22 Q 70 30 80 50',
  'M 20 50 Q 30 70 50 78',
  'M 80 50 Q 70 70 50 78',
  'M 36 28 Q 28 44 30 62',
  'M 64 28 Q 72 44 70 62',
];

const STROKES_KOKORO = [
  'M 22 48 Q 20 30 30 24',
  'M 30 24 Q 42 18 50 30 Q 56 40 50 56',
  'M 50 56 Q 44 72 36 80',
  'M 70 26 Q 82 38 76 58',
];

export const STROKE_LIB = {
  '学': STROKES_GAKU,
  '道': STROKES_MICHI,
  '夢': STROKES_YUME,
  '花': STROKES_HANA,
  '心': STROKES_KOKORO,
};

export const KANJI_BY_LEVEL = KANJI.reduce((byLevel, item) => {
  byLevel[item.level] = [...(byLevel[item.level] || []), item];
  return byLevel;
}, {});

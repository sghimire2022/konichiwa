// ─── JLPT Level Metadata ──────────────────────────────────────────────────────
export const JLPT_LEVELS = [
  { id: 'N5', label: 'N5', vocabTarget: 800,  kanjiTarget: 100,  description: 'Basic everyday Japanese' },
  { id: 'N4', label: 'N4', vocabTarget: 1500, kanjiTarget: 300,  description: 'Basic conversational Japanese' },
  { id: 'N3', label: 'N3', vocabTarget: 3750, kanjiTarget: 650,  description: 'Everyday situations' },
  { id: 'N2', label: 'N2', vocabTarget: 6000, kanjiTarget: 1000, description: 'Near-natural Japanese' },
  { id: 'N1', label: 'N1', vocabTarget: 10000,kanjiTarget: 2000, description: 'Fluent, nuanced Japanese' },
];

// ─── XP & Progression ─────────────────────────────────────────────────────────
export const XP_THRESHOLDS = [0, 500, 1200, 2500, 4500, 7500, 11500, 17000, 25000, 36000];

export const SRS_SCHEDULE = {
  again: { interval: 'in 1 min',  xp:  2, label: 'Again' },
  hard:  { interval: 'in 8 min',  xp:  6, label: 'Hard'  },
  good:  { interval: 'in 1 day',  xp: 10, label: 'Good'  },
  easy:  { interval: 'in 4 days', xp: 14, label: 'Easy'  },
};

// ─── Daily & Weekly Quests ────────────────────────────────────────────────────
export const QUESTS = [
  // Daily
  { id: 'daily-1', type: 'daily',   label: 'Review 20 flashcards',     reward: '+30 XP',  done: true  },
  { id: 'daily-2', type: 'daily',   label: 'Practice 3 new kanji',      reward: '+25 XP',  done: true  },
  { id: 'daily-3', type: 'daily',   label: 'Complete a grammar set',     reward: '+40 XP',  done: false },
  { id: 'daily-4', type: 'daily',   label: 'Listen for 10 minutes',      reward: '+20 XP',  done: false },
  { id: 'daily-5', type: 'daily',   label: 'Write 5 new sentences',      reward: '+35 XP',  done: false },
  // Weekly
  { id: 'week-1',  type: 'weekly',  label: 'Study 5 days in a row',      reward: '+150 XP', done: false },
  { id: 'week-2',  type: 'weekly',  label: 'Review 100 flashcards',      reward: '+200 XP', done: false },
  { id: 'week-3',  type: 'weekly',  label: 'Pass a full mock exam',       reward: '+250 XP', done: false },
  // Achievements
  { id: 'ach-1',   type: 'achievement', label: '7-day streak reached',   reward: '+500 XP', done: true  },
  { id: 'ach-2',   type: 'achievement', label: 'First N4 word mastered', reward: '+100 XP', done: true  },
];

// ─── Mock Exam Questions ──────────────────────────────────────────────────────
// Modelled on actual N3 JLPT question formats:
//   文字・語彙 (Vocabulary) — readings, meanings, contextual usage
//   文法 (Grammar)          — fill-in-blank, sentence construction
//   読解 (Reading)          — short-passage comprehension

export const EXAM_QUESTIONS = [
  // ── 文字・語彙 ① Reading ────────────────────────────────────────────────
  {
    section: '文字・語彙', sectionEn: 'Vocab · Reading',
    prompt: '次の文の　　　のことばの読み方を選びなさい。',
    sentence: '彼は毎朝、新聞を___読みます。',
    target: '新聞',
    choices: [
      { id: 'a', text: 'しんぶん' },
      { id: 'b', text: 'しんぷん' },
      { id: 'c', text: 'しんもん' },
      { id: 'd', text: 'じんぶん' },
    ],
    correct: 'a',
    explanation: '「新聞」は「しんぶん」と読みます。「新」はニュース、「聞」は聞くという意味です。',
  },
  {
    section: '文字・語彙', sectionEn: 'Vocab · Reading',
    prompt: '次の文の　　　のことばの読み方を選びなさい。',
    sentence: '彼女の___は誰もが認める美しさだ。',
    target: '才能',
    choices: [
      { id: 'a', text: 'さいのう' },
      { id: 'b', text: 'ざいのう' },
      { id: 'c', text: 'さいのお' },
      { id: 'd', text: 'さえのう' },
    ],
    correct: 'a',
    explanation: '「才能」は「さいのう」と読みます。talent / gifted ability という意味です。',
  },
  {
    section: '文字・語彙', sectionEn: 'Vocab · Reading',
    prompt: '次の文の　　　のことばの読み方を選びなさい。',
    sentence: 'この___は観光客に人気があります。',
    target: '温泉',
    choices: [
      { id: 'a', text: 'おんせい' },
      { id: 'b', text: 'おんせん' },
      { id: 'c', text: 'あつせん' },
      { id: 'd', text: 'ねっせん' },
    ],
    correct: 'b',
    explanation: '「温泉」は「おんせん」と読みます。hot spring という意味です。',
  },
  // ── 文字・語彙 ② Meaning / Context ─────────────────────────────────────
  {
    section: '文字・語彙', sectionEn: 'Vocab · Meaning',
    prompt: '___に入る最も適切なことばを選びなさい。',
    sentence: '試験の___として、毎日単語を覚えています。',
    target: '___',
    choices: [
      { id: 'a', text: '準備' },
      { id: 'b', text: '心配' },
      { id: 'c', text: '連絡' },
      { id: 'd', text: '旅行' },
    ],
    correct: 'a',
    explanation: '試験に向けた準備として勉強することは自然な表現です。「準備」＝ preparation。',
  },
  {
    section: '文字・語彙', sectionEn: 'Vocab · Meaning',
    prompt: '___に入る最も適切なことばを選びなさい。',
    sentence: '彼の説明は___で、とてもわかりやすかった。',
    target: '___',
    choices: [
      { id: 'a', text: '複雑' },
      { id: 'b', text: '具体的' },
      { id: 'c', text: '積極的' },
      { id: 'd', text: '柔軟' },
    ],
    correct: 'b',
    explanation: '「具体的」（ぐたいてき）＝ concrete / specific。わかりやすい説明は具体的であることが多い。',
  },
  // ── 文法 ① Fill-in Grammar Form ─────────────────────────────────────────
  {
    section: '文法', sectionEn: 'Grammar',
    prompt: '___に入る最も適切なものを選びなさい。',
    sentence: '雨が降って___、試合は中止になった。',
    target: '___',
    choices: [
      { id: 'a', text: 'いるので' },
      { id: 'b', text: 'いるのに' },
      { id: 'c', text: 'いるから' },
      { id: 'd', text: 'いたから' },
    ],
    correct: 'd',
    explanation: '試合が中止になった時点ではすでに雨が降り終わっていたため、過去形「いたから」が正しい。',
  },
  {
    section: '文法', sectionEn: 'Grammar',
    prompt: '___に入る最も適切なものを選びなさい。',
    sentence: '時間が___、もっと練習したいです。',
    target: '___',
    choices: [
      { id: 'a', text: 'あれば' },
      { id: 'b', text: 'あって' },
      { id: 'c', text: 'あると' },
      { id: 'd', text: 'あるなら' },
    ],
    correct: 'a',
    explanation: '「〜ば」は仮定条件を表します。「時間があれば〜したい」は自然な仮定表現です。',
  },
  {
    section: '文法', sectionEn: 'Grammar',
    prompt: '___に入る最も適切なものを選びなさい。',
    sentence: '彼は怒って___部屋を出て行った。',
    target: '___',
    choices: [
      { id: 'a', text: 'いながら' },
      { id: 'b', text: 'ながら' },
      { id: 'c', text: 'しまい' },
      { id: 'd', text: 'しまって' },
    ],
    correct: 'd',
    explanation: '「〜てしまって」は望ましくない結果を表します。「怒ってしまって部屋を出た」は自然な表現。',
  },
  {
    section: '文法', sectionEn: 'Grammar',
    prompt: '___に入る最も適切なものを選びなさい。',
    sentence: '日本語が上手に___ように、毎日勉強しています。',
    target: '___',
    choices: [
      { id: 'a', text: 'なれる' },
      { id: 'b', text: 'なった' },
      { id: 'c', text: 'なる' },
      { id: 'd', text: 'なり' },
    ],
    correct: 'c',
    explanation: '「〜ように」の前は動詞辞書形か否定形。「上手になるように勉強する」が正しい形。',
  },
  {
    section: '文法', sectionEn: 'Grammar',
    prompt: '___に入る最も適切なものを選びなさい。',
    sentence: 'この映画は子どもに___、大人も楽しめます。',
    target: '___',
    choices: [
      { id: 'a', text: 'かぎって' },
      { id: 'b', text: 'くわえて' },
      { id: 'c', text: 'かわって' },
      { id: 'd', text: 'かかわらず' },
    ],
    correct: 'b',
    explanation: '「〜にくわえて」は「〜に加えて」＝ in addition to。子どもに加えて大人も楽しめるという意味。',
  },
  // ── 読解 Short-Passage Comprehension ────────────────────────────────────
  {
    section: '読解', sectionEn: 'Reading',
    prompt: '本文の内容と合うものを選びなさい。',
    sentence: '田中さんは料理が好きで、毎週末に新しいレシピを試している。',
    target: '田中さんについて',
    choices: [
      { id: 'a', text: 'プロの料理人だ' },
      { id: 'b', text: '料理が趣味だ' },
      { id: 'c', text: '料理が苦手だ' },
      { id: 'd', text: 'レストランで働いている' },
    ],
    correct: 'b',
    explanation: '毎週末に新しいレシピを試しているとあるので、料理が趣味であることがわかります。',
  },
  {
    section: '読解', sectionEn: 'Reading',
    prompt: '本文の内容と合うものを選びなさい。',
    sentence: '山田さんは今年の春、大学を卒業した。就職活動は大変だったが、希望していた会社に入ることができた。',
    target: '山田さんについて',
    choices: [
      { id: 'a', text: 'まだ大学生だ' },
      { id: 'b', text: '就職活動をしていない' },
      { id: 'c', text: '希望の会社に就職できた' },
      { id: 'd', text: '会社に入れなかった' },
    ],
    correct: 'c',
    explanation: '「希望していた会社に入ることができた」とあるので、cが正しいです。',
  },
  {
    section: '読解', sectionEn: 'Reading',
    prompt: '本文の内容と合うものを選びなさい。',
    sentence: '近年、日本では在宅勤務をする人が増えている。通勤時間がなくなり、家族と過ごす時間が増えたという声が多い。一方で、仕事と生活の境界が曖昧になるという問題も指摘されている。',
    target: '在宅勤務の問題点として挙げられているのは',
    choices: [
      { id: 'a', text: '通勤時間が長くなること' },
      { id: 'b', text: '家族と過ごす時間が減ること' },
      { id: 'c', text: '仕事と生活の区別がつきにくくなること' },
      { id: 'd', text: '仕事の効率が下がること' },
    ],
    correct: 'c',
    explanation: '「仕事と生活の境界が曖昧になる」とあります。「境界が曖昧」＝「区別がつきにくい」。',
  },
  {
    section: '読解', sectionEn: 'Reading',
    prompt: '本文の内容と合うものを選びなさい。',
    sentence: '日本語能力試験（JLPT）はN1からN5まで5段階ある。N5が最も易しく、N1が最も難しい。試験は年に2回、7月と12月に実施される。',
    target: 'JLPTについて正しいのはどれか。',
    choices: [
      { id: 'a', text: '6段階のレベルがある' },
      { id: 'b', text: 'N1が一番やさしい' },
      { id: 'c', text: '年に3回実施される' },
      { id: 'd', text: '7月と12月に試験がある' },
    ],
    correct: 'd',
    explanation: '「年に2回、7月と12月に実施される」とあるので、dが正しいです。',
  },
  {
    section: '読解', sectionEn: 'Reading',
    prompt: '本文の内容と合うものを選びなさい。',
    sentence: '鈴木さんは毎朝6時に起きて、30分間ジョギングをする。その後、シャワーを浴びて朝食を食べてから、8時に家を出る。会社まで電車で40分かかる。',
    target: '鈴木さんが家を出る時間は何時か。',
    choices: [
      { id: 'a', text: '6時' },
      { id: 'b', text: '7時' },
      { id: 'c', text: '8時' },
      { id: 'd', text: '9時' },
    ],
    correct: 'c',
    explanation: '「8時に家を出る」と明記されています。',
  },
];

/**
 * i18n.js — UI label map and translation helper
 *
 * Covers all navigation tabs and UI labels in English ('en') and Japanese ('ja').
 * Requirements: 12.3, 12.5
 */

// ─── Label Map ────────────────────────────────────────────────────────────────
// Keys are stable identifiers; values are { en, ja } translation pairs.

export const LABELS = {
  // ── Bottom navigation tabs ──────────────────────────────────────────────────
  'nav.home':    { en: 'Home',    ja: 'ホーム' },
  'nav.study':   { en: 'Review',  ja: '復習' },
  'nav.grammar': { en: 'Grammar', ja: '文法' },
  'nav.kana':    { en: 'Kana',    ja: 'かな' },
  'nav.kanji':   { en: 'Kanji',   ja: '漢字' },
  'nav.exam':    { en: 'Quiz',    ja: 'テスト' },
  'nav.me':      { en: 'Me',      ja: '設定' },

  // ── Screen headers / eyebrows ───────────────────────────────────────────────
  'screen.home.eyebrow':    { en: 'TODAY',          ja: '今日' },
  'screen.study.eyebrow':   { en: 'STUDY SESSION',  ja: '学習セッション' },
  'screen.study.title':     { en: 'Flashcards',     ja: 'フラッシュカード' },
  'screen.grammar.title':   { en: 'Grammar Lessons',ja: '文法レッスン' },
  'screen.kana.title':      { en: 'Kana',           ja: 'かな' },
  'screen.kana.eyebrow':    { en: 'HIRAGANA · KATAKANA', ja: 'ひらがな・カタカナ' },
  'screen.kanji.title':     { en: 'Kanji',          ja: '漢字' },
  'screen.exam.title':      { en: 'Practice Quiz',  ja: '練習テスト' },
  'screen.me.title':        { en: 'Settings',       ja: '設定' },
  'screen.me.eyebrow':      { en: 'MY STUDY PLAN',  ja: '学習プラン' },

  // ── Home screen ─────────────────────────────────────────────────────────────
  'home.tagline':           { en: 'Learn Japanese in small daily steps.', ja: '毎日少しずつ日本語を学ぼう。' },
  'home.subtitle':          { en: 'Free vocabulary, kanji, and JLPT-style practice for every learner.', ja: '語彙・漢字・JLPT形式の練習を無料で。' },
  'home.chooseLevel':       { en: 'Choose your JLPT level to begin.', ja: 'JLPTレベルを選んでください。' },
  'home.chooseLevelSub':    { en: 'This picks the right vocabulary deck, kanji list, and daily review plan.', ja: '語彙・漢字・復習プランが自動で設定されます。' },
  'home.requiredStep':      { en: 'Required first step', ja: '最初のステップ' },
  'home.afterChoose':       { en: 'After you choose a level, your daily review plan and learning button will appear.', ja: 'レベルを選ぶと、学習ボタンと復習プランが表示されます。' },
  'home.startLearning':     { en: 'Start learning',    ja: '学習を始める' },
  'home.continueLearning':  { en: 'Continue learning', ja: '学習を続ける' },
  'home.dailyPlan':         { en: 'Daily Plan',        ja: '今日の計画' },
  'home.freeAccess':        { en: 'Free access',       ja: '無料' },
  'home.practice':          { en: 'Practice',          ja: '練習' },
  'home.change':            { en: 'Change',            ja: '変更' },
  'home.wordOfTheDay':      { en: 'Word of the Day',   ja: '今日の単語' },
  'home.addToReview':       { en: 'Add to review deck',ja: '復習デッキに追加' },
  'home.dailyGoalComplete': { en: 'Daily goal complete!', ja: '今日の目標達成！' },
  'home.kanaPromptTitle':   { en: 'Learn Kana first?', ja: 'まずかなを学びますか？' },
  'home.kanaPromptSub':     { en: 'Knowing hiragana helps you read flashcard readings.', ja: 'ひらがなを知ると、フラッシュカードの読みが分かります。' },
  'home.skipForNow':        { en: 'Skip for now',      ja: '今はスキップ' },
  'home.goToKana':          { en: 'Go to Kana',        ja: 'かなへ' },

  // ── Study / SRS rating bar ───────────────────────────────────────────────────
  'study.tapToReveal':      { en: 'Tap to reveal',     ja: 'タップして答えを見る' },
  'study.noCardsDue':       { en: 'No cards due',      ja: '今日の復習はありません' },
  'study.reviewAhead':      { en: 'Review ahead',      ja: '先取り復習' },
  'study.dueTomorrow':      { en: 'due tomorrow',      ja: '明日の予定' },
  'study.sessionSummary':   { en: 'Session Summary',   ja: 'セッション結果' },
  'study.cardsReviewed':    { en: 'Cards reviewed',    ja: '復習したカード' },
  'study.xpEarned':         { en: 'XP earned',         ja: '獲得XP' },
  'study.done':             { en: 'Done',              ja: '完了' },
  'rating.again':           { en: 'Again',             ja: 'もう一度' },
  'rating.hard':            { en: 'Hard',              ja: '難しい' },
  'rating.good':            { en: 'Good',              ja: '良い' },
  'rating.easy':            { en: 'Easy',              ja: '簡単' },

  // ── Grammar screen ───────────────────────────────────────────────────────────
  'grammar.practice':       { en: 'Practice',          ja: '練習' },
  'grammar.studied':        { en: 'Studied',           ja: '学習済み' },
  'grammar.examples':       { en: 'Examples',          ja: '例文' },
  'grammar.mistakes':       { en: 'Common mistakes',   ja: 'よくある間違い' },
  'grammar.checkAnswer':    { en: 'Check answer',      ja: '答えを確認' },
  'grammar.correct':        { en: 'Correct!',          ja: '正解！' },
  'grammar.incorrect':      { en: 'Incorrect',         ja: '不正解' },
  'grammar.sentenceBuilder':{ en: 'Sentence Builder',  ja: '文作り' },
  'grammar.submitSentence': { en: 'Submit',            ja: '提出' },
  'grammar.tryAgain':       { en: 'Try again',         ja: 'もう一度' },

  // ── Kana screen ──────────────────────────────────────────────────────────────
  'kana.hiragana':          { en: 'Hiragana',          ja: 'ひらがな' },
  'kana.katakana':          { en: 'Katakana',          ja: 'カタカナ' },
  'kana.table':             { en: 'Table',             ja: '一覧' },
  'kana.quiz':              { en: 'Quiz',              ja: 'クイズ' },
  'kana.learned':           { en: 'Learned',           ja: '習得済み' },
  'kana.accuracy':          { en: 'Accuracy',          ja: '正解率' },
  'kana.strokeHints':       { en: 'Stroke hints',      ja: '筆順のヒント' },
  'kana.exampleWords':      { en: 'Example words',     ja: '例単語' },

  // ── Kanji screen ─────────────────────────────────────────────────────────────
  'kanji.strokes':          { en: 'Strokes',           ja: '画数' },
  'kanji.onyomi':           { en: "On'yomi",           ja: '音読み' },
  'kanji.kunyomi':          { en: "Kun'yomi",          ja: '訓読み' },
  'kanji.compounds':        { en: 'Compounds',         ja: '熟語' },
  'kanji.replayStrokes':    { en: 'Replay strokes',    ja: '筆順を再生' },
  'kanji.strokeComingSoon': { en: 'Stroke animation coming soon', ja: '筆順アニメーションは近日公開' },

  // ── Exam screen ──────────────────────────────────────────────────────────────
  'exam.selectLevel':       { en: 'Select a level',   ja: 'レベルを選択' },
  'exam.startExam':         { en: 'Start exam',        ja: 'テスト開始' },
  'exam.results':           { en: 'Results',           ja: '結果' },
  'exam.score':             { en: 'Score',             ja: 'スコア' },
  'exam.timeTaken':         { en: 'Time taken',        ja: '所要時間' },
  'exam.personalBest':      { en: 'Personal best',     ja: '自己ベスト' },
  'exam.restart':           { en: 'Restart',           ja: 'もう一度' },
  'exam.changeLevel':       { en: 'Change level',      ja: 'レベル変更' },
  'exam.correct':           { en: 'Correct',           ja: '正解' },
  'exam.incorrect':         { en: 'Incorrect',         ja: '不正解' },
  'exam.sectionVocab':      { en: 'Vocab · Reading',   ja: '文字・語彙' },
  'exam.sectionGrammar':    { en: 'Grammar',           ja: '文法' },
  'exam.sectionReading':    { en: 'Reading',           ja: '読解' },

  // ── Me / Settings screen ─────────────────────────────────────────────────────
  'me.currentGoal':         { en: 'Current goal',      ja: '現在の目標' },
  'me.studyLevel':          { en: 'Study Level',       ja: '学習レベル' },
  'me.levelSwitchNote':     { en: 'You can switch anytime. Changing level resets today\'s review progress.', ja: 'いつでも変更できます。レベルを変えると今日の復習進捗がリセットされます。' },
  'me.preferences':         { en: 'Preferences',       ja: '設定' },
  'me.dailyGoal':           { en: 'Daily goal',        ja: '1日の目標' },
  'me.notifications':       { en: 'Notifications',     ja: '通知' },
  'me.interfaceLanguage':   { en: 'Interface language', ja: '表示言語' },
  'me.resetProgress':       { en: 'Reset all progress', ja: '全進捗をリセット' },
  'me.resetConfirmTitle':   { en: 'Reset all progress?', ja: '全進捗をリセットしますか？' },
  'me.resetConfirmBody':    { en: 'This will permanently delete all your study data, XP, and streaks. This cannot be undone.', ja: 'すべての学習データ・XP・ストリークが完全に削除されます。この操作は取り消せません。' },
  'me.resetConfirm':        { en: 'Reset everything',  ja: 'すべてリセット' },
  'me.cancel':              { en: 'Cancel',            ja: 'キャンセル' },
  'me.dailyMix':            { en: 'Daily Mix',         ja: '1日の学習内容' },
  'me.focusAreas':          { en: 'Focus Areas',       ja: '重点分野' },
  'me.statsDashboard':      { en: 'Stats Dashboard',   ja: '学習統計' },

  // ── Stats dashboard ──────────────────────────────────────────────────────────
  'stats.totalReviewed':    { en: 'Total reviewed',    ja: '総復習数' },
  'stats.streak':           { en: 'Streak',            ja: 'ストリーク' },
  'stats.longestStreak':    { en: 'Longest streak',    ja: '最長ストリーク' },
  'stats.totalXp':          { en: 'Total XP',          ja: '総XP' },
  'stats.mastered':         { en: 'Mastered',          ja: '習得済み' },
  'stats.accuracy':         { en: 'Accuracy',          ja: '正解率' },
  'stats.sevenDayChart':    { en: '7-day activity',    ja: '7日間の活動' },
  'stats.perLevel':         { en: 'Per-level progress', ja: 'レベル別進捗' },
  'stats.seen':             { en: 'Seen',              ja: '学習済み' },
  'stats.coverage':         { en: 'Coverage',          ja: 'カバー率' },

  // ── Quests ───────────────────────────────────────────────────────────────────
  'quest.dailyGoalComplete':{ en: 'Daily goal complete', ja: '今日の目標達成' },
  'quest.xpReward':         { en: 'XP reward',         ja: 'XP報酬' },
  'quest.progress':         { en: 'Progress',          ja: '進捗' },

  // ── Shared / generic ─────────────────────────────────────────────────────────
  'common.words':           { en: 'Words',             ja: '単語' },
  'common.kanji':           { en: 'Kanji',             ja: '漢字' },
  'common.daily':           { en: 'Daily',             ja: '毎日' },
  'common.level':           { en: 'Level',             ja: 'レベル' },
  'common.today':           { en: 'Today',             ja: '今日' },
  'common.cards':           { en: 'Cards',             ja: 'カード' },
  'common.days':            { en: 'days',              ja: '日' },
  'common.minutes':         { en: 'min',               ja: '分' },
  'common.vocabulary':      { en: 'Vocabulary',        ja: '語彙' },
  'common.reading':         { en: 'Reading',           ja: '読解' },
  'common.grammar':         { en: 'Grammar',           ja: '文法' },
  'common.meaning':         { en: 'Meaning',           ja: '意味' },
  'common.example':         { en: 'Example',           ja: '例文' },
  'common.back':            { en: 'Back',              ja: '戻る' },
  'common.close':           { en: 'Close',             ja: '閉じる' },
  'common.confirm':         { en: 'Confirm',           ja: '確認' },
  'common.save':            { en: 'Save',              ja: '保存' },
  'common.on':              { en: 'On',                ja: 'オン' },
  'common.off':             { en: 'Off',               ja: 'オフ' },
  'common.english':         { en: 'English',           ja: '英語' },
  'common.japanese':        { en: 'Japanese',          ja: '日本語' },
  'common.new':             { en: 'New',               ja: '新規' },
  'common.review':          { en: 'Review',            ja: '復習' },
};

// ─── Translation helper ───────────────────────────────────────────────────────

/**
 * Returns the UI label for the given key in the requested language.
 *
 * @param {string} key      - A dot-separated label key, e.g. 'nav.home'
 * @param {string} language - Language code: 'en' (default) or 'ja'
 * @returns {string}        - Translated label, or the key itself if not found
 *
 * @example
 * t('nav.home', 'en')  // → 'Home'
 * t('nav.home', 'ja')  // → 'ホーム'
 * t('rating.good')     // → 'Good'  (defaults to 'en')
 */
export function t(key, language = 'en') {
  const entry = LABELS[key];
  if (!entry) {
    // Return the key as a fallback so missing translations are visible in the UI
    return key;
  }
  // Fall back to English if the requested language is not available
  return entry[language] ?? entry['en'] ?? key;
}

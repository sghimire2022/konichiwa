/**
 * SEO Configuration for Konichiwa
 *
 * Centralized SEO data for all pages. Each page entry contains:
 * - title: Page title segment (null for home, which uses homeTitleFull)
 * - description: Meta description (50–160 characters)
 * - keywords: Array of 3–10 keywords, always including "Japanese" and "learning"
 */

/** @type {Record<string, { title: string|null, description: string, keywords: string[] }>} */
export const PAGE_SEO = {
  home: {
    title: null,
    description:
      'Free Japanese language learning app with Kana, Kanji, Grammar, and JLPT exam preparation',
    keywords: ['Japanese', 'learning', 'free', 'JLPT', 'study', 'Konichiwa'],
  },
  blog: {
    title: 'Blog',
    description:
      'Articles and tips for learning Japanese, with bilingual content in English and Nepali',
    keywords: ['Japanese', 'learning', 'blog', 'articles', 'tips', 'bilingual'],
  },
  exam: {
    title: 'Exam',
    description:
      'Practice JLPT exam questions and test your Japanese language proficiency',
    keywords: ['Japanese', 'learning', 'JLPT', 'exam', 'practice', 'proficiency'],
  },
  grammar: {
    title: 'Grammar',
    description:
      'Learn Japanese grammar points with interactive exercises and examples',
    keywords: ['Japanese', 'learning', 'grammar', 'exercises', 'examples'],
  },
  kana: {
    title: 'Kana',
    description:
      'Study Hiragana and Katakana with quizzes and the Gojuuon table',
    keywords: ['Japanese', 'learning', 'kana', 'hiragana', 'katakana'],
  },
  kanji: {
    title: 'Kanji',
    description:
      'Browse and study Kanji characters organized by JLPT level',
    keywords: ['Japanese', 'learning', 'kanji', 'JLPT', 'characters'],
  },
  study: {
    title: 'Study',
    description:
      'Review vocabulary and Kanji using spaced repetition study sessions',
    keywords: ['Japanese', 'learning', 'study', 'SRS', 'vocabulary', 'review'],
  },
  me: {
    title: 'Me',
    description:
      'View your learning statistics, streaks, and study progress',
    keywords: ['Japanese', 'learning', 'statistics', 'progress', 'streaks'],
  },
};

export const SEO_DEFAULTS = {
  siteName: 'Konichiwa',
  titleSuffix: ' | Konichiwa — Free Japanese Study',
  homeTitleFull: 'Konichiwa — Free Japanese Study',
  blogTitleSuffix: ' | Konichiwa Blog',
  defaultImage: '/og-image.png',
  imageWidth: 1200,
  imageHeight: 630,
  fallbackKeywords: ['Japanese', 'learning', 'Konichiwa'],
};

export const BASE_URL = import.meta.env.VITE_BASE_URL || '';

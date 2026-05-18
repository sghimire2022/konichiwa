/**
 * Blog utility helpers for the dynamic blog page.
 */

/**
 * Returns localized text from a bilingual field with fallback logic.
 * If the selected language is available, returns it directly.
 * Otherwise falls back to the other language with a fallback indicator.
 *
 * @param {{ ne?: string, en?: string }} bilingualField - Object with `ne` and/or `en` properties
 * @param {'en' | 'ne'} lang - The desired language
 * @returns {{ text: string, fallback: boolean, shownLang: string | null }}
 */
export function getLocalizedText(bilingualField, lang) {
  if (bilingualField[lang]) {
    return { text: bilingualField[lang], fallback: false, shownLang: lang };
  }
  const fallbackLang = lang === 'en' ? 'ne' : 'en';
  if (bilingualField[fallbackLang]) {
    return { text: bilingualField[fallbackLang], fallback: true, shownLang: fallbackLang };
  }
  return { text: '', fallback: true, shownLang: null };
}

/**
 * Truncates a summary string to 120 characters with an ellipsis if longer.
 * Returns the original string unchanged if 120 characters or fewer.
 *
 * @param {string} text - The summary text to truncate
 * @returns {string} The truncated (or original) text
 */
export function truncateSummary(text) {
  if (text.length <= 120) {
    return text;
  }
  return text.slice(0, 120) + '\u2026';
}

/**
 * Sorts an array of blog posts by `publishedDate` in descending order (newest first).
 * Does not mutate the original array.
 *
 * @param {Array<{ publishedDate: string }>} posts - Array of blog post objects
 * @returns {Array<{ publishedDate: string }>} A new sorted array
 */
export function sortPostsByDate(posts) {
  return [...posts].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate));
}

/**
 * Splits body text into paragraphs by newline characters and filters out empty strings.
 *
 * @param {string} text - The body text with paragraphs separated by `\n`
 * @returns {string[]} Array of non-empty paragraph strings
 */
export function splitParagraphs(text) {
  return text.split('\n').filter(Boolean);
}

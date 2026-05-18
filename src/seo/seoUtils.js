import { PAGE_SEO, SEO_DEFAULTS, BASE_URL } from './seoConfig.js';

/**
 * Truncate text to maxLen characters, appending "…" if truncated.
 * @param {string} text - The text to truncate
 * @param {number} maxLen - Maximum allowed length
 * @returns {string} The original text or truncated text with "…"
 */
export function truncateText(text, maxLen) {
  if (!text) return '';
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen) + '…';
}

/**
 * Build canonical URL from base path and slug, ensuring no double slashes.
 * @param {string} basePath - The base URL (e.g., "https://example.com")
 * @param {string} slug - The path segment (e.g., "blog" or "blog/my-post")
 * @returns {string} The canonical URL
 */
export function buildCanonicalUrl(basePath, slug) {
  const base = basePath || '';
  const normalizedSlug = slug.startsWith('/') ? slug.slice(1) : slug;
  const url = base.endsWith('/')
    ? base + normalizedSlug
    : base + '/' + normalizedSlug;
  // Remove any double slashes in the path portion (after protocol)
  return url.replace(/([^:]\/)\/+/g, '$1');
}

/**
 * Build page title based on page type and optional blog post.
 * @param {string} page - Page identifier
 * @param {object} [blogPost] - Blog post object with title[lang]
 * @param {string} [blogLang] - Blog language ('en'|'ne')
 * @returns {string} Formatted page title
 */
export function buildPageTitle(page, blogPost, blogLang) {
  if (page === 'home') {
    return SEO_DEFAULTS.homeTitleFull;
  }

  if (blogPost && page === 'blog') {
    const lang = blogLang || 'en';
    const postTitle = truncateText(blogPost.title[lang] || '', 60);
    const full = postTitle + SEO_DEFAULTS.blogTitleSuffix;
    // Ensure total does not exceed 80 chars
    if (full.length > 80) {
      const maxTitleLen = 80 - SEO_DEFAULTS.blogTitleSuffix.length;
      return truncateText(blogPost.title[lang] || '', maxTitleLen) + SEO_DEFAULTS.blogTitleSuffix;
    }
    return full;
  }

  const pageConfig = PAGE_SEO[page];
  if (pageConfig && pageConfig.title) {
    return pageConfig.title + SEO_DEFAULTS.titleSuffix;
  }

  return SEO_DEFAULTS.homeTitleFull;
}

/**
 * Build meta description for the current page context.
 * @param {string} page - Page identifier
 * @param {object} [blogPost] - Blog post object with summary.en
 * @returns {string} Meta description string
 */
export function buildMetaDescription(page, blogPost) {
  if (blogPost && page === 'blog') {
    const summary = blogPost.summary?.en;
    if (summary) {
      return truncateText(summary, 120);
    }
    // Fall back to default blog description
    return PAGE_SEO.blog.description;
  }

  const pageConfig = PAGE_SEO[page];
  return pageConfig ? pageConfig.description : PAGE_SEO.home.description;
}

/**
 * Build Open Graph tag set for the current page context.
 * @param {string} page - Page identifier
 * @param {object} [blogPost] - Blog post object
 * @param {string} [blogLang] - Blog language
 * @returns {object} OG tag key-value pairs
 */
export function buildOGTags(page, blogPost, blogLang) {
  const baseUrl = BASE_URL || (typeof window !== 'undefined' ? window.location.origin : '');

  if (blogPost && page === 'blog') {
    return {
      title: blogPost.title?.en || '',
      description: truncateText(blogPost.summary?.en || '', 200),
      type: 'article',
      url: baseUrl + '/blog/' + blogPost.id,
      site_name: SEO_DEFAULTS.siteName,
      image: SEO_DEFAULTS.defaultImage,
      imageWidth: '1200',
      imageHeight: '630',
      publishedTime: blogPost.publishedDate || '',
    };
  }

  const pageUrl = page === 'home' ? baseUrl + '/' : baseUrl + '/' + page;

  return {
    title: buildPageTitle(page, null, null),
    description: buildMetaDescription(page, null),
    type: 'website',
    url: pageUrl,
    site_name: SEO_DEFAULTS.siteName,
    image: SEO_DEFAULTS.defaultImage,
    imageWidth: '1200',
    imageHeight: '630',
  };
}

/**
 * Build JSON-LD structured data for a blog post (Article type).
 * @param {object} post - Blog post object
 * @param {string} lang - Language key ('en'|'ne')
 * @returns {object} JSON-LD Article object
 */
export function buildBlogPostJsonLd(post, lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: truncateText(post.title[lang] || '', 110),
    author: {
      '@type': 'Person',
      name: post.author,
    },
    datePublished: post.publishedDate,
    description: truncateText(post.summary[lang] || '', 200),
  };
}

/**
 * Build JSON-LD structured data for blog list (ItemList type).
 * @param {Array} posts - Array of blog post objects
 * @param {string} lang - Language key ('en'|'ne')
 * @returns {object} JSON-LD ItemList object
 */
export function buildBlogListJsonLd(posts, lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: posts.map((post, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: post.title[lang] || '',
    })),
  };
}

/**
 * Build JSON-LD structured data for the WebApplication.
 * @returns {object} JSON-LD WebApplication object
 */
export function buildAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Konichiwa',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'All',
    description: PAGE_SEO.home.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

/**
 * Validate that a blog post has all required fields for structured data.
 * @param {object} post - Blog post object to validate
 * @param {string} [lang='en'] - Language to check for title and summary
 * @returns {boolean} True if all required fields are present and non-empty
 */
export function isBlogPostComplete(post, lang = 'en') {
  if (!post) return false;

  // Check title exists with non-empty value in the specified language
  if (!post.title || !post.title[lang] || post.title[lang].trim() === '') {
    return false;
  }

  // Check author is a non-empty string
  if (!post.author || typeof post.author !== 'string' || post.author.trim() === '') {
    return false;
  }

  // Check publishedDate is a non-empty string
  if (!post.publishedDate || typeof post.publishedDate !== 'string' || post.publishedDate.trim() === '') {
    return false;
  }

  // Check summary exists with non-empty value in the specified language
  if (!post.summary || !post.summary[lang] || post.summary[lang].trim() === '') {
    return false;
  }

  return true;
}

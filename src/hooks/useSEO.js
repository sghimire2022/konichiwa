import { useEffect } from 'react';
import { PAGE_SEO, SEO_DEFAULTS, BASE_URL } from '@/seo/seoConfig.js';
import {
  buildPageTitle,
  buildMetaDescription,
  buildOGTags,
  buildCanonicalUrl,
  buildBlogPostJsonLd,
  buildBlogListJsonLd,
  buildAppJsonLd,
  isBlogPostComplete,
} from '@/seo/seoUtils.js';

const SEO_ATTR = 'data-seo-managed';

/**
 * Get or create a DOM element in document.head by tag and selector.
 * Marks it with data-seo-managed for cleanup.
 * @param {string} tag - Element tag name (meta, link, script)
 * @param {string} selector - CSS selector to find existing element
 * @returns {HTMLElement}
 */
function getOrCreateElement(tag, selector) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(tag);
    el.setAttribute(SEO_ATTR, 'true');
    document.head.appendChild(el);
  } else {
    el.setAttribute(SEO_ATTR, 'true');
  }
  return el;
}

/**
 * Remove all SEO-managed elements from document.head.
 */
function cleanupSEOElements() {
  const elements = document.head.querySelectorAll(`[${SEO_ATTR}]`);
  elements.forEach((el) => el.remove());
}

/**
 * Custom hook for managing SEO meta tags, Open Graph tags,
 * canonical links, and JSON-LD structured data.
 *
 * @param {string} page - Current page identifier (home, blog, exam, grammar, kana, kanji, study, me)
 * @param {object} [options]
 * @param {object} [options.blogPost] - Active blog post object (when viewing detail)
 * @param {string} [options.blogLang] - Active blog language ('en'|'ne')
 * @param {Array}  [options.blogPosts] - All blog posts (for ItemList structured data)
 */
export function useSEO(page, options = {}) {
  const { blogPost, blogLang, blogPosts } = options;

  useEffect(() => {
    const baseUrl = BASE_URL || window.location.origin;

    // 1. Set document title
    document.title = buildPageTitle(page, blogPost, blogLang);

    // 2. Set meta description
    const descEl = getOrCreateElement('meta', 'meta[name="description"]');
    descEl.setAttribute('name', 'description');
    descEl.setAttribute('content', buildMetaDescription(page, blogPost));

    // 3. Set meta keywords
    const keywordsEl = getOrCreateElement('meta', 'meta[name="keywords"]');
    keywordsEl.setAttribute('name', 'keywords');

    if (blogPost && page === 'blog' && blogPost.tags && blogPost.tags.length > 0) {
      keywordsEl.setAttribute('content', blogPost.tags.join(', '));
    } else {
      const pageConfig = PAGE_SEO[page];
      const keywords = pageConfig && pageConfig.keywords
        ? pageConfig.keywords
        : SEO_DEFAULTS.fallbackKeywords;
      keywordsEl.setAttribute('content', keywords.join(', '));
    }

    // 4. Set Open Graph tags
    const ogData = buildOGTags(page, blogPost, blogLang);

    const ogTitleEl = getOrCreateElement('meta', 'meta[property="og:title"]');
    ogTitleEl.setAttribute('property', 'og:title');
    ogTitleEl.setAttribute('content', ogData.title);

    const ogDescEl = getOrCreateElement('meta', 'meta[property="og:description"]');
    ogDescEl.setAttribute('property', 'og:description');
    ogDescEl.setAttribute('content', ogData.description);

    const ogTypeEl = getOrCreateElement('meta', 'meta[property="og:type"]');
    ogTypeEl.setAttribute('property', 'og:type');
    ogTypeEl.setAttribute('content', ogData.type);

    const ogUrlEl = getOrCreateElement('meta', 'meta[property="og:url"]');
    ogUrlEl.setAttribute('property', 'og:url');
    ogUrlEl.setAttribute('content', ogData.url);

    const ogSiteNameEl = getOrCreateElement('meta', 'meta[property="og:site_name"]');
    ogSiteNameEl.setAttribute('property', 'og:site_name');
    ogSiteNameEl.setAttribute('content', ogData.site_name);

    const ogImageEl = getOrCreateElement('meta', 'meta[property="og:image"]');
    ogImageEl.setAttribute('property', 'og:image');
    ogImageEl.setAttribute('content', ogData.image);

    const ogImageWidthEl = getOrCreateElement('meta', 'meta[property="og:image:width"]');
    ogImageWidthEl.setAttribute('property', 'og:image:width');
    ogImageWidthEl.setAttribute('content', ogData.imageWidth);

    const ogImageHeightEl = getOrCreateElement('meta', 'meta[property="og:image:height"]');
    ogImageHeightEl.setAttribute('property', 'og:image:height');
    ogImageHeightEl.setAttribute('content', ogData.imageHeight);

    // OG article:published_time (only for blog posts)
    if (ogData.publishedTime) {
      const ogPubTimeEl = getOrCreateElement('meta', 'meta[property="og:article:published_time"]');
      ogPubTimeEl.setAttribute('property', 'og:article:published_time');
      ogPubTimeEl.setAttribute('content', ogData.publishedTime);
    }

    // 5. Set canonical link
    const canonicalEl = getOrCreateElement('link', 'link[rel="canonical"]');
    canonicalEl.setAttribute('rel', 'canonical');

    if (blogPost && page === 'blog') {
      canonicalEl.setAttribute('href', buildCanonicalUrl(baseUrl, '/blog/' + blogPost.id));
    } else if (page === 'home') {
      canonicalEl.setAttribute('href', buildCanonicalUrl(baseUrl, '/'));
    } else {
      canonicalEl.setAttribute('href', buildCanonicalUrl(baseUrl, '/' + page));
    }

    // 6. Inject JSON-LD structured data
    // Remove any existing SEO-managed JSON-LD scripts first
    const existingScripts = document.head.querySelectorAll(
      `script[type="application/ld+json"][${SEO_ATTR}]`
    );
    existingScripts.forEach((s) => s.remove());

    if (page === 'home') {
      const appJsonLd = buildAppJsonLd();
      const scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute(SEO_ATTR, 'true');
      scriptEl.textContent = JSON.stringify(appJsonLd);
      document.head.appendChild(scriptEl);
    }

    if (page === 'blog' && blogPost && isBlogPostComplete(blogPost, blogLang || 'en')) {
      const postJsonLd = buildBlogPostJsonLd(blogPost, blogLang || 'en');
      const scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute(SEO_ATTR, 'true');
      scriptEl.textContent = JSON.stringify(postJsonLd);
      document.head.appendChild(scriptEl);
    }

    if (page === 'blog' && !blogPost && blogPosts && blogPosts.length > 0) {
      const listJsonLd = buildBlogListJsonLd(blogPosts, blogLang || 'en');
      const scriptEl = document.createElement('script');
      scriptEl.setAttribute('type', 'application/ld+json');
      scriptEl.setAttribute(SEO_ATTR, 'true');
      scriptEl.textContent = JSON.stringify(listJsonLd);
      document.head.appendChild(scriptEl);
    }

    // Cleanup: remove all SEO-managed elements on unmount or dependency change
    return () => {
      cleanupSEOElements();
    };
  }, [page, blogPost, blogLang, blogPosts]);
}

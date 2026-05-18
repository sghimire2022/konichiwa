import { describe, it, expect } from 'vitest';
import {
  truncateText,
  buildCanonicalUrl,
  buildPageTitle,
  buildMetaDescription,
  buildOGTags,
  buildBlogPostJsonLd,
  buildBlogListJsonLd,
  buildAppJsonLd,
  isBlogPostComplete,
} from './seoUtils.js';

describe('truncateText', () => {
  it('returns text unchanged if within maxLen', () => {
    expect(truncateText('hello', 10)).toBe('hello');
  });

  it('truncates and appends "…" if text exceeds maxLen', () => {
    expect(truncateText('hello world', 5)).toBe('hello…');
  });

  it('returns empty string for falsy input', () => {
    expect(truncateText('', 10)).toBe('');
    expect(truncateText(null, 10)).toBe('');
    expect(truncateText(undefined, 10)).toBe('');
  });

  it('returns text unchanged if exactly at maxLen', () => {
    expect(truncateText('12345', 5)).toBe('12345');
  });
});

describe('buildCanonicalUrl', () => {
  it('combines base and slug with single slash', () => {
    expect(buildCanonicalUrl('https://example.com', 'blog')).toBe('https://example.com/blog');
  });

  it('handles base with trailing slash', () => {
    expect(buildCanonicalUrl('https://example.com/', 'blog')).toBe('https://example.com/blog');
  });

  it('handles slug with leading slash', () => {
    expect(buildCanonicalUrl('https://example.com', '/blog')).toBe('https://example.com/blog');
  });

  it('handles both trailing and leading slashes without doubling', () => {
    expect(buildCanonicalUrl('https://example.com/', '/blog')).toBe('https://example.com/blog');
  });

  it('handles empty basePath', () => {
    expect(buildCanonicalUrl('', 'blog')).toBe('/blog');
  });

  it('handles nested slug paths', () => {
    expect(buildCanonicalUrl('https://example.com', 'blog/my-post')).toBe('https://example.com/blog/my-post');
  });
});

describe('buildPageTitle', () => {
  it('returns full home title for home page', () => {
    expect(buildPageTitle('home')).toBe('Konichiwa — Free Japanese Study');
  });

  it('returns formatted title for static pages', () => {
    expect(buildPageTitle('blog')).toBe('Blog | Konichiwa — Free Japanese Study');
    expect(buildPageTitle('exam')).toBe('Exam | Konichiwa — Free Japanese Study');
  });

  it('returns blog post title with blog suffix', () => {
    const post = { title: { en: 'My Post' } };
    expect(buildPageTitle('blog', post, 'en')).toBe('My Post | Konichiwa Blog');
  });

  it('truncates long blog post titles to 60 chars', () => {
    const longTitle = 'A'.repeat(70);
    const post = { title: { en: longTitle } };
    const result = buildPageTitle('blog', post, 'en');
    expect(result).toContain('…');
    expect(result.length).toBeLessThanOrEqual(80);
  });

  it('uses blogLang parameter for blog post title', () => {
    const post = { title: { en: 'English Title', ne: 'Nepali Title' } };
    expect(buildPageTitle('blog', post, 'ne')).toBe('Nepali Title | Konichiwa Blog');
  });

  it('defaults to en when blogLang is not provided', () => {
    const post = { title: { en: 'English Title' } };
    expect(buildPageTitle('blog', post)).toBe('English Title | Konichiwa Blog');
  });
});

describe('buildMetaDescription', () => {
  it('returns page description for static pages', () => {
    expect(buildMetaDescription('home')).toBe(
      'Free Japanese language learning app with Kana, Kanji, Grammar, and JLPT exam preparation'
    );
  });

  it('returns blog post summary for blog detail', () => {
    const post = { summary: { en: 'A short summary about learning Japanese.' } };
    expect(buildMetaDescription('blog', post)).toBe('A short summary about learning Japanese.');
  });

  it('truncates long blog summaries to 120 chars with ellipsis', () => {
    const longSummary = 'A'.repeat(150);
    const post = { summary: { en: longSummary } };
    const result = buildMetaDescription('blog', post);
    expect(result.length).toBe(121); // 120 + "…"
    expect(result.endsWith('…')).toBe(true);
  });

  it('falls back to blog page description when summary is empty', () => {
    const post = { summary: { en: '' } };
    expect(buildMetaDescription('blog', post)).toBe(
      'Articles and tips for learning Japanese, with bilingual content in English and Nepali'
    );
  });

  it('falls back to blog page description when summary is missing', () => {
    const post = { summary: {} };
    expect(buildMetaDescription('blog', post)).toBe(
      'Articles and tips for learning Japanese, with bilingual content in English and Nepali'
    );
  });
});

describe('buildOGTags', () => {
  it('returns website type for regular pages', () => {
    const tags = buildOGTags('home');
    expect(tags.type).toBe('website');
    expect(tags.site_name).toBe('Konichiwa');
    expect(tags.imageWidth).toBe('1200');
    expect(tags.imageHeight).toBe('630');
  });

  it('returns article type for blog post detail', () => {
    const post = {
      id: 'my-post',
      title: { en: 'My Post Title' },
      summary: { en: 'A summary of the post' },
      publishedDate: '2025-01-15',
    };
    const tags = buildOGTags('blog', post, 'en');
    expect(tags.type).toBe('article');
    expect(tags.title).toBe('My Post Title');
    expect(tags.publishedTime).toBe('2025-01-15');
    expect(tags.url).toContain('/blog/my-post');
  });

  it('truncates blog post description to 200 chars', () => {
    const post = {
      id: 'test',
      title: { en: 'Title' },
      summary: { en: 'X'.repeat(250) },
      publishedDate: '2025-01-01',
    };
    const tags = buildOGTags('blog', post, 'en');
    expect(tags.description.length).toBeLessThanOrEqual(201); // 200 + "…"
  });
});

describe('buildBlogPostJsonLd', () => {
  it('returns Article JSON-LD with correct structure', () => {
    const post = {
      title: { en: 'Test Post' },
      author: 'John Doe',
      publishedDate: '2025-01-15',
      summary: { en: 'A test summary' },
    };
    const result = buildBlogPostJsonLd(post, 'en');
    expect(result['@context']).toBe('https://schema.org');
    expect(result['@type']).toBe('Article');
    expect(result.headline).toBe('Test Post');
    expect(result.author['@type']).toBe('Person');
    expect(result.author.name).toBe('John Doe');
    expect(result.datePublished).toBe('2025-01-15');
    expect(result.description).toBe('A test summary');
  });

  it('truncates headline to 110 chars', () => {
    const post = {
      title: { en: 'T'.repeat(150) },
      author: 'Author',
      publishedDate: '2025-01-01',
      summary: { en: 'Summary' },
    };
    const result = buildBlogPostJsonLd(post, 'en');
    expect(result.headline.length).toBe(111); // 110 + "…"
  });

  it('truncates description to 200 chars', () => {
    const post = {
      title: { en: 'Title' },
      author: 'Author',
      publishedDate: '2025-01-01',
      summary: { en: 'S'.repeat(250) },
    };
    const result = buildBlogPostJsonLd(post, 'en');
    expect(result.description.length).toBe(201); // 200 + "…"
  });
});

describe('buildBlogListJsonLd', () => {
  it('returns ItemList JSON-LD with correct structure', () => {
    const posts = [
      { title: { en: 'Post 1' } },
      { title: { en: 'Post 2' } },
    ];
    const result = buildBlogListJsonLd(posts, 'en');
    expect(result['@context']).toBe('https://schema.org');
    expect(result['@type']).toBe('ItemList');
    expect(result.itemListElement).toHaveLength(2);
    expect(result.itemListElement[0].position).toBe(1);
    expect(result.itemListElement[0].name).toBe('Post 1');
    expect(result.itemListElement[1].position).toBe(2);
  });

  it('handles empty posts array', () => {
    const result = buildBlogListJsonLd([], 'en');
    expect(result.itemListElement).toHaveLength(0);
  });
});

describe('buildAppJsonLd', () => {
  it('returns WebApplication JSON-LD with correct structure', () => {
    const result = buildAppJsonLd();
    expect(result['@context']).toBe('https://schema.org');
    expect(result['@type']).toBe('WebApplication');
    expect(result.name).toBe('Konichiwa');
    expect(result.applicationCategory).toBe('EducationalApplication');
    expect(result.operatingSystem).toBe('All');
    expect(result.offers['@type']).toBe('Offer');
    expect(result.offers.price).toBe('0');
    expect(result.offers.priceCurrency).toBe('USD');
  });

  it('uses home page description', () => {
    const result = buildAppJsonLd();
    expect(result.description).toBe(
      'Free Japanese language learning app with Kana, Kanji, Grammar, and JLPT exam preparation'
    );
  });
});

describe('isBlogPostComplete', () => {
  const validPost = {
    title: { en: 'Test Title' },
    author: 'Author Name',
    publishedDate: '2025-01-15',
    summary: { en: 'A summary of the post' },
  };

  it('returns true for a complete post', () => {
    expect(isBlogPostComplete(validPost)).toBe(true);
  });

  it('returns false for null/undefined post', () => {
    expect(isBlogPostComplete(null)).toBe(false);
    expect(isBlogPostComplete(undefined)).toBe(false);
  });

  it('returns false when title is missing for the language', () => {
    expect(isBlogPostComplete({ ...validPost, title: { ne: 'Nepali' } })).toBe(false);
  });

  it('returns false when title is empty string', () => {
    expect(isBlogPostComplete({ ...validPost, title: { en: '  ' } })).toBe(false);
  });

  it('returns false when author is missing', () => {
    expect(isBlogPostComplete({ ...validPost, author: '' })).toBe(false);
  });

  it('returns false when publishedDate is missing', () => {
    expect(isBlogPostComplete({ ...validPost, publishedDate: '' })).toBe(false);
  });

  it('returns false when summary is missing for the language', () => {
    expect(isBlogPostComplete({ ...validPost, summary: { ne: 'Nepali' } })).toBe(false);
  });

  it('checks the specified language parameter', () => {
    const nePost = {
      title: { ne: 'Nepali Title' },
      author: 'Author',
      publishedDate: '2025-01-01',
      summary: { ne: 'Nepali summary' },
    };
    expect(isBlogPostComplete(nePost, 'ne')).toBe(true);
    expect(isBlogPostComplete(nePost, 'en')).toBe(false);
  });
});

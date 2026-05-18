import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

/**
 * Vite plugin that generates sitemap.xml during build.
 * Reads BLOG_POSTS from src/data/blogs.js and generates URLs for all public pages.
 *
 * @param {{ baseUrl: string }} options
 * @returns {import('vite').Plugin}
 */
export function sitemapPlugin(options) {
  if (!options || !options.baseUrl) {
    throw new Error(
      '[vite-plugin-sitemap] The "baseUrl" option is required. Please provide a base URL (e.g., "https://example.com").'
    );
  }

  // Remove trailing slash from baseUrl
  const baseUrl = options.baseUrl.replace(/\/+$/, '');

  return {
    name: 'vite-plugin-sitemap',

    async closeBundle() {
      const staticPages = ['/', '/blog', '/grammar', '/kana', '/kanji'];

      let blogPosts = [];
      try {
        const blogsPath = resolve(process.cwd(), 'src', 'data', 'blogs.js');
        const blogsModule = await import(pathToFileURL(blogsPath).href);
        blogPosts = blogsModule.BLOG_POSTS || [];
      } catch (err) {
        console.warn(
          '[vite-plugin-sitemap] Could not import blog posts, generating sitemap with static pages only:',
          err.message
        );
        blogPosts = [];
      }

      const urls = [
        ...staticPages.map((page) => `${baseUrl}${page}`),
        ...blogPosts.map((post) => `${baseUrl}/blog/${post.id}`),
      ];

      const xml = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...urls.map((url) => `  <url><loc>${url}</loc></url>`),
        '</urlset>',
        '',
      ].join('\n');

      const outDir = resolve(process.cwd(), 'dist');
      const sitemapPath = resolve(outDir, 'sitemap.xml');

      try {
        await mkdir(outDir, { recursive: true });
      } catch {
        // directory already exists
      }

      await writeFile(sitemapPath, xml, 'utf-8');
      console.log('[vite-plugin-sitemap] Generated sitemap.xml with', urls.length, 'URLs');
    },
  };
}

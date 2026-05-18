import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { readFile, rm, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';

describe('vite-plugin-sitemap', () => {
  const originalCwd = process.cwd;

  beforeEach(() => {
    vi.resetModules();
  });

  afterEach(() => {
    process.cwd = originalCwd;
  });

  it('throws a clear error if baseUrl option is not provided', async () => {
    const { sitemapPlugin } = await import('../../vite-plugin-sitemap.js');

    expect(() => sitemapPlugin()).toThrow('"baseUrl" option is required');
    expect(() => sitemapPlugin({})).toThrow('"baseUrl" option is required');
    expect(() => sitemapPlugin({ baseUrl: '' })).toThrow('"baseUrl" option is required');
  });

  it('returns a Vite plugin object with correct name', async () => {
    const { sitemapPlugin } = await import('../../vite-plugin-sitemap.js');

    const plugin = sitemapPlugin({ baseUrl: 'https://example.com' });
    expect(plugin.name).toBe('vite-plugin-sitemap');
    expect(typeof plugin.closeBundle).toBe('function');
  });

  it('generates sitemap.xml with static pages and blog posts', async () => {
    const { sitemapPlugin } = await import('../../vite-plugin-sitemap.js');

    const plugin = sitemapPlugin({ baseUrl: 'https://example.com' });

    // Run the closeBundle hook (it reads from src/data/blogs.js relative to cwd)
    await plugin.closeBundle();

    const sitemapPath = resolve(process.cwd(), 'dist', 'sitemap.xml');
    const content = await readFile(sitemapPath, 'utf-8');

    // Check XML declaration and namespace
    expect(content).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(content).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');

    // Check static pages are included
    expect(content).toContain('<url><loc>https://example.com/</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/blog</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/grammar</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/kana</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/kanji</loc></url>');

    // Check blog posts are included
    expect(content).toContain('<url><loc>https://example.com/blog/jlpt-n5-preparation-guide</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/blog/nepali-japanese-sentence-structure</loc></url>');
    expect(content).toContain('<url><loc>https://example.com/blog/japanese-culture-tips-for-nepali-students</loc></url>');

    // Check excluded pages are NOT included as standalone paths
    expect(content).not.toMatch(/<loc>[^<]*\/study<\/loc>/);
    expect(content).not.toMatch(/<loc>[^<]*\/exam<\/loc>/);
    expect(content).not.toMatch(/<loc>[^<]*\/me<\/loc>/);
  });

  it('strips trailing slash from baseUrl', async () => {
    const { sitemapPlugin } = await import('../../vite-plugin-sitemap.js');

    const plugin = sitemapPlugin({ baseUrl: 'https://example.com/' });
    await plugin.closeBundle();

    const sitemapPath = resolve(process.cwd(), 'dist', 'sitemap.xml');
    const content = await readFile(sitemapPath, 'utf-8');

    // Should not have double slashes
    expect(content).toContain('<url><loc>https://example.com/</loc></url>');
    expect(content).not.toContain('https://example.com//');
  });
});

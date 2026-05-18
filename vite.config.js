import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { sitemapPlugin } from './vite-plugin-sitemap.js';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    sitemapPlugin({ baseUrl: process.env.VITE_BASE_URL || 'https://konichiwa.app' }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
  },
});

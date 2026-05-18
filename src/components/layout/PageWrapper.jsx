import { useSEO } from '@/hooks/useSEO.js';

/**
 * Wraps page content in a <main> landmark and invokes useSEO.
 * Each page is expected to render its own <h1> heading within children.
 *
 * @param {{ page: string, children: React.ReactNode, blogPost?: object, blogLang?: string, blogPosts?: Array }} props
 */
export function PageWrapper({ page, children, blogPost, blogLang, blogPosts }) {
  useSEO(page, { blogPost, blogLang, blogPosts });

  return (
    <main>
      {children}
    </main>
  );
}

export default PageWrapper;

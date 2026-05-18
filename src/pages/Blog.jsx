import { useState } from 'react';
import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import {
  getLocalizedText,
  truncateSummary,
  splitParagraphs,
} from '@/utils/blogUtils';

// ─── Language Toggle ───────────────────────────────────────────
function LanguageToggle({ lang, onChange }) {
  return (
    <div className="flex gap-2 px-[var(--pad-x)] pb-[var(--gap)]">
      <button
        onClick={() => onChange('en')}
        className={`${CX.pill} ${lang === 'en' ? 'bg-accent/[0.15] border-accent text-accent' : ''}`}
      >
        English
      </button>
      <button
        onClick={() => onChange('ne')}
        className={`${CX.pill} ${lang === 'ne' ? 'bg-accent/[0.15] border-accent text-accent' : ''}`}
      >
        नेपाली
      </button>
    </div>
  );
}

// ─── Blog Card ─────────────────────────────────────────────────
function BlogCard({ post, lang, onClick }) {
  const { text: title } = getLocalizedText(post.title, lang);
  const { text: summary } = getLocalizedText(post.summary, lang);

  return (
    <button
      onClick={onClick}
      className={`${CX.card} w-full text-left cursor-pointer transition active:scale-[0.99] mb-2.5`}
    >
      <h3 className="m-0 text-[16px] font-semibold leading-tight text-chalk">
        {title}
      </h3>
      <p className="mt-1.5 text-[13px] text-chalk-mute leading-snug m-0">
        {truncateSummary(summary)}
      </p>
      <div className="mt-2 flex items-center gap-2 text-[11px] text-chalk-dim">
        <span>{post.author}</span>
        <span>·</span>
        <span>{post.publishedDate}</span>
      </div>
    </button>
  );
}

// ─── Blog List View ────────────────────────────────────────────
function BlogListView({ posts, lang, onSelect }) {
  if (posts.length === 0) {
    return (
      <div className="px-[var(--pad-x)] py-8 text-center text-chalk-mute text-[14px]">
        No blog posts available yet.
      </div>
    );
  }

  return (
    <div className="px-[var(--pad-x)]">
      {posts.map((post) => (
        <BlogCard
          key={post.id}
          post={post}
          lang={lang}
          onClick={() => onSelect(post)}
        />
      ))}
    </div>
  );
}

// ─── Blog Detail View ──────────────────────────────────────────
function BlogDetailView({ post, lang, onBack }) {
  const { text: title, fallback: titleFallback, shownLang: titleLang } = getLocalizedText(post.title, lang);
  const { text: body, fallback: bodyFallback, shownLang: bodyLang } = getLocalizedText(post.body, lang);

  const paragraphs = splitParagraphs(body);
  const showFallbackIndicator = titleFallback || bodyFallback;
  const fallbackLangLabel = (titleLang || bodyLang) === 'en' ? 'English' : 'नेपाली';

  return (
    <div className="px-[var(--pad-x)]">
      {/* Back button */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 text-accent text-[13px] font-semibold mb-3 cursor-pointer"
      >
        <Icon name="arrowL" size={18} />
        <span>Back</span>
      </button>

      {/* Fallback indicator */}
      {showFallbackIndicator && (
        <div className="mb-3 text-[12px] text-chalk-mute bg-surface-2 border-[0.5px] border-border-1 rounded-lg px-3 py-2">
          Showing in {fallbackLangLabel}
        </div>
      )}

      {/* Blog post article */}
      <article>
        {/* Title */}
        <h2 className="m-0 text-[22px] font-display font-semibold leading-tight text-chalk">
          {title}
        </h2>

        {/* Meta */}
        <div className="mt-2 flex items-center gap-2 text-[12px] text-chalk-dim">
          <span>{post.author}</span>
          <span>·</span>
          <span>{post.publishedDate}</span>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <span key={tag} className={CX.tag}>
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Body paragraphs */}
        <div className="mt-4 space-y-3">
          {paragraphs.map((paragraph, idx) => (
            <p key={idx} className="m-0 text-[14px] leading-relaxed text-chalk">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </div>
  );
}

// ─── Blog Page ─────────────────────────────────────────────────
export default function Blog({ selectedPost, setSelectedPost, blogLang, setBlogLang, sortedPosts }) {
  const [scrollY, setScrollY] = useState(0);

  const openPost = (post) => {
    setScrollY(window.scrollY);
    setSelectedPost(post);
  };

  const goBack = () => {
    setSelectedPost(null);
    requestAnimationFrame(() => {
      window.scrollTo(0, scrollY);
    });
  };

  return (
    <div className="animate-fade-up">
      <ScreenHeader title="Blog" />
      <LanguageToggle lang={blogLang} onChange={setBlogLang} />
      {selectedPost ? (
        <BlogDetailView post={selectedPost} lang={blogLang} onBack={goBack} />
      ) : (
        <BlogListView posts={sortedPosts} lang={blogLang} onSelect={openPost} />
      )}
    </div>
  );
}

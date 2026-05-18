import { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { StudyProvider } from '@/context/StudyContext';
import { QuestProvider } from '@/context/QuestContext';
import { BottomNav } from '@/components/ui/Shared';
import StorageWarningBanner from '@/components/ui/StorageWarningBanner';
import PageWrapper from '@/components/layout/PageWrapper';
import Home    from '@/pages/Home';
import Study   from '@/pages/Study';
import Kanji   from '@/pages/Kanji';
import Grammar from '@/pages/Grammar';
import Kana    from '@/pages/Kana';
import Exam    from '@/pages/Exam';
import Me      from '@/pages/Me';
import Blog    from '@/pages/Blog';
import { BLOG_POSTS } from '@/data/blogs';
import { sortPostsByDate } from '@/utils/blogUtils';

export default function App() {
  const {
    tab,
    setTab,
    level,
    setLevel,
    language,
    storageAvailable,
    dailyReviewGoal,
    dailyReviewedCards,
    incrementDailyReviewedCards,
  } = useApp();

  // Blog state lifted here so PageWrapper can receive SEO-relevant props
  const [selectedBlogPost, setSelectedBlogPost] = useState(null);
  const [blogLang, setBlogLang] = useState('en');
  const sortedBlogPosts = useMemo(() => sortPostsByDate(BLOG_POSTS), []);

  const screen = (() => {
    switch (tab) {
      case 'home':  return (
        <PageWrapper page="home">
          <Home
            onStartStudy={() => setTab('study')}
            onTab={setTab}
            level={level}
            setLevel={setLevel}
            language={language}
            dailyReviewGoal={dailyReviewGoal}
            dailyReviewedCards={dailyReviewedCards}
          />
        </PageWrapper>
      );
      case 'study': return (
        level
          ? (
            <PageWrapper page="study">
              <Study
                onExit={() => setTab('home')}
                level={level}
                language={language}
                dailyReviewGoal={dailyReviewGoal}
                dailyReviewedCards={dailyReviewedCards}
                onReviewCard={incrementDailyReviewedCards}
              />
            </PageWrapper>
          )
          : (
            <PageWrapper page="home">
              <Home
                onStartStudy={() => setTab('study')}
                onTab={setTab}
                level={level}
                setLevel={setLevel}
                language={language}
                dailyReviewGoal={dailyReviewGoal}
                dailyReviewedCards={dailyReviewedCards}
              />
            </PageWrapper>
          )
      );
      case 'kanji': return (
        <PageWrapper page="kanji">
          <Kanji level={level} language={language}/>
        </PageWrapper>
      );
      case 'grammar': return (
        <PageWrapper page="grammar">
          <Grammar level={level} language={language}/>
        </PageWrapper>
      );
      case 'kana': return (
        <PageWrapper page="kana">
          <Kana level={level} language={language}/>
        </PageWrapper>
      );
      case 'exam':  return (
        <PageWrapper page="exam">
          <Exam language={language}/>
        </PageWrapper>
      );
      case 'blog':  return (
        <PageWrapper page="blog" blogPost={selectedBlogPost} blogLang={blogLang} blogPosts={sortedBlogPosts}>
          <Blog
            selectedPost={selectedBlogPost}
            setSelectedPost={setSelectedBlogPost}
            blogLang={blogLang}
            setBlogLang={setBlogLang}
            sortedPosts={sortedBlogPosts}
          />
        </PageWrapper>
      );
      case 'me':    return (
        <PageWrapper page="me">
          <Me level={level} setLevel={setLevel} language={language}/>
        </PageWrapper>
      );
      default:      return null;
    }
  })();

  const motifKana   = { home: '今', study: '学', kanji: '書', grammar: '文', kana: 'あ', exam: '試', blog: '記', me: '私' }[tab];

  return (
    <StudyProvider>
      <QuestProvider>
        <div
          className="fixed inset-0 overflow-hidden flex flex-col text-chalk density-regular motif-intensity-light"
          style={{
            background:
              'radial-gradient(120% 64% at 50% -12%, rgba(79, 70, 229, 0.18), transparent 62%),' +
              'linear-gradient(180deg, #111827 0%, #070A12 100%)',
          }}>
          <div className="motif-grid absolute inset-0 pointer-events-none"/>
          <div className="motif-kana absolute -top-10 -right-10 pointer-events-none select-none leading-none">
            {motifKana}
          </div>

          {!storageAvailable && <StorageWarningBanner />}

          <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative z-10"
               style={{ paddingBottom: 120 }}>
            <div className="w-full max-w-[460px] mx-auto relative"
                 style={{ paddingTop: 'max(env(safe-area-inset-top), 16px)' }}>
              {screen}
            </div>
          </div>

          <BottomNav tab={tab} onTab={setTab}/>
        </div>
      </QuestProvider>
    </StudyProvider>
  );
}

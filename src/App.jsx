import { useApp } from '@/context/AppContext';
import { BottomNav } from '@/components/ui/Shared';
import Home  from '@/pages/Home';
import Study from '@/pages/Study';
import Kanji from '@/pages/Kanji';
import Exam  from '@/pages/Exam';
import Me    from '@/pages/Me';

export default function App() {
  const {
    tab,
    setTab,
    level,
    setLevel,
    dailyReviewGoal,
    dailyReviewedCards,
    incrementDailyReviewedCards,
  } = useApp();

  const screen = (() => {
    switch (tab) {
      case 'home':  return (
        <Home
          onStartStudy={() => setTab('study')}
          onTab={setTab}
          level={level}
          setLevel={setLevel}
          dailyReviewGoal={dailyReviewGoal}
          dailyReviewedCards={dailyReviewedCards}
        />
      );
      case 'study': return (
        level
          ? (
            <Study
              onExit={() => setTab('home')}
              level={level}
              dailyReviewGoal={dailyReviewGoal}
              dailyReviewedCards={dailyReviewedCards}
              onReviewCard={incrementDailyReviewedCards}
            />
          )
          : (
            <Home
              onStartStudy={() => setTab('study')}
              onTab={setTab}
              level={level}
              setLevel={setLevel}
              dailyReviewGoal={dailyReviewGoal}
              dailyReviewedCards={dailyReviewedCards}
            />
          )
      );
      case 'kanji': return <Kanji level={level}/>;
      case 'exam':  return <Exam/>;
      case 'me':    return <Me level={level} setLevel={setLevel}/>;
      default:      return null;
    }
  })();

  const motifKana   = { home: '今', study: '学', kanji: '書', exam: '試', me: '私' }[tab];

  return (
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

        <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative z-10"
             style={{ paddingBottom: 120 }}>
          <div className="w-full max-w-[460px] mx-auto relative"
               style={{ paddingTop: 'max(env(safe-area-inset-top), 16px)' }}>
            {screen}
          </div>
        </div>

        <BottomNav tab={tab} onTab={setTab}/>
      </div>
  );
}

import { useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { BottomNav } from '@/components/ui/Shared';
import {
  useTweaks, TweaksPanel, TweakSection,
  TweakColor, TweakRadio, TweakSelect,
} from '@/components/ui/TweaksPanel';
import Home  from '@/pages/Home';
import Study from '@/pages/Study';
import Kanji from '@/pages/Kanji';
import Exam  from '@/pages/Exam';
import Me    from '@/pages/Me';

const TWEAK_DEFAULTS = {
  accent:  '#FF2E6E',
  motif:   'medium',
  density: 'regular',
};

function hexToRgbTriple(hex) {
  const h = String(hex).replace('#', '');
  const v = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(v, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(' ');
}

export default function App() {
  const { tab, setTab, level, setLevel } = useApp();
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  useEffect(() => {
    document.documentElement.style.setProperty('--accent-rgb', hexToRgbTriple(t.accent));
  }, [t.accent]);

  const screen = (() => {
    switch (tab) {
      case 'home':  return <Home onStartStudy={() => setTab('study')} onTab={setTab} level={level}/>;
      case 'study': return <Study onExit={() => setTab('home')}/>;
      case 'kanji': return <Kanji/>;
      case 'exam':  return <Exam/>;
      case 'me':    return <Me level={level} setLevel={setLevel}/>;
      default:      return null;
    }
  })();

  const screenLabel = { home: '01 Home', study: '02 Study', kanji: '03 Kanji', exam: '04 Exam', me: '05 Profile' }[tab];
  const motifKana   = { home: '今', study: '学', kanji: '書', exam: '試', me: '私' }[tab];

  return (
    <>
      <div data-screen-label={screenLabel}
        className={`fixed inset-0 overflow-hidden flex flex-col text-chalk density-${t.density} motif-intensity-${t.motif}`}
        style={{
          background:
            'radial-gradient(120% 60% at 50% 0%, rgba(139, 92, 246, 0.16), transparent 60%),' +
            'radial-gradient(80% 50% at 85% 90%, rgb(var(--accent-rgb) / 0.12), transparent 60%),' +
            'radial-gradient(60% 40% at 10% 70%, rgba(0, 229, 255, 0.08), transparent 60%),' +
            'linear-gradient(180deg, #0A0C18 0%, #05060D 100%)',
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

      <TweaksPanel>
        <TweakSection label="Theme">
          <TweakColor label="Accent" value={t.accent}
            options={['#FF2E6E','#00E5FF','#FFE940','#8B5CF6','#1FE49C']}
            onChange={(v) => setTweak('accent', v)}/>
          <TweakRadio label="Density" value={t.density}
            options={['compact','regular','comfy']}
            onChange={(v) => setTweak('density', v)}/>
        </TweakSection>
        <TweakSection label="Style">
          <TweakRadio label="Motif" value={t.motif}
            options={['light','medium','heavy']}
            onChange={(v) => setTweak('motif', v)}/>
        </TweakSection>
        <TweakSection label="Jump to">
          <TweakSelect label="Screen" value={tab}
            options={[
              { value: 'home',  label: 'Home dashboard' },
              { value: 'study', label: 'Flashcard study' },
              { value: 'kanji', label: 'Kanji stroke practice' },
              { value: 'exam',  label: 'Mock JLPT exam' },
              { value: 'me',    label: 'Profile' },
            ]}
            onChange={setTab}/>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

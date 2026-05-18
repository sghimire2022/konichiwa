import { useState } from 'react';
import { Icon, ScreenHeader, CX } from '@/components/ui/Shared';
import { LEVEL_CURRICULUM } from '@/data/curriculum';
import { JLPT_LEVELS } from '@/data/constants';
import { KANJI_BY_LEVEL } from '@/data/kanji';
import { VOCAB_BY_LEVEL } from '@/data/vocab';
import BarChart from '@/components/stats/BarChart';
import LevelProgressTable from '@/components/stats/LevelProgressTable';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import useStats from '@/hooks/useStats';
import { useApp } from '@/context/AppContext';
import { requestPermission, scheduleNotification } from '@/utils/notifications';

export default function Me() {
  const {
    level,
    setLevel,
    xp,
    streak,
    longestStreak,
    dailyGoal,
    setDailyGoal,
    language,
    setLanguage,
    notifications,
    setNotifications,
    resetAllProgress,
  } = useApp();

  const stats = useStats();
  const [showResetDialog, setShowResetDialog] = useState(false);

  const selected = level ? JLPT_LEVELS.find(item => item.id === level) : null;
  const curriculum = level ? LEVEL_CURRICULUM[level] : null;
  const vocabCount = level ? VOCAB_BY_LEVEL[level]?.length ?? 0 : 0;
  const kanjiCount = level ? KANJI_BY_LEVEL[level]?.length ?? 0 : 0;
  const dailyCards = curriculum ? curriculum.dailyMix.vocab : '--';

  const handleDailyGoalChange = (delta) => {
    setDailyGoal(dailyGoal + delta);
  };

  const handleNotificationToggle = async () => {
    const newEnabled = !notifications.enabled;
    if (newEnabled) {
      const permission = await requestPermission();
      if (permission === 'granted') {
        setNotifications({ enabled: true });
        scheduleNotification(notifications.hour, notifications.minute);
      }
    } else {
      setNotifications({ enabled: false });
    }
  };

  const handleNotificationHour = (delta) => {
    const newHour = ((notifications.hour + delta) + 24) % 24;
    setNotifications({ hour: newHour });
    if (notifications.enabled) {
      scheduleNotification(newHour, notifications.minute);
    }
  };

  const handleNotificationMinute = (delta) => {
    const newMinute = ((notifications.minute + delta) + 60) % 60;
    setNotifications({ minute: newMinute });
    if (notifications.enabled) {
      scheduleNotification(notifications.hour, newMinute);
    }
  };

  const handleResetConfirm = () => {
    setShowResetDialog(false);
    resetAllProgress();
  };

  return (
    <div className="animate-fade-up pt-1.5">
      <ScreenHeader
        eyebrow="MY STUDY PLAN"
        title="Settings"
      />

      <div className="px-[var(--pad-x)]">
        <div className={CX.cardGlow}>
          <div className="flex items-start gap-3.5">
            <div className="w-14 h-14 rounded-xl bg-accent text-ink-1 flex items-center justify-center font-display text-3xl flex-shrink-0">
              学
            </div>
            <div className="flex-1 min-w-0">
              <div className={CX.eyebrow}>Current goal</div>
              <div className="mt-1 text-[22px] font-semibold leading-tight">
                {level ? `${level} · ${selected.description}` : 'Choose a JLPT level'}
              </div>
              <div className="mt-2 text-[13px] text-chalk-mute leading-relaxed">
                {curriculum ? curriculum.audience : 'Pick a level to personalize your vocabulary, kanji, and daily review plan.'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Study Level</div>
        <div className="grid grid-cols-5 gap-1.5">
          {JLPT_LEVELS.map((item) => {
            const active = item.id === level;
            return (
              <button key={item.id} onClick={() => setLevel(item.id)}
                className={`h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm transition ${
                  active
                    ? 'border-[1.5px] border-accent bg-accent/[0.16] text-accent'
                    : 'border-[0.5px] border-border-1 bg-surface-1 text-chalk'
                }`}>
                {item.id}
              </button>
            );
          })}
        </div>
        <div className="text-[12px] text-chalk-dim mt-2 text-center">
          You can switch anytime. Changing level resets today&apos;s review progress.
        </div>
      </section>

      <section className="px-[var(--pad-x)] pt-4 grid grid-cols-3 gap-2">
        <Stat label="Words" value={level ? vocabCount : '--'}/>
        <Stat label="Kanji" value={level ? kanjiCount : '--'}/>
        <Stat label="Daily" value={dailyCards} suffix="cards"/>
      </section>

      {/* Stats Dashboard */}
      {stats && (
        <section className="px-[var(--pad-x)] pt-5">
          <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Stats Dashboard</div>

          {/* Summary row */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <Stat label="Reviewed" value={stats.totalReviewed} />
            <Stat label="Streak" value={streak} suffix="days" />
            <Stat label="Longest" value={longestStreak} suffix="days" />
          </div>
          <div className="grid grid-cols-3 gap-2 mb-4">
            <Stat label="Total XP" value={xp} />
            <Stat label="Mastered" value={stats.mastered} />
            <Stat label="Accuracy" value={`${Math.round(stats.accuracy * 100)}%`} />
          </div>

          {/* 7-day bar chart */}
          <div className="bg-surface-1 border-[0.5px] border-border-1 rounded-xl p-4 mb-3">
            <div className={`${CX.eyebrow} mb-3`}>7-day activity</div>
            <BarChart data={stats.sevenDayChart} />
          </div>

          {/* Per-level progress table */}
          <div className="mb-1">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Per-level progress</div>
            <LevelProgressTable byLevel={stats.byLevel} />
          </div>
        </section>
      )}

      {/* Functional Preferences */}
      <section className="px-[var(--pad-x)] pt-4">
        <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Preferences</div>
        <div className="bg-surface-1 border-[0.5px] border-border-1 rounded-xl overflow-hidden">

          {/* Daily Goal — stepper */}
          <div className="px-4 py-3.5 flex justify-between items-center border-b-[0.5px] border-border-1">
            <span className="text-sm font-medium">Daily goal</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleDailyGoalChange(-5)}
                disabled={dailyGoal <= 5}
                className="w-7 h-7 rounded-lg bg-surface-2 border-[0.5px] border-border-1 flex items-center justify-center text-chalk font-bold text-sm transition hover:bg-white/[0.09] active:scale-[0.95] disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Decrease daily goal"
              >
                −
              </button>
              <span className="text-[14px] font-mono font-semibold text-chalk w-8 text-center tabular-nums">
                {dailyGoal}
              </span>
              <button
                onClick={() => handleDailyGoalChange(5)}
                disabled={dailyGoal >= 200}
                className="w-7 h-7 rounded-lg bg-surface-2 border-[0.5px] border-border-1 flex items-center justify-center text-chalk font-bold text-sm transition hover:bg-white/[0.09] active:scale-[0.95] disabled:opacity-30 disabled:cursor-not-allowed"
                aria-label="Increase daily goal"
              >
                +
              </button>
            </div>
          </div>

          {/* Notifications — toggle + time picker */}
          <div className="px-4 py-3.5 flex justify-between items-center border-b-[0.5px] border-border-1">
            <span className="text-sm font-medium">Notifications</span>
            <div className="flex items-center gap-3">
              {notifications.enabled && (
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleNotificationHour(-1)}
                    className="w-5 h-5 rounded bg-surface-2 flex items-center justify-center text-[10px] text-chalk-mute hover:bg-white/[0.09]"
                    aria-label="Decrease hour"
                  >
                    ‹
                  </button>
                  <span className="text-[12px] font-mono text-chalk-mute tabular-nums">
                    {String(notifications.hour).padStart(2, '0')}:{String(notifications.minute).padStart(2, '0')}
                  </span>
                  <button
                    onClick={() => handleNotificationHour(1)}
                    className="w-5 h-5 rounded bg-surface-2 flex items-center justify-center text-[10px] text-chalk-mute hover:bg-white/[0.09]"
                    aria-label="Increase hour"
                  >
                    ›
                  </button>
                  <button
                    onClick={() => handleNotificationMinute(15)}
                    className="w-5 h-5 rounded bg-surface-2 flex items-center justify-center text-[10px] text-chalk-mute hover:bg-white/[0.09] ml-0.5"
                    aria-label="Increase minute"
                  >
                    +
                  </button>
                </div>
              )}
              <button
                onClick={handleNotificationToggle}
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  notifications.enabled ? 'bg-accent' : 'bg-white/[0.12]'
                }`}
                role="switch"
                aria-checked={notifications.enabled}
                aria-label="Toggle notifications"
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    notifications.enabled ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Interface Language — segmented control */}
          <div className="px-4 py-3.5 flex justify-between items-center border-b-[0.5px] border-border-1">
            <span className="text-sm font-medium">Interface language</span>
            <div className="flex rounded-lg overflow-hidden border-[0.5px] border-border-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-[12px] font-semibold transition ${
                  language === 'en'
                    ? 'bg-accent text-ink-1'
                    : 'bg-surface-2 text-chalk-mute hover:bg-white/[0.09]'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ja')}
                className={`px-3 py-1.5 text-[12px] font-semibold transition ${
                  language === 'ja'
                    ? 'bg-accent text-ink-1'
                    : 'bg-surface-2 text-chalk-mute hover:bg-white/[0.09]'
                }`}
              >
                日本語
              </button>
            </div>
          </div>

          {/* Reset Progress — danger button */}
          <div className="px-4 py-3.5 flex justify-between items-center">
            <span className="text-sm font-medium">Reset all progress</span>
            <button
              onClick={() => setShowResetDialog(true)}
              className="px-3 py-1.5 rounded-lg bg-red-500/10 border-[0.5px] border-red-500/30 text-[12px] font-semibold text-red-400 transition hover:bg-red-500/20 active:scale-[0.97]"
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      {curriculum && (
        <>
          <section className="px-[var(--pad-x)] pt-4">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Daily Mix</div>
            <div className="grid grid-cols-2 gap-2">
              <PlanItem label="Vocabulary" value={`${curriculum.dailyMix.vocab} cards`}/>
              <PlanItem label="Kanji" value={`${curriculum.dailyMix.kanji} characters`}/>
              <PlanItem label="Grammar" value={`${curriculum.dailyMix.grammar} point`}/>
              <PlanItem label="Reading" value={`${curriculum.dailyMix.reading} passage`}/>
            </div>
          </section>

          <section className="px-[var(--pad-x)] pt-4">
            <div className={`${CX.eyebrow} mb-2.5 pl-1`}>Focus Areas</div>
            <div className="flex flex-wrap gap-2">
              {curriculum.grammarFocus.map((item) => (
                <span key={item} className={CX.tag}>{item}</span>
              ))}
            </div>
          </section>
        </>
      )}

      <div className="h-9"/>

      {/* Reset Confirmation Dialog */}
      <ConfirmDialog
        open={showResetDialog}
        title="Reset all progress?"
        body="This will permanently delete all your study data, XP, and streaks. This cannot be undone."
        confirmLabel="Reset everything"
        cancelLabel="Cancel"
        onConfirm={handleResetConfirm}
        onCancel={() => setShowResetDialog(false)}
      />
    </div>
  );
}

function Stat({ label, value, suffix }) {
  return (
    <div className={CX.stat}>
      <div className={CX.statLabel}>{label}</div>
      <div className={CX.statValue}>
        {value}
        {suffix && <span className="text-[10px] text-chalk-mute font-ui font-medium ml-1">{suffix}</span>}
      </div>
    </div>
  );
}

function PlanItem({ label, value }) {
  return (
    <div className={`${CX.card} px-4 py-3.5`}>
      <div className={CX.statLabel}>{label}</div>
      <div className="mt-1 text-[15px] font-semibold">{value}</div>
    </div>
  );
}

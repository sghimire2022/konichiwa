import { useState } from 'react';
import { Icon, CX } from './Shared';

/**
 * StorageWarningBanner — shown when localStorage is unavailable.
 * Renders a dismissible banner informing the user that progress will not be saved.
 * Dismissal is session-only (not persisted).
 *
 * Requirements: 1.4
 */
export default function StorageWarningBanner() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div className="relative z-50 px-[var(--pad-x)] pt-2">
      <div className="flex items-start gap-3 px-4 py-3 rounded-xl bg-orange-500/[0.10] border-[0.5px] border-orange-400/40">
        <span className="text-orange-400 flex-shrink-0 mt-0.5">⚠️</span>
        <div className="flex-1 min-w-0">
          <div className="text-[13px] font-semibold text-orange-300">
            Storage unavailable
          </div>
          <div className="text-[12px] text-orange-200/70 mt-0.5 leading-snug">
            Your browser doesn't support localStorage (private browsing or quota exceeded). Progress will not be saved between sessions.
          </div>
        </div>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="w-6 h-6 rounded-md flex items-center justify-center text-orange-300 hover:bg-orange-500/20 transition flex-shrink-0"
          aria-label="Dismiss warning"
        >
          <Icon name="close" size={14} />
        </button>
      </div>
    </div>
  );
}

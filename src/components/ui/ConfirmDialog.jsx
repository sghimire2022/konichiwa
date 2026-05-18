/**
 * ConfirmDialog — destructive-action confirmation modal.
 *
 * Props:
 *   open      — boolean, whether the dialog is visible
 *   title     — string, dialog title
 *   body      — string, dialog body text
 *   confirmLabel — string, label for the confirm (danger) button
 *   cancelLabel  — string, label for the cancel button
 *   onConfirm — function, called when user confirms
 *   onCancel  — function, called when user cancels or clicks backdrop
 *
 * Requirements: 12.6
 */

export default function ConfirmDialog({ open, title, body, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel }) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Dialog */}
      <div
        className="relative w-full max-w-[320px] bg-surface-1 border border-border-1 rounded-2xl p-6 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="confirm-dialog-title"
          className="text-[18px] font-semibold text-chalk leading-tight"
        >
          {title}
        </h2>
        <p className="mt-2 text-[14px] text-chalk-mute leading-relaxed">
          {body}
        </p>
        <div className="mt-5 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 h-11 rounded-xl bg-surface-2 border-[0.5px] border-border-1 text-sm font-semibold text-chalk transition hover:bg-white/[0.09] active:scale-[0.97]"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 h-11 rounded-xl bg-red-500/90 text-white text-sm font-semibold transition hover:bg-red-500 active:scale-[0.97] shadow-[0_4px_16px_-4px_rgba(239,68,68,0.4)]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

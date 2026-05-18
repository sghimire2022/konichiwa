// Scaffold — top navigation bar for future use.
// The current app uses BottomNav (src/components/ui/Shared.jsx) exclusively.
export function Navbar({ title, actions }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between px-4 h-14 bg-ink-1/80 backdrop-blur-xl border-b border-border-1">
      <span className="font-display font-medium text-lg tracking-tight text-chalk">{title}</span>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </header>
  );
}

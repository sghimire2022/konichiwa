// Scaffold — wraps content in a decorative iOS device chrome.
// Drop children inside to preview how the UI looks on an iPhone-shaped frame.
export function IosFrame({ children, width = 390, height = 844 }) {
  return (
    <div
      className="relative mx-auto rounded-[54px] border-[8px] border-white/[0.12] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.7)]"
      style={{ width, height, background: '#05060D' }}>
      {/* Notch */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[34px] bg-black rounded-b-2xl z-50"/>
      {/* Content */}
      <div className="absolute inset-0 overflow-hidden">{children}</div>
      {/* Home indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-1 rounded-full bg-white/25 z-50"/>
    </div>
  );
}

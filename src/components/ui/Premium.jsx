import { CX } from '@/components/ui/Shared';
import { Icon } from '@/components/ui/Shared';

// Reserved slot for revenue logic. The MVP ships free for all users;
// swap this for a subscription card, ad slot, or marketplace component.
export function BusinessLogicPlaceholder() {
  return (
    <div className="relative p-5 rounded-3xl border border-dashed border-white/[0.18] overflow-hidden"
         style={{
           background:
             'repeating-linear-gradient(135deg, rgba(255,255,255,0.025) 0 12px, transparent 12px 24px),' +
             'linear-gradient(180deg, rgba(255,255,255,0.025), rgba(255,255,255,0.01))',
         }}>
      <div className="flex items-center justify-between gap-3">
        <div className="w-9 h-9 rounded-xl bg-neon-yellow/[0.10] border-[0.5px] border-neon-yellow/35 text-neon-yellow flex items-center justify-center flex-shrink-0">
          <span className="font-mono font-bold text-sm">¥</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className={`${CX.eyebrow} !text-neon-yellow mb-1`}>MONETIZATION · PLACEHOLDER</div>
          <div className="text-[15px] font-semibold mb-0.5">Revenue logic plugs in here</div>
          <div className="text-xs text-chalk-mute leading-relaxed">
            MVP is free for all users. Future business logic — subscriptions,
            ad slots, exam credits, or tutor marketplace — drops into this slot.
          </div>
        </div>
      </div>

      <div className="mt-3.5 pt-3 border-t border-dashed border-white/[0.14] grid grid-cols-3 gap-1.5">
        {[{ k: 'Subscriptions', v: '—' }, { k: 'Ads', v: '—' }, { k: 'Credits', v: '—' }].map((it, i) => (
          <div key={i}>
            <div className="font-mono font-bold text-[10px] tracking-[0.12em] uppercase text-chalk-dim">{it.k}</div>
            <div className="font-mono text-base font-bold text-chalk-faint mt-0.5">{it.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

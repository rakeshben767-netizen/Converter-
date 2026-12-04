interface AdSlotProps {
  variant: 'leaderboard' | 'rectangle';
  slotId: string;
  label?: string;
}

export default function AdSlot({
  variant,
  slotId,
  label = 'Advertisement',
}: AdSlotProps) {
  const isLeaderboard = variant === 'leaderboard';

  return (
    <aside
      aria-label={label}
      data-ad-slot={slotId}
      className={`w-full ${isLeaderboard ? 'my-4' : 'my-0'}`}
    >
      <div
        className={`mx-auto rounded-xl border border-slate-200/80 bg-white/70 overflow-hidden ${
          isLeaderboard
            ? 'max-w-[760px] min-h-[98px] sm:min-h-[108px]'
            : 'w-full max-w-[336px] min-h-[268px]'
        } flex flex-col justify-between p-2.5`}
      >
        <div className="flex items-center justify-between gap-2 text-[10px] tracking-wide text-slate-400">
          <span>{label}</span>
          <span className="font-mono tabular-nums">
            {isLeaderboard ? '728×90 / 320×50' : '300×250'}
          </span>
        </div>

        {/* Fixed-height CLS-safe container ready for async ad scripts */}
        <div
          className={`w-full rounded-lg bg-slate-50/50 mt-1.5 ${
            isLeaderboard ? 'min-h-[64px] sm:min-h-[76px]' : 'min-h-[228px]'
          }`}
        />
      </div>
    </aside>
  );
}

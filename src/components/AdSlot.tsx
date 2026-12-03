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
      aria-label={`${label} placement`}
      data-ad-slot={slotId}
      className={`w-full ${isLeaderboard ? 'my-6' : 'my-0'}`}
    >
      <div
        className={`mx-auto bg-white border border-slate-200 rounded-xl overflow-hidden ${
          isLeaderboard
            ? 'max-w-[760px] min-h-[106px] sm:min-h-[118px]'
            : 'w-full max-w-[336px] min-h-[278px]'
        } flex flex-col justify-between p-3`}
      >
        <div className="flex items-center justify-between gap-3 text-[11px] text-slate-400 pb-2 border-b border-slate-100">
          <span className="font-medium text-slate-500">{label}</span>
          <span className="font-mono tabular-nums">
            {isLeaderboard ? '728×90 · 320×50' : '300×250'}
          </span>
        </div>

        <div
          className={`flex-1 flex flex-col items-center justify-center text-center rounded-lg bg-slate-50/70 mt-2 px-4 ${
            isLeaderboard ? 'min-h-[64px] sm:min-h-[76px] py-2' : 'min-h-[214px] py-6'
          }`}
        >
          <p className="text-xs font-medium text-slate-500">
            Sponsored Display Space
          </p>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Reserved layout height · Zero visual shift
          </p>
        </div>
      </div>
    </aside>
  );
}

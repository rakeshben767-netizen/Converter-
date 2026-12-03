import { useState } from 'react';
import { Code2, Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../utils/converterEngine';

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
  const [showSnippet, setShowSnippet] = useState(false);
  const [copied, setCopied] = useState(false);

  const isLeaderboard = variant === 'leaderboard';

  const adSenseCode = isLeaderboard
    ? `<ins class="adsbygoogle"
     style="display:block;min-height:90px"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="${slotId}"
     data-ad-format="horizontal"
     data-full-width-responsive="true"></ins>`
    : `<ins class="adsbygoogle"
     style="display:inline-block;width:300px;height:250px"
     data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
     data-ad-slot="${slotId}"></ins>`;

  const handleCopyCode = async () => {
    const ok = await copyToClipboard(adSenseCode);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <aside
      aria-label={`${label} placement`}
      className={`w-full ${isLeaderboard ? 'my-6' : 'my-0'}`}
    >
      <div
        className={`mx-auto bg-white border border-slate-200 rounded-xl overflow-hidden ${
          isLeaderboard
            ? 'max-w-[760px] min-h-[106px] sm:min-h-[118px]'
            : 'w-full max-w-[336px] min-h-[278px]'
        } flex flex-col justify-between p-3`}
      >
        <div className="flex items-center justify-between gap-3 text-xs text-slate-500 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-medium text-slate-600">{label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums truncate">
              {isLeaderboard ? '728×90 Desktop / 320×50 Android' : '300×250 IAB Medium Rectangle'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setShowSnippet((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span>{showSnippet ? 'Hide Ad Tag' : 'AdSense Tag'}</span>
          </button>
        </div>

        {showSnippet ? (
          <div className="pt-2.5 flex flex-col gap-2">
            <pre className="p-2.5 bg-slate-900 text-slate-100 rounded-lg text-[11px] font-mono overflow-x-auto leading-relaxed">
              <code>{adSenseCode}</code>
            </pre>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-500">
                CLS-0 reserved container ready for AdSense / GAM
              </span>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Tag'}</span>
              </button>
            </div>
          </div>
        ) : (
          <div
            className={`flex-1 flex flex-col items-center justify-center text-center rounded-lg bg-slate-50 border border-dashed border-slate-200 mt-2 px-4 ${
              isLeaderboard ? 'min-h-[64px] sm:min-h-[76px] py-2' : 'min-h-[214px] py-6'
            }`}
          >
            <p className="text-sm font-medium text-slate-700">
              {isLeaderboard
                ? 'Responsive Leaderboard Ad Container (CLS 0.00)'
                : 'In-Content Native / Display Ad Unit (300×250)'}
            </p>
            <p className="text-xs text-slate-500 mt-1 max-w-md">
              Fixed-height wrapper prevents layout shifts on Android and desktop when asynchronous ad scripts load.
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

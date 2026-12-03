import { useState } from 'react';
import { ArrowDownRight, Layers } from 'lucide-react';

interface HeroSectionProps {
  onFocusConverter: () => void;
  onQuickMeow100: () => void;
}

const BENCHMARKS = [
  {
    value: '1 → 25,000',
    label: 'Instant word copy range',
    detail: 'Zero server round-trips',
  },
  {
    value: '< 12 ms',
    label: 'Client-side batch render',
    detail: 'Tested at 1,000+ lines',
  },
  {
    value: '0.00 CLS',
    label: 'Reserved ad container shift',
    detail: 'IAB 728×90 & 300×250 specs',
  },
  {
    value: '44px+',
    label: 'Android tap target floor',
    detail: 'WCAG AA & thumb-friendly',
  },
];

export default function HeroSection({
  onFocusConverter,
  onQuickMeow100,
}: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="pt-8 pb-10 sm:pt-12 sm:pb-14 border-b border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs sm:text-sm font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Precision Text &amp; Link Converter</span>
                <span aria-hidden="true">·</span>
                <span>Android &amp; Desktop Responsive</span>
                <span aria-hidden="true">·</span>
                <span>Ad-Ready Layout</span>
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-900 leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.6rem)' }}
              >
                Turn one word into 100 or 10,000 formatted copies in one click.
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Enter any word such as <span className="font-mono text-slate-900 bg-slate-200/70 px-1.5 py-0.5 rounded">meow</span>, a campaign keyword, or a list of tracking links. Multiply text to your exact copy count, convert cases or URL slugs, strip tracking parameters, and copy clean output instantly on Android or desktop.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onFocusConverter}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 text-sm sm:text-base font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 cursor-pointer"
              >
                <span>Open Live Converter</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onQuickMeow100}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-3 text-sm sm:text-base font-medium text-slate-800 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 cursor-pointer"
              >
                Try “meow” × 100 Copies
              </button>
            </div>
          </div>

          {/* Right Studio Visual Column */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[240px] sm:min-h-[300px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_converter_workspace_1796321072596.jpg"
                  alt="Minimalist modern workstation displaying typographic grid layouts for VerbaConvert text and link conversion"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-slate-200">
                  <Layers className="w-10 h-10 text-slate-500 mb-3" />
                  <p className="font-display font-semibold text-slate-800">
                    VerbaConvert Studio Workspace
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Client-side text multiplication &amp; link formatting
                  </p>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-4 sm:p-5">
                <p className="text-xs font-medium text-slate-200">
                  Client-Side Conversion Engine · Zero Data Upload · Instant Clipboard Copy
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Benchmark Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-8 border-t border-slate-200">
          {BENCHMARKS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-xl sm:text-2xl font-bold text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="text-sm font-medium text-slate-700">{item.label}</p>
              <p className="text-xs text-slate-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import type { ConverterPresetPayload } from './ConverterWorkbench';

interface TrendingPresetsProps {
  onApplyPreset: (preset: ConverterPresetPayload) => void;
}

interface PresetItem {
  index: string;
  title: string;
  meta: string;
  description: string;
  actionLabel: string;
  payload: ConverterPresetPayload;
  featured?: boolean;
}

const TRENDING_PRESETS: PresetItem[] = [
  {
    index: '01.',
    title: 'Social Burst: “meow” × 100 Copies',
    meta: 'Social Captions · 100 copies · New Line · Ready to Copy',
    description:
      'One of the highest-volume single-word repeater workflows: enter “meow” once, generate exactly 100 clean newline-separated lines, and copy to Reels, Shorts, WhatsApp, or Discord in one tap.',
    actionLabel: 'Load “meow” × 100',
    featured: true,
    payload: {
      tab: 'multiplier',
      input: 'meow',
      count: 100,
      separator: 'newline',
      caseTransform: 'original',
      prefix: '',
      suffix: '',
    },
  },
  {
    index: '02.',
    title: 'Android & Web Form Stress Test (500 Lines)',
    meta: 'QA Engineering · 500 numbered lines · UTF-8 Safe',
    description:
      'Generate numbered placeholder lines (1. to 500.) to test Android RecyclerView scrolling, database varchar limits, and clipboard paste truncation before shipping releases.',
    actionLabel: 'Load 500 Test Lines',
    payload: {
      tab: 'multiplier',
      input: 'Android viewport boundary check item',
      count: 500,
      separator: 'numbered',
      caseTransform: 'original',
      prefix: '',
      suffix: '',
    },
  },
  {
    index: '03.',
    title: 'Hashtag & Campaign Tag Matrix',
    meta: 'Creator Workflows · 50 copies · # Prefix + Kebab Slug',
    description:
      'Convert any base topic into clean lowercase hashtag-prefixed tokens or comma-separated keyword blocks ready for CMS tag fields and video descriptions.',
    actionLabel: 'Load #Hashtag Matrix',
    payload: {
      tab: 'multiplier',
      input: 'Digital Converter Tools',
      count: 50,
      separator: 'space',
      caseTransform: 'slug',
      prefix: '#',
      suffix: '',
    },
  },
  {
    index: '04.',
    title: 'JSON Seed Array for Frontend Prototypes',
    meta: 'Developer Utilities · 25 items · Valid JSON',
    description:
      'Skip manual array typing by multiplying a single string into a properly escaped 25-element JSON array ready to paste into mock fixtures or API payloads.',
    actionLabel: 'Load JSON Array',
    payload: {
      tab: 'multiplier',
      input: 'sample_record_entry',
      count: 25,
      separator: 'json',
      caseTransform: 'snake',
      prefix: '',
      suffix: '',
    },
  },
  {
    index: '05.',
    title: 'HTML <li> List Scaffolding',
    meta: 'Web Publishing · 20 items · Escaped Markup',
    description:
      'Produce clean, HTML-escaped <ul> and <li> markup blocks directly from a single phrase for landing page checklists, navigation skeletons, or email templates.',
    actionLabel: 'Load HTML List',
    payload: {
      tab: 'multiplier',
      input: 'Feature item placeholder',
      count: 20,
      separator: 'html-li',
      caseTransform: 'title',
      prefix: '',
      suffix: '',
    },
  },
  {
    index: '06.',
    title: 'SERP Headline & URL Slug Conversion',
    meta: 'SEO & Editorial · 9 Instant Formats · Canonical Safe',
    description:
      'Switch any article title across Title Case, kebab-case, snake_case, and clean ASCII URL slugs without trailing dashes or accented character breakage.',
    actionLabel: 'Open Case & Slug Tool',
    payload: {
      tab: 'case',
      input: 'Top 10 Converter Workflows for Android & Desktop Publishers',
    },
  },
];

export default function TrendingPresets({ onApplyPreset }: TrendingPresetsProps) {
  return (
    <section id="trending" className="py-12 sm:py-16 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-slate-500">
            Research-Backed Workflows · Daily High-Frequency Presets
          </p>
          <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Trending one-word conversions ready to load in one click
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Whether you need 100 exact copies of <span className="font-mono text-slate-900">meow</span> for social threads or 500 numbered lines for Android QA testing, select any researched preset below to populate the live workbench immediately.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRENDING_PRESETS.map((preset) => (
            <article
              key={preset.index}
              className={`rounded-xl border border-slate-200 p-6 flex flex-col justify-between transition-colors ${
                preset.featured
                  ? 'md:col-span-2 bg-slate-50'
                  : 'bg-white hover:bg-slate-50/70'
              }`}
            >
              <div>
                <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="font-mono font-medium text-slate-700">{preset.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{preset.meta}</span>
                </p>

                <h3 className="mt-3 font-display text-lg sm:text-xl font-semibold text-slate-900">
                  {preset.title}
                </h3>

                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-2xl">
                  {preset.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200/80 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => onApplyPreset(preset.payload)}
                  className={`inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    preset.featured
                      ? 'bg-blue-700 text-white hover:bg-blue-800'
                      : 'bg-white text-slate-900 border border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  <span>{preset.actionLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

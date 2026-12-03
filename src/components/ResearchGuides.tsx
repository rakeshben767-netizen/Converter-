import { useState } from 'react';
import { ExternalLink, Smartphone, Globe, LayoutGrid } from 'lucide-react';
import AdSlot from './AdSlot';

const PLATFORM_LIMITS = [
  {
    platform: 'Google Search Title Link',
    limit: '55–60 characters (~580px)',
    encoding: 'UTF-8 / Pixel-width',
    guidance: 'Keep primary keywords in the first 50 chars so Android SERPs do not clip.',
  },
  {
    platform: 'Google Meta Description',
    limit: '150–160 characters',
    encoding: 'UTF-8',
    guidance: 'Desktop displays ~155–160 chars; mobile Android snippets trim near 120–130 chars.',
  },
  {
    platform: 'Standard SMS (GSM-7)',
    limit: '160 chars / segment',
    encoding: '7-bit GSM',
    guidance: 'Concatenated multi-part SMS drops to 153 chars per segment due to UDH headers.',
  },
  {
    platform: 'Unicode SMS (Emoji / Hindi)',
    limit: '70 chars / segment',
    encoding: 'UCS-2 / UTF-16',
    guidance: 'A single non-GSM character or emoji switches the entire SMS to 70-char segments.',
  },
  {
    platform: 'Instagram Caption',
    limit: '2,200 characters · 30 hashtags',
    encoding: 'UTF-8',
    guidance: 'Feed preview truncates at ~125 characters before the “more” tap target.',
  },
  {
    platform: 'Safe Browser URL Length',
    limit: '2,048 characters',
    encoding: 'Percent-encoded ASCII',
    guidance: 'Strip tracking parameters (utm_*, fbclid) to prevent link wrapping and bloat.',
  },
];

const REFERENCE_LINKS = [
  {
    title: 'MDN Web Docs: Asynchronous Clipboard API',
    domain: 'developer.mozilla.org',
    href: 'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API',
    summary: 'Browser security context requirements and navigator.clipboard.writeText() specs.',
  },
  {
    title: 'web.dev: Cumulative Layout Shift (CLS) Standards',
    domain: 'web.dev',
    href: 'https://web.dev/articles/cls',
    summary: 'Official Core Web Vitals threshold (CLS < 0.1) for reserving fixed ad container heights.',
  },
  {
    title: 'IAB New Standard Ad Unit Portfolio',
    domain: 'iab.com',
    href: 'https://www.iab.com/guidelines/iab-new-ad-portfolio/',
    summary: 'Industry-standard flexible sizes including 728×90, 300×250, and 320×50 mobile banners.',
  },
  {
    title: 'Google Search Central: Influencing Title Links',
    domain: 'developers.google.com',
    href: 'https://developers.google.com/search/docs/appearance/title-link',
    summary: 'Best practices for concise, non-repetitive HTML <title> elements and URL slugs.',
  },
  {
    title: 'WHATWG HTML Living Standard: Link Types',
    domain: 'html.spec.whatwg.org',
    href: 'https://html.spec.whatwg.org/multipage/links.html',
    summary: 'Specification for rel="noopener noreferrer" security isolation on external target="_blank" links.',
  },
  {
    title: 'Unicode Consortium: UTF-8 Encoding Standard',
    domain: 'unicode.org',
    href: 'https://www.unicode.org/versions/latest/',
    summary: 'Variable-width byte calculation rules explaining why emojis use 4 bytes in UTF-8.',
  },
];

export default function ResearchGuides() {
  const [androidImgErr, setAndroidImgErr] = useState(false);
  const [linksImgErr, setLinksImgErr] = useState(false);
  const [adImgErr, setAdImgErr] = useState(false);

  return (
    <div className="bg-slate-50">
      {/* Section 1: Android & Desktop Responsiveness + Link Details */}
      <section id="links-guide" className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Block A: Android + Desktop Engineering */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium text-slate-500">
                01. Cross-Device Engineering · Android 360px to Desktop 1440px
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Built for Android thumb reach and full-width desktop precision
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Most utility converter pages break on mobile Android browsers: tiny checkboxes, horizontal scrollbars, and broken clipboard prompts. VerbaConvert enforces a minimum 44px touch target floor across all copy count presets, format selectors, and action buttons while expanding into a dual-pane workbench at 1440px desktop width.
              </p>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Dual-Path Android Clipboard
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Uses <span className="font-mono text-xs">navigator.clipboard.writeText()</span> in secure HTTPS contexts and falls back automatically inside older Android WebViews.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    238 WPM Reading Benchmark
                  </h3>
                  <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                    Readability estimates follow Brysbaert’s 2019 silent adult reading meta-analysis (238 words per minute) rather than arbitrary inflated formulas.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                {!androidImgErr ? (
                  <img
                    src="/src/assets/images/showcase_mobile_android_1796321073231.jpg"
                    alt="Flagship Android smartphone resting on pale slate surface showing responsive geometric layout"
                    referrerPolicy="no-referrer"
                    onError={() => setAndroidImgErr(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100">
                    <Smartphone className="w-9 h-9 text-slate-500 mb-2" />
                    <p className="text-sm font-medium text-slate-700">Android Responsive Design</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Block B: Detailed Guide on Links, Slugs, and External Tracking Hygiene + 300x250 Ad Slot */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-8 border-t border-slate-200">
            <div className="lg:col-span-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                <div className="md:col-span-5">
                  <div className="h-full min-h-[220px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                    {!linksImgErr ? (
                      <img
                        src="/src/assets/images/showcase_link_architecture_1796321073379.jpg"
                        alt="Isometric frosted glass and brushed aluminum modular blocks linked by silver filaments"
                        referrerPolicy="no-referrer"
                        onError={() => setLinksImgErr(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-slate-100">
                        <Globe className="w-8 h-8 text-slate-500 mb-2" />
                        <p className="text-sm font-medium text-slate-700">Structured Link Routing</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 flex flex-col justify-center">
                  <p className="text-xs font-medium text-slate-500">
                    02. Link Architecture &amp; URL Hygiene
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-900">
                    How clean links, slugs, and anchor attributes work together
                  </h2>
                  <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                    Every clickable link shared across articles, social profiles, or campaigns carries structural metadata. When links accumulate tracking queries such as <span className="font-mono text-xs text-slate-800">utm_source</span>, <span className="font-mono text-xs text-slate-800">fbclid</span>, or <span className="font-mono text-xs text-slate-800">gclid</span>, URLs exceed comfortable line widths on Android screens and dilute canonical analytics.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <h3 className="text-base font-semibold text-slate-900">
                    Safe External Links (<span className="font-mono text-sm">noopener noreferrer</span>)
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Any external link opening in a new tab (<span className="font-mono text-xs">target=&quot;_blank&quot;</span>) must pair <span className="font-mono text-xs">rel=&quot;noopener noreferrer&quot;</span>. Our Link Builder injects both attributes automatically into generated HTML anchors so third-party pages cannot access <span className="font-mono text-xs">window.opener</span>.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-white border border-slate-200">
                  <h3 className="text-base font-semibold text-slate-900">
                    Unicode Normalization &amp; ASCII Slugs
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    Converting headlines to URL slugs uses NFKD Unicode decomposition to strip diacritics cleanly, converts whitespace to single hyphens, and removes punctuation—producing concise, crawlable paths under 60 characters.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Sidebar: IAB 300x250 Ad Unit */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end">
              <AdSlot
                variant="rectangle"
                slotId="8472910452"
                label="Advertisement"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Ad-Ready Architecture & Real Platform Limits Table */}
      <section id="ad-architecture" className="py-12 sm:py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-5">
              <div className="h-full min-h-[240px] rounded-xl overflow-hidden border border-slate-200 bg-slate-200">
                {!adImgErr ? (
                  <img
                    src="/src/assets/images/showcase_ad_publishing_1796321073328.jpg"
                    alt="Editorial digital publishing layout cards with ruler and tablet showing modular ad grid proportions"
                    referrerPolicy="no-referrer"
                    onError={() => setAdImgErr(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-slate-100">
                    <LayoutGrid className="w-9 h-9 text-slate-500 mb-2" />
                    <p className="text-sm font-medium text-slate-700">IAB Ad-Ready Grid</p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium text-slate-500">
                03. Publisher Monetization · Zero-CLS Ad Placement Standard
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Advertisement-ready layout engineered for AdSense &amp; Core Web Vitals
              </h2>
              <p className="mt-4 text-base text-slate-600 leading-relaxed">
                Converter websites generate high repeat engagement, yet poorly placed ads trigger accidental-click penalties and Cumulative Layout Shift (CLS) failures. Every ad container on this landing page reserves exact minimum pixel dimensions, maintains 24px buffer clearance around interactive buttons, and clearly labels each unit.
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200">
                <div>
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">728×90</p>
                  <p className="text-xs text-slate-600 mt-1">Desktop leaderboard below workbench</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">320×50</p>
                  <p className="text-xs text-slate-600 mt-1">Android mobile adaptive banner</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">300×250</p>
                  <p className="text-xs text-slate-600 mt-1">In-content IAB medium rectangle</p>
                </div>
              </div>
            </div>
          </div>

          {/* Platform Character & Byte Reference Table */}
          <div>
            <div className="max-w-2xl mb-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Current Platform Character &amp; Encoding Reference
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Verified technical thresholds to check against before copying multiplied or formatted output into production channels.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                    <th className="py-3.5 px-4">Channel / Standard</th>
                    <th className="py-3.5 px-4">Official Limit</th>
                    <th className="py-3.5 px-4">Encoding</th>
                    <th className="py-3.5 px-4">Practical Guidance</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm text-slate-700 bg-white">
                  {PLATFORM_LIMITS.map((row) => (
                    <tr key={row.platform} className="hover:bg-slate-50/60">
                      <td className="py-3.5 px-4 font-medium text-slate-900 whitespace-nowrap">
                        {row.platform}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs tabular-nums text-slate-900 whitespace-nowrap">
                        {row.limit}
                      </td>
                      <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                        {row.encoding}
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 min-w-[260px]">
                        {row.guidance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Verified External Reference Links */}
          <div className="pt-4">
            <div className="max-w-2xl mb-6">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Authoritative Technical Standards &amp; Clickable References
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                Every engineering metric, ad unit dimension, and clipboard fallback on this page aligns with these official specifications.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {REFERENCE_LINKS.map((ref) => (
                <a
                  key={ref.href}
                  href={ref.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group p-5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-white hover:border-slate-300 transition-colors flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-mono text-slate-500">{ref.domain}</span>
                      <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-700 shrink-0 transition-colors" />
                    </div>
                    <h4 className="mt-2 text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                      {ref.title}
                    </h4>
                    <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                      {ref.summary}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

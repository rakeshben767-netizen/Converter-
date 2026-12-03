import { useState } from 'react';
import { ChevronDown, Code2 } from 'lucide-react';

interface FaqAndFooterProps {
  onOpenHtmlModal: () => void;
}

const FAQS = [
  {
    question: 'How many copies can I generate from a single word like “meow”?',
    answer:
      'You can enter any single word, emoji, or multi-line phrase and multiply it anywhere from 1 to 25,000 copies in a single batch. Quick-select buttons cover 10, 50, 100, 500, 1,000, and 5,000 copies, and the numeric field accepts any exact custom count.',
  },
  {
    question: 'Does the 1-click Copy button work properly on Android phones?',
    answer:
      'Yes. VerbaConvert uses the standard asynchronous navigator.clipboard.writeText() API on Chrome for Android and automatically falls back to a hidden selection copy path when running inside older in-app Android WebViews.',
  },
  {
    question: 'How do the reserved advertisement slots protect page speed and Core Web Vitals?',
    answer:
      'Both the 728×90 / 320×50 leaderboard slot and the 300×250 in-content rectangle lock fixed minimum heights before asynchronous ad tags load. This keeps Cumulative Layout Shift (CLS) at 0.00 and maintains 24px spacing away from interactive converter controls.',
  },
  {
    question: 'What happens to URLs pasted into the Link & URL Builder?',
    answer:
      'The Link Builder extracts every http:// and https:// URL locally in your browser, strips common tracking query keys (utm_source, utm_medium, utm_campaign, fbclid, gclid), verifies clickable links with rel="noopener noreferrer", and formats bulk Markdown or HTML anchor lists.',
  },
  {
    question: 'Is any entered text, keyword, or link sent to an external server?',
    answer:
      'No. All word multiplication, case conversion, UTF-8 byte counting, and link sanitization run 100% client-side inside your browser memory.',
  },
];

export default function FaqAndFooter({ onOpenHtmlModal }: FaqAndFooterProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      <section id="faq" className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium text-slate-500">
              Frequently Asked Questions · Technical &amp; Usage Details
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Answers on word limits, Android copying, and ad integration
            </h2>
          </div>

          <div className="divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-xl overflow-hidden border-x">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[56px] px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <span className="text-sm sm:text-base font-medium text-slate-900">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="privacy" className="py-12 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">About VerbaConvert</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              VerbaConvert provides fast, browser-based word multiplication, text case formatting, and link cleanup utilities engineered for Android browsers and desktop workstations.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Privacy Policy</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              All word multiplication, case conversion, and link sanitization run 100% locally in your browser. Third-party advertising networks (such as Google AdSense) may use cookies to display relevant ads when deployed on a publisher domain.
            </p>
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Publisher Contact</h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Ready for Google AdSense review once deployed to your custom <span className="font-mono text-slate-900">.com</span> domain. Use the Export button below to download <span className="font-mono text-slate-900">index.html</span> and <span className="font-mono text-slate-900">ads.txt</span>.
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 border-t border-slate-200 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              VerbaConvert
            </a>
            <p className="text-xs text-slate-500 mt-1">
              Client-side Word Multiplier, Link Formatter &amp; Ad-Ready Utility Studio · © 2026 VerbaConvert
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs sm:text-sm text-slate-600">
            <a href="#converter" className="hover:text-slate-900 transition-colors">
              Converter
            </a>
            <a href="#trending" className="hover:text-slate-900 transition-colors">
              Trending
            </a>
            <a href="#links-guide" className="hover:text-slate-900 transition-colors">
              Links &amp; SEO
            </a>
            <a href="#ad-architecture" className="hover:text-slate-900 transition-colors">
              Ad Specs
            </a>
            <a href="#privacy" className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </a>
            <button
              type="button"
              onClick={onOpenHtmlModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-800 bg-slate-200/80 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Export HTML &amp; ads.txt</span>
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

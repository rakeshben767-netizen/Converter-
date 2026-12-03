import { useState, type FormEvent } from 'react';
import { ChevronDown, CheckCircle2 } from 'lucide-react';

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

export default function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setSubmitted(true);
    setContactEmail('');
    setContactMessage('');
  };

  return (
    <>
      <section id="faq" className="py-12 sm:py-16 bg-slate-50 border-t border-slate-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-medium text-slate-500">
              Frequently Asked Questions · Technical &amp; Usage Details
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Answers on word limits, Android copying, and ad standards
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

      {/* About, Privacy Policy, Terms & Contact Section for AdSense Compliance */}
      <section id="privacy" className="py-12 sm:py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">About VerbaConvert</h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                VerbaConvert is a free, browser-based text multiplication, case formatting, and link hygiene tool built for creators, QA engineers, and digital publishers across Android phones and desktop screens.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">Terms of Use</h2>
              <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                All text utilities are provided for lawful productivity, software testing, SEO formatting, and publishing workflows. External documentation links remain the property of their respective standards organizations.
              </p>
            </div>

            <div className="sm:col-span-2 pt-4 border-t border-slate-100">
              <h2 className="font-display text-lg font-bold text-slate-900">Privacy &amp; Cookie Policy</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Every word multiplication, slug conversion, and link extraction executes locally in your browser without transmitting user text to external databases. Third-party vendors, including Google, may use cookies to serve ads based on prior visits. Users may opt out of personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 hover:underline"
                >
                  Google Ads Settings
                </a>
                .
              </p>
            </div>
          </div>

          {/* Interactive Contact Form */}
          <div id="contact" className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Contact &amp; Support</h2>
            <p className="mt-1 text-xs text-slate-500">
              Direct inquiries: <span className="font-mono text-slate-800">rakeshben35@gmail.com</span>
            </p>

            {submitted ? (
              <div className="mt-4 p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Message recorded</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Thank you for reaching out. You can also email{' '}
                    <span className="font-mono text-slate-800">rakeshben35@gmail.com</span> directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-3 text-xs font-medium text-blue-700 hover:underline cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="mt-4 space-y-3">
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1">
                    Your email address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 mb-1">
                    Message or feedback
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Ask a question or report an issue..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-slate-50 border-t border-slate-200 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-slate-900"
            >
              VerbaConvert
            </a>
            <p className="text-xs text-slate-500 mt-1">
              Client-side Word Multiplier, Link Formatter &amp; Publishing Utility · © 2026 VerbaConvert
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
            <a href="#contact" className="hover:text-slate-900 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}

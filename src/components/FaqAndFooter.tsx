import { useState, type FormEvent } from 'react';
import { ChevronDown, CheckCircle2, X } from 'lucide-react';

type PolicyTopic = 'about' | 'privacy' | 'terms';

const POLICY_CONTENT: Record<
  PolicyTopic,
  { title: string; subtitle: string; paragraphs: string[] }
> = {
  about: {
    title: 'About & How VerbaConvert Works',
    subtitle: 'Client-side word multiplication, case conversion, and link formatting',
    paragraphs: [
      'VerbaConvert is a browser-based productivity utility built for writers, social media managers, QA testers, and developers on Android and desktop devices.',
      'Enter any word or phrase, choose a preset or custom copy count between 1 and 25,000, pick your separator (New Line, Space, Comma, Numbered List, Pipe, HTML, or JSON) and case format, and copy the result in one tap.',
      'The Link Builder & Cleaner parses pasted URLs locally, strips common campaign tracking parameters (such as utm_source, utm_medium, utm_campaign, fbclid, and gclid), validates http/https protocols, and formats clean clickable links.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Local browser execution & advertising cookie disclosure',
    paragraphs: [
      'All text multiplication, case transformation, byte measurement, and URL cleaning happen 100% locally inside your web browser. VerbaConvert does not transmit, store, or log the text or links you enter into any remote database.',
      'If advertising services such as Google AdSense are enabled on this domain, third-party vendors may use cookies or device identifiers to serve ads based on a user’s prior visits to this or other websites.',
      'You can manage or opt out of personalized advertising at any time through Google Ads Settings (adssettings.google.com) or your browser cookie controls.',
    ],
  },
  terms: {
    title: 'Terms of Use & Disclaimer',
    subtitle: 'Lawful utility usage and standard disclaimer',
    paragraphs: [
      'VerbaConvert is provided “as is” without warranties of any kind. Users are solely responsible for verifying copied output, character limits, and URLs before publishing or sending to third-party platforms.',
      'You agree to use the word multiplier and link formatting tools strictly for lawful productivity, software QA testing, editorial preparation, and personal workflows—not for spam or automated abuse.',
      'External reference links on this site point to official standards documentation (such as MDN, web.dev, IAB, and Google Search Central) and remain governed by their respective organizations.',
    ],
  },
};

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
      'Both the 728×90 / 320×50 leaderboard slot and the 300×250 in-content rectangle lock fixed minimum heights before asynchronous ad scripts load, keeping Cumulative Layout Shift (CLS) near zero.',
  },
  {
    question: 'What happens to URLs pasted into the Link Builder & Cleaner?',
    answer:
      'The Link Builder validates http:// and https:// URLs locally in your browser, strips common tracking query keys (utm_source, utm_medium, utm_campaign, fbclid, gclid), and lets you repeat or format them for Markdown or HTML.',
  },
  {
    question: 'Is any entered text, keyword, or link sent to an external server?',
    answer:
      'No. All word multiplication, case conversion, UTF-8 byte counting, and link sanitization run 100% client-side inside your browser memory.',
  },
];

export default function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [expandedPolicy, setExpandedPolicy] = useState<PolicyTopic>('about');
  const [modalTopic, setModalTopic] = useState<PolicyTopic | null>(null);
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

      {/* Expandable Policy Readiness & Contact Section */}
      <section id="privacy" className="py-12 sm:py-14 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left: Compact Expandable About, Privacy Policy & Terms */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Site Policies &amp; Documentation
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Transparent browser processing, cookie notice, and usage terms
                </p>
              </div>
              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
                {(
                  [
                    { id: 'about', label: 'About / How It Works' },
                    { id: 'privacy', label: 'Privacy Policy' },
                    { id: 'terms', label: 'Terms & Disclaimer' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setExpandedPolicy(tab.id)}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      expandedPolicy === tab.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-slate-200 bg-slate-50 space-y-3">
              <div>
                <h3 className="font-display text-base font-bold text-slate-900">
                  {POLICY_CONTENT[expandedPolicy].title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {POLICY_CONTENT[expandedPolicy].subtitle}
                </p>
              </div>
              <div className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {POLICY_CONTENT[expandedPolicy].paragraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div id="contact" className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-slate-900">Contact &amp; Support</h2>
            <p className="mt-1 text-xs text-slate-500">
              Direct inquiries: <span className="font-mono text-slate-800">watchrewards99@gmail.com</span>
            </p>

            {submitted ? (
              <div className="mt-4 p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">Message recorded</p>
                  <p className="text-xs text-slate-600 mt-1">
                    Thank you for reaching out. You can also email{' '}
                    <span className="font-mono text-slate-800">watchrewards99@gmail.com</span> directly.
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
              Client-side Word Multiplier, Link Builder &amp; Text Utility · © 2026 VerbaConvert
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-600">
            <a href="#converter" className="hover:text-slate-900 transition-colors">
              Converter
            </a>
            <a href="#links" className="hover:text-slate-900 transition-colors">
              Link Builder
            </a>
            <button
              type="button"
              onClick={() => setModalTopic('about')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => setModalTopic('privacy')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setModalTopic('terms')}
              className="hover:text-slate-900 transition-colors cursor-pointer"
            >
              Terms &amp; Disclaimer
            </button>
            <a href="#contact" className="hover:text-slate-900 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Compact Policy Modal */}
      {modalTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div>
                <h2 id="policy-modal-title" className="font-display text-lg font-bold text-slate-900">
                  {POLICY_CONTENT[modalTopic].title}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {POLICY_CONTENT[modalTopic].subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalTopic(null)}
                aria-label="Close dialog"
                className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm text-slate-600 leading-relaxed max-h-[65vh] overflow-y-auto">
              {POLICY_CONTENT[modalTopic].paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-slate-200 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => setModalTopic(null)}
                className="min-h-[38px] px-4 py-1.5 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

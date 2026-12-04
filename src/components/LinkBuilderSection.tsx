import { useMemo, useState } from 'react';
import { Copy, Check, ExternalLink, Link2, AlertCircle, Trash2 } from 'lucide-react';
import { copyToClipboard } from '../utils/converterEngine';

const TRACKING_KEYS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'utm_id',
  'fbclid',
  'gclid',
  'gbraid',
  'wbraid',
  'mc_cid',
  'mc_eid',
  'igshid',
  'si',
  'ref',
]);

type LinkFormatMode = 'clean' | 'html' | 'markdown' | 'numbered';

interface ParsedLineResult {
  rawLine: string;
  valid: boolean;
  cleanedUrl: string;
  hostname: string;
  label: string;
  removedParams: string[];
  reason?: string;
}

function parseAndValidateUrls(rawInput: string): ParsedLineResult[] {
  const tokens = rawInput
    .split(/[\n\r]+/)
    .map((line) => line.trim())
    .filter(Boolean);

  const results: ParsedLineResult[] = [];

  for (const line of tokens) {
    // Extract embedded URLs if user pasted a sentence, otherwise validate the line directly
    const embedded = line.match(/https?:\/\/[^\s<>"'`)\]]+/gi);
    const candidates = embedded && embedded.length > 0 ? embedded : [line];

    for (const candidate of candidates) {
      try {
        const parsed = new URL(candidate);
        if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
          results.push({
            rawLine: candidate,
            valid: false,
            cleanedUrl: '',
            hostname: '',
            label: '',
            removedParams: [],
            reason: 'Only http:// and https:// URLs are supported',
          });
          continue;
        }

        const removedParams: string[] = [];
        for (const key of Array.from(parsed.searchParams.keys())) {
          if (
            TRACKING_KEYS.has(key.toLowerCase()) ||
            key.toLowerCase().startsWith('utm_')
          ) {
            removedParams.push(key);
            parsed.searchParams.delete(key);
          }
        }

        const cleanedUrl = parsed.toString();
        const host = parsed.hostname.replace(/^www\./, '');
        const label =
          parsed.pathname && parsed.pathname !== '/'
            ? `${host}${parsed.pathname}`
            : host;

        results.push({
          rawLine: candidate,
          valid: true,
          cleanedUrl,
          hostname: host,
          label: label.length > 48 ? `${label.slice(0, 45)}...` : label,
          removedParams,
        });
      } catch {
        results.push({
          rawLine: candidate,
          valid: false,
          cleanedUrl: '',
          hostname: '',
          label: '',
          removedParams: [],
          reason: 'Invalid URL format (include https:// or http://)',
        });
      }
    }
  }

  return results;
}

export default function LinkBuilderSection() {
  const [rawInput, setRawInput] = useState<string>(
    'https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API?utm_source=newsletter&utm_campaign=launch\nhttps://web.dev/articles/cls?fbclid=IwAR3demoTrackingId&utm_medium=social\nhttps://www.iab.com/guidelines/iab-new-ad-portfolio/?gclid=TeSt123'
  );
  const [repeatEach, setRepeatEach] = useState<number>(1);
  const [formatMode, setFormatMode] = useState<LinkFormatMode>('clean');
  const [dedupe, setDedupe] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  const parsedItems = useMemo(() => parseAndValidateUrls(rawInput), [rawInput]);

  const validItems = useMemo(() => {
    const valid = parsedItems.filter((item) => item.valid);
    if (!dedupe) return valid;
    const seen = new Set<string>();
    return valid.filter((item) => {
      if (seen.has(item.cleanedUrl)) return false;
      seen.add(item.cleanedUrl);
      return true;
    });
  }, [parsedItems, dedupe]);

  const invalidItems = useMemo(
    () => parsedItems.filter((item) => !item.valid),
    [parsedItems]
  );

  const formattedOutput = useMemo(() => {
    if (validItems.length === 0) return '';
    const safeRepeat = Math.max(1, Math.min(500, Math.floor(repeatEach) || 1));

    const lines: string[] = [];
    for (const item of validItems) {
      for (let i = 0; i < safeRepeat; i++) {
        if (formatMode === 'html') {
          lines.push(
            `<a href="${item.cleanedUrl}" target="_blank" rel="noopener noreferrer">${item.label}</a>`
          );
        } else if (formatMode === 'markdown') {
          lines.push(`[${item.label}](${item.cleanedUrl})`);
        } else {
          lines.push(item.cleanedUrl);
        }
      }
    }

    if (formatMode === 'numbered') {
      return lines.map((url, idx) => `${idx + 1}. ${url}`).join('\n');
    }
    return lines.join('\n');
  }, [validItems, repeatEach, formatMode]);

  const totalRemovedParams = useMemo(
    () => validItems.reduce((sum, item) => sum + item.removedParams.length, 0),
    [validItems]
  );

  const handleCopyAll = async () => {
    const ok = await copyToClipboard(formattedOutput);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="links" className="py-10 sm:py-14 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
          <div className="p-4 sm:p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <Link2 className="w-3.5 h-3.5" />
                <span>Link Builder &amp; Cleaner</span>
                <span aria-hidden="true">·</span>
                <span>URL Hygiene &amp; Bulk Formatting</span>
              </div>
              <h2 className="mt-1 font-display text-xl sm:text-2xl font-bold text-slate-900">
                Strip tracking parameters, validate links, and format in one click
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setRawInput('')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors self-start sm:self-center cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear URLs</span>
            </button>
          </div>

          <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Left Column: Input + Validation + Options */}
            <div className="lg:col-span-6 space-y-5">
              <div>
                <label
                  htmlFor="link-builder-input"
                  className="block text-sm font-medium text-slate-800 mb-2"
                >
                  Paste one or more URLs (or text containing links)
                </label>
                <textarea
                  id="link-builder-input"
                  rows={5}
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                  placeholder="https://example.com/page?utm_source=campaign&fbclid=..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              {/* Formatting & Repeat Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <span className="block text-xs font-medium text-slate-600 mb-1.5">
                    Output format
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { id: 'clean', label: 'Clean URLs' },
                        { id: 'numbered', label: 'Numbered' },
                        { id: 'html', label: 'HTML <a>' },
                        { id: 'markdown', label: 'Markdown' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFormatMode(opt.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors cursor-pointer ${
                          formatMode === opt.id
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col justify-between gap-2">
                  <div>
                    <label
                      htmlFor="link-repeat-count"
                      className="block text-xs font-medium text-slate-600 mb-1.5"
                    >
                      Repeat each link (1 – 500×)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        id="link-repeat-count"
                        type="number"
                        min={1}
                        max={500}
                        value={repeatEach}
                        onChange={(e) => {
                          const parsed = parseInt(e.target.value, 10);
                          setRepeatEach(
                            Number.isNaN(parsed) ? 1 : Math.min(500, Math.max(1, parsed))
                          );
                        }}
                        className="w-24 min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono tabular-nums text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                      />
                      <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={dedupe}
                          onChange={(e) => setDedupe(e.target.checked)}
                          className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
                        />
                        <span>Remove duplicate URLs</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              {/* Validation Feedback */}
              {invalidItems.length > 0 && (
                <div className="p-3.5 rounded-lg border border-amber-200 bg-amber-50 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>
                      {invalidItems.length} invalid {invalidItems.length === 1 ? 'entry' : 'entries'} skipped
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-amber-800 font-mono break-all">
                    {invalidItems.slice(0, 3).map((item, i) => (
                      <li key={`${item.rawLine}-${i}`}>
                        {item.rawLine} — {item.reason}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Verified Clickable Preview List */}
              {validItems.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-medium text-slate-600">
                    Verified Clickable Links ({validItems.length}) · {totalRemovedParams} tracking params stripped
                  </p>
                  <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                    {validItems.map((item, idx) => (
                      <div
                        key={`${item.cleanedUrl}-${idx}`}
                        className="p-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <a
                            href={item.cleanedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-700 hover:underline break-all"
                          >
                            <span>{item.cleanedUrl}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                          <p className="text-[11px] text-slate-500 mt-0.5">
                            {item.removedParams.length > 0
                              ? `Stripped: ${item.removedParams.join(', ')}`
                              : 'Clean canonical URL'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Cleaned Output + Copy */}
            <div className="lg:col-span-6 flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                <div className="text-xs text-slate-500 tabular-nums">
                  <span className="font-semibold text-slate-800">
                    {validItems.length} valid {validItems.length === 1 ? 'link' : 'links'}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span>{repeatEach}× repeat</span>
                  <span aria-hidden="true"> · </span>
                  <span>{totalRemovedParams} trackers removed</span>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAll}
                  disabled={!formattedOutput}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied Cleaned Links</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Cleaned Links</span>
                    </>
                  )}
                </button>
              </div>

              <textarea
                readOnly
                aria-label="Cleaned and formatted links output"
                rows={12}
                value={formattedOutput}
                placeholder="Valid cleaned links will appear here..."
                className="w-full flex-1 min-h-[280px] rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

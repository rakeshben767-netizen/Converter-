import { useEffect, useMemo, useState, type RefObject } from 'react';
import {
  Copy,
  Check,
  Download,
  RotateCcw,
  ExternalLink,
  Link2,
  Repeat,
  Type,
  BarChart3,
} from 'lucide-react';
import {
  analyzeTextMetrics,
  copyToClipboard,
  extractAndCleanLinks,
  multiplyText,
  transformCase,
  type CaseTransform,
  type SeparatorMode,
} from '../utils/converterEngine';

export type WorkbenchTab = 'multiplier' | 'case' | 'links' | 'metrics';

export interface ConverterPresetPayload {
  tab: WorkbenchTab;
  input: string;
  count?: number;
  separator?: SeparatorMode;
  caseTransform?: CaseTransform;
  prefix?: string;
  suffix?: string;
}

interface ConverterWorkbenchProps {
  activeTab: WorkbenchTab;
  onTabChange: (tab: WorkbenchTab) => void;
  inputText: string;
  onInputTextChange: (val: string) => void;
  copyCount: number;
  onCopyCountChange: (count: number) => void;
  separator: SeparatorMode;
  onSeparatorChange: (sep: SeparatorMode) => void;
  caseTransform: CaseTransform;
  onCaseTransformChange: (mode: CaseTransform) => void;
  prefix: string;
  onPrefixChange: (val: string) => void;
  suffix: string;
  onSuffixChange: (val: string) => void;
  inputRef: RefObject<HTMLTextAreaElement | null>;
}

const QUICK_COUNTS = [10, 50, 100, 500, 1000, 5000];

const SEPARATOR_OPTIONS: { id: SeparatorMode; label: string }[] = [
  { id: 'newline', label: 'New Line' },
  { id: 'space', label: 'Space' },
  { id: 'comma', label: 'Comma' },
  { id: 'numbered', label: 'Numbered (1.)' },
  { id: 'pipe', label: 'Pipe (|)' },
  { id: 'html-li', label: 'HTML <li>' },
  { id: 'json', label: 'JSON Array' },
];

const CASE_FORMATS: { mode: CaseTransform; label: string }[] = [
  { mode: 'title', label: 'Title Case' },
  { mode: 'sentence', label: 'Sentence case' },
  { mode: 'upper', label: 'UPPERCASE' },
  { mode: 'lower', label: 'lowercase' },
  { mode: 'camel', label: 'camelCase' },
  { mode: 'snake', label: 'snake_case' },
  { mode: 'kebab', label: 'kebab-case' },
  { mode: 'slug', label: 'URL Slug' },
  { mode: 'reverse', label: 'Reversed' },
];

export default function ConverterWorkbench({
  activeTab,
  onTabChange,
  inputText,
  onInputTextChange,
  copyCount,
  onCopyCountChange,
  separator,
  onSeparatorChange,
  caseTransform,
  onCaseTransformChange,
  prefix,
  onPrefixChange,
  suffix,
  onSuffixChange,
  inputRef,
}: ConverterWorkbenchProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [countInputText, setCountInputText] = useState<string>(String(copyCount));
  const [linkOutputFormat, setLinkOutputFormat] = useState<'clean' | 'html' | 'markdown'>('clean');
  const [linkInput, setLinkInput] = useState<string>(
    'Check our launch specs at https://developer.mozilla.org/en-US/docs/Web/API/Clipboard_API?utm_source=newsletter&utm_campaign=launch_2026 and web performance targets at https://web.dev/articles/cls?fbclid=IwAR3x9DemoTrackingParam'
  );

  useEffect(() => {
    setCountInputText((prev) => {
      if (prev === '' && copyCount === 1) return prev;
      return String(copyCount);
    });
  }, [copyCount]);

  const multipliedOutput = useMemo(
    () =>
      multiplyText({
        input: inputText,
        count: copyCount,
        separator,
        caseTransform,
        prefix,
        suffix,
      }),
    [inputText, copyCount, separator, caseTransform, prefix, suffix]
  );

  const outputMetrics = useMemo(
    () => analyzeTextMetrics(multipliedOutput),
    [multipliedOutput]
  );

  const inputMetrics = useMemo(() => analyzeTextMetrics(inputText), [inputText]);

  const extractedLinks = useMemo(
    () => extractAndCleanLinks(linkInput),
    [linkInput]
  );

  const formattedLinksText = useMemo(() => {
    if (extractedLinks.length === 0) return '';
    return extractedLinks
      .map((item) => {
        if (linkOutputFormat === 'html') {
          return `<a href="${item.cleaned}" target="_blank" rel="noopener noreferrer">${item.label}</a>`;
        }
        if (linkOutputFormat === 'markdown') {
          return `[${item.label}](${item.cleaned})`;
        }
        return item.cleaned;
      })
      .join('\n');
  }, [extractedLinks, linkOutputFormat]);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedId(id);
      setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2000);
    }
  };

  const handleDownloadTxt = (content: string, filename: string) => {
    if (!content) return;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleResetMultiplier = () => {
    onInputTextChange('meow');
    onCopyCountChange(100);
    onSeparatorChange('newline');
    onCaseTransformChange('original');
    onPrefixChange('');
    onSuffixChange('');
  };

  const tabs: { id: WorkbenchTab; label: string; icon: typeof Repeat }[] = [
    { id: 'multiplier', label: 'Word Multiplier', icon: Repeat },
    { id: 'case', label: 'Case & Slug', icon: Type },
    { id: 'links', label: 'Link & URL Builder', icon: Link2 },
    { id: 'metrics', label: 'Readability & Bytes', icon: BarChart3 },
  ];

  return (
    <section id="converter" className="py-10 sm:py-14 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
          {/* Workbench Header & Mode Switcher */}
          <div className="p-4 sm:p-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Interactive Converter Workbench
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Multiply one word into 100+ copies, transform cases, clean tracking links, or audit character budgets.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Converter tool modes"
              className="flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 bg-slate-100 rounded-lg overflow-x-auto"
            >
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    onClick={() => onTabChange(tab.id)}
                    className={`inline-flex items-center justify-center gap-2 min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TAB 1: WORD & PHRASE MULTIPLIER */}
          {activeTab === 'multiplier' && (
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
              {/* Left Input & Controls */}
              <div className="lg:col-span-5 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label
                      htmlFor="multiplier-word-input"
                      className="text-sm font-medium text-slate-800"
                    >
                      Source word or phrase
                    </label>
                    <button
                      type="button"
                      onClick={handleResetMultiplier}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset to “meow” × 100</span>
                    </button>
                  </div>
                  <textarea
                    ref={inputRef}
                    id="multiplier-word-input"
                    rows={3}
                    value={inputText}
                    onChange={(e) => onInputTextChange(e.target.value)}
                    placeholder="Type any word or phrase (e.g. meow, #trending, keyword)..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm sm:text-base text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
                  />
                </div>

                {/* Copy Count Controls */}
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <label
                      htmlFor="copy-count-input"
                      className="text-sm font-medium text-slate-800"
                    >
                      How many copies? (1 – 25,000)
                    </label>
                    <input
                      id="copy-count-input"
                      type="number"
                      min={1}
                      max={25000}
                      value={countInputText}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setCountInputText(raw);
                        if (raw === '') {
                          return;
                        }
                        const next = parseInt(raw, 10);
                        if (!Number.isNaN(next)) {
                          onCopyCountChange(Math.min(25000, Math.max(1, next)));
                        }
                      }}
                      onBlur={() => {
                        if (countInputText.trim() === '') {
                          setCountInputText(String(copyCount));
                        } else {
                          const next = parseInt(countInputText, 10);
                          const clamped = Number.isNaN(next)
                            ? 1
                            : Math.min(25000, Math.max(1, next));
                          onCopyCountChange(clamped);
                          setCountInputText(String(clamped));
                        }
                      }}
                      className="w-28 min-h-[40px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-mono tabular-nums text-slate-900 text-right focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                    {QUICK_COUNTS.map((preset) => {
                      const isActive =
                        countInputText !== '' && copyCount === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => {
                            setCountInputText(String(preset));
                            onCopyCountChange(preset);
                          }}
                          className={`min-h-[40px] px-2 py-1.5 rounded-lg text-xs font-mono tabular-nums font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                            isActive
                              ? 'bg-blue-700 text-white border-blue-700'
                              : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {preset.toLocaleString()}×
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Separator Selection */}
                <div>
                  <span className="block text-sm font-medium text-slate-800 mb-2">
                    Output separator format
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {SEPARATOR_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onSeparatorChange(opt.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                          separator === opt.id
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-white text-slate-900 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Case Converter 1-Tap Control */}
                <div>
                  <span className="block text-sm font-medium text-slate-800 mb-2">
                    Case converter
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'original', label: 'Original' },
                        { id: 'upper', label: 'UPPERCASE' },
                        { id: 'lower', label: 'lowercase' },
                        { id: 'title', label: 'Title Case' },
                        { id: 'slug', label: 'url-slug' },
                      ] as const
                    ).map((mode) => (
                      <button
                        key={mode.id}
                        type="button"
                        aria-pressed={caseTransform === mode.id}
                        onClick={() => onCaseTransformChange(mode.id)}
                        className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                          caseTransform === mode.id
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {mode.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Optional Prefix / Suffix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label
                      htmlFor="multiplier-prefix"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      Prefix (e.g. #)
                    </label>
                    <input
                      id="multiplier-prefix"
                      type="text"
                      value={prefix}
                      onChange={(e) => onPrefixChange(e.target.value)}
                      placeholder="Optional"
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="multiplier-suffix"
                      className="block text-xs font-medium text-slate-600 mb-1"
                    >
                      Suffix (e.g. !)
                    </label>
                    <input
                      id="multiplier-suffix"
                      type="text"
                      value={suffix}
                      onChange={(e) => onSuffixChange(e.target.value)}
                      placeholder="Optional"
                      className="w-full min-h-[42px] rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-xs sm:text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                    />
                  </div>
                </div>
              </div>

              {/* Right Live Output Panel */}
              <div className="lg:col-span-7 flex flex-col">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-slate-800">
                      {copyCount.toLocaleString()} copies
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{outputMetrics.words.toLocaleString()} words</span>
                    <span aria-hidden="true">·</span>
                    <span>{outputMetrics.characters.toLocaleString()} chars</span>
                    <span aria-hidden="true">·</span>
                    <span>{(outputMetrics.utf8Bytes / 1024).toFixed(2)} KB UTF-8</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownloadTxt(multipliedOutput, `verbaconvert-${copyCount}-copies.txt`)}
                      disabled={!multipliedOutput}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download .TXT</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy('multiplier-all', multipliedOutput)}
                      disabled={!multipliedOutput}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedId === 'multiplier-all' ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Copied {copyCount.toLocaleString()} Copies</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          <span>Copy All Output</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <textarea
                  readOnly
                  aria-label="Converted multiplied text output"
                  value={multipliedOutput}
                  rows={12}
                  className="w-full flex-1 min-h-[290px] rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>
            </div>
          )}

          {/* TAB 2: CASE & SLUG CONVERTER */}
          {activeTab === 'case' && (
            <div className="p-4 sm:p-6 space-y-6">
              <div>
                <label
                  htmlFor="case-converter-input"
                  className="block text-sm font-medium text-slate-800 mb-2"
                >
                  Enter text, headline, or product title to convert across all formats
                </label>
                <textarea
                  ref={inputRef}
                  id="case-converter-input"
                  rows={3}
                  value={inputText}
                  onChange={(e) => onInputTextChange(e.target.value)}
                  placeholder="Enter any headline or phrase..."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {CASE_FORMATS.map(({ mode, label }) => {
                  const converted = transformCase(inputText, mode);
                  const isCopied = copiedId === `case-${mode}`;
                  return (
                    <div
                      key={mode}
                      className="p-4 rounded-lg border border-slate-200 bg-slate-50 flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-slate-500">{label}</span>
                        <button
                          type="button"
                          onClick={() => handleCopy(`case-${mode}`, converted)}
                          disabled={!converted}
                          className="inline-flex items-center gap-1.5 min-h-[34px] px-2.5 py-1 text-xs font-medium text-slate-800 bg-white border border-slate-200 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-blue-700" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="font-mono text-sm text-slate-900 break-words min-h-[2.5rem]">
                        {converted || '—'}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: LINK & URL BUILDER */}
          {activeTab === 'links' && (
            <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 space-y-4">
                <div>
                  <label
                    htmlFor="link-extractor-input"
                    className="block text-sm font-medium text-slate-800 mb-2"
                  >
                    Paste URLs or raw paragraph containing tracking links
                  </label>
                  <textarea
                    id="link-extractor-input"
                    rows={5}
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    placeholder="Paste any https:// links here..."
                    className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                  />
                </div>

                <div>
                  <span className="block text-sm font-medium text-slate-800 mb-2">
                    Verified Clickable Links Extracted ({extractedLinks.length})
                  </span>
                  {extractedLinks.length === 0 ? (
                    <div className="p-4 rounded-lg border border-dashed border-slate-300 text-sm text-slate-500">
                      No valid http:// or https:// links detected yet. Paste a URL above to sanitize tracking parameters and verify clickability.
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {extractedLinks.map((link, idx) => (
                        <div
                          key={`${link.cleaned}-${idx}`}
                          className="p-3 rounded-lg border border-slate-200 bg-slate-50 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <a
                              href={link.cleaned}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-900 hover:underline break-all"
                            >
                              <span>{link.cleaned}</span>
                              <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                            </a>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {link.removedParams.length > 0
                                ? `Removed tracking params: ${link.removedParams.join(', ')}`
                                : 'Clean canonical URL · No tracking params detected'}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleCopy(`link-${idx}`, link.cleaned)}
                            className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-100 rounded-md shrink-0 self-start sm:self-center cursor-pointer"
                          >
                            {copiedId === `link-${idx}` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-blue-700" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy URL</span>
                              </>
                            )}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                    {(
                      [
                        { id: 'clean', label: 'Clean URLs' },
                        { id: 'html', label: 'HTML <a>' },
                        { id: 'markdown', label: 'Markdown' },
                      ] as const
                    ).map((fmt) => (
                      <button
                        key={fmt.id}
                        type="button"
                        onClick={() => setLinkOutputFormat(fmt.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                          linkOutputFormat === fmt.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {fmt.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy('links-bulk', formattedLinksText)}
                    disabled={!formattedLinksText}
                    className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-40 rounded-lg transition-colors cursor-pointer"
                  >
                    {copiedId === 'links-bulk' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Copied Formatted Links</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Formatted Output</span>
                      </>
                    )}
                  </button>
                </div>

                <textarea
                  readOnly
                  aria-label="Formatted clean link output"
                  rows={10}
                  value={formattedLinksText}
                  className="w-full flex-1 min-h-[240px] rounded-lg border border-slate-200 bg-slate-50 p-4 font-mono text-xs sm:text-sm text-slate-800 leading-relaxed focus:outline-none"
                />
              </div>
            </div>
          )}

          {/* TAB 4: READABILITY, BYTES & PLATFORM LIMITS */}
          {activeTab === 'metrics' && (
            <div className="p-4 sm:p-6 space-y-6">
              <div>
                <label
                  htmlFor="metrics-analyzer-input"
                  className="block text-sm font-medium text-slate-800 mb-2"
                >
                  Paste draft title, SMS copy, or article snippet for real-time UTF-8 &amp; SERP audit
                </label>
                <textarea
                  ref={inputRef}
                  id="metrics-analyzer-input"
                  rows={4}
                  value={inputText}
                  onChange={(e) => onInputTextChange(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm sm:text-base text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  { label: 'Words', value: inputMetrics.words.toLocaleString() },
                  { label: 'Characters', value: inputMetrics.characters.toLocaleString() },
                  { label: 'No Spaces', value: inputMetrics.charactersNoSpaces.toLocaleString() },
                  { label: 'UTF-8 Bytes', value: `${inputMetrics.utf8Bytes.toLocaleString()} B` },
                  {
                    label: 'Read Time (238 WPM)',
                    value: inputMetrics.readingTimeSec > 0 ? `${inputMetrics.readingTimeSec} sec` : '0 sec',
                  },
                  {
                    label: inputMetrics.hasNonGsm ? 'SMS (UCS-2 70ch)' : 'SMS (GSM-7 160ch)',
                    value: `${inputMetrics.hasNonGsm ? inputMetrics.smsUnicodeSegments : inputMetrics.smsGsmSegments} seg`,
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="p-4 rounded-lg border border-slate-200 bg-slate-50"
                  >
                    <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div className="p-4 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Google SERP Title Tag Fit (60 chars max)</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Recommended 50–60 characters (~580px desktop width)
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums font-medium text-slate-800 whitespace-nowrap">
                    {inputMetrics.characters <= 60
                      ? `Within limit (${inputMetrics.characters}/60)`
                      : `Truncates (+${inputMetrics.characters - 60} over)`}
                  </span>
                </div>

                <div className="p-4 rounded-lg border border-slate-200 bg-white flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-900">Meta Description Fit (160 chars max)</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Recommended 140–160 characters for desktop &amp; Android SERPs
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums font-medium text-slate-800 whitespace-nowrap">
                    {inputMetrics.characters <= 160
                      ? `Within limit (${inputMetrics.characters}/160)`
                      : `Truncates (+${inputMetrics.characters - 160} over)`}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

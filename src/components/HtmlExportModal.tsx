import { useMemo, useState } from 'react';
import { X, Copy, Check, Download } from 'lucide-react';
import { copyToClipboard } from '../utils/converterEngine';

interface HtmlExportModalProps {
  open: boolean;
  onClose: () => void;
}

const STANDALONE_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>VerbaConvert — Word Multiplier, Case & Link Converter</title>
  <meta name="description" content="Convert one word into 100 or 10,000+ formatted copies instantly on Android and desktop. Includes case converter, clickable link cleaner, and AdSense-ready slots." />
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=DM+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <style>
    body { font-family: 'DM Sans', system-ui, sans-serif; }
    h1, h2, h3, .font-display { font-family: 'Bricolage Grotesque', system-ui, sans-serif; }
    .font-mono { font-family: 'JetBrains Mono', monospace; }
    .tabular-nums { font-variant-numeric: tabular-nums; }
  </style>
</head>
<body class="bg-slate-50 text-slate-900 antialiased">
  <header class="sticky top-0 z-40 bg-slate-50/95 backdrop-blur border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
      <a href="#top" class="font-display text-xl font-bold tracking-tight whitespace-nowrap">VerbaConvert</a>
      <nav class="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
        <a href="#converter" class="hover:text-slate-900 whitespace-nowrap">Converter</a>
        <a href="#links" class="hover:text-slate-900 whitespace-nowrap">Link Builder</a>
        <a href="#ads" class="hover:text-slate-900 whitespace-nowrap">Ad Specs</a>
      </nav>
      <a href="#converter" class="px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap">Start Converting</a>
    </div>
  </header>

  <main id="top" class="max-w-6xl mx-auto px-4 sm:px-6 py-10 space-y-12">
    <section class="space-y-4 max-w-3xl">
      <p class="text-xs font-medium text-slate-500">Android &amp; Desktop Responsive · Ad-Ready HTML Landing Page</p>
      <h1 class="font-display text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-tight">
        Turn one word into 100 or 10,000 formatted copies in one click.
      </h1>
      <p class="text-base sm:text-lg text-slate-600">
        Enter any word such as <code class="font-mono bg-slate-200 px-1.5 py-0.5 rounded text-slate-900">meow</code>, choose how many copies you need (100, 500, 1,000+), format separators, clean URLs, and copy instantly.
      </p>
    </section>

    <section id="converter" class="bg-white border border-slate-200 rounded-xl p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div class="lg:col-span-5 space-y-4">
        <div>
          <label for="vc-input" class="block text-sm font-medium text-slate-800 mb-1.5">Source Word or Phrase</label>
          <textarea id="vc-input" rows="3" class="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-700">meow</textarea>
        </div>
        <div class="flex items-center justify-between gap-3">
          <label for="vc-count" class="text-sm font-medium text-slate-800">Copy Count (1–25,000)</label>
          <input id="vc-count" type="number" min="1" max="25000" value="100" class="w-28 min-h-[42px] rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-mono tabular-nums text-right" />
        </div>
        <div class="grid grid-cols-3 sm:grid-cols-5 gap-2">
          <button type="button" data-count="10" class="vc-preset min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono hover:bg-slate-100">10x</button>
          <button type="button" data-count="50" class="vc-preset min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono hover:bg-slate-100">50x</button>
          <button type="button" data-count="100" class="vc-preset min-h-[40px] rounded-lg border border-blue-700 bg-blue-700 text-white text-xs font-mono">100x</button>
          <button type="button" data-count="500" class="vc-preset min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono hover:bg-slate-100">500x</button>
          <button type="button" data-count="1000" class="vc-preset min-h-[40px] rounded-lg border border-slate-200 bg-slate-50 text-xs font-mono hover:bg-slate-100">1,000x</button>
        </div>
        <div>
          <label for="vc-sep" class="block text-sm font-medium text-slate-800 mb-1.5">Separator Format</label>
          <select id="vc-sep" class="w-full min-h-[42px] rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="newline">New Line</option>
            <option value="space">Space</option>
            <option value="comma">Comma (, )</option>
            <option value="numbered">Numbered List (1.)</option>
          </select>
        </div>
      </div>

      <div class="lg:col-span-7 flex flex-col">
        <div class="flex items-center justify-between gap-3 mb-2">
          <span id="vc-stats" class="text-xs text-slate-500 font-mono tabular-nums">100 copies</span>
          <button id="vc-copy" type="button" class="min-h-[42px] px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg">Copy All Output</button>
        </div>
        <textarea id="vc-output" readonly rows="10" class="w-full flex-1 rounded-lg border border-slate-200 bg-slate-50 p-3.5 font-mono text-xs sm:text-sm text-slate-800"></textarea>
      </div>
    </section>

    <!-- IAB CLS-0 Responsive Advertisement Slot -->
    <aside id="ads" aria-label="Advertisement" class="max-w-[760px] mx-auto bg-white border border-slate-200 rounded-xl p-3 text-center">
      <p class="text-xs text-slate-500 pb-2 border-b border-slate-100">Advertisement · 728×90 Desktop / 320×50 Android</p>
      <div class="min-h-[76px] flex items-center justify-center bg-slate-50 border border-dashed border-slate-200 rounded-lg mt-2 text-xs text-slate-500">
        Place Google AdSense &lt;ins class="adsbygoogle"&gt; unit here (CLS 0.00 reserved height)
      </div>
    </aside>
  </main>

  <script>
    const inputEl = document.getElementById('vc-input');
    const countEl = document.getElementById('vc-count');
    const sepEl = document.getElementById('vc-sep');
    const outputEl = document.getElementById('vc-output');
    const statsEl = document.getElementById('vc-stats');
    const copyBtn = document.getElementById('vc-copy');

    function render() {
      const text = inputEl.value;
      const count = Math.max(1, Math.min(25000, parseInt(countEl.value, 10) || 1));
      const sep = sepEl.value;
      let result = '';
      if (text) {
        if (sep === 'numbered') {
          result = Array.from({ length: count }, (_, i) => (i + 1) + '. ' + text).join('\\n');
        } else {
          const glue = sep === 'space' ? ' ' : sep === 'comma' ? ', ' : '\\n';
          result = Array.from({ length: count }, () => text).join(glue);
        }
      }
      outputEl.value = result;
      statsEl.textContent = count.toLocaleString() + ' copies · ' + result.length.toLocaleString() + ' chars';
    }

    document.querySelectorAll('.vc-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        countEl.value = btn.dataset.count;
        render();
      });
    });

    [inputEl, countEl, sepEl].forEach((el) => el.addEventListener('input', render));

    copyBtn.addEventListener('click', async () => {
      if (!outputEl.value) return;
      try {
        await navigator.clipboard.writeText(outputEl.value);
      } catch {
        outputEl.select();
        document.execCommand('copy');
      }
      copyBtn.textContent = 'Copied ' + countEl.value + ' Copies!';
      setTimeout(() => (copyBtn.textContent = 'Copy All Output'), 1800);
    });

    render();
  </script>
</body>
</html>`;

export default function HtmlExportModal({ open, onClose }: HtmlExportModalProps) {
  const [copied, setCopied] = useState(false);

  const lineCount = useMemo(() => STANDALONE_HTML.split('\n').length, []);

  if (!open) return null;

  const handleCopyHtml = async () => {
    const ok = await copyToClipboard(STANDALONE_HTML);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownloadHtml = () => {
    const blob = new Blob([STANDALONE_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadAdsTxt = () => {
    const adsTxtContent =
      '# Replace pub-0000000000000000 with your Google AdSense Publisher ID\ngoogle.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0\n';
    const blob = new Blob([adsTxtContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ads.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="html-export-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
    >
      <div className="w-full max-w-3xl bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden flex flex-col max-h-[88vh]">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="html-export-title" className="font-display text-lg font-bold text-slate-900">
              Export Website Files (index.html + ads.txt)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
              Complete responsive HTML + Tailwind + Vanilla JS ({lineCount} lines) · Upload directly to your .com hosting
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex-1 bg-slate-50">
          <pre className="p-4 rounded-lg bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto leading-relaxed">
            <code>{STANDALONE_HTML}</code>
          </pre>
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={handleDownloadAdsTxt}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download ads.txt</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadHtml}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download index.html</span>
          </button>
          <button
            type="button"
            onClick={handleCopyHtml}
            className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Complete HTML' : 'Copy Complete HTML'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

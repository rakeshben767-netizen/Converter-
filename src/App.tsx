import { useRef, useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ConverterWorkbench, {
  type ConverterPresetPayload,
  type WorkbenchTab,
} from './components/ConverterWorkbench';
import AdSlot from './components/AdSlot';
import TrendingPresets from './components/TrendingPresets';
import ResearchGuides from './components/ResearchGuides';
import FaqAndFooter from './components/FaqAndFooter';
import HtmlExportModal from './components/HtmlExportModal';
import type { CaseTransform, SeparatorMode } from './utils/converterEngine';

export default function App() {
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('multiplier');
  const [inputText, setInputText] = useState<string>('meow');
  const [copyCount, setCopyCount] = useState<number>(100);
  const [separator, setSeparator] = useState<SeparatorMode>('newline');
  const [caseTransform, setCaseTransform] = useState<CaseTransform>('original');
  const [prefix, setPrefix] = useState<string>('');
  const [suffix, setSuffix] = useState<string>('');
  const [htmlModalOpen, setHtmlModalOpen] = useState<boolean>(false);

  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const scrollToConverterAndFocus = () => {
    const el = document.getElementById('converter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTimeout(() => {
      inputRef.current?.focus();
    }, 350);
  };

  const handleApplyPreset = (preset: ConverterPresetPayload) => {
    setActiveTab(preset.tab);
    setInputText(preset.input);
    if (preset.count !== undefined) setCopyCount(preset.count);
    if (preset.separator !== undefined) setSeparator(preset.separator);
    if (preset.caseTransform !== undefined) setCaseTransform(preset.caseTransform);
    if (preset.prefix !== undefined) setPrefix(preset.prefix);
    if (preset.suffix !== undefined) setSuffix(preset.suffix);
    scrollToConverterAndFocus();
  };

  const handleQuickMeow100 = () => {
    handleApplyPreset({
      tab: 'multiplier',
      input: 'meow',
      count: 100,
      separator: 'newline',
      caseTransform: 'original',
      prefix: '',
      suffix: '',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onStartConverting={scrollToConverterAndFocus} />

      <main className="flex-1">
        <HeroSection
          onFocusConverter={scrollToConverterAndFocus}
          onQuickMeow100={handleQuickMeow100}
        />

        <ConverterWorkbench
          activeTab={activeTab}
          onTabChange={setActiveTab}
          inputText={inputText}
          onInputTextChange={setInputText}
          copyCount={copyCount}
          onCopyCountChange={setCopyCount}
          separator={separator}
          onSeparatorChange={setSeparator}
          caseTransform={caseTransform}
          onCaseTransformChange={setCaseTransform}
          prefix={prefix}
          onPrefixChange={setPrefix}
          suffix={suffix}
          onSuffixChange={setSuffix}
          inputRef={inputRef}
        />

        {/* Responsive Leaderboard Ad Placement (728x90 Desktop / 320x50 Android) */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-6">
          <AdSlot
            variant="leaderboard"
            slotId="5920384710"
            label="Advertisement"
          />
        </div>

        <TrendingPresets onApplyPreset={handleApplyPreset} />

        <ResearchGuides />

        <FaqAndFooter onOpenHtmlModal={() => setHtmlModalOpen(true)} />
      </main>

      <HtmlExportModal
        open={htmlModalOpen}
        onClose={() => setHtmlModalOpen(false)}
      />
    </div>
  );
}

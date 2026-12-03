export type SeparatorMode =
  | 'newline'
  | 'space'
  | 'comma'
  | 'numbered'
  | 'pipe'
  | 'html-li'
  | 'json';

export type CaseTransform =
  | 'original'
  | 'upper'
  | 'lower'
  | 'title'
  | 'sentence'
  | 'camel'
  | 'snake'
  | 'kebab'
  | 'slug'
  | 'reverse';

export interface MultiplierOptions {
  input: string;
  count: number;
  separator: SeparatorMode;
  caseTransform: CaseTransform;
  prefix: string;
  suffix: string;
}

export interface TextMetrics {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  lines: number;
  utf8Bytes: number;
  readingTimeSec: number;
  smsGsmSegments: number;
  smsUnicodeSegments: number;
  hasNonGsm: boolean;
}

export interface ExtractedLink {
  raw: string;
  cleaned: string;
  hostname: string;
  removedParams: string[];
  label: string;
}

export function transformCase(text: string, mode: CaseTransform): string {
  if (!text) return '';
  switch (mode) {
    case 'original':
      return text;
    case 'upper':
      return text.toUpperCase();
    case 'lower':
      return text.toLowerCase();
    case 'title':
      return text.replace(
        /\w\S*/g,
        (word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
      );
    case 'sentence':
      return text
        .toLowerCase()
        .replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
    case 'camel': {
      const words = text
        .trim()
        .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
        .split(/[\s_-]+/)
        .filter(Boolean);
      return words
        .map((w, i) =>
          i === 0
            ? w.toLowerCase()
            : w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
        )
        .join('');
    }
    case 'snake': {
      const words = text
        .trim()
        .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
        .split(/[\s_-]+/)
        .filter(Boolean);
      return words.map((w) => w.toLowerCase()).join('_');
    }
    case 'kebab': {
      const words = text
        .trim()
        .replace(/[^a-zA-Z0-9\s_-]+/g, ' ')
        .split(/[\s_-]+/)
        .filter(Boolean);
      return words.map((w) => w.toLowerCase()).join('-');
    }
    case 'slug':
      return text
        .normalize('NFKD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
    case 'reverse':
      return Array.from(text).reverse().join('');
    default:
      return text;
  }
}

export function multiplyText(options: MultiplierOptions): string {
  const { input, count, separator, caseTransform, prefix, suffix } = options;
  if (!input.trim() && input.length === 0) return '';

  const safeCount = Math.max(1, Math.min(25000, Math.floor(count) || 1));
  const transformed = transformCase(input, caseTransform);
  const wrapped = `${prefix}${transformed}${suffix}`;

  if (separator === 'json') {
    const arr = Array.from({ length: safeCount }, () => wrapped);
    return JSON.stringify(arr, null, 2);
  }

  if (separator === 'html-li') {
    const escaped = wrapped
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
    const items = Array.from({ length: safeCount }, () => `  <li>${escaped}</li>`);
    return `<ul>\n${items.join('\n')}\n</ul>`;
  }

  if (separator === 'numbered') {
    return Array.from(
      { length: safeCount },
      (_, idx) => `${idx + 1}. ${wrapped}`
    ).join('\n');
  }

  const glueMap: Record<Exclude<SeparatorMode, 'json' | 'html-li' | 'numbered'>, string> = {
    newline: '\n',
    space: ' ',
    comma: ', ',
    pipe: ' | ',
  };

  return Array.from({ length: safeCount }, () => wrapped).join(
    glueMap[separator]
  );
}

const TRACKING_PARAMS = new Set([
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

export function extractAndCleanLinks(rawText: string): ExtractedLink[] {
  const urlRegex = /https?:\/\/[^\s<>"'`)\]]+/gi;
  const matches = rawText.match(urlRegex) || [];
  const unique = Array.from(new Set(matches));

  return unique.map((rawUrl) => {
    try {
      const parsed = new URL(rawUrl);
      const removedParams: string[] = [];
      for (const key of Array.from(parsed.searchParams.keys())) {
        if (TRACKING_PARAMS.has(key.toLowerCase()) || key.toLowerCase().startsWith('utm_')) {
          removedParams.push(key);
          parsed.searchParams.delete(key);
        }
      }
      const cleaned = parsed.toString();
      const pathLabel =
        parsed.pathname && parsed.pathname !== '/'
          ? `${parsed.hostname.replace(/^www\./, '')}${parsed.pathname}`
          : parsed.hostname.replace(/^www\./, '');

      return {
        raw: rawUrl,
        cleaned,
        hostname: parsed.hostname,
        removedParams,
        label: pathLabel.length > 48 ? `${pathLabel.slice(0, 45)}...` : pathLabel,
      };
    } catch {
      return {
        raw: rawUrl,
        cleaned: rawUrl,
        hostname: 'external-link',
        removedParams: [],
        label: rawUrl,
      };
    }
  });
}

export function analyzeTextMetrics(text: string): TextMetrics {
  if (!text) {
    return {
      words: 0,
      characters: 0,
      charactersNoSpaces: 0,
      lines: 0,
      utf8Bytes: 0,
      readingTimeSec: 0,
      smsGsmSegments: 0,
      smsUnicodeSegments: 0,
      hasNonGsm: false,
    };
  }

  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/).length : 0;
  const characters = Array.from(text).length;
  const charactersNoSpaces = Array.from(text.replace(/\s/g, '')).length;
  const lines = text.split(/\r\n|\r|\n/).length;
  const utf8Bytes = new TextEncoder().encode(text).length;

  // Based on Brysbaert (2019) meta-analysis: 238 WPM silent adult reading speed
  const readingTimeSec = words > 0 ? Math.max(1, Math.ceil((words / 238) * 60)) : 0;

  // Detect non-ASCII / Unicode characters requiring UCS-2 SMS encoding (70 chars/segment)
  const hasNonGsm = /[^\x00-\x7F]/.test(text);
  const smsGsmSegments = characters === 0 ? 0 : characters <= 160 ? 1 : Math.ceil(characters / 153);
  const smsUnicodeSegments = characters === 0 ? 0 : characters <= 70 ? 1 : Math.ceil(characters / 67);

  return {
    words,
    characters,
    charactersNoSpaces,
    lines,
    utf8Bytes,
    readingTimeSec,
    smsGsmSegments,
    smsUnicodeSegments,
    hasNonGsm,
  };
}

export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text) return false;
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below for restricted Android WebViews
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    textarea.style.top = '0';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

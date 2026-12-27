import {
  CULINARY_PHRASE_REPLACEMENTS,
  CULINARY_WORD_MAP,
  EXACT_HINDI_PHRASES,
} from '../data/cakeHindiDictionary';

const translationCache = new Map<string, string>();

// Pre-sort multi-word phrases longest-first for accurate greedy replacement
const SORTED_PHRASES = [...CULINARY_PHRASE_REPLACEMENTS].sort(
  (a, b) => b[0].length - a[0].length,
);

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const PHRASE_REGEXES: Array<{regex: RegExp; replacement: string}> = SORTED_PHRASES.map(
  ([eng, hin]) => ({
    regex: new RegExp(`(?<![A-Za-z])${escapeRegExp(eng)}(?![A-Za-z])`, 'gi'),
    replacement: hin,
  }),
);

// Matches tokens that MUST be preserved verbatim (emails, URLs, brand names, temperatures, measurements)
const PROTECTED_TOKEN_REGEX =
  /(?:CRAVE\s*&\s*COOK|https?:\/\/\S+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\d+(?:[.,/–-]\d+)?\s*(?:°[CF]|kcal|mg|mcg|kg|ml|oz|lb|cm|mm|g\b|%|×))/gi;

/**
 * Translates an English culinary/UI string into clean Hindi while keeping
 * numbers, temperatures (180°C / 350°F), gram/ml measurements, fractions,
 * emails, and the CRAVE & COOK brand name 100% accurate and intact.
 */
export function translateCakeTextToHindi(rawText: string): string {
  if (!rawText) return rawText;

  const trimmed = rawText.trim();
  if (!trimmed) return rawText;

  // Preserve pure numbers, punctuation, symbols, or already-Devanagari strings
  if (!/[A-Za-z]/.test(trimmed)) return rawText;

  // Preserve email addresses & URLs verbatim
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed) || /^https?:\/\//i.test(trimmed)) {
    return rawText;
  }

  // Check cache first
  const cached = translationCache.get(rawText);
  if (cached !== undefined) return cached;

  const leadingSpace = rawText.match(/^\s*/)?.[0] ?? '';
  const trailingSpace = rawText.match(/\s*$/)?.[0] ?? '';

  // 1. Exact phrase / heading / cake title lookup (case-insensitive, stripping trailing punctuation)
  const lowerClean = trimmed.toLowerCase().replace(/\s+/g, ' ');
  const exactDirect = EXACT_HINDI_PHRASES[lowerClean];
  if (exactDirect) {
    const out = `${leadingSpace}${exactDirect}${trailingSpace}`;
    translationCache.set(rawText, out);
    return out;
  }

  // Exact lookup ignoring trailing colon, arrow, or question mark
  const punctMatch = trimmed.match(/^(.*?)([:?!→&]+)$/);
  if (punctMatch) {
    const baseLower = punctMatch[1].trim().toLowerCase().replace(/\s+/g, ' ');
    const exactBase = EXACT_HINDI_PHRASES[baseLower];
    if (exactBase) {
      const out = `${leadingSpace}${exactBase}${punctMatch[2]}${trailingSpace}`;
      translationCache.set(rawText, out);
      return out;
    }
  }

  // 2. Dynamic pattern translations (e.g., "Step 1", "Scaled for 12 servings", "100% Eggless")
  let working = trimmed;

  // Protect measurements, temperatures, emails, URLs, and CRAVE & COOK brand
  const protectedTokens: string[] = [];
  working = working.replace(PROTECTED_TOKEN_REGEX, (match) => {
    const idx = protectedTokens.length;
    protectedTokens.push(match);
    return `\uE000${idx}\uE001`;
  });

  // Translate common dynamic UI patterns cleanly
  working = working
    .replace(/\bStep\s+(\d+)\b/gi, 'चरण $1')
    .replace(/\bPart\s+(\d+)\b/gi, 'भाग $1')
    .replace(/\bFAQ\s*#?(\d+)\b/gi, 'प्रश्न $1')
    .replace(/\b(\d+)\s*-\s*inch\b/gi, '$1-इंच')
    .replace(/\b(\d+)\s*inch\b/gi, '$1 इंच')
    .replace(/\b(\d+)\s*(?:mins|minutes)\b/gi, '$1 मिनट')
    .replace(/\b(\d+)\s*(?:min|minute)\b/gi, '$1 मिनट')
    .replace(/\b(\d+)\s*(?:hrs|hours)\b/gi, '$1 घंटे')
    .replace(/\b(\d+)\s*(?:hr|hour)\b/gi, '$1 घंटा')
    .replace(/\b(\d+)\s*servings?\b/gi, '$1 सर्विंग्स')
    .replace(/\b(\d+)\s*slices?\b/gi, '$1 स्लाइस')
    .replace(/\b(\d+)\s*days?\b/gi, '$1 दिन')
    .replace(/\b(\d+)\s*months?\b/gi, '$1 महीने')
    .replace(/\bBrowse\s+All\s+(\d+)\s+Recipes\b/gi, 'सभी $1 रेसिपीज़ देखें')
    .replace(/\bScaled\s+from\s+(\d+)\s+to\s+(\d+)\b/gi, '$1 से $2 सर्विंग्स के लिए स्केल किया गया')
    .replace(/\bShowing\s+ingredients\s+for\s+(\d+)\b/gi, '$1 सर्विंग्स की सामग्री दिखाई जा रही है');

  // 3. Apply multi-word culinary phrase replacements
  for (const {regex, replacement} of PHRASE_REGEXES) {
    working = working.replace(regex, replacement);
  }

  // 4. Apply word-level culinary vocabulary replacements
  working = working.replace(/\b[A-Za-z]+(?:-[A-Za-z]+)?\b/g, (word) => {
    const lower = word.toLowerCase();
    const mapped = CULINARY_WORD_MAP[lower];
    return mapped ?? word;
  });

  // 5. Restore protected tokens verbatim
  working = working.replace(/\uE000(\d+)\uE001/g, (_, idxStr) => {
    return protectedTokens[Number(idxStr)] ?? '';
  });

  const finalResult = `${leadingSpace}${working}${trailingSpace}`;

  // Cap cache size to prevent unbounded memory growth
  if (translationCache.size > 8000) {
    translationCache.clear();
  }
  translationCache.set(rawText, finalResult);
  return finalResult;
}

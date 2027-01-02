import React, {useMemo, useState} from 'react';
import {
  ArrowLeftRight,
  Calculator,
  Check,
  Copy,
  Flame,
  Info,
  Minus,
  Plus,
  RotateCcw,
  Scale,
} from 'lucide-react';
import {
  PUNJABI_CHHOLE_INGREDIENTS,
  PUNJABI_CHHOLE_META,
  PunjabiChholeLang,
  calculatePunjabiChholeNutrition,
  formatScaledChholeQuantity,
} from '../data/punjabiChholeMasalaArticle';

const SERVING_PRESETS = [2, 4, 6, 8, 12, 16, 20];

interface ServingCalculatorProps {
  lang: PunjabiChholeLang;
  servings: number;
  onChangeServings: (next: number) => void;
}

export const PunjabiChholeServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onChangeServings,
}) => {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  const clamp = (val: number) =>
    Math.max(
      PUNJABI_CHHOLE_META.minServings,
      Math.min(PUNJABI_CHHOLE_META.maxServings, Math.round(val)),
    );

  const potGuidance = useMemo(() => {
    if (servings <= 4) {
      return isHi
        ? '1–4 सर्विंग के लिए 3-लीटर प्रेशर कुकर और मध्यम कड़ाही पर्याप्त है।'
        : 'For 1–4 servings, a 3-litre pressure cooker and medium kadhai work comfortably.';
    }
    if (servings <= 10) {
      return isHi
        ? '5–10 सर्विंग के लिए 5-लीटर प्रेशर कुकर और चौड़ी भारी कड़ाही इस्तेमाल करें ताकि प्याज़-टमाटर मसाला समान रूप से भुने।'
        : 'For 5–10 servings, use a 5-litre pressure cooker and a wide heavy kadhai so the onion-tomato masala roasts evenly.';
    }
    return isHi
      ? 'पार्टी बैच (11–20 सर्विंग) के लिए चनों को दो बैच में उबालें और बड़ी हांडी या कड़ाही में पकाएं—गैस की आंच मध्यम-धीमी ही रखें।'
      : 'For party batches (11–20 servings), boil chickpeas in two batches if needed and simmer in a large Dutch oven or deep handi—keep heat levels steady.';
  }, [servings, isHi]);

  const handleCopyScaled = async () => {
    const header = isHi
      ? `${PUNJABI_CHHOLE_META.titleHi} — सामग्री (${servings} सर्विंग)`
      : `${PUNJABI_CHHOLE_META.title} — Ingredients (${servings} ${servings === 1 ? 'serving' : 'servings'})`;
    const lines = PUNJABI_CHHOLE_INGREDIENTS.map((ing) => {
      const qty = formatScaledChholeQuantity(ing, servings, lang);
      const name = isHi ? ing.name.hi : ing.name.en;
      return `• ${qty} ${name}`;
    });
    try {
      await navigator.clipboard.writeText([header, ...lines].join('\n'));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="serving-calculator"
      aria-labelledby="chhole-serving-calc-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="chhole-serving-calc-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'सर्विंग कैलकुलेटर (1–20 सर्विंग)' : 'Serving Calculator (1–20 Servings)'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? `चयनित मात्रा: ${servings} सर्विंग — सभी सामग्री अपने-आप स्केल हो जाती हैं।`
                : `Selected: ${servings} ${servings === 1 ? 'serving' : 'servings'} — ingredients and nutrition scale automatically.`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeServings(PUNJABI_CHHOLE_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'रीसेट' : 'Reset'}
          </button>
          <button
            type="button"
            onClick={handleCopyScaled}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi ? 'कॉपी हो गया' : 'Copied'}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                {isHi ? 'सामग्री कॉपी करें' : 'Copy Ingredients'}
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5 items-center">
        <div>
          <label
            htmlFor="punjabi-chhole-servings-input"
            className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2"
          >
            {isHi ? 'सर्विंग चुनें' : 'Servings'}
          </label>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onChangeServings(clamp(servings - 1))}
              disabled={servings <= PUNJABI_CHHOLE_META.minServings}
              aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-[#1f1235] dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="punjabi-chhole-servings-input"
              type="number"
              min={PUNJABI_CHHOLE_META.minServings}
              max={PUNJABI_CHHOLE_META.maxServings}
              value={servings}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) onChangeServings(clamp(parsed));
              }}
              className="h-10 w-24 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] text-center text-base font-bold text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
            />
            <button
              type="button"
              onClick={() => onChangeServings(clamp(servings + 1))}
              disabled={servings >= PUNJABI_CHHOLE_META.maxServings}
              aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-[#1f1235] dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              {isHi ? 'सर्विंग' : servings === 1 ? 'serving' : 'servings'}
            </span>
          </div>

          <input
            type="range"
            min={PUNJABI_CHHOLE_META.minServings}
            max={PUNJABI_CHHOLE_META.maxServings}
            value={servings}
            onChange={(e) => onChangeServings(clamp(Number(e.target.value)))}
            aria-label={isHi ? 'सर्विंग स्लाइडर' : 'Servings slider'}
            className="mt-3 w-full accent-[#EC278F] cursor-pointer"
          />

          <div className="mt-3 flex flex-wrap gap-1.5">
            {SERVING_PRESETS.map((preset) => {
              const active = servings === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChangeServings(preset)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[#EC278F] text-white'
                      : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-[#64257E]/15'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-[#faf5fc] dark:bg-white/5 border border-[#64257E]/15 p-4 space-y-2.5 text-xs sm:text-sm text-gray-700 dark:text-gray-200">
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-[#EC278F] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'पकाने का समय और आंच स्थिर रखें:' : 'Cooking time & heat stay steady:'}
              </strong>{' '}
              {isHi
                ? 'सर्विंग बढ़ाने पर प्रेशर कुकिंग समय या आंच को गुणा न करें—हमेशा चने की नरमी जांचें।'
                : 'Do not multiply cooking time or flame intensity with servings—always test chickpea softness directly.'}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-[#64257E] dark:text-[#f472b6] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{potGuidance}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

type ConversionMode =
  | 'g-to-cups'
  | 'cups-to-g'
  | 'g-to-tbsp'
  | 'g-to-tsp'
  | 'ml-to-cups'
  | 'cups-to-ml'
  | 'oz-to-g'
  | 'c-to-f'
  | 'f-to-c';

interface IngredientDensity {
  id: string;
  label: {en: string; hi: string};
  gramsPerCup: number;
}

const CHHOLE_INGREDIENT_DENSITIES: IngredientDensity[] = [
  {id: 'chickpeas-dry', label: {en: 'Dried Kabuli Chickpeas (Chana)', hi: 'सूखे काबुली चने'}, gramsPerCup: 200},
  {id: 'chopped-onion', label: {en: 'Finely Chopped Red Onions', hi: 'बारीक कटे लाल प्याज़'}, gramsPerCup: 150},
  {id: 'tomato-puree', label: {en: 'Fresh Tomato Puree', hi: 'ताज़ा टमाटर प्यूरी'}, gramsPerCup: 240},
  {id: 'chole-masala', label: {en: 'Punjabi Chole Masala Powder', hi: 'पंजाबी छोले मसाला पाउडर'}, gramsPerCup: 144},
  {id: 'coriander-powder', label: {en: 'Coriander Powder (Dhania)', hi: 'धनिया पाउडर'}, gramsPerCup: 120},
  {id: 'red-chilli', label: {en: 'Kashmiri Red Chilli Powder', hi: 'कश्मीरी लाल मिर्च पाउडर'}, gramsPerCup: 144},
  {id: 'anardana', label: {en: 'Roasted Anardana Powder', hi: 'भुना अनारदाना पाउडर'}, gramsPerCup: 144},
  {id: 'cooking-oil', label: {en: 'Mustard / Vegetable Oil', hi: 'सरसों / कुकिंग ऑयल'}, gramsPerCup: 218},
  {id: 'water', label: {en: 'Water / Chickpea Broth', hi: 'पानी / छोले का स्टॉक'}, gramsPerCup: 240},
];

const CONVERSION_MODES: Array<{
  id: ConversionMode;
  label: {en: string; hi: string};
  inputUnit: {en: string; hi: string};
  defaultValue: string;
  needsIngredient: boolean;
}> = [
  {id: 'g-to-cups', label: {en: 'Grams → Cups', hi: 'ग्राम → कप'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '200', needsIngredient: true},
  {id: 'cups-to-g', label: {en: 'Cups → Grams', hi: 'कप → ग्राम'}, inputUnit: {en: 'cups', hi: 'कप'}, defaultValue: '1', needsIngredient: true},
  {id: 'g-to-tbsp', label: {en: 'Grams → Tablespoons', hi: 'ग्राम → बड़ा चम्मच'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '15', needsIngredient: true},
  {id: 'g-to-tsp', label: {en: 'Grams → Teaspoons', hi: 'ग्राम → छोटा चम्मच'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '6', needsIngredient: true},
  {id: 'ml-to-cups', label: {en: 'Millilitres → Cups', hi: 'मि.ली. → कप'}, inputUnit: {en: 'ml', hi: 'मि.ली.'}, defaultValue: '720', needsIngredient: false},
  {id: 'cups-to-ml', label: {en: 'Cups → Millilitres', hi: 'कप → मि.ली.'}, inputUnit: {en: 'cups', hi: 'कप'}, defaultValue: '3', needsIngredient: false},
  {id: 'oz-to-g', label: {en: 'Ounces → Grams', hi: 'औंस → ग्राम'}, inputUnit: {en: 'oz', hi: 'औंस'}, defaultValue: '7', needsIngredient: false},
  {id: 'c-to-f', label: {en: 'Celsius → Fahrenheit', hi: 'सेल्सियस → फ़ारेनहाइट'}, inputUnit: {en: '°C', hi: '°C'}, defaultValue: '74', needsIngredient: false},
  {id: 'f-to-c', label: {en: 'Fahrenheit → Celsius', hi: 'फ़ारेनहाइट → सेल्सियस'}, inputUnit: {en: '°F', hi: '°F'}, defaultValue: '165', needsIngredient: false},
];

export const PunjabiChholeGramsToCupsConverter: React.FC<{lang: PunjabiChholeLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [ingredientId, setIngredientId] = useState<string>('chickpeas-dry');
  const [rawInput, setRawInput] = useState<string>('200');

  const activeMode = CONVERSION_MODES.find((m) => m.id === mode) ?? CONVERSION_MODES[0];
  const activeIngredient =
    CHHOLE_INGREDIENT_DENSITIES.find((d) => d.id === ingredientId) ??
    CHHOLE_INGREDIENT_DENSITIES[0];

  const handleModeChange = (nextMode: ConversionMode) => {
    setMode(nextMode);
    const meta = CONVERSION_MODES.find((m) => m.id === nextMode);
    if (meta) setRawInput(meta.defaultValue);
  };

  const result = useMemo(() => {
    const val = Number(rawInput);
    if (Number.isNaN(val) || rawInput.trim() === '') {
      return {primary: '—', note: ''};
    }

    const gPerCup = activeIngredient.gramsPerCup;
    const gPerTbsp = gPerCup / 16;
    const gPerTsp = gPerCup / 48;

    switch (mode) {
      case 'g-to-cups': {
        const cups = val / gPerCup;
        return {
          primary: `${cups.toFixed(2)} ${isHi ? 'कप' : 'cups'}`,
          note: isHi
            ? `लगभग ${(cups * 16).toFixed(1)} बड़े चम्मच (${activeIngredient.label.hi}: ${gPerCup} ग्राम/कप)`
            : `Approx. ${(cups * 16).toFixed(1)} tbsp (${activeIngredient.label.en}: ${gPerCup} g/cup)`,
        };
      }
      case 'cups-to-g': {
        const grams = val * gPerCup;
        return {
          primary: `${Math.round(grams)} ${isHi ? 'ग्राम' : 'g'}`,
          note: isHi
            ? `${(grams / 28.3495).toFixed(2)} औंस (${activeIngredient.label.hi})`
            : `${(grams / 28.3495).toFixed(2)} oz (${activeIngredient.label.en})`,
        };
      }
      case 'g-to-tbsp': {
        const tbsp = val / gPerTbsp;
        return {
          primary: `${tbsp.toFixed(2)} ${isHi ? 'बड़े चम्मच' : 'tbsp'}`,
          note: isHi
            ? `${(tbsp * 3).toFixed(1)} छोटे चम्मच (${gPerTbsp.toFixed(1)} ग्राम/बड़ा चम्मच)`
            : `${(tbsp * 3).toFixed(1)} tsp (${gPerTbsp.toFixed(1)} g/tbsp)`,
        };
      }
      case 'g-to-tsp': {
        const tsp = val / gPerTsp;
        return {
          primary: `${tsp.toFixed(2)} ${isHi ? 'छोटे चम्मच' : 'tsp'}`,
          note: isHi
            ? `${(tsp / 3).toFixed(2)} बड़े चम्मच (${gPerTsp.toFixed(1)} ग्राम/छोटा चम्मच)`
            : `${(tsp / 3).toFixed(2)} tbsp (${gPerTsp.toFixed(1)} g/tsp)`,
        };
      }
      case 'ml-to-cups': {
        const cups = val / 240;
        return {
          primary: `${cups.toFixed(2)} ${isHi ? 'कप' : 'cups'}`,
          note: isHi
            ? `1 स्टैंडर्ड कप = 240 मि.ली. (लगभग ${(val / 15).toFixed(1)} बड़े चम्मच)`
            : `1 standard cup = 240 ml (approx. ${(val / 15).toFixed(1)} tbsp)`,
        };
      }
      case 'cups-to-ml': {
        const ml = val * 240;
        return {
          primary: `${Math.round(ml)} ${isHi ? 'मि.ली.' : 'ml'}`,
          note: isHi ? '1 स्टैंडर्ड कप = 240 मि.ली.' : 'Based on 1 standard cup = 240 ml',
        };
      }
      case 'oz-to-g': {
        const grams = val * 28.3495;
        return {
          primary: `${grams.toFixed(1)} ${isHi ? 'ग्राम' : 'g'}`,
          note: isHi ? '1 औंस = 28.35 ग्राम' : '1 oz = 28.35 g',
        };
      }
      case 'c-to-f': {
        const f = (val * 9) / 5 + 32;
        return {
          primary: `${Math.round(f)}°F`,
          note: isHi ? `सटीक मान: ${f.toFixed(1)}°F` : `Exact: ${f.toFixed(1)}°F`,
        };
      }
      case 'f-to-c': {
        const c = ((val - 32) * 5) / 9;
        return {
          primary: `${Math.round(c)}°C`,
          note: isHi ? `सटीक मान: ${c.toFixed(1)}°C` : `Exact: ${c.toFixed(1)}°C`,
        };
      }
    }
  }, [rawInput, mode, activeIngredient, isHi]);

  return (
    <section
      id="grams-converter"
      aria-labelledby="chhole-converter-heading"
      className="scroll-mt-24 rounded-2xl border border-[#64257E]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
          <Scale className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="chhole-converter-heading"
            className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'ग्राम से कप कन्वर्टर' : 'Grams to Cups Converter'}
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {isHi
              ? 'काबुली चने, प्याज़, टमाटर प्यूरी, मसालों, तेल व तापमान के लिए सटीक रसोई कन्वर्टर।'
              : 'Ingredient-specific conversions for chickpeas, onions, tomato puree, spices, oil, and cooking temperatures.'}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Conversion modes">
        {CONVERSION_MODES.map((m) => {
          const active = m.id === mode;
          return (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleModeChange(m.id)}
              className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-[#64257E] text-white'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-[#EC278F]/15 hover:text-[#64257E] dark:hover:text-white'
              }`}
            >
              {isHi ? m.label.hi : m.label.en}
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        {activeMode.needsIngredient ? (
          <div>
            <label
              htmlFor="chhole-converter-ingredient"
              className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5"
            >
              {isHi ? 'सामग्री चुनें' : 'Ingredient'}
            </label>
            <select
              id="chhole-converter-ingredient"
              value={ingredientId}
              onChange={(e) => setIngredientId(e.target.value)}
              className="h-10 w-full rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] px-3 text-sm text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
            >
              {CHHOLE_INGREDIENT_DENSITIES.map((d) => (
                <option key={d.id} value={d.id}>
                  {isHi ? d.label.hi : d.label.en}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-gray-200 dark:border-white/15 px-3 py-2.5 text-xs text-gray-600 dark:text-gray-300 flex items-center gap-2">
            <ArrowLeftRight className="h-4 w-4 text-[#EC278F] shrink-0" aria-hidden="true" />
            <span>
              {mode === 'c-to-f' || mode === 'f-to-c'
                ? isHi
                  ? 'खाना पकाने का तापमान रूपांतरण'
                  : 'Cooking temperature conversion'
                : isHi
                  ? 'मानक रसोई माप रूपांतरण'
                  : 'Standard kitchen volume / weight conversion'}
            </span>
          </div>
        )}

        <div>
          <label
            htmlFor="chhole-converter-value"
            className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5"
          >
            {isHi ? `मात्रा (${activeMode.inputUnit.hi})` : `Amount (${activeMode.inputUnit.en})`}
          </label>
          <input
            id="chhole-converter-value"
            type="number"
            step="any"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="h-10 w-full rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] px-3 text-sm font-semibold text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
          />
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#64257E]/10 to-[#EC278F]/10 border border-[#EC278F]/25 px-4 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64257E] dark:text-[#f472b6]">
            {isHi ? 'परिणाम' : 'Converted Result'}
          </div>
          <div className="text-xl font-extrabold text-[#1f1235] dark:text-white leading-tight mt-0.5">
            {result.primary}
          </div>
          {result.note && (
            <div className="text-[11px] text-gray-600 dark:text-gray-300 mt-0.5">{result.note}</div>
          )}
        </div>
      </div>
    </section>
  );
};

export const PunjabiChholeNutritionCalculator: React.FC<{
  lang: PunjabiChholeLang;
  servings: number;
  onChangeServings: (next: number) => void;
}> = ({lang, servings, onChangeServings}) => {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<'perServing' | 'totalBatch'>('perServing');

  const {perServing, totalBatch} = useMemo(
    () => calculatePunjabiChholeNutrition(servings),
    [servings],
  );

  const active = viewMode === 'perServing' ? perServing : totalBatch;

  const metrics = [
    {label: isHi ? 'कैलोरी' : 'Calories', value: `${active.calories}`, unit: 'kcal', highlight: true},
    {label: isHi ? 'प्रोटीन' : 'Protein', value: `${active.protein}`, unit: 'g'},
    {label: isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates', value: `${active.carbohydrates}`, unit: 'g'},
    {label: isHi ? 'कुल वसा (फैट)' : 'Total Fat', value: `${active.totalFat}`, unit: 'g'},
    {label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat', value: `${active.saturatedFat}`, unit: 'g'},
    {label: isHi ? 'फाइबर' : 'Fibre', value: `${active.fibre}`, unit: 'g'},
    {label: isHi ? 'शुगर' : 'Sugar', value: `${active.sugar}`, unit: 'g'},
    {label: isHi ? 'सोडियम' : 'Sodium', value: `${active.sodium}`, unit: 'mg'},
  ];

  return (
    <section
      id="nutrition-calculator"
      aria-labelledby="chhole-nutrition-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="chhole-nutrition-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'पोषण और कैलोरी कैलकुलेटर' : 'Nutrition & Calorie Calculator'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? `अनुमानित मान — पंजाबी छोले मसाला (${servings} सर्विंग के लिए, बिना भटूरे/चावल)`
                : `Estimated values for Punjabi Chhole Masala (${servings} ${servings === 1 ? 'serving' : 'servings'}, excluding bhature/rice)`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg bg-gray-100 dark:bg-white/10 p-1">
            <button
              type="button"
              onClick={() => setViewMode('perServing')}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                viewMode === 'perServing'
                  ? 'bg-[#64257E] text-white'
                  : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              {isHi ? 'प्रति सर्विंग' : 'Per Serving'}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('totalBatch')}
              className={`rounded-md px-3 py-1 text-xs font-semibold transition-colors ${
                viewMode === 'totalBatch'
                  ? 'bg-[#64257E] text-white'
                  : 'text-gray-700 dark:text-gray-200'
              }`}
            >
              {isHi ? `कुल (${servings})` : `Total (${servings})`}
            </button>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 px-2 py-1">
            <button
              type="button"
              onClick={() => onChangeServings(Math.max(1, servings - 1))}
              aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
              className="p-0.5 text-gray-600 dark:text-gray-300 hover:text-[#EC278F]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[2rem] text-center text-xs font-bold text-[#1f1235] dark:text-white">
              {servings}
            </span>
            <button
              type="button"
              onClick={() => onChangeServings(Math.min(20, servings + 1))}
              aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
              className="p-0.5 text-gray-600 dark:text-gray-300 hover:text-[#EC278F]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={`rounded-xl border p-3.5 ${
              m.highlight
                ? 'border-[#EC278F]/35 bg-gradient-to-br from-[#64257E]/10 to-[#EC278F]/10'
                : 'border-gray-100 dark:border-white/10 bg-[#faf7fc] dark:bg-white/5'
            }`}
          >
            <div className="text-xs font-medium text-gray-600 dark:text-gray-300">{m.label}</div>
            <div className="mt-1 flex items-baseline gap-1">
              <span className="text-xl font-extrabold text-[#1f1235] dark:text-white">
                {m.value}
              </span>
              <span className="text-xs font-semibold text-[#64257E] dark:text-[#f472b6]">
                {m.unit}
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
        {isHi
          ? 'नोट: सभी पोषण मान वास्तविक रेसिपी सामग्री और मानक खाद्य डेटा के आधार पर अनुमानित हैं; तेल, नमक और साथ परोसे जाने वाले भटूरे/पूरी के अनुसार वास्तविक मान बदल सकते हैं।'
          : 'Note: All nutrition figures are estimates calculated from the listed recipe ingredients using standard USDA food composition data and vary with oil, salt, and accompaniments.'}
      </p>
    </section>
  );
};

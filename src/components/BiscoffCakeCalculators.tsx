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
  Thermometer,
} from 'lucide-react';
import {
  BISCOFF_CAKE_INGREDIENTS,
  BISCOFF_CAKE_META,
  BiscoffCakeLang,
  calculateBiscoffNutrition,
  formatScaledBiscoffQuantity,
} from '../data/biscoffCakeArticle';

const SERVING_PRESETS = [4, 6, 8, 12, 16, 20];

interface ServingCalculatorProps {
  lang: BiscoffCakeLang;
  servings: number;
  onChangeServings: (next: number) => void;
}

export const BiscoffServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onChangeServings,
}) => {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  const clamp = (val: number) =>
    Math.max(
      BISCOFF_CAKE_META.minServings,
      Math.min(BISCOFF_CAKE_META.maxServings, Math.round(val)),
    );

  const panGuidance = useMemo(() => {
    if (servings <= 6) {
      return isHi
        ? '1–6 स्लाइस के लिए दो 6-इंच (15 सेमी) गोल केक टिन या एक 8-इंच सिंगल लेयर टिन इस्तेमाल करें; ओवन तापमान 175°C (350°F) ही रखें।'
        : 'For 1 to 6 slices, bake in two 6-inch (15 cm) round tins or one 8-inch single layer; keep the oven steady at 175°C (350°F).';
    }
    if (servings <= 14) {
      return isHi
        ? '7–14 स्लाइस के लिए दो 8-इंच (20 सेमी) गोल केक टिन इस दो-लेयर केक के लिए एकदम सही हैं।'
        : 'For 7 to 14 slices, two standard 8-inch (20 cm) round cake tins give balanced layer height and clean slicing.';
    }
    return isHi
      ? '15–20 स्लाइस के लिए दो 9-इंच (23 सेमी) गोल टिन या तीन 8-इंच लेयर में बांटकर बेक करें ताकि टिन ओवरफ्लो न हों।'
      : 'For 15 to 20 slices, divide the batter across two 9-inch (23 cm) tins or three 8-inch tins so the layers bake evenly without overflowing.';
  }, [servings, isHi]);

  const handleCopyScaled = async () => {
    const header = isHi
      ? `${BISCOFF_CAKE_META.titleHi} — सामग्री (${servings} स्लाइस)`
      : `${BISCOFF_CAKE_META.title} — Ingredients (${servings} ${servings === 1 ? 'slice' : 'slices'})`;
    const lines = BISCOFF_CAKE_INGREDIENTS.map((ing) => {
      const qty = formatScaledBiscoffQuantity(ing, servings, lang);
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
      aria-labelledby="biscoff-serving-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="biscoff-serving-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'सर्विंग कैलकुलेटर (1–20 स्लाइस)' : 'Serving Calculator (1–20 Servings)'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? `चयनित मात्रा: ${servings} स्लाइस — सभी स्पंज, फ्रॉस्टिंग और टॉपिंग की मात्रा अपने-आप अपडेट होती है।`
                : `Selected: ${servings} ${servings === 1 ? 'serving' : 'servings'} — sponge, buttercream, and nutrition update automatically.`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeServings(BISCOFF_CAKE_META.baseServings)}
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
            htmlFor="biscoff-servings-input"
            className="block text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400 mb-2"
          >
            {isHi ? 'स्लाइस / सर्विंग चुनें' : 'Servings (Slices)'}
          </label>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onChangeServings(clamp(servings - 1))}
              disabled={servings <= BISCOFF_CAKE_META.minServings}
              aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-[#1f1235] dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
            >
              <Minus className="h-4 w-4" />
            </button>
            <input
              id="biscoff-servings-input"
              type="number"
              min={BISCOFF_CAKE_META.minServings}
              max={BISCOFF_CAKE_META.maxServings}
              value={servings}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) onChangeServings(clamp(parsed));
              }}
              className="h-10 w-24 rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] text-center text-base font-bold tabular-nums text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
            />
            <button
              type="button"
              onClick={() => onChangeServings(clamp(servings + 1))}
              disabled={servings >= BISCOFF_CAKE_META.maxServings}
              aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-[#1f1235] dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
            >
              <Plus className="h-4 w-4" />
            </button>
            <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
              {isHi ? 'स्लाइस' : servings === 1 ? 'slice' : 'slices'}
            </span>
          </div>

          <input
            type="range"
            min={BISCOFF_CAKE_META.minServings}
            max={BISCOFF_CAKE_META.maxServings}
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
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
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
            <Thermometer className="h-4 w-4 text-[#EC278F] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#1f1235] dark:text-white">
                {isHi ? 'ओवन तापमान स्थिर रहता है:' : 'Oven temperature stays constant:'}
              </strong>{' '}
              {isHi
                ? '175°C (350°F) — सर्विंग बदलने पर तापमान या बेक समय गुणा न करें।'
                : 'Always bake at 175°C (350°F). Never multiply oven temperature or baking time when scaling servings.'}
            </p>
          </div>
          <div className="flex items-start gap-2">
            <Info className="h-4 w-4 text-[#64257E] dark:text-[#f472b6] shrink-0 mt-0.5" aria-hidden="true" />
            <p>{panGuidance}</p>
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

const BISCOFF_DENSITIES: IngredientDensity[] = [
  {id: 'flour', label: {en: 'All-Purpose Flour (Maida)', hi: 'मैदा (ऑल-पर्पस फ्लोर)'}, gramsPerCup: 120},
  {id: 'biscoff-spread', label: {en: 'Smooth Lotus Biscoff Spread', hi: 'स्मूद लोटस बिस्कॉफ स्प्रेड'}, gramsPerCup: 270},
  {id: 'biscuit-crumbs', label: {en: 'Finely Ground Biscoff Crumbs', hi: 'बारीक पिसे बिस्कॉफ क्रम्ब्स'}, gramsPerCup: 135},
  {id: 'brown-sugar', label: {en: 'Light Brown Sugar (Packed)', hi: 'लाइट ब्राउन शुगर'}, gramsPerCup: 205},
  {id: 'icing-sugar', label: {en: 'Sifted Icing Sugar', hi: 'छनी आइसिंग शुगर'}, gramsPerCup: 124},
  {id: 'butter', label: {en: 'Unsalted Butter', hi: 'अनसॉल्टेड मक्खन'}, gramsPerCup: 227},
  {id: 'yogurt', label: {en: 'Plain Full-Fat Yogurt (Curd)', hi: 'सादा गाढ़ा दही'}, gramsPerCup: 245},
  {id: 'oil', label: {en: 'Neutral Vegetable Oil', hi: 'कुकिंग ऑयल'}, gramsPerCup: 218},
];

const CONVERSION_MODES: Array<{
  id: ConversionMode;
  label: {en: string; hi: string};
  inputUnit: {en: string; hi: string};
  defaultValue: string;
  needsIngredient: boolean;
}> = [
  {id: 'g-to-cups', label: {en: 'Grams → Cups', hi: 'ग्राम → कप'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '240', needsIngredient: true},
  {id: 'cups-to-g', label: {en: 'Cups → Grams', hi: 'कप → ग्राम'}, inputUnit: {en: 'cups', hi: 'कप'}, defaultValue: '2', needsIngredient: true},
  {id: 'g-to-tbsp', label: {en: 'Grams → Tablespoons', hi: 'ग्राम → बड़ा चम्मच'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '90', needsIngredient: true},
  {id: 'g-to-tsp', label: {en: 'Grams → Teaspoons', hi: 'ग्राम → छोटा चम्मच'}, inputUnit: {en: 'g', hi: 'ग्राम'}, defaultValue: '15', needsIngredient: true},
  {id: 'ml-to-cups', label: {en: 'Millilitres → Cups', hi: 'मि.ली. → कप'}, inputUnit: {en: 'ml', hi: 'मि.ली.'}, defaultValue: '200', needsIngredient: false},
  {id: 'cups-to-ml', label: {en: 'Cups → Millilitres', hi: 'कप → मि.ली.'}, inputUnit: {en: 'cups', hi: 'कप'}, defaultValue: '1', needsIngredient: false},
  {id: 'oz-to-g', label: {en: 'Ounces → Grams', hi: 'औंस → ग्राम'}, inputUnit: {en: 'oz', hi: 'औंस'}, defaultValue: '8', needsIngredient: false},
  {id: 'c-to-f', label: {en: 'Celsius → Fahrenheit', hi: 'सेल्सियस → फ़ारेनहाइट'}, inputUnit: {en: '°C', hi: '°C'}, defaultValue: '175', needsIngredient: false},
  {id: 'f-to-c', label: {en: 'Fahrenheit → Celsius', hi: 'फ़ारेनहाइट → सेल्सियस'}, inputUnit: {en: '°F', hi: '°F'}, defaultValue: '350', needsIngredient: false},
];

export const BiscoffGramsToCupsConverter: React.FC<{lang: BiscoffCakeLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [ingredientId, setIngredientId] = useState<string>('flour');
  const [rawInput, setRawInput] = useState<string>('240');

  const activeMode = CONVERSION_MODES.find((m) => m.id === mode) ?? CONVERSION_MODES[0];
  const activeIngredient =
    BISCOFF_DENSITIES.find((d) => d.id === ingredientId) ?? BISCOFF_DENSITIES[0];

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
          note: isHi
            ? `सटीक मान: ${f.toFixed(1)}°F (यह केक 175°C / 350°F पर बेक होता है)`
            : `Exact: ${f.toFixed(1)}°F (This Biscoff cake bakes at 175°C / 350°F)`,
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
      aria-labelledby="biscoff-converter-heading"
      className="scroll-mt-24 rounded-2xl border border-[#64257E]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
          <Scale className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="biscoff-converter-heading"
            className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'ग्राम से कप कन्वर्टर' : 'Grams to Cups Converter'}
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {isHi
              ? 'मैदा, बिस्कॉफ स्प्रेड, बिस्किट क्रम्ब्स, ब्राउन शुगर, आइसिंग शुगर, मक्खन और ओवन तापमान के लिए सटीक कन्वर्टर।'
              : 'Ingredient-specific conversions for flour, Biscoff spread, fine biscuit crumbs, sugars, butter, and oven temperature.'}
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
              htmlFor="biscoff-converter-ingredient"
              className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5"
            >
              {isHi ? 'सामग्री चुनें' : 'Ingredient'}
            </label>
            <select
              id="biscoff-converter-ingredient"
              value={ingredientId}
              onChange={(e) => setIngredientId(e.target.value)}
              className="h-10 w-full rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] px-3 text-sm text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
            >
              {BISCOFF_DENSITIES.map((d) => (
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
                  ? 'ओवन तापमान रूपांतरण'
                  : 'Oven temperature conversion'
                : isHi
                  ? 'मानक बेकिंग माप रूपांतरण'
                  : 'Standard baking volume and weight conversion'}
            </span>
          </div>
        )}

        <div>
          <label
            htmlFor="biscoff-converter-value"
            className="block text-xs font-semibold text-gray-600 dark:text-gray-300 mb-1.5"
          >
            {isHi ? `मात्रा (${activeMode.inputUnit.hi})` : `Amount (${activeMode.inputUnit.en})`}
          </label>
          <input
            id="biscoff-converter-value"
            type="number"
            step="any"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            className="h-10 w-full rounded-xl border border-gray-200 dark:border-white/15 bg-white dark:bg-[#1f1533] px-3 text-sm font-semibold tabular-nums text-[#1f1235] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]/40"
          />
        </div>

        <div className="rounded-xl bg-gradient-to-br from-[#64257E]/10 to-[#EC278F]/10 border border-[#EC278F]/25 px-4 py-2.5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-[#64257E] dark:text-[#f472b6]">
            {isHi ? 'परिणाम' : 'Converted Result'}
          </div>
          <div className="text-xl font-extrabold tabular-nums text-[#1f1235] dark:text-white leading-tight mt-0.5">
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

export const BiscoffNutritionCalculator: React.FC<{
  lang: BiscoffCakeLang;
  servings: number;
  onChangeServings: (next: number) => void;
}> = ({lang, servings, onChangeServings}) => {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<'perServing' | 'totalBatch'>('perServing');

  const {perServing, totalBatch} = useMemo(
    () => calculateBiscoffNutrition(servings),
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
      aria-labelledby="biscoff-nutrition-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="biscoff-nutrition-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'पोषण और कैलोरी कैलकुलेटर' : 'Nutrition & Calorie Calculator'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? `अनुमानित मान — फ्रॉस्टेड बिस्कॉफ केक ड्रिप व बिस्किट सहित (${servings} स्लाइस)`
                : `Estimated values for frosted Biscoff cake with drip and biscuits (${servings} ${servings === 1 ? 'slice' : 'slices'})`}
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
              {isHi ? 'प्रति स्लाइस' : 'Per Slice'}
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
            <span className="min-w-[2rem] text-center text-xs font-bold tabular-nums text-[#1f1235] dark:text-white">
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
              <span className="text-xl font-extrabold tabular-nums text-[#1f1235] dark:text-white">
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
          ? 'नोट: पोषण मान मानक खाद्य डेटा से निकाले गए अनुमान हैं और बिस्कॉफ स्प्रेड, मक्खन, क्रीम व स्लाइस के आकार के अनुसार बदल सकते हैं।'
          : 'Note: Nutrition figures are estimates calculated from the listed ingredient weights using standard food composition data and vary by slice size and ingredient brands.'}
      </p>
    </section>
  );
};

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
  EASY_3ING_CHOC_CONVERTER_INGREDIENTS,
  EASY_3ING_CHOC_INGREDIENTS,
  EASY_3ING_CHOC_META,
  Easy3IngChocLang,
  calculateEasy3IngChocNutrition,
  formatScaledEasy3IngChocQuantity,
} from '../data/easyThreeIngredientChocolateCakeArticle';

interface ServingCalculatorProps {
  lang: Easy3IngChocLang;
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const Easy3IngChocServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const isHi = lang === 'hi';
  const clamp = (val: number) =>
    Math.max(
      EASY_3ING_CHOC_META.minServings,
      Math.min(EASY_3ING_CHOC_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / EASY_3ING_CHOC_META.baseServings;

  const panAndBakeAdvice = useMemo(() => {
    if (servings <= 4) {
      return isHi
        ? 'छोटा बैच (1–4 स्लाइस): 4 से 5 इंच (10–13 सेमी) का पार्चमेंट लगा टिन या 2–4 रमैकिन इस्तेमाल करें और 170°C (340°F) पर 16–20 मिनट बेक करें (टूथपिक से चेक करें)।'
        : 'Small batch (1–4 slices): bake in a 4- to 5-inch (10–13 cm) lined round tin or 2–4 ramekins at 170°C (340°F) for 16–20 minutes until a toothpick comes out clean.';
    }
    if (servings <= 10) {
      return isHi
        ? 'स्टैंडर्ड बैच (5–10 स्लाइस): 6 इंच (15 सेमी) का पार्चमेंट लगा गोल केक टिन इस्तेमाल करें और 170°C (340°F) पर 25 मिनट बेक करें (22वें मिनट से टूथपिक से चेक करें)।'
        : 'Standard batch (5–10 slices): bake in one 6-inch (15 cm) parchment-lined round cake tin at 170°C (340°F) for 25 minutes—begin checking for doneness at minute 22.';
    }
    if (servings <= 14) {
      return isHi
        ? 'मीडियम-लार्ज बैच (11–14 स्लाइस): 8 इंच (20 सेमी) का गोल केक टिन लें और 170°C (340°F) पर 26–30 मिनट बेक करें (बेकिंग समय दोगुना नहीं होता)।'
        : 'Medium-large batch (11–14 slices): bake in one 8-inch (20 cm) lined round cake tin at 170°C (340°F) for 26–30 minutes (baking time does not double with batch size).';
    }
    return isHi
      ? 'पार्टी बैच (15–20 स्लाइस): बैटर को दो 6 इंच (15 सेमी) गोल टिन में बराबर बांटें और 170°C (340°F) पर 25–28 मिनट बेक करें (ओवन तापमान हमेशा 170°C / 340°F ही रखें)।'
      : 'Party batch (15–20 slices): divide batter evenly between two 6-inch (15 cm) lined round tins and bake at 170°C (340°F) for 25–28 minutes—keep oven temperature constant at 170°C (340°F).';
  }, [servings, isHi]);

  const baseThreeIngredients = EASY_3ING_CHOC_INGREDIENTS.filter((i) => !i.optional);

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'इंटरैक्टिव स्केलिंग टूल (1–20 स्लाइस)' : 'Interactive Scaling Tool (1–20 Slices)'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'सर्विंग कैलकुलेटर' : 'Serving Calculator'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? '1 से 20 स्लाइस तक मात्रा चुनें—तीनों मुख्य सामग्री ग्राम और कप/अंडों की माप के साथ तुरंत अपडेट हो जाएंगी।'
              : 'Scale smoothly from 1 to 20 slices—all three main ingredients recalculate instantly in practical grams and household measures.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(EASY_3ING_CHOC_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? `रीसेट (${EASY_3ING_CHOC_META.baseServings})`
              : `Reset (${EASY_3ING_CHOC_META.baseServings})`}
          </button>
          <button
            type="button"
            onClick={onCopyIngredients}
            className="bg-cc-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
          >
            {copiedIngredients ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copiedIngredients
              ? isHi
                ? 'सामग्री कॉपी हो गई'
                : 'Copied Ingredients'
              : isHi
                ? 'सामग्री कॉपी करें'
                : 'Copy Ingredients'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E]">
        <div className="md:col-span-5 flex items-center gap-3">
          <button
            type="button"
            aria-label={isHi ? 'स्लाइस कम करें' : 'Decrease slices'}
            onClick={() => onServingsChange(clamp(servings - 1))}
            disabled={servings <= EASY_3ING_CHOC_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="choc3-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              {isHi ? 'चुने गए स्लाइस' : 'Target Slices'}
            </label>
            <input
              id="choc3-servings-input"
              type="number"
              min={EASY_3ING_CHOC_META.minServings}
              max={EASY_3ING_CHOC_META.maxServings}
              value={servings}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) {
                  onServingsChange(clamp(parsed));
                }
              }}
              className="mt-0.5 w-20 text-center font-mono-tabular text-2xl font-extrabold rounded-xl border border-[#76127F]/20 bg-white py-1 text-[#4D075B] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
          </div>

          <button
            type="button"
            aria-label={isHi ? 'स्लाइस बढ़ाएं' : 'Increase slices'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= EASY_3ING_CHOC_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2]">
            <span>{isHi ? '1 स्लाइस' : '1 slice'}</span>
            <span className="font-mono-tabular rounded-full bg-white px-2.5 py-0.5 border border-[#76127F]/16 text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
              {scaleFactor.toFixed(2)}× {isHi ? 'मूल बैच' : 'base batch'}
            </span>
            <span>{isHi ? '20 स्लाइस' : '20 slices'}</span>
          </div>

          <input
            type="range"
            aria-label={isHi ? 'स्लाइस की संख्या चुनें' : 'Select number of slices'}
            min={EASY_3ING_CHOC_META.minServings}
            max={EASY_3ING_CHOC_META.maxServings}
            value={servings}
            onChange={(e) => onServingsChange(clamp(Number(e.target.value)))}
            className="w-full accent-[#EC278F] cursor-pointer"
          />

          <div className="flex flex-wrap gap-1.5">
            {[4, 8, 12, 16, 20].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onServingsChange(preset)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  servings === preset
                    ? 'bg-cc-purple-btn text-white shadow-sm'
                    : 'bg-white border border-[#76127F]/16 text-[#4D075B] hover:border-[#EC278F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9DDF2]'
                }`}
              >
                {preset} {isHi ? 'स्लाइस' : 'slices'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Scaled Summary of ONLY the 3 Main Ingredients for the selected serving */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
        {baseThreeIngredients.map((ing) => (
          <div
            key={ing.id}
            className="rounded-2xl border border-[#76127F]/14 bg-[#FFF7FC] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
              {ing.name[lang]}
            </p>
            <p className="mt-1 font-mono-tabular text-base font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {formatScaledEasy3IngChocQuantity(ing, servings, lang)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <span>{panAndBakeAdvice}</span>
      </p>
    </div>
  );
};

type ConversionMode = 'g-to-cups' | 'cups-to-g' | 'g-to-tbsp' | 'g-to-tsp' | 'ml-to-cups' | 'oz-to-g';

export const Easy3IngChocGramsToCupsConverter: React.FC<{lang: Easy3IngChocLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [ingredientId, setIngredientId] = useState<string>(
    EASY_3ING_CHOC_CONVERTER_INGREDIENTS[0].id,
  );
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [amountInput, setAmountInput] = useState<string>('200');
  const [tempValue, setTempValue] = useState<string>('170');
  const [tempFrom, setTempFrom] = useState<'C' | 'F'>('C');
  const [copiedResult, setCopiedResult] = useState(false);

  const selectedIngredient = useMemo(
    () =>
      EASY_3ING_CHOC_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      EASY_3ING_CHOC_CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );

  const numericAmount = Number(amountInput);
  const isValidAmount = amountInput.trim() !== '' && !Number.isNaN(numericAmount) && numericAmount >= 0;

  const conversionOutput = useMemo(() => {
    if (!isValidAmount) {
      return {
        primary: '—',
        secondary: isHi
          ? 'सही रूपांतरण देखने के लिए 0 या उससे बड़ी संख्या दर्ज करें।'
          : 'Enter a valid non-negative number to convert.',
      };
    }

    const gPerCup = selectedIngredient.gramsPerCup;
    const gPerTbsp = gPerCup / 16;
    const gPerTsp = gPerCup / 48;

    switch (mode) {
      case 'g-to-cups': {
        const cups = numericAmount / gPerCup;
        const tbsp = cups * 16;
        return {
          primary: `${cups.toFixed(2)} ${isHi ? 'कप' : 'cups'}`,
          secondary: isHi
            ? `${numericAmount} g ${selectedIngredient.label.hi} ≈ ${cups.toFixed(2)} कप (लगभग ${tbsp.toFixed(1)} बड़े चम्मच)`
            : `${numericAmount} g ${selectedIngredient.label.en} ≈ ${cups.toFixed(2)} US cups (about ${tbsp.toFixed(1)} tbsp)`,
        };
      }
      case 'cups-to-g': {
        const grams = numericAmount * gPerCup;
        const oz = grams / 28.3495;
        return {
          primary: `${Math.round(grams)} g`,
          secondary: isHi
            ? `${numericAmount} कप ${selectedIngredient.label.hi} ≈ ${Math.round(grams)} ग्राम (${oz.toFixed(1)} oz)`
            : `${numericAmount} US cups ${selectedIngredient.label.en} ≈ ${Math.round(grams)} g (${oz.toFixed(1)} oz)`,
        };
      }
      case 'g-to-tbsp': {
        const tbsp = numericAmount / gPerTbsp;
        const tsp = numericAmount / gPerTsp;
        return {
          primary: `${tbsp.toFixed(1)} ${isHi ? 'बड़े चम्मच' : 'tbsp'}`,
          secondary: isHi
            ? `${numericAmount} g ≈ ${tbsp.toFixed(1)} बड़े चम्मच (${tsp.toFixed(1)} छोटे चम्मच)`
            : `${numericAmount} g ≈ ${tbsp.toFixed(1)} tbsp (${tsp.toFixed(1)} tsp)`,
        };
      }
      case 'g-to-tsp': {
        const tsp = numericAmount / gPerTsp;
        return {
          primary: `${tsp.toFixed(1)} ${isHi ? 'छोटे चम्मच' : 'tsp'}`,
          secondary: isHi
            ? `${numericAmount} g ≈ ${tsp.toFixed(1)} छोटे चम्मच`
            : `${numericAmount} g ≈ ${tsp.toFixed(1)} tsp`,
        };
      }
      case 'ml-to-cups': {
        const cups = numericAmount / 240;
        const tbsp = numericAmount / 15;
        return {
          primary: `${cups.toFixed(2)} ${isHi ? 'कप' : 'cups'}`,
          secondary: isHi
            ? `${numericAmount} ml ≈ ${cups.toFixed(2)} स्टैंडर्ड कप (${tbsp.toFixed(1)} बड़े चम्मच)`
            : `${numericAmount} ml ≈ ${cups.toFixed(2)} US cups (${tbsp.toFixed(1)} tbsp)`,
        };
      }
      case 'oz-to-g': {
        const grams = numericAmount * 28.3495;
        return {
          primary: `${Math.round(grams)} g`,
          secondary: isHi
            ? `${numericAmount} oz ≈ ${Math.round(grams)} ग्राम`
            : `${numericAmount} oz ≈ ${Math.round(grams)} g`,
        };
      }
    }
  }, [isValidAmount, numericAmount, mode, selectedIngredient, isHi]);

  const numericTemp = Number(tempValue);
  const convertedTemp = useMemo(() => {
    if (tempValue.trim() === '' || Number.isNaN(numericTemp)) return '—';
    if (tempFrom === 'C') {
      const roundedOvenF = Math.round(((numericTemp * 9) / 5 + 32) / 5) * 5;
      return `${roundedOvenF}°F`;
    }
    const roundedOvenC = Math.round((((numericTemp - 32) * 5) / 9) / 5) * 5;
    return `${roundedOvenC}°C`;
  }, [tempValue, numericTemp, tempFrom]);

  const handleSwapDirection = () => {
    if (mode === 'g-to-cups') setMode('cups-to-g');
    else if (mode === 'cups-to-g') setMode('g-to-cups');
    else setMode('g-to-cups');
  };

  const handleReset = () => {
    setIngredientId(EASY_3ING_CHOC_CONVERTER_INGREDIENTS[0].id);
    setMode('g-to-cups');
    setAmountInput('200');
    setTempValue('170');
    setTempFrom('C');
  };

  const handleCopyResult = async () => {
    const text = `${conversionOutput.primary} — ${conversionOutput.secondary}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedResult(true);
      window.setTimeout(() => setCopiedResult(false), 2200);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'सटीक बेकिंग कन्वर्टर' : 'Ingredient-Specific Kitchen Converter'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'ग्राम से कप और तापमान कन्वर्टर' : 'Grams to Cups & Temperature Converter'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'कटी डार्क चॉकलेट, सेल्फ-रेज़िंग मैदा, कोको पाउडर और ओवन तापमान को तुरंत बदलें।'
              : 'Convert chopped dark chocolate, self-raising flour, cocoa powder, and oven temperatures accurately.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSwapDirection}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'बदलें (g ↔ कप)' : 'Swap g ↔ cups'}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'रीसेट' : 'Reset'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E] space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="choc3-conv-ingredient"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'सामग्री चुनें' : 'Ingredient'}
              </label>
              <select
                id="choc3-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {EASY_3ING_CHOC_CONVERTER_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="choc3-conv-mode"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'रूपांतरण प्रकार' : 'Conversion'}
              </label>
              <select
                id="choc3-conv-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as ConversionMode)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                <option value="g-to-cups">{isHi ? 'ग्राम → कप' : 'Grams → Cups'}</option>
                <option value="cups-to-g">{isHi ? 'कप → ग्राम' : 'Cups → Grams'}</option>
                <option value="g-to-tbsp">{isHi ? 'ग्राम → बड़े चम्मच (tbsp)' : 'Grams → Tablespoons'}</option>
                <option value="g-to-tsp">{isHi ? 'ग्राम → छोटे चम्मच (tsp)' : 'Grams → Teaspoons'}</option>
                <option value="ml-to-cups">{isHi ? 'मिली (ml) → कप' : 'Milliliters → Cups'}</option>
                <option value="oz-to-g">{isHi ? 'औंस (oz) → ग्राम' : 'Ounces → Grams'}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="choc3-conv-amount"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'मात्रा दर्ज करें' : 'Amount'}
              </label>
              <input
                id="choc3-conv-amount"
                type="number"
                min={0}
                step="any"
                value={amountInput}
                onChange={(e) => setAmountInput(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 font-mono-tabular text-sm font-bold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-4 border border-[#76127F]/14 dark:bg-[#31123B] dark:border-[#5E286D]">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                {isHi ? 'परिणाम' : 'Converted Result'}
              </p>
              <p className="font-mono-tabular text-2xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
                {conversionOutput.primary}
              </p>
              <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1">
                {conversionOutput.secondary}
              </p>
            </div>

            <button
              type="button"
              onClick={handleCopyResult}
              className="bg-cc-cta inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 transition cursor-pointer"
            >
              {copiedResult ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {copiedResult
                ? isHi
                  ? 'कॉपी हो गया'
                  : 'Copied Result'
                : isHi
                  ? 'परिणाम कॉपी करें'
                  : 'Copy Result'}
            </button>
          </div>

          <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
            {selectedIngredient.note[lang]}
          </p>
        </div>

        {/* Oven Temperature Quick Converter */}
        <div className="lg:col-span-4 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]">
              <Thermometer className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'ओवन तापमान (°C ↔ °F)' : 'Oven Temp (°C ↔ °F)'}
            </span>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="number"
                aria-label={isHi ? 'ओवन तापमान' : 'Oven temperature value'}
                value={tempValue}
                onChange={(e) => setTempValue(e.target.value)}
                className="w-24 rounded-xl border border-[#76127F]/20 bg-white px-3 py-2 font-mono-tabular text-base font-extrabold text-[#4D075B] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              />
              <button
                type="button"
                onClick={() => {
                  if (tempValue.trim() !== '' && !Number.isNaN(numericTemp)) {
                    const nextVal =
                      tempFrom === 'C'
                        ? Math.round(((numericTemp * 9) / 5 + 32) / 5) * 5
                        : Math.round((((numericTemp - 32) * 5) / 9) / 5) * 5;
                    setTempValue(String(nextVal));
                  }
                  setTempFrom((prev) => (prev === 'C' ? 'F' : 'C'));
                }}
                className="rounded-xl border border-[#76127F]/20 bg-white px-3 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                °{tempFrom} → °{tempFrom === 'C' ? 'F' : 'C'}
              </button>
            </div>
            <p className="mt-3 font-mono-tabular text-2xl font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
              {convertedTemp}
            </p>
          </div>
          <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF]">
            {isHi
              ? 'इस केक के लिए सही बेकिंग तापमान: 170°C (340°F), बेकिंग समय: 25 मिनट।'
              : 'Baking temperature for this cake: 170°C (340°F), bake time: 25 minutes.'}
          </p>
        </div>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  lang: Easy3IngChocLang;
  servings: number;
  onServingsChange: (next: number) => void;
}

export const Easy3IngChocNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
}) => {
  const isHi = lang === 'hi';
  const [includeFinishing, setIncludeFinishing] = useState(false);

  const {perServing, totalForSelectedServings} = useMemo(
    () => calculateEasy3IngChocNutrition(servings, includeFinishing),
    [servings, includeFinishing],
  );

  const clamp = (val: number) =>
    Math.max(
      EASY_3ING_CHOC_META.minServings,
      Math.min(EASY_3ING_CHOC_META.maxServings, Math.round(val)),
    );

  const macroRows = [
    {
      label: isHi ? 'कैलोरी' : 'Calories',
      perSlice: `${perServing.calories} kcal`,
      total: `${totalForSelectedServings.calories} kcal`,
    },
    {
      label: isHi ? 'प्रोटीन' : 'Protein',
      perSlice: `${perServing.proteinG} g`,
      total: `${totalForSelectedServings.proteinG} g`,
    },
    {
      label: isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates',
      perSlice: `${perServing.carbsG} g`,
      total: `${totalForSelectedServings.carbsG} g`,
    },
    {
      label: isHi ? 'कुल फैट' : 'Total Fat',
      perSlice: `${perServing.fatG} g`,
      total: `${totalForSelectedServings.fatG} g`,
    },
    {
      label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat',
      perSlice: `${perServing.saturatedFatG} g`,
      total: `${totalForSelectedServings.saturatedFatG} g`,
    },
    {
      label: isHi ? 'फाइबर' : 'Dietary Fibre',
      perSlice: `${perServing.fibreG} g`,
      total: `${totalForSelectedServings.fibreG} g`,
    },
    {
      label: isHi ? 'शुगर' : 'Total Sugars',
      perSlice: `${perServing.sugarG} g`,
      total: `${totalForSelectedServings.sugarG} g`,
    },
    {
      label: isHi ? 'सोडियम' : 'Sodium',
      perSlice: `${perServing.sodiumMg} mg`,
      total: `${totalForSelectedServings.sodiumMg} mg`,
    },
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'अनुमानित पोषण जानकारी' : 'Estimated Nutrition Breakdown'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'न्यूट्रिशन और कैलोरी कैलकुलेटर' : 'Nutrition & Calorie Calculator'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'प्रति स्लाइस और चुने गए कुल स्लाइस के लिए अनुमानित कैलोरी और मैक्रोज़ देखें।'
              : 'View estimated per-slice values and scaled totals for 1–20 slices.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={isHi ? 'स्लाइस घटाएं' : 'Decrease servings'}
            onClick={() => onServingsChange(clamp(servings - 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] min-w-[82px] text-center">
            {servings} {isHi ? 'स्लाइस' : servings === 1 ? 'slice' : 'slices'}
          </span>
          <button
            type="button"
            aria-label={isHi ? 'स्लाइस बढ़ाएं' : 'Increase servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <label className="mb-5 inline-flex items-center gap-2.5 rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#4D075B] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <input
          type="checkbox"
          checked={includeFinishing}
          onChange={(e) => setIncludeFinishing(e.target.checked)}
          className="h-4 w-4 rounded accent-[#EC278F] cursor-pointer"
        />
        <span>
          {isHi
            ? 'वैकल्पिक कोको डस्टिंग और पिघली चॉकलेट ड्रिज़ल शामिल करें'
            : 'Include optional cocoa dusting & melted chocolate drizzle'}
        </span>
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {macroRows.map((row) => (
          <div
            key={row.label}
            className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              {row.label}
            </p>
            <p className="font-mono-tabular text-lg font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
              {row.perSlice}
            </p>
            <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
              {isHi
                ? `${servings} स्लाइस कुल: ${row.total}`
                : `${servings} ${servings === 1 ? 'slice' : 'slices'} total: ${row.total}`}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        {isHi
          ? 'नोट: ये पोषण मान USDA सामग्री डेटा पर आधारित अनुमान हैं। वास्तविक कैलोरी आपकी चुनी हुई डार्क चॉकलेट के कोको प्रतिशत और ब्रांड के अनुसार थोड़ी बदल सकती है।'
          : 'Note: Nutrition values are estimates calculated from standard USDA ingredient data (50–55% dark chocolate, large eggs, and self-raising flour). Actual figures vary by chocolate brand and cocoa percentage.'}
      </p>
    </div>
  );
};

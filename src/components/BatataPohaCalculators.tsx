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
  BATATA_POHA_CONVERTER_INGREDIENTS,
  BATATA_POHA_INGREDIENTS,
  BATATA_POHA_META,
  BatataPohaLang,
  calculateBatataPohaNutrition,
  formatScaledBatataPohaQuantity,
} from '../data/batataPohaArticle';

interface ServingCalculatorProps {
  lang: BatataPohaLang;
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const BatataPohaServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const isHi = lang === 'hi';
  const clamp = (val: number) =>
    Math.max(
      BATATA_POHA_META.minServings,
      Math.min(BATATA_POHA_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / BATATA_POHA_META.baseServings;

  const panAndHeatAdvice = useMemo(() => {
    if (servings <= 2) {
      return isHi
        ? '1–2 सर्विंग: 9–10 इंच का फ्राइंग पैन या मीडियम कढ़ाई लें—आलू बिना ढके 8–9 मिनट भूनें और अंत में ढककर धीमी आंच पर 2 मिनट भाप दें। कुकिंग समय अपने आप नहीं बदलता।'
        : '1–2 servings: use a 9- to 10-inch frying pan or medium kadai—cook potato cubes uncovered for 8–9 mins and finish with a 2-minute covered steam on low heat. Cooking time does not scale automatically.';
    }
    if (servings <= 6) {
      return isHi
        ? '3–6 सर्विंग: चौड़ी 11–12 इंच कढ़ाई लें ताकि आलू एक परत में कुरकुरे भुनें और पोहा बिना टूटे आसानी से मिक्स हो। आंच का स्तर समान रखें।'
        : '3–6 servings: use a wide 11- to 12-inch kadai so potato cubes brown evenly uncovered and poha folds gently without breaking. Keep the same stovetop heat levels.';
    }
    return isHi
      ? 'बड़ा बैच (7–20 सर्विंग): आलू और पोहे को पैन में ज़्यादा न भरें—बेहतर क्रंच और बराबर भाप के लिए दो बैच में या बड़ी भारी कढ़ाई में बनाएं।'
      : 'Large batch (7–20 servings): avoid overcrowding the pan so potatoes crisp properly and steam circulates evenly—cook in two batches or an extra-wide heavy kadai.';
  }, [servings, isHi]);

  const highlightIds = ['thick-poha', 'potatoes', 'roasted-peanuts', 'lemon-juice'];
  const highlightIngredients = BATATA_POHA_INGREDIENTS.filter((i) =>
    highlightIds.includes(i.id),
  );

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'इंटरैक्टिव स्केलिंग टूल (1–20 सर्विंग)' : 'Interactive Scaling Tool (1–20 Servings)'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'सर्विंग कैलकुलेटर' : 'Serving Calculator'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? '1 से 20 सर्विंग के लिए मात्रा बदलें—पोहा, आलू, मूंगफली, मसाले और नींबू का रस तुरंत अपडेट हो जाएंगे।'
              : 'Scale smoothly from 1 to 20 servings—poha, potatoes, roasted peanuts, spices, and lemon juice recalculate instantly.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(BATATA_POHA_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? `रीसेट (${BATATA_POHA_META.baseServings})`
              : `Reset (${BATATA_POHA_META.baseServings})`}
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
            aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
            onClick={() => onServingsChange(clamp(servings - 1))}
            disabled={servings <= BATATA_POHA_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="batata-poha-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              {isHi ? 'चुनी गई सर्विंग' : 'Selected Servings'}
            </label>
            <input
              id="batata-poha-servings-input"
              type="number"
              min={BATATA_POHA_META.minServings}
              max={BATATA_POHA_META.maxServings}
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
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= BATATA_POHA_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2]">
            <span>{isHi ? '1 सर्विंग' : '1 serving'}</span>
            <span className="font-mono-tabular rounded-full bg-white px-2.5 py-0.5 border border-[#76127F]/16 text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
              {scaleFactor.toFixed(2)}× {isHi ? 'मूल बैच' : 'base batch'}
            </span>
            <span>{isHi ? '20 सर्विंग' : '20 servings'}</span>
          </div>

          <input
            type="range"
            aria-label={isHi ? 'सर्विंग की संख्या चुनें' : 'Select number of servings'}
            min={BATATA_POHA_META.minServings}
            max={BATATA_POHA_META.maxServings}
            value={servings}
            onChange={(e) => onServingsChange(clamp(Number(e.target.value)))}
            className="w-full accent-[#EC278F] cursor-pointer"
          />

          <div className="flex flex-wrap gap-1.5">
            {[1, 2, 4, 8, 12, 20].map((preset) => (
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
                {preset} {isHi ? 'सर्विंग' : preset === 1 ? 'serving' : 'servings'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Scaled Highlights of Core Batata Poha Ingredients */}
      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {highlightIngredients.map((ing) => (
          <div
            key={ing.id}
            className="rounded-2xl border border-[#76127F]/14 bg-[#FFF7FC] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
              {ing.name[lang]}
            </p>
            <p className="mt-1 font-mono-tabular text-base font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {formatScaledBatataPohaQuantity(ing, servings, lang)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <span>{panAndHeatAdvice}</span>
      </p>
    </div>
  );
};

type ConversionMode = 'g-to-cups' | 'cups-to-g' | 'g-to-tbsp' | 'g-to-tsp' | 'ml-to-cups' | 'oz-to-g';

export const BatataPohaGramsToCupsConverter: React.FC<{lang: BatataPohaLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [ingredientId, setIngredientId] = useState<string>(
    BATATA_POHA_CONVERTER_INGREDIENTS[0].id,
  );
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [amountInput, setAmountInput] = useState<string>('100');
  const [copiedResult, setCopiedResult] = useState(false);

  const selectedIngredient = useMemo(
    () =>
      BATATA_POHA_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      BATATA_POHA_CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );

  const numericAmount = Number(amountInput);
  const isValidAmount =
    amountInput.trim() !== '' && !Number.isNaN(numericAmount) && numericAmount >= 0;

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

  const handleSwapDirection = () => {
    if (mode === 'g-to-cups') setMode('cups-to-g');
    else if (mode === 'cups-to-g') setMode('g-to-cups');
    else setMode('g-to-cups');
  };

  const handleReset = () => {
    setIngredientId(BATATA_POHA_CONVERTER_INGREDIENTS[0].id);
    setMode('g-to-cups');
    setAmountInput('100');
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

  const heatStages = isHi
    ? [
        {stage: 'आलू बिना ढके भूनना (8–9 मिनट)', heat: 'मध्यम आंच (Medium)'},
        {stage: 'राई, करी पत्ता, मिर्च व मूंगफली (1.5 मिनट)', heat: 'मध्यम-धीमी आंच'},
        {stage: 'पोहा मिक्स व 2 मिनट ढककर भाप', heat: 'धीमी आंच (Low)'},
        {stage: 'ताज़ा नींबू का रस, धनिया व सेव', heat: 'गैस बंद (Heat Off)'},
      ]
    : [
        {stage: 'Fry potato cubes uncovered (8–9 mins)', heat: 'Medium heat'},
        {stage: 'Mustard, curry leaves & peanuts (1.5 mins)', heat: 'Medium-low'},
        {stage: 'Fold poha & covered steam (2 mins)', heat: 'Low heat'},
        {stage: 'Fresh lemon juice, coriander & sev', heat: 'Heat off'},
      ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'सटीक सामग्री-आधारित कन्वर्टर' : 'Ingredient-Specific Kitchen Converter'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'ग्राम से कप कन्वर्टर' : 'Grams to Cups Converter'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'मोटा पोहा, कटे आलू, भुनी मूंगफली, बारीक सेव और तेल को उनकी वास्तविक डेंसिटी के अनुसार ग्राम, कप और चम्मच में बदलें।'
              : 'Convert thick poha, cubed potatoes, roasted peanuts, fine sev, and oil using ingredient-specific densities—never a universal ratio.'}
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
                htmlFor="batata-conv-ingredient"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'सामग्री चुनें' : 'Ingredient'}
              </label>
              <select
                id="batata-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {BATATA_POHA_CONVERTER_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="batata-conv-mode"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'रूपांतरण प्रकार' : 'Conversion'}
              </label>
              <select
                id="batata-conv-mode"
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
                htmlFor="batata-conv-amount"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'मात्रा दर्ज करें' : 'Amount'}
              </label>
              <input
                id="batata-conv-amount"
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

        {/* Stovetop Heat Level Quick Guide */}
        <div className="lg:col-span-4 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]">
              <Flame className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'स्टोवटॉप आंच गाइड' : 'Stovetop Heat Guide'}
            </span>
            <ul className="mt-3 space-y-2">
              {heatStages.map((item) => (
                <li
                  key={item.stage}
                  className="flex items-center justify-between gap-2 rounded-xl bg-white px-3 py-2 border border-[#76127F]/12 text-xs dark:bg-[#31123B] dark:border-[#5E286D]"
                >
                  <span className="text-[#241426]/90 dark:text-[#FDF4FA]/90 font-medium">
                    {item.stage}
                  </span>
                  <span className="shrink-0 font-bold text-[#EC278F] dark:text-[#F9A8D4]">
                    {item.heat}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
            {isHi
              ? 'यह रेसिपी पूरी तरह गैस स्टोव (कढ़ाई/पैन) पर बनाई जाती है—ओवन की आवश्यकता नहीं है।'
              : 'Prepared completely on the stovetop in a kadai or frying pan—no oven required.'}
          </p>
        </div>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  lang: BatataPohaLang;
  servings: number;
  onServingsChange: (next: number) => void;
}

export const BatataPohaNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
}) => {
  const isHi = lang === 'hi';
  const [includePeanuts, setIncludePeanuts] = useState(true);
  const [includeSev, setIncludeSev] = useState(true);

  const {perServing, totalForSelectedServings} = useMemo(
    () => calculateBatataPohaNutrition(servings, includePeanuts, includeSev),
    [servings, includePeanuts, includeSev],
  );

  const clamp = (val: number) =>
    Math.max(
      BATATA_POHA_META.minServings,
      Math.min(BATATA_POHA_META.maxServings, Math.round(val)),
    );

  const macroRows = [
    {
      label: isHi ? 'कैलोरी' : 'Calories',
      perBowl: `${perServing.calories} kcal`,
      total: `${totalForSelectedServings.calories} kcal`,
    },
    {
      label: isHi ? 'प्रोटीन' : 'Protein',
      perBowl: `${perServing.proteinG} g`,
      total: `${totalForSelectedServings.proteinG} g`,
    },
    {
      label: isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates',
      perBowl: `${perServing.carbsG} g`,
      total: `${totalForSelectedServings.carbsG} g`,
    },
    {
      label: isHi ? 'कुल फैट' : 'Total Fat',
      perBowl: `${perServing.fatG} g`,
      total: `${totalForSelectedServings.fatG} g`,
    },
    {
      label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat',
      perBowl: `${perServing.saturatedFatG} g`,
      total: `${totalForSelectedServings.saturatedFatG} g`,
    },
    {
      label: isHi ? 'फाइबर' : 'Fibre',
      perBowl: `${perServing.fibreG} g`,
      total: `${totalForSelectedServings.fibreG} g`,
    },
    {
      label: isHi ? 'शुगर' : 'Sugar',
      perBowl: `${perServing.sugarG} g`,
      total: `${totalForSelectedServings.sugarG} g`,
    },
    {
      label: isHi ? 'सोडियम' : 'Sodium',
      perBowl: `${perServing.sodiumMg} mg`,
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
              ? 'वास्तविक सामग्री की मात्रा पर आधारित प्रति सर्विंग और 1–20 सर्विंग के कुल अनुमानित पोषण मान।'
              : 'Estimated per-serving and scaled totals (1–20 servings) calculated from the verified ingredient quantities.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
            onClick={() => onServingsChange(clamp(servings - 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] min-w-[92px] text-center">
            {servings} {isHi ? 'सर्विंग' : servings === 1 ? 'serving' : 'servings'}
          </span>
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap gap-2.5">
        <label className="inline-flex items-center gap-2 rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#4D075B] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
          <input
            type="checkbox"
            checked={includePeanuts}
            onChange={(e) => setIncludePeanuts(e.target.checked)}
            className="h-4 w-4 rounded accent-[#EC278F] cursor-pointer"
          />
          <span>
            {isHi ? 'भुनी मूंगफली शामिल करें' : 'Include roasted peanuts'}
          </span>
        </label>

        <label className="inline-flex items-center gap-2 rounded-2xl border border-[#76127F]/16 bg-[#FDF6FE] px-4 py-2 text-xs sm:text-sm font-semibold text-[#4D075B] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
          <input
            type="checkbox"
            checked={includeSev}
            onChange={(e) => setIncludeSev(e.target.checked)}
            className="h-4 w-4 rounded accent-[#EC278F] cursor-pointer"
          />
          <span>
            {isHi ? 'बारीक सेव गार्निश शामिल करें' : 'Include fine sev garnish'}
          </span>
        </label>
      </div>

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
              {row.perBowl}
            </p>
            <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
              {isHi
                ? `${servings} सर्विंग कुल: ${row.total}`
                : `${servings} ${servings === 1 ? 'serving' : 'servings'} total: ${row.total}`}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        {isHi
          ? 'अनुमानित पोषण नोट: ये मान मानक खाद्य संरचना डेटा पर आधारित अनुमान हैं, चिकित्सकीय माप नहीं। वास्तविक कैलोरी और पोषक तत्व उपयोग किए गए पोहे, आलू, तेल, मूंगफली, सेव और पोर्शन के आकार के अनुसार बदल सकते हैं।'
          : 'Estimated Nutrition Note: Values are approximate estimates calculated from standard food composition data—not laboratory or medical measurements. Actual totals depend on exact ingredient brands, oil used, toppings, and portion size.'}
      </p>
    </div>
  );
};

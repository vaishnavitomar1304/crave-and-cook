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
  PUNJABI_RAJMA_CONVERTER_INGREDIENTS,
  PUNJABI_RAJMA_INGREDIENTS,
  PUNJABI_RAJMA_META,
  PunjabiRajmaLang,
  calculatePunjabiRajmaNutrition,
  formatScaledRajmaQuantity,
} from '../data/punjabiRajmaMasalaArticle';

interface ServingCalculatorProps {
  lang: PunjabiRajmaLang;
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const PunjabiRajmaServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const isHi = lang === 'hi';
  const clamp = (val: number) =>
    Math.max(
      PUNJABI_RAJMA_META.minServings,
      Math.min(PUNJABI_RAJMA_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / PUNJABI_RAJMA_META.baseServings;

  const potAndHeatAdvice = useMemo(() => {
    if (servings <= 4) {
      return isHi
        ? '1–4 सर्विंग: 3–5 लीटर प्रेशर कुकर और भारी तले की कढ़ाई लें—प्याज़-टमाटर मसाला मध्यम-धीमी आंच पर भूनें और एक छोटी कलछी राजमा मैश करके धीमी आंच पर 10–15 मिनट खुला उबालें।'
        : '1–4 servings: use a 3- to 5-litre pressure cooker and a heavy kadai—cook the onion-tomato masala on medium-low heat, mash a small ladle of tender rajma into the gravy, and simmer uncovered on low heat for 10–15 minutes.';
    }
    if (servings <= 10) {
      return isHi
        ? '5–10 सर्विंग: 5–7 लीटर प्रेशर कुकर और चौड़ी भारी कढ़ाई चुनें ताकि राजमा को पर्याप्त जगह मिले। सीटी की गिनती पर निर्भर न रहें—हमेशा दाने दबाकर पूरी तरह नरम होने की जांच करें और धीमी आंच पर 10–15 मिनट खुला उबालें।'
        : '5–10 servings: use a 5- to 7-litre pressure cooker and a wide heavy kadai so the beans soften evenly. Verify complete tenderness rather than relying on whistle counts, and keep the final uncovered simmer on low heat for 10–15 minutes.';
    }
    return isHi
      ? 'बड़ा बैच (11–20 सर्विंग): प्रेशर कुकर को कभी ऊपर तक न भरें—राजमा को दो बैच में उबालें, मसाला बड़े भारी पतीले में मध्यम-धीमी आंच पर भूनें और स्वादिष्ट स्टॉक बचाकर धीमी आंच पर 10–15 मिनट खुला उबालें।'
      : 'Large batch (11–20 servings): never overfill a pressure cooker—boil the soaked rajma in two batches until fully tender, cook the masala on medium-low heat in a heavy stockpot, retain the cooking stock, and simmer uncovered on low heat for 10–15 minutes.';
  }, [servings, isHi]);

  const highlightIds = ['dried-rajma', 'onion', 'tomatoes', 'cooking-water'];
  const highlightIngredients = PUNJABI_RAJMA_INGREDIENTS.filter((i) =>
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
              ? '1 से 20 लोगों के लिए मात्रा चुनें—सूखा राजमा, प्याज़, टमाटर, पानी और मसालों के माप तुरंत अपडेट हो जाएंगे।'
              : 'Scale smoothly from 1 to 20 servings—dried rajma, onions, tomatoes, cooking water, and spices recalculate instantly.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(PUNJABI_RAJMA_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? `रीसेट (${PUNJABI_RAJMA_META.baseServings})`
              : `Reset (${PUNJABI_RAJMA_META.baseServings})`}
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
            disabled={servings <= PUNJABI_RAJMA_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="rajma-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              {isHi ? 'चुनी गई सर्विंग' : 'Target Servings'}
            </label>
            <input
              id="rajma-servings-input"
              type="number"
              min={PUNJABI_RAJMA_META.minServings}
              max={PUNJABI_RAJMA_META.maxServings}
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
            disabled={servings >= PUNJABI_RAJMA_META.maxServings}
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
            min={PUNJABI_RAJMA_META.minServings}
            max={PUNJABI_RAJMA_META.maxServings}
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

      {/* Live Scaled Highlights of Core Punjabi Rajma Masala Ingredients */}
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
              {formatScaledRajmaQuantity(ing, servings, lang)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <span>{potAndHeatAdvice}</span>
      </p>
    </div>
  );
};

type ConversionMode =
  | 'g-to-cups'
  | 'cups-to-g'
  | 'g-to-tbsp'
  | 'g-to-tsp'
  | 'ml-to-cups'
  | 'oz-to-g';

export const PunjabiRajmaGramsToCupsConverter: React.FC<{lang: PunjabiRajmaLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [ingredientId, setIngredientId] = useState<string>(
    PUNJABI_RAJMA_CONVERTER_INGREDIENTS[0].id,
  );
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [amountInput, setAmountInput] = useState<string>('200');
  const [copiedResult, setCopiedResult] = useState(false);

  const selectedIngredient = useMemo(
    () =>
      PUNJABI_RAJMA_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      PUNJABI_RAJMA_CONVERTER_INGREDIENTS[0],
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
    setIngredientId(PUNJABI_RAJMA_CONVERTER_INGREDIENTS[0].id);
    setMode('g-to-cups');
    setAmountInput('200');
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

  const stovetopStages = isHi
    ? [
        {stage: 'राजमा भिगोना', heat: '8–10 घंटे / रातभर'},
        {stage: 'प्रेशर कुकिंग + प्राकृतिक भाप', heat: 'पूरी तरह नरम होने तक'},
        {stage: 'प्याज़-टमाटर मसाला भुनाई', heat: 'मध्यम-धीमी आंच (Medium-low)'},
        {stage: 'राजमा मैश व खुला उबालना', heat: 'धीमी आंच · 10–15 मिनट'},
      ]
    : [
        {stage: 'Soaking dried rajma', heat: '8–10 hrs / overnight'},
        {stage: 'Pressure cooking + release', heat: 'Until completely tender'},
        {stage: 'Onion-tomato masala bhuna', heat: 'Medium-low heat'},
        {stage: 'Uncovered gravy simmer', heat: 'Low heat · 10–15 mins'},
      ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'सटीक किचन माप कन्वर्टर' : 'Ingredient-Specific Kitchen Converter'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'ग्राम से कप कन्वर्टर' : 'Grams to Cups Converter'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'सूखा राजमा, बारीक कटा प्याज़, टमाटर प्यूरी, घी/तेल, स्टॉक और पिसे मसालों को तुरंत ग्राम, कप और चम्मच में बदलें।'
              : 'Convert dried rajma, chopped onions, tomato puree, oil/ghee, stock, and ground spices accurately between grams, cups, and spoons.'}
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
                htmlFor="rajma-conv-ingredient"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'सामग्री चुनें' : 'Ingredient'}
              </label>
              <select
                id="rajma-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {PUNJABI_RAJMA_CONVERTER_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="rajma-conv-mode"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'रूपांतरण प्रकार' : 'Conversion'}
              </label>
              <select
                id="rajma-conv-mode"
                value={mode}
                onChange={(e) => setMode(e.target.value as ConversionMode)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                <option value="g-to-cups">{isHi ? 'ग्राम → कप' : 'Grams → Cups'}</option>
                <option value="cups-to-g">{isHi ? 'कप → ग्राम' : 'Cups → Grams'}</option>
                <option value="g-to-tbsp">
                  {isHi ? 'ग्राम → बड़े चम्मच (tbsp)' : 'Grams → Tablespoons'}
                </option>
                <option value="g-to-tsp">
                  {isHi ? 'ग्राम → छोटे चम्मच (tsp)' : 'Grams → Teaspoons'}
                </option>
                <option value="ml-to-cups">{isHi ? 'मिली (ml) → कप' : 'Milliliters → Cups'}</option>
                <option value="oz-to-g">{isHi ? 'औंस (oz) → ग्राम' : 'Ounces → Grams'}</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="rajma-conv-amount"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'मात्रा दर्ज करें' : 'Amount'}
              </label>
              <input
                id="rajma-conv-amount"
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

        {/* Stovetop Heat & Simmering Quick Guide (No Oven Required) */}
        <div className="lg:col-span-4 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]">
              <Flame className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'स्टोवटॉप आंच गाइड' : 'Stovetop Heat Guide'}
            </span>
            <ul className="mt-3 space-y-2">
              {stovetopStages.map((item) => (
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
              ? 'यह रेसिपी पूरी तरह प्रेशर कुकर और भारी तले की कढ़ाई में गैस स्टोव पर बनाई जाती है—ग्रेवी गाढ़ी करने के लिए क्रीम या आटे की ज़रूरत नहीं।'
              : 'Prepared completely on the stovetop using a pressure cooker and heavy kadai—thickened naturally with mashed cooked rajma, zero cream or flour.'}
          </p>
        </div>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  lang: PunjabiRajmaLang;
  servings: number;
  onServingsChange: (next: number) => void;
}

export const PunjabiRajmaNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
}) => {
  const isHi = lang === 'hi';

  const {perServing, totalForSelectedServings} = useMemo(
    () => calculatePunjabiRajmaNutrition(servings),
    [servings],
  );

  const clamp = (val: number) =>
    Math.max(
      PUNJABI_RAJMA_META.minServings,
      Math.min(PUNJABI_RAJMA_META.maxServings, Math.round(val)),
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
      label: isHi ? 'फाइबर' : 'Dietary Fibre',
      perBowl: `${perServing.fibreG} g`,
      total: `${totalForSelectedServings.fibreG} g`,
    },
    {
      label: isHi ? 'शुगर' : 'Total Sugars',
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
              ? 'प्रति सर्विंग (1 बाउल पंजाबी राजमा मसाला) और 1 से 20 सर्विंग के कुल अनुमानित पोषण मान देखें।'
              : 'View estimated per-serving values (1 bowl Punjabi rajma masala) and scaled totals for 1–20 servings.'}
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
          <span className="font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] min-w-[96px] text-center">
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
          ? 'नोट: ये पोषण मान केवल पंजाबी राजमा मसाला करी (चावल, रोटी या अचार के बिना) के मानक सामग्री डेटा पर आधारित अनुमान हैं। वास्तविक मान तेल/घी की मात्रा, राजमा की किस्म और पोर्शन के आकार के अनुसार बदल सकते हैं।'
          : 'Note: Nutrition values are estimates for Punjabi rajma masala curry alone (excluding rice, roti, or pickle), calculated from standard ingredient data. Actual values vary with oil or ghee choice, bean variety, and portion size.'}
      </p>
    </div>
  );
};

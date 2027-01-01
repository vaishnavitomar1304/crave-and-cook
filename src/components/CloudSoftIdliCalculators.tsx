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
  CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS,
  CLOUD_SOFT_IDLI_INGREDIENTS,
  CLOUD_SOFT_IDLI_META,
  CloudSoftIdliLang,
  calculateCloudSoftIdliNutrition,
  formatScaledIdliQuantity,
} from '../data/cloudSoftIdliArticle';

interface ServingCalculatorProps {
  lang: CloudSoftIdliLang;
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const CloudSoftIdliServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const isHi = lang === 'hi';
  const clamp = (val: number) =>
    Math.max(
      CLOUD_SOFT_IDLI_META.minServings,
      Math.min(CLOUD_SOFT_IDLI_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / CLOUD_SOFT_IDLI_META.baseServings;
  const totalIdlis = servings * CLOUD_SOFT_IDLI_META.idlisPerServing;

  const steamerAndBatchAdvice = useMemo(() => {
    if (servings <= 4) {
      return isHi
        ? `1–4 सर्विंग (${totalIdlis} प्लेन इडलियां): एक स्टैंडर्ड 4-प्लेट (16-सांचे) इडली स्टीमर में एक ही बैच में मध्यम आंच पर 10–12 मिनट भाप में पकाएं, फिर 2 मिनट रुककर गीले चम्मच से निकालें।`
        : `1–4 servings (${totalIdlis} plain idlis): fits in a single batch inside a standard 4-plate (16-cavity) idli steamer—steam on medium heat for 10–12 minutes, then rest 2 minutes before scooping with a wet spoon.`;
    }
    if (servings <= 8) {
      return isHi
        ? `5–8 सर्विंग (${totalIdlis} प्लेन इडलियां): मिक्सर को गर्म होने से बचाने के लिए चावल व उड़द दाल को 2 छोटे बैच में ठंडे पानी से पीसें और खमीर के लिए बड़ा गहरा बर्तन चुनें। हर स्टीमर बैच को मध्यम आंच पर 10–12 मिनट भाप दें।`
        : `5–8 servings (${totalIdlis} plain idlis): grind the soaked rice and urad dal in 2 small chilled-water batches so the mixer stays cool, ferment in an extra-deep vessel, and steam each plate batch 10–12 minutes on medium heat.`;
    }
    return isHi
      ? `बड़ा बैच (${servings} सर्विंग · ${totalIdlis} प्लेन इडलियां): छोटे-छोटे बैच में ठंडे पानी के साथ पीसें, खमीर के लिए दो गहरे बर्तन इस्तेमाल करें और बचा हुआ खमीर उठा बैटर तुरंत फ्रिज में रखें। हर स्टीमिंग राउंड मध्यम आंच पर 10–12 मिनट रखें।`
      : `Large batch (${servings} servings · ${totalIdlis} plain idlis): grind in small batches with chilled water, split fermentation across two deep vessels so the batter has room to double, refrigerate unused fermented batter promptly, and steam each batch 10–12 minutes on medium heat.`;
  }, [servings, totalIdlis, isHi]);

  const highlightIds = ['idli-rice', 'urad-dal', 'thick-poha', 'chilled-water'];
  const highlightIngredients = CLOUD_SOFT_IDLI_INGREDIENTS.filter((i) =>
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
              ? '1 से 20 सर्विंग (4 से 80 प्लेन इडली) के लिए मात्रा चुनें—3:1 इडली चावल, उड़द दाल, मोटा पोहा और ठंडे पानी का माप तुरंत अपडेट हो जाएगा।'
              : 'Scale smoothly from 1 to 20 servings (4 to 80 plain idlis)—the 3:1 idli rice-to-urad dal ratio, thick poha, and chilled water recalculate instantly.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(CLOUD_SOFT_IDLI_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? `रीसेट (${CLOUD_SOFT_IDLI_META.baseServings})`
              : `Reset (${CLOUD_SOFT_IDLI_META.baseServings})`}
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
            disabled={servings <= CLOUD_SOFT_IDLI_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="idli-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              {isHi ? 'चुनी गई सर्विंग' : 'Target Servings'}
            </label>
            <input
              id="idli-servings-input"
              type="number"
              min={CLOUD_SOFT_IDLI_META.minServings}
              max={CLOUD_SOFT_IDLI_META.maxServings}
              value={servings}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) {
                  onServingsChange(clamp(parsed));
                }
              }}
              className="mt-0.5 w-20 text-center font-mono-tabular text-2xl font-extrabold rounded-xl border border-[#76127F]/20 bg-white py-1 text-[#4D075B] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
            <p className="mt-1 text-[11px] font-bold text-[#EC278F] dark:text-[#F9A8D4]">
              {isHi ? `≈ ${totalIdlis} प्लेन इडली` : `≈ ${totalIdlis} plain idlis`}
            </p>
          </div>

          <button
            type="button"
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= CLOUD_SOFT_IDLI_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2]">
            <span>{isHi ? '1 सर्विंग (4 इडली)' : '1 serving (4 idlis)'}</span>
            <span className="font-mono-tabular rounded-full bg-white px-2.5 py-0.5 border border-[#76127F]/16 text-[#76127F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#F9A8D4]">
              {scaleFactor.toFixed(2)}× {isHi ? 'मूल बैच' : 'base batch'}
            </span>
            <span>{isHi ? '20 सर्विंग' : '20 servings'}</span>
          </div>

          <input
            type="range"
            aria-label={isHi ? 'सर्विंग की संख्या चुनें' : 'Select number of servings'}
            min={CLOUD_SOFT_IDLI_META.minServings}
            max={CLOUD_SOFT_IDLI_META.maxServings}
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

      {/* Live Scaled Highlights of Core Plain Idli Ingredients */}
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
              {formatScaledIdliQuantity(ing, servings, lang)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <span>{steamerAndBatchAdvice}</span>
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

export const CloudSoftIdliGramsToCupsConverter: React.FC<{lang: CloudSoftIdliLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [ingredientId, setIngredientId] = useState<string>(
    CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS[0].id,
  );
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [amountInput, setAmountInput] = useState<string>('300');
  const [copiedResult, setCopiedResult] = useState(false);

  const selectedIngredient = useMemo(
    () =>
      CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS[0],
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
    setIngredientId(CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS[0].id);
    setMode('g-to-cups');
    setAmountInput('300');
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

  const steamingStages = isHi
    ? [
        {stage: 'चावल व दाल भिगोना (पोहा 30 मिनट)', heat: '5 घंटे'},
        {stage: 'ठंडे पानी से पिसाई', heat: 'ठंडा पानी / बर्फ'},
        {stage: 'प्राकृतिक रातभर खमीर', heat: '8–12 घंटे'},
        {stage: 'गैस स्टीमर में भाप देना', heat: 'मध्यम आंच · 10–12 मिनट'},
        {stage: 'गीले चम्मच से निकालने से पहले', heat: '2 मिनट रेस्ट'},
      ]
    : [
        {stage: 'Soak rice & dal (poha 30 mins)', heat: '5 hours'},
        {stage: 'Grinding temperature', heat: 'Chilled water'},
        {stage: 'Natural overnight ferment', heat: '8–12 hours'},
        {stage: 'Stovetop idli steaming', heat: 'Medium heat · 10–12 mins'},
        {stage: 'Before wet-spoon unmould', heat: '2 mins rest'},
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
              ? 'इडली चावल, उड़द दाल, मोटा पोहा, ठंडा पानी, मेथी दाना और नमक को तुरंत ग्राम, कप और चम्मच में बदलें।'
              : 'Convert idli rice, urad dal, thick poha, chilled water, fenugreek seeds, and salt accurately between grams, cups, and spoons.'}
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
                htmlFor="idli-conv-ingredient"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'सामग्री चुनें' : 'Ingredient'}
              </label>
              <select
                id="idli-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {CLOUD_SOFT_IDLI_CONVERTER_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label[lang]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="idli-conv-mode"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'रूपांतरण प्रकार' : 'Conversion'}
              </label>
              <select
                id="idli-conv-mode"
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
                htmlFor="idli-conv-amount"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1"
              >
                {isHi ? 'मात्रा दर्ज करें' : 'Amount'}
              </label>
              <input
                id="idli-conv-amount"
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

        {/* Stovetop Steaming & Natural Fermentation Quick Guide (No Baking Oven Needed) */}
        <div className="lg:col-span-4 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E] flex flex-col justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]">
              <Flame className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
              {isHi ? 'स्टोवटॉप स्टीमिंग गाइड' : 'Stovetop Steaming Guide'}
            </span>
            <ul className="mt-3 space-y-2">
              {steamingStages.map((item) => (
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
              ? 'यह रेसिपी पूरी तरह गैस स्टोव इडली कुकर या स्टीमर में मध्यम आंच पर भाप में पकाई जाती है—बिना सोडा और बिना ईनो के।'
              : 'Steamed completely on the stovetop in an idli cooker or steamer over medium heat—naturally fermented with zero soda or Eno.'}
          </p>
        </div>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  lang: CloudSoftIdliLang;
  servings: number;
  onServingsChange: (next: number) => void;
}

export const CloudSoftIdliNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
}) => {
  const isHi = lang === 'hi';

  const {perServing, perIdli, totalForSelectedServings} = useMemo(
    () => calculateCloudSoftIdliNutrition(servings),
    [servings],
  );

  const clamp = (val: number) =>
    Math.max(
      CLOUD_SOFT_IDLI_META.minServings,
      Math.min(CLOUD_SOFT_IDLI_META.maxServings, Math.round(val)),
    );

  const totalIdlis = servings * CLOUD_SOFT_IDLI_META.idlisPerServing;

  const macroRows = [
    {
      label: isHi ? 'कैलोरी' : 'Calories',
      perPlate: `${perServing.calories} kcal`,
      perPiece: `${perIdli.calories} kcal`,
      total: `${totalForSelectedServings.calories} kcal`,
    },
    {
      label: isHi ? 'प्रोटीन' : 'Protein',
      perPlate: `${perServing.proteinG} g`,
      perPiece: `${perIdli.proteinG} g`,
      total: `${totalForSelectedServings.proteinG} g`,
    },
    {
      label: isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates',
      perPlate: `${perServing.carbsG} g`,
      perPiece: `${perIdli.carbsG} g`,
      total: `${totalForSelectedServings.carbsG} g`,
    },
    {
      label: isHi ? 'कुल फैट' : 'Total Fat',
      perPlate: `${perServing.fatG} g`,
      perPiece: `${perIdli.fatG} g`,
      total: `${totalForSelectedServings.fatG} g`,
    },
    {
      label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat',
      perPlate: `${perServing.saturatedFatG} g`,
      perPiece: `${perIdli.saturatedFatG} g`,
      total: `${totalForSelectedServings.saturatedFatG} g`,
    },
    {
      label: isHi ? 'फाइबर' : 'Dietary Fibre',
      perPlate: `${perServing.fibreG} g`,
      perPiece: `${perIdli.fibreG} g`,
      total: `${totalForSelectedServings.fibreG} g`,
    },
    {
      label: isHi ? 'शुगर' : 'Total Sugars',
      perPlate: `${perServing.sugarG} g`,
      perPiece: `${perIdli.sugarG} g`,
      total: `${totalForSelectedServings.sugarG} g`,
    },
    {
      label: isHi ? 'सोडियम' : 'Sodium',
      perPlate: `${perServing.sodiumMg} mg`,
      perPiece: `${perIdli.sodiumMg} mg`,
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
              ? 'प्रति सर्विंग (4 प्लेन इडली), प्रति 1 इडली और 1 से 20 सर्विंग के कुल अनुमानित पोषण मान देखें।'
              : 'View estimated nutrition per serving (4 plain idlis), per single idli, and scaled totals for 1–20 servings.'}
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
          <span className="font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] min-w-[122px] text-center">
            {servings} {isHi ? 'सर्विंग' : servings === 1 ? 'serving' : 'servings'} ({totalIdlis}{' '}
            {isHi ? 'इडली' : 'idlis'})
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
              {row.perPlate}
            </p>
            <p className="text-[11px] font-semibold text-[#EC278F] dark:text-[#F9A8D4]">
              {isHi ? `1 इडली: ${row.perPiece}` : `1 idli: ${row.perPiece}`}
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
          ? 'नोट: ये पोषण मान केवल प्लेन इडली (बिना सांबर या चटनी) के मानक सामग्री डेटा पर आधारित अनुमान हैं। वास्तविक कैलोरी और पोषक तत्व चावल, उड़द दाल, सांचे के आकार और परोसी गई चटनी या सांबर के अनुसार बदल सकते हैं।'
          : 'Note: Nutrition values are estimates for plain steamed idlis alone (excluding sambar or coconut chutney), calculated from standard ingredient data. Actual values vary with idli mould size, ingredient brands, and accompaniments served.'}
      </p>
    </div>
  );
};

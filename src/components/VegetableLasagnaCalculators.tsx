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
  VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS,
  VEGETABLE_LASAGNA_INGREDIENTS,
  VEGETABLE_LASAGNA_META,
  VegetableLasagnaLang,
  calculateVegetableLasagnaNutrition,
  formatScaledLasagnaQuantity,
} from '../data/vegetableLasagnaArticle';

interface ServingCalculatorProps {
  lang: VegetableLasagnaLang;
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const VegetableLasagnaServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const isHi = lang === 'hi';
  const clamp = (val: number) =>
    Math.max(
      VEGETABLE_LASAGNA_META.minServings,
      Math.min(VEGETABLE_LASAGNA_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / VEGETABLE_LASAGNA_META.baseServings;

  const panAndBakingAdvice = useMemo(() => {
    if (servings <= 3) {
      return isHi
        ? `1–3 सर्विंग: 8×8 इंच (20×20 सेमी) चौकोर बेकिंग डिश या लोफ पैन चुनें। 190°C (375°F) पर पहले 20–22 मिनट फॉयल से ढककर और आखिरी 10 मिनट खुला सुनहरा बेक करें, फिर 15–20 मिनट रेस्ट दें।`
        : `1–3 servings: bake in an 8×8-inch (20×20 cm) square dish or deep loaf dish at 190°C (375°F) covered with foil for 20–22 minutes, uncover for the final 10 minutes to brown, then rest 15–20 minutes.`;
    }
    if (servings <= 8) {
      return isHi
        ? `4–8 सर्विंग: स्टैंडर्ड 9×13 इंच (23×33 सेमी) आयताकार बेकिंग डिश एकदम सही है। 190°C (375°F) पर 25 मिनट फॉयल से ढककर और आखिरी 10 मिनट खुला सुनहरा बेक करें, फिर 15–20 मिनट रेस्ट दें।`
        : `4–8 servings: a standard 9×13-inch (23×33 cm) rectangular baking dish is ideal. Bake at 190°C (375°F) covered tightly with foil for 25 minutes, uncover for the final 10 minutes to brown, then rest 15–20 minutes.`;
    }
    return isHi
      ? `बड़ा बैच (${servings} सर्विंग): दो 9×13 इंच (23×33 सेमी) बेकिंग डिश में बांटकर लेयर करें ताकि हर डिश अंदर तक बराबर पक सके। 190°C (375°F) पर 25–30 मिनट ढककर और आखिरी 10 मिनट खुला बेक करें, फिर 15–20 मिनट रेस्ट दें।`
      : `Large crowd (${servings} servings): split evenly across two 9×13-inch (23×33 cm) baking dishes so heat reaches the centre evenly. Bake at 190°C (375°F) covered for 25–30 minutes, uncover for the last 10 minutes to brown, then rest 15–20 minutes.`;
  }, [servings, isHi]);

  const highlightIds = ['lasagna-sheets', 'crushed-tomatoes', 'whole-milk', 'mozzarella-cheese'];
  const highlightIngredients = VEGETABLE_LASAGNA_INGREDIENTS.filter((i) =>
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
              ? '1 से 20 सर्विंग के लिए मात्रा चुनें—सब्ज़ियों, टमाटर सॉस, व्हाइट सॉस, लज़ान्या शीट्स और चीज़ का माप तुरंत अपडेट हो जाएगा।'
              : 'Scale smoothly from 1 to 20 servings—vegetables, tomato sauce, creamy white sauce, lasagna sheets, and grated cheese recalculate instantly.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(VEGETABLE_LASAGNA_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi
              ? `रीसेट (${VEGETABLE_LASAGNA_META.baseServings})`
              : `Reset (${VEGETABLE_LASAGNA_META.baseServings})`}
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
            disabled={servings <= VEGETABLE_LASAGNA_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="lasagna-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              {isHi ? 'चुनी गई सर्विंग' : 'Target Servings'}
            </label>
            <input
              id="lasagna-servings-input"
              type="number"
              min={VEGETABLE_LASAGNA_META.minServings}
              max={VEGETABLE_LASAGNA_META.maxServings}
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
              {isHi
                ? `≈ ${servings} स्लाइस (${scaleFactor.toFixed(2).replace(/\.00$/, '')}× बैच)`
                : `≈ ${servings} ${servings === 1 ? 'slice' : 'slices'} (${scaleFactor.toFixed(2).replace(/\.00$/, '')}× batch)`}
            </p>
          </div>

          <button
            type="button"
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= VEGETABLE_LASAGNA_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
            <span>{isHi ? '1 सर्विंग' : '1 serving'}</span>
            <span className="font-mono-tabular font-bold text-[#76127F] dark:text-[#F9A8D4]">
              {isHi ? `${servings} सर्विंग चुनी गईं` : `${servings} servings selected`}
            </span>
            <span>{isHi ? '20 सर्विंग' : '20 servings'}</span>
          </div>
          <input
            type="range"
            aria-label={isHi ? 'सर्विंग स्लाइडर' : 'Servings range slider'}
            min={VEGETABLE_LASAGNA_META.minServings}
            max={VEGETABLE_LASAGNA_META.maxServings}
            step={1}
            value={servings}
            onChange={(e) => onServingsChange(clamp(Number(e.target.value)))}
            className="w-full accent-[#EC278F] cursor-pointer"
          />
          <div className="flex flex-wrap gap-1.5 pt-1">
            {[2, 4, 6, 8, 12, 16, 20].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onServingsChange(preset)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  servings === preset
                    ? 'bg-cc-purple-btn text-white shadow-sm'
                    : 'bg-white border border-[#76127F]/18 text-[#4D075B] hover:border-[#EC278F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Key Scaled Ingredients Preview */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {highlightIngredients.map((ing) => (
          <div
            key={ing.id}
            className="rounded-2xl border border-[#76127F]/12 bg-[#FFF6FA] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] line-clamp-1">
              {ing.name[lang]}
            </p>
            <p className="mt-1 font-mono-tabular text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {formatScaledLasagnaQuantity(ing, servings, lang)}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 rounded-xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] leading-relaxed">
        <strong>{isHi ? 'डिश और बेकिंग टिप:' : 'Pan & Baking Guide:'}</strong> {panAndBakingAdvice}
      </p>
    </div>
  );
};

interface ConverterProps {
  lang: VegetableLasagnaLang;
}

export const VegetableLasagnaGramsToCupsConverter: React.FC<ConverterProps> = ({lang}) => {
  const isHi = lang === 'hi';
  const [selectedId, setSelectedId] = useState<string>(VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS[0].id);
  const [mode, setMode] = useState<'gramsToCups' | 'cupsToGrams'>('gramsToCups');
  const [inputValue, setInputValue] = useState<string>(
    String(VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS[0].defaultGrams),
  );

  const selected = useMemo(
    () =>
      VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS.find((i) => i.id === selectedId) ??
      VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS[0],
    [selectedId],
  );

  const numericVal = Math.max(0, Number.parseFloat(inputValue) || 0);

  const result = useMemo(() => {
    if (mode === 'gramsToCups') {
      const cups = numericVal / selected.gramsPerCup;
      const tbsp = cups * 16;
      const tsp = cups * 48;
      return {
        primaryLabel: isHi ? 'कप (Cups)' : 'Cups',
        primaryValue: cups.toFixed(2),
        secondary: isHi
          ? `≈ ${tbsp.toFixed(1)} बड़े चम्मच (tbsp) · ${tsp.toFixed(0)} छोटे चम्मच (tsp)`
          : `≈ ${tbsp.toFixed(1)} tbsp · ${tsp.toFixed(0)} tsp`,
      };
    }
    const grams = numericVal * selected.gramsPerCup;
    const oz = grams / 28.3495;
    return {
      primaryLabel: selected.isLiquid ? (isHi ? 'मिलीलीटर (ml)' : 'Millilitres (ml)') : isHi ? 'ग्राम (g)' : 'Grams (g)',
      primaryValue: String(Math.round(grams)),
      secondary: isHi ? `≈ ${oz.toFixed(1)} औंस (oz)` : `≈ ${oz.toFixed(1)} oz`,
    };
  }, [mode, numericVal, selected, isHi]);

  const handleIngredientChange = (nextId: string) => {
    setSelectedId(nextId);
    const nextItem = VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS.find((i) => i.id === nextId);
    if (nextItem) {
      setInputValue(mode === 'gramsToCups' ? String(nextItem.defaultGrams) : '1');
    }
  };

  const toggleMode = () => {
    if (mode === 'gramsToCups') {
      setMode('cupsToGrams');
      setInputValue('1');
    } else {
      setMode('gramsToCups');
      setInputValue(String(selected.defaultGrams));
    }
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'सटीक किचन माप कन्वर्टर' : 'Accurate Kitchen Measurement Converter'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'ग्राम से कप कन्वर्टर' : 'Grams to Cups Converter'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'वेजिटेबल लज़ान्या की मुख्य सामग्री—चीज़, टमाटर प्यूरी, दूध, मैदा, मक्खन और कटी सब्ज़ियों—को तुरंत ग्राम और कप में बदलें।'
              : 'Instantly convert Vegetable Lasagna staples—grated cheese, crushed tomatoes, milk, flour, butter, and diced veggies—between grams and cups.'}
          </p>
        </div>

        <button
          type="button"
          onClick={toggleMode}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
        >
          <ArrowLeftRight className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
          {mode === 'gramsToCups'
            ? isHi
              ? 'कप से ग्राम में बदलें'
              : 'Switch to Cups → Grams'
            : isHi
              ? 'ग्राम से कप में बदलें'
              : 'Switch to Grams → Cups'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-stretch">
        <div className="md:col-span-5 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <label
            htmlFor="lasagna-converter-ingredient"
            className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1.5"
          >
            {isHi ? 'सामग्री चुनें' : 'Select Ingredient'}
          </label>
          <select
            id="lasagna-converter-ingredient"
            value={selectedId}
            onChange={(e) => handleIngredientChange(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 text-sm font-bold text-[#241426] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            {VEGETABLE_LASAGNA_CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name[lang]}
              </option>
            ))}
          </select>
          <p className="mt-2 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
            {selected.note[lang]}
          </p>
        </div>

        <div className="md:col-span-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <label
            htmlFor="lasagna-converter-amount"
            className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF] mb-1.5"
          >
            {mode === 'gramsToCups'
              ? selected.isLiquid
                ? isHi
                  ? 'मात्रा (मिली / ग्राम)'
                  : 'Amount (ml / g)'
                : isHi
                  ? 'मात्रा (ग्राम)'
                  : 'Amount (grams)'
              : isHi
                ? 'मात्रा (कप)'
                : 'Amount (cups)'}
          </label>
          <input
            id="lasagna-converter-amount"
            type="number"
            min={0}
            step={mode === 'gramsToCups' ? 5 : 0.25}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/20 bg-white px-3 py-2.5 font-mono-tabular text-lg font-extrabold text-[#4D075B] focus:outline-none focus:ring-2 focus:ring-[#EC278F] dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          />
          <p className="mt-2 text-[11px] font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
            {isHi
              ? `1 कप ≈ ${selected.gramsPerCup} ${selected.isLiquid ? 'मिली' : 'ग्राम'}`
              : `1 cup ≈ ${selected.gramsPerCup} ${selected.isLiquid ? 'ml' : 'g'}`}
          </p>
        </div>

        <div className="md:col-span-4 rounded-2xl border border-[#EC278F]/25 bg-[#FFF4FA] p-4 flex flex-col justify-center dark:border-[#EC278F]/40 dark:bg-[#260E2E]">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
            {isHi ? 'परिवर्तित माप' : 'Converted Result'} · {result.primaryLabel}
          </p>
          <p className="mt-1 font-mono-tabular text-3xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
            {result.primaryValue}
          </p>
          <p className="mt-1 text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
            {result.secondary}
          </p>
        </div>
      </div>

      {/* Oven Temperature Quick Reference Strip */}
      <div className="mt-4 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2] flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>{isHi ? 'ओवन तापमान रेफरेंस:' : 'Oven Temperature Reference:'}</strong>{' '}
          {isHi
            ? '190°C (375°F) सामान्य ओवन · 175°C (350°F) फैन ओवन · गैस मार्क 5'
            : '190°C / 375°F conventional · 175°C / 350°F fan-assisted · Gas Mark 5'}
        </span>
        <span className="font-mono-tabular font-bold text-[#EC278F] dark:text-[#F9A8D4]">
          {isHi ? '25 मि. ढककर + 10 मि. खुला' : '25m covered + 10m uncovered'}
        </span>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  lang: VegetableLasagnaLang;
  servings: number;
  onServingsChange: (next: number) => void;
}

export const VegetableLasagnaNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onServingsChange,
}) => {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<'perServing' | 'wholeDish'>('perServing');
  const clamp = (val: number) =>
    Math.max(
      VEGETABLE_LASAGNA_META.minServings,
      Math.min(VEGETABLE_LASAGNA_META.maxServings, Math.round(val)),
    );

  const nutrition = useMemo(() => calculateVegetableLasagnaNutrition(servings), [servings]);
  const active = viewMode === 'perServing' ? nutrition.perServing : nutrition.wholeDish;

  const cards = [
    {label: isHi ? 'कैलोरी (Calories)' : 'Calories', value: `${active.calories} kcal`},
    {label: isHi ? 'प्रोटीन (Protein)' : 'Protein', value: `${active.proteinG} g`},
    {label: isHi ? 'कार्बोहाइड्रेट (Carbs)' : 'Carbohydrates', value: `${active.carbsG} g`},
    {label: isHi ? 'कुल वसा (Total Fat)' : 'Total Fat', value: `${active.fatG} g`},
    {label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat', value: `${active.saturatedFatG} g`},
    {label: isHi ? 'फाइबर (Fibre)' : 'Fibre', value: `${active.fibreG} g`},
    {label: isHi ? 'शुगर (Sugar)' : 'Sugar', value: `${active.sugarG} g`},
    {label: isHi ? 'सोडियम (Sodium)' : 'Sodium', value: `${active.sodiumMg} mg`},
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'अनुमानित पोषण कैलकुलेटर (1–20 सर्विंग)' : 'Estimated Nutrition Calculator (1–20 Servings)'}
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            {isHi ? 'न्यूट्रिशन और कैलोरी कैलकुलेटर' : 'Nutrition & Calorie Calculator'}
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            {isHi
              ? 'इस वेजिटेबल लज़ान्या रेसिपी की वास्तविक सामग्री के वजन पर आधारित अनुमानित पोषण जानकारी।'
              : 'Reliable nutritional estimates calculated directly from the actual ingredients in this Vegetable Lasagna Recipe.'}
          </p>
        </div>

        <div
          role="group"
          aria-label={isHi ? 'पोषण व्यू चुनें' : 'Choose nutrition view'}
          className="inline-flex items-center gap-1 rounded-xl bg-[#FDF6FE] p-1 border border-[#76127F]/15 dark:bg-[#260E2E] dark:border-[#5E286D]"
        >
          <button
            type="button"
            onClick={() => setViewMode('perServing')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              viewMode === 'perServing'
                ? 'bg-cc-purple-btn text-white shadow-sm'
                : 'text-[#5E3A64] dark:text-[#D9BEDF]'
            }`}
          >
            {isHi ? 'प्रति सर्विंग (1 स्लाइस)' : 'Per Serving (1 Slice)'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('wholeDish')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              viewMode === 'wholeDish'
                ? 'bg-[#EC278F] text-white shadow-sm'
                : 'text-[#5E3A64] dark:text-[#D9BEDF]'
            }`}
          >
            {isHi ? `पूरी डिश (${servings})` : `Whole Batch (${servings})`}
          </button>
        </div>
      </div>

      {/* Synced Serving Selector inside Nutrition Card */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] px-4 py-3 dark:border-[#5E286D] dark:bg-[#260E2E]">
        <span className="text-xs sm:text-sm font-bold text-[#4D075B] dark:text-[#FDF4FA]">
          {isHi ? `बैच आकार: ${servings} सर्विंग` : `Batch Size: ${servings} ${servings === 1 ? 'serving' : 'servings'}`}
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease nutrition servings'}
            onClick={() => onServingsChange(clamp(servings - 1))}
            disabled={servings <= VEGETABLE_LASAGNA_META.minServings}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#76127F]/20 bg-white text-[#4D075B] disabled:opacity-40 cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="w-8 text-center font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
            {servings}
          </span>
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase nutrition servings'}
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= VEGETABLE_LASAGNA_META.maxServings}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#76127F]/20 bg-white text-[#4D075B] disabled:opacity-40 cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              {item.label}
            </p>
            <p className="mt-1 font-mono-tabular text-lg sm:text-xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 flex items-start gap-2 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <span>
          {isHi
            ? 'नोट: ऊपर दिए गए सभी पोषण मान केवल अनुमान (Estimates) हैं, जो वास्तविक सामग्री (सब्ज़ियां, टमाटर सॉस, व्हाइट सॉस, पास्ता शीट्स व चीज़) पर आधारित हैं। ब्रांड और हिस्से के आकार के अनुसार सटीक मान बदल सकते हैं।'
            : 'Note: All nutrition figures shown above are estimates calculated from the actual listed ingredients (sautéed vegetables, tomato sauce, creamy white sauce, pasta sheets, and grated mozzarella & cheddar). Exact values vary by cheese brand and slice size.'}
        </span>
      </p>
    </div>
  );
};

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
  DAL_TADKA_INGREDIENTS,
  DAL_TADKA_META,
  DalTadkaLang,
  calculateDalTadkaNutrition,
  formatScaledDalTadkaQuantity,
} from '../data/dalTadkaArticle';

const SERVING_PRESETS = [2, 4, 6, 8, 12, 16, 20];

interface ServingCalculatorProps {
  lang: DalTadkaLang;
  servings: number;
  onChangeServings: (next: number) => void;
}

export const DalTadkaServingCalculator: React.FC<ServingCalculatorProps> = ({
  lang,
  servings,
  onChangeServings,
}) => {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  const clamp = (val: number) =>
    Math.max(
      DAL_TADKA_META.minServings,
      Math.min(DAL_TADKA_META.maxServings, Math.round(val)),
    );

  const cookwareGuidance = useMemo(() => {
    if (servings <= 4) {
      return isHi
        ? '1–4 सर्विंग के लिए 3-लीटर प्रेशर कुकर, मध्यम कड़ाही और छोटा तड़का पैन बिल्कुल सही है।'
        : 'For 1–4 servings, a 3-litre pressure cooker, medium kadhai, and small tadka pan work comfortably.';
    }
    if (servings <= 10) {
      return isHi
        ? '5–10 सर्विंग के लिए 5-लीटर प्रेशर कुकर और चौड़ी भारी कड़ाही इस्तेमाल करें ताकि प्याज़ समान रूप से हल्का सुनहरा भुने।'
        : 'For 5–10 servings, use a 5-litre pressure cooker and a wide heavy kadhai so the onions brown evenly to light golden.';
    }
    return isHi
      ? 'बड़े बैच (11–20 सर्विंग) के लिए दाल को दो बैच में उबालें और बड़ी हांडी में मिलाएं—दूसरे देसी घी तड़के के लिए छोटा पैन या छोटी कड़ाही इस्तेमाल करें।'
      : 'For larger batches (11–20 servings), pressure-cook the dal in two batches, combine in a large deep pot, and prepare the second desi ghee tadka in a small saucepan.';
  }, [servings, isHi]);

  const handleCopyScaled = async () => {
    const header = isHi
      ? `${DAL_TADKA_META.titleHi} — सामग्री (${servings} सर्विंग)`
      : `${DAL_TADKA_META.title} — Ingredients (${servings} ${servings === 1 ? 'serving' : 'servings'})`;
    const lines = DAL_TADKA_INGREDIENTS.map((ing) => {
      const qty = formatScaledDalTadkaQuantity(ing, servings, lang);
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
      aria-labelledby="dal-tadka-serving-calc-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Calculator className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="dal-tadka-serving-calc-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'सर्विंग कैलकुलेटर (1–20 सर्विंग)' : 'Serving Calculator (1–20 Servings)'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? `चयनित मात्रा: ${servings} सर्विंग — दाल, पानी, मसाले और न्यूट्रिशन अपने-आप स्केल हो जाते हैं।`
                : `Selected: ${servings} ${servings === 1 ? 'serving' : 'servings'} — dal, water, tadka ingredients, and nutrition scale automatically.`}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangeServings(DAL_TADKA_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-white/15 px-3 py-1.5 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-[#EC278F] hover:text-[#EC278F] transition-colors whitespace-nowrap"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            {isHi ? 'रीसेट' : 'Reset'}
          </button>
          <button
            type="button"
            onClick={handleCopyScaled}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#64257E] hover:bg-[#EC278F] text-white px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap"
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

      <div className="mt-5 grid gap-4 md:grid-cols-12 md:items-center">
        <div className="md:col-span-5 flex items-center gap-3">
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग कम करें' : 'Decrease servings'}
            onClick={() => onChangeServings(clamp(servings - 1))}
            disabled={servings <= DAL_TADKA_META.minServings}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-gray-800 dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <div className="flex-1 text-center">
            <input
              type="number"
              min={DAL_TADKA_META.minServings}
              max={DAL_TADKA_META.maxServings}
              value={servings}
              aria-label={isHi ? 'सर्विंग संख्या' : 'Number of servings'}
              onChange={(e) => {
                const parsed = parseInt(e.target.value, 10);
                if (!Number.isNaN(parsed)) onChangeServings(clamp(parsed));
              }}
              className="w-20 rounded-xl border border-[#EC278F]/30 bg-white dark:bg-[#1f1535] px-2 py-1.5 text-center text-lg font-bold text-[#64257E] dark:text-[#FF85C2] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
            />
            <div className="mt-1 text-xs font-medium text-gray-500 dark:text-gray-400">
              {isHi ? 'सर्विंग (बेस: 4)' : 'Servings (Base: 4)'}
            </div>
          </div>
          <button
            type="button"
            aria-label={isHi ? 'सर्विंग बढ़ाएं' : 'Increase servings'}
            onClick={() => onChangeServings(clamp(servings + 1))}
            disabled={servings >= DAL_TADKA_META.maxServings}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-white/5 text-gray-800 dark:text-white hover:border-[#EC278F] disabled:opacity-40 transition-colors"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="md:col-span-7">
          <div className="text-xs font-semibold text-gray-600 dark:text-gray-300 mb-2">
            {isHi ? 'त्वरित विकल्प चुनें:' : 'Quick presets:'}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SERVING_PRESETS.map((preset) => {
              const active = servings === preset;
              return (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onChangeServings(preset)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold tabular-nums transition-colors ${
                    active
                      ? 'bg-gradient-to-r from-[#64257E] to-[#EC278F] text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-200 hover:bg-[#EC278F]/15 hover:text-[#64257E] dark:hover:text-[#FF85C2]'
                  }`}
                >
                  {preset}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#FDF4FA] dark:bg-[#231538] px-3.5 py-2.5 text-xs text-[#4b2363] dark:text-[#f2d6ea]">
        <Info className="h-4 w-4 shrink-0 text-[#EC278F] mt-0.5" aria-hidden="true" />
        <span>{cookwareGuidance}</span>
      </p>
    </section>
  );
};

interface ConverterIngredient {
  id: string;
  labelEn: string;
  labelHi: string;
  gramsPerCup: number;
}

const CONVERTER_INGREDIENTS: ConverterIngredient[] = [
  {id: 'toor-dal', labelEn: 'Dry Toor Dal (Arhar Dal)', labelHi: 'सूखी तूर दाल (अरहर दाल)', gramsPerCup: 200},
  {id: 'water', labelEn: 'Water', labelHi: 'पानी', gramsPerCup: 240},
  {id: 'desi-ghee', labelEn: 'Pure Desi Ghee', labelHi: 'शुद्ध देसी घी', gramsPerCup: 205},
  {id: 'chopped-onion', labelEn: 'Finely Chopped Onion', labelHi: 'बारीक कटा प्याज़', gramsPerCup: 150},
  {id: 'chopped-tomato', labelEn: 'Finely Chopped Tomato', labelHi: 'बारीक कटा टमाटर', gramsPerCup: 180},
  {id: 'cumin-seeds', labelEn: 'Cumin Seeds (Jeera)', labelHi: 'साबुत जीरा', gramsPerCup: 100},
  {id: 'spice-powder', labelEn: 'Ground Spices (Chilli / Coriander / Turmeric)', labelHi: 'पिसे मसाले (मिर्च / धनिया / हल्दी)', gramsPerCup: 115},
];

type ConversionMode =
  | 'g-to-cups'
  | 'cups-to-g'
  | 'g-to-tbsp'
  | 'tbsp-to-g'
  | 'g-to-tsp'
  | 'tsp-to-g'
  | 'cups-to-ml'
  | 'ml-to-cups'
  | 'g-to-oz';

const CONVERSION_MODES: {id: ConversionMode; labelEn: string; labelHi: string; fromUnit: string; toUnit: string}[] = [
  {id: 'g-to-cups', labelEn: 'Grams → Cups', labelHi: 'ग्राम → कप', fromUnit: 'g', toUnit: 'cups'},
  {id: 'cups-to-g', labelEn: 'Cups → Grams', labelHi: 'कप → ग्राम', fromUnit: 'cups', toUnit: 'g'},
  {id: 'g-to-tbsp', labelEn: 'Grams → Tbsp', labelHi: 'ग्राम → बड़ा चम्मच', fromUnit: 'g', toUnit: 'tbsp'},
  {id: 'tbsp-to-g', labelEn: 'Tbsp → Grams', labelHi: 'बड़ा चम्मच → ग्राम', fromUnit: 'tbsp', toUnit: 'g'},
  {id: 'g-to-tsp', labelEn: 'Grams → Tsp', labelHi: 'ग्राम → छोटा चम्मच', fromUnit: 'g', toUnit: 'tsp'},
  {id: 'tsp-to-g', labelEn: 'Tsp → Grams', labelHi: 'छोटा चम्मच → ग्राम', fromUnit: 'tsp', toUnit: 'g'},
  {id: 'cups-to-ml', labelEn: 'Cups → ml', labelHi: 'कप → मि.ली.', fromUnit: 'cups', toUnit: 'ml'},
  {id: 'ml-to-cups', labelEn: 'ml → Cups', labelHi: 'मि.ली. → कप', fromUnit: 'ml', toUnit: 'cups'},
  {id: 'g-to-oz', labelEn: 'Grams → Ounces', labelHi: 'ग्राम → औंस', fromUnit: 'g', toUnit: 'oz'},
];

export const DalTadkaGramsToCupsConverter: React.FC<{lang: DalTadkaLang}> = ({lang}) => {
  const isHi = lang === 'hi';
  const [ingredientId, setIngredientId] = useState<string>('toor-dal');
  const [mode, setMode] = useState<ConversionMode>('g-to-cups');
  const [inputVal, setInputVal] = useState<string>('200');

  const selectedIng = useMemo(
    () => CONVERTER_INGREDIENTS.find((i) => i.id === ingredientId) || CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );
  const selectedMode = useMemo(
    () => CONVERSION_MODES.find((m) => m.id === mode) || CONVERSION_MODES[0],
    [mode],
  );

  const result = useMemo(() => {
    const val = parseFloat(inputVal);
    if (Number.isNaN(val) || val < 0) return null;
    const gPerCup = selectedIng.gramsPerCup;
    const gPerTbsp = gPerCup / 16;
    const gPerTsp = gPerCup / 48;

    let out = 0;
    switch (mode) {
      case 'g-to-cups':
        out = val / gPerCup;
        break;
      case 'cups-to-g':
        out = val * gPerCup;
        break;
      case 'g-to-tbsp':
        out = val / gPerTbsp;
        break;
      case 'tbsp-to-g':
        out = val * gPerTbsp;
        break;
      case 'g-to-tsp':
        out = val / gPerTsp;
        break;
      case 'tsp-to-g':
        out = val * gPerTsp;
        break;
      case 'cups-to-ml':
        out = val * 240;
        break;
      case 'ml-to-cups':
        out = val / 240;
        break;
      case 'g-to-oz':
        out = val / 28.3495;
        break;
    }
    return Math.round(out * 100) / 100;
  }, [inputVal, mode, selectedIng]);

  return (
    <section
      id="grams-converter"
      aria-labelledby="dal-tadka-converter-heading"
      className="scroll-mt-24 rounded-2xl border border-[#64257E]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex items-center gap-2.5 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
          <Scale className="h-4 w-4" aria-hidden="true" />
        </div>
        <div>
          <h2
            id="dal-tadka-converter-heading"
            className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
          >
            {isHi ? 'ग्राम से कप किचन कन्वर्टर' : 'Grams to Cups Kitchen Converter'}
          </h2>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {isHi
              ? '1 मानक कप = 240 मि.ली. | तूर दाल, घी, प्याज़, टमाटर और मसालों के सही माप के लिए।'
              : 'Standard 1 cup = 240 ml | Ingredient-specific density for toor dal, ghee, onions, tomatoes, and spices.'}
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div>
          <label
            htmlFor="dal-conv-ing"
            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
          >
            {isHi ? 'सामग्री चुनें' : 'Ingredient'}
          </label>
          <select
            id="dal-conv-ing"
            value={ingredientId}
            onChange={(e) => setIngredientId(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-[#1f1535] px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          >
            {CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {isHi ? item.labelHi : item.labelEn}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dal-conv-mode"
            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
          >
            {isHi ? 'कन्वर्ज़न प्रकार' : 'Conversion'}
          </label>
          <select
            id="dal-conv-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as ConversionMode)}
            className="w-full rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-[#1f1535] px-3 py-2 text-sm text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          >
            {CONVERSION_MODES.map((m) => (
              <option key={m.id} value={m.id}>
                {isHi ? m.labelHi : m.labelEn}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="dal-conv-val"
            className="block text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1.5"
          >
            {isHi ? `मात्रा (${selectedMode.fromUnit})` : `Amount (${selectedMode.fromUnit})`}
          </label>
          <input
            id="dal-conv-val"
            type="number"
            min="0"
            step="any"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            className="w-full rounded-xl border border-gray-200 dark:border-white/15 bg-gray-50 dark:bg-[#1f1535] px-3 py-2 text-sm font-semibold tabular-nums text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#EC278F]"
          />
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-[#64257E]/10 to-[#EC278F]/10 dark:from-[#64257E]/25 dark:to-[#EC278F]/20 px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-200">
          <ArrowLeftRight className="h-4 w-4 text-[#EC278F]" aria-hidden="true" />
          <span>{isHi ? selectedIng.labelHi : selectedIng.labelEn}</span>
        </div>
        <div className="text-base sm:text-lg font-bold text-[#64257E] dark:text-[#FF85C2] tabular-nums">
          {result !== null ? `${result} ${selectedMode.toUnit}` : '—'}
        </div>
      </div>
    </section>
  );
};

interface NutritionCalculatorProps {
  lang: DalTadkaLang;
  servings: number;
  onChangeServings: (next: number) => void;
}

export const DalTadkaNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  lang,
  servings,
  onChangeServings,
}) => {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<'perServing' | 'totalBatch'>('perServing');

  const data = useMemo(() => calculateDalTadkaNutrition(servings), [servings]);
  const active = viewMode === 'perServing' ? data.perServing : data.totalBatch;

  const stats = [
    {label: isHi ? 'कैलोरी' : 'Calories', value: `${active.calories} kcal`},
    {label: isHi ? 'प्रोटीन' : 'Protein', value: `${active.protein} g`},
    {label: isHi ? 'कार्बोहाइड्रेट' : 'Carbohydrates', value: `${active.carbohydrates} g`},
    {label: isHi ? 'कुल फैट' : 'Total Fat', value: `${active.totalFat} g`},
    {label: isHi ? 'सैचुरेटेड फैट' : 'Saturated Fat', value: `${active.saturatedFat} g`},
    {label: isHi ? 'डायटरी फाइबर' : 'Dietary Fibre', value: `${active.fibre} g`},
    {label: isHi ? 'शुगर' : 'Sugars', value: `${active.sugar} g`},
    {label: isHi ? 'सोडियम' : 'Sodium', value: `${active.sodiumMg} mg`},
  ];

  return (
    <section
      id="nutrition-calculator"
      aria-labelledby="dal-tadka-nutrition-heading"
      className="scroll-mt-24 rounded-2xl border border-[#EC278F]/20 bg-white dark:bg-[#161024] p-5 sm:p-6 shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-gray-100 dark:border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#64257E] to-[#EC278F] text-white">
            <Flame className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="dal-tadka-nutrition-heading"
              className="text-lg sm:text-xl font-bold text-[#1f1235] dark:text-white"
            >
              {isHi ? 'अनुमानित न्यूट्रिशन कैलकुलेटर' : 'Estimated Nutrition Calculator'}
            </h2>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {isHi
                ? 'मानक सामग्री वजन (तूर दाल, शुद्ध देसी घी, प्याज़, टमाटर और मसाले) पर आधारित अनुमान।'
                : 'Estimated values based on standard ingredient weights for toor dal, pure desi ghee, onions, tomatoes, and spices.'}
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-xl bg-gray-100 dark:bg-white/10 p-1">
          <button
            type="button"
            onClick={() => setViewMode('perServing')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'perServing'
                ? 'bg-white dark:bg-[#2a1b45] text-[#64257E] dark:text-[#FF85C2] shadow-sm'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            {isHi ? 'प्रति सर्विंग' : 'Per Serving'}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('totalBatch')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              viewMode === 'totalBatch'
                ? 'bg-white dark:bg-[#2a1b45] text-[#64257E] dark:text-[#FF85C2] shadow-sm'
                : 'text-gray-600 dark:text-gray-300'
            }`}
          >
            {isHi ? `पूरा बैच (${servings})` : `Full Batch (${servings})`}
          </button>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600 dark:text-gray-300">
        <span>
          {isHi ? `वर्तमान सर्विंग संख्या: ${servings}` : `Current servings: ${servings}`}
        </span>
        <div className="flex items-center gap-1.5">
          {[2, 4, 6, 8].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => onChangeServings(n)}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                servings === n
                  ? 'bg-[#64257E] text-white'
                  : 'bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-[#EC278F]/15'
              }`}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        {stats.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-gray-100 dark:border-white/10 bg-[#FAF7FC] dark:bg-[#1e1431] p-3.5"
          >
            <div className="text-xs text-gray-500 dark:text-gray-400">{item.label}</div>
            <div className="mt-1 text-base sm:text-lg font-bold text-[#1f1235] dark:text-white tabular-nums">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
        {isHi
          ? 'नोट: पोषण मान अनुमानित हैं और इसमें ऊपर से परोसा गया अतिरिक्त घी, जीरा राइस या रोटी शामिल नहीं हैं।'
          : 'Note: Nutrition values are estimates for the dal tadka alone and do not include jeera rice, rotis, or extra ghee drizzled at the table.'}
      </p>
    </section>
  );
};

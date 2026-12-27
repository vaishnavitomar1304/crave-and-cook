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
  THREE_ING_OREO_CONVERTER_INGREDIENTS,
  THREE_ING_OREO_INGREDIENTS,
  THREE_ING_OREO_META,
  calculateThreeIngOreoNutrition,
  formatScaledThreeIngOreoQuantity,
} from '../data/threeIngredientOreoCakeArticle';

interface ServingCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const ThreeIngOreoServingCalculator: React.FC<ServingCalculatorProps> = ({
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const clamp = (val: number) =>
    Math.max(
      THREE_ING_OREO_META.minServings,
      Math.min(THREE_ING_OREO_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / THREE_ING_OREO_META.baseServings;

  const mouldAdvice = useMemo(() => {
    if (servings <= 5) {
      return 'Small batch (1–5 slices): press into a 4- to 5-inch (10–13 cm) lined round pan or small loaf container and chill at 4°C (39°F) for 3–4 hours until firm.';
    }
    if (servings <= 10) {
      return 'Standard batch (6–10 slices): press into one 6-inch (15 cm) parchment-lined round springform pan and chill at 4°C (39°F) for 4 hours until cleanly sliceable.';
    }
    if (servings <= 14) {
      return 'Medium-large batch (11–14 slices): use one 8-inch (20 cm) lined round springform pan so the thickness stays even, and chill for 4–5 hours until completely set.';
    }
    return 'Party batch (15–20 slices): divide evenly across two 6-inch (15 cm) round springform pans (or one 9-inch / 23 cm pan). Chill for 4–5 hours (or overnight)—chilling time does not double with serving size, though deeper moulds need an extra hour in the center.';
  }, [servings]);

  const baseThreeIngredients = THREE_ING_OREO_INGREDIENTS.filter((i) => !i.optional);

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Scaling Tool (1–20 Slices)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Serving Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Scale from 1 to 20 slices—all three main no-bake Oreo cake ingredients update
            automatically with practical grams and household measurements.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(THREE_ING_OREO_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset ({THREE_ING_OREO_META.baseServings})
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
            {copiedIngredients ? 'Copied Ingredients' : 'Copy Ingredients'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E]">
        <div className="md:col-span-5 flex items-center gap-3">
          <button
            type="button"
            aria-label="Decrease slices"
            onClick={() => onServingsChange(clamp(servings - 1))}
            disabled={servings <= THREE_ING_OREO_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="oreo3-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              Target Slices
            </label>
            <input
              id="oreo3-servings-input"
              type="number"
              min={THREE_ING_OREO_META.minServings}
              max={THREE_ING_OREO_META.maxServings}
              value={servings}
              onChange={(e) => {
                const parsed = Number(e.target.value);
                if (!Number.isNaN(parsed)) onServingsChange(clamp(parsed));
              }}
              className="mt-1 w-24 rounded-xl border border-[#76127F]/25 bg-white px-3 py-1.5 text-center font-mono-tabular text-xl font-extrabold text-[#4D075B] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
          </div>

          <button
            type="button"
            aria-label="Increase slices"
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= THREE_ING_OREO_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7">
          <div className="flex items-center justify-between text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF] mb-2">
            <span>1 slice</span>
            <span className="font-mono-tabular font-bold text-[#76127F] dark:text-[#F9A8D4]">
              Batch Scale: {scaleFactor.toFixed(2).replace(/\.?0+$/, '')}×
            </span>
            <span>20 slices</span>
          </div>
          <input
            type="range"
            aria-label="Slide to choose number of 3-ingredient Oreo cake slices"
            min={THREE_ING_OREO_META.minServings}
            max={THREE_ING_OREO_META.maxServings}
            step={1}
            value={servings}
            onChange={(e) => onServingsChange(clamp(Number(e.target.value)))}
            className="w-full accent-[#EC278F] cursor-pointer"
          />
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {[4, 6, 8, 12, 16, 20].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => onServingsChange(preset)}
                className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                  servings === preset
                    ? 'bg-cc-cta text-white shadow-sm'
                    : 'bg-white border border-[#76127F]/18 text-[#4D075B] hover:border-[#EC278F] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                }`}
              >
                {preset} slices
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Currently Selected 3 Main Ingredients Only */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {baseThreeIngredients.map((ing) => (
          <div
            key={ing.id}
            className="rounded-xl border border-[#76127F]/12 bg-white px-3.5 py-2.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-[11px] font-semibold text-[#795D7B] dark:text-[#D9BEDF] truncate">
              {ing.name}
            </p>
            <p className="font-mono-tabular text-xs sm:text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
              {formatScaledThreeIngOreoQuantity(ing, servings)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-3.5 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Mould &amp; Chilling Note:</strong> Do not scale chilling time linearly with
          servings. {mouldAdvice}
        </p>
      </div>
    </div>
  );
};

type ConversionDirection =
  | 'g-to-cups'
  | 'cups-to-g'
  | 'g-to-tbsp'
  | 'g-to-tsp'
  | 'ml-to-cups'
  | 'cups-to-ml'
  | 'oz-to-g';

export const ThreeIngOreoGramsToCupsConverter: React.FC = () => {
  const [ingredientId, setIngredientId] = useState(
    THREE_ING_OREO_CONVERTER_INGREDIENTS[0].id,
  );
  const [direction, setDirection] = useState<ConversionDirection>('g-to-cups');
  const [inputValue, setInputValue] = useState<string>('360');
  const [tempValue, setTempValue] = useState<string>('4');
  const [tempDirection, setTempDirection] = useState<'c-to-f' | 'f-to-c'>('c-to-f');

  const selectedIngredient = useMemo(
    () =>
      THREE_ING_OREO_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      THREE_ING_OREO_CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );

  const numericInput = Number(inputValue);
  const validInput = !Number.isNaN(numericInput) && numericInput >= 0;

  const conversionResult = useMemo(() => {
    if (!validInput) return {primary: 'Enter a valid number', detail: '', numericOut: null};
    const gPerCup = selectedIngredient.gramsPerCup;
    const gPerTbsp = gPerCup / 16;
    const gPerTsp = gPerCup / 48;

    switch (direction) {
      case 'g-to-cups': {
        const cups = numericInput / gPerCup;
        const tbsp = numericInput / gPerTbsp;
        return {
          primary: `${cups.toFixed(2)} US cups`,
          detail: `≈ ${tbsp.toFixed(1)} tbsp (${selectedIngredient.label}: ${gPerCup} g/cup)`,
          numericOut: Number(cups.toFixed(2)),
        };
      }
      case 'cups-to-g': {
        const grams = numericInput * gPerCup;
        const oz = grams / 28.3495;
        return {
          primary: `${Math.round(grams)} g`,
          detail: `≈ ${oz.toFixed(2)} oz (${selectedIngredient.label}: ${gPerCup} g/cup)`,
          numericOut: Math.round(grams),
        };
      }
      case 'g-to-tbsp': {
        const tbsp = numericInput / gPerTbsp;
        return {
          primary: `${tbsp.toFixed(2)} tbsp`,
          detail: `Based on ${selectedIngredient.label} density (${gPerTbsp.toFixed(1)} g/tbsp)`,
          numericOut: Number(tbsp.toFixed(2)),
        };
      }
      case 'g-to-tsp': {
        const tsp = numericInput / gPerTsp;
        return {
          primary: `${tsp.toFixed(2)} tsp`,
          detail: `Based on ${selectedIngredient.label} density (${gPerTsp.toFixed(2)} g/tsp)`,
          numericOut: Number(tsp.toFixed(2)),
        };
      }
      case 'ml-to-cups': {
        const cups = numericInput / 240;
        const tbsp = numericInput / 15;
        return {
          primary: `${cups.toFixed(2)} US cups`,
          detail: `≈ ${tbsp.toFixed(1)} tbsp (1 US metric cup = 240 ml)`,
          numericOut: Number(cups.toFixed(2)),
        };
      }
      case 'cups-to-ml': {
        const ml = numericInput * 240;
        return {
          primary: `${Math.round(ml)} ml`,
          detail: '1 US metric cup = 240 ml',
          numericOut: Math.round(ml),
        };
      }
      case 'oz-to-g': {
        const grams = numericInput * 28.3495;
        return {
          primary: `${grams.toFixed(1)} g`,
          detail: '1 oz = 28.35 g',
          numericOut: Number(grams.toFixed(1)),
        };
      }
    }
  }, [direction, numericInput, selectedIngredient, validInput]);

  const canSwap =
    direction === 'g-to-cups' ||
    direction === 'cups-to-g' ||
    direction === 'ml-to-cups' ||
    direction === 'cups-to-ml';

  const handleSwapDirection = () => {
    const swapMap: Partial<Record<ConversionDirection, ConversionDirection>> = {
      'g-to-cups': 'cups-to-g',
      'cups-to-g': 'g-to-cups',
      'ml-to-cups': 'cups-to-ml',
      'cups-to-ml': 'ml-to-cups',
    };
    const nextDir = swapMap[direction];
    if (!nextDir) return;
    if (conversionResult.numericOut !== null) {
      setInputValue(String(conversionResult.numericOut));
    }
    setDirection(nextDir);
  };

  const handleResetConverter = () => {
    setIngredientId(THREE_ING_OREO_CONVERTER_INGREDIENTS[0].id);
    setDirection('g-to-cups');
    setInputValue('360');
    setTempDirection('c-to-f');
    setTempValue('4');
  };

  const numericTemp = Number(tempValue);
  const convertedTemp = useMemo(() => {
    if (Number.isNaN(numericTemp)) return '—';
    if (tempDirection === 'c-to-f') {
      return `${Math.round((numericTemp * 9) / 5 + 32)}°F`;
    }
    return `${Math.round(((numericTemp - 32) * 5) / 9)}°C`;
  }, [numericTemp, tempDirection]);

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Scale className="h-3.5 w-3.5" aria-hidden="true" />
            Ingredient-Specific No-Bake Densities
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Grams to Cups &amp; Temperature Converter
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Uses real ingredient-specific densities for Oreo cookies, crushed Oreo cookies, dark
            chocolate, milk, cream, butter, powdered sugar, and condensed milk.{' '}
            <strong className="text-[#4D075B] dark:text-[#FDF4FA]">
              Weighing ingredients on a digital scale is more accurate
            </strong>{' '}
            than volume cups.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSwapDirection}
            disabled={!canSwap}
            title={
              canSwap
                ? 'Swap conversion direction'
                : 'Swap is available for Grams ↔ Cups and Millilitres ↔ Cups'
            }
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            Swap
          </button>
          <button
            type="button"
            onClick={handleResetConverter}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label
                htmlFor="oreo3-conv-ingredient"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Ingredient
              </label>
              <select
                id="oreo3-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {THREE_ING_OREO_CONVERTER_INGREDIENTS.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              <p className="mt-1 text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
                Density note: {selectedIngredient.note}
              </p>
            </div>

            <div>
              <label
                htmlFor="oreo3-conv-mode"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Conversion Type
              </label>
              <select
                id="oreo3-conv-mode"
                value={direction}
                onChange={(e) => setDirection(e.target.value as ConversionDirection)}
                className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                <option value="g-to-cups">Grams → Cups</option>
                <option value="cups-to-g">Cups → Grams</option>
                <option value="g-to-tbsp">Grams → Tablespoons</option>
                <option value="g-to-tsp">Grams → Teaspoons</option>
                <option value="ml-to-cups">Millilitres (ml) → Cups</option>
                <option value="cups-to-ml">Cups → Millilitres (ml)</option>
                <option value="oz-to-g">Ounces (oz) → Grams</option>
              </select>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-12 gap-3 items-stretch">
            <div className="sm:col-span-5">
              <label
                htmlFor="oreo3-conv-value"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Amount to Convert
              </label>
              <input
                id="oreo3-conv-value"
                type="number"
                min="0"
                step="any"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3.5 py-2.5 font-mono-tabular text-base font-bold text-[#4D075B] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              />
            </div>

            <div className="sm:col-span-7 rounded-xl border border-[#EC278F]/25 bg-white px-4 py-3 flex flex-col justify-center dark:border-[#EC278F]/40 dark:bg-[#31123B]">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4]">
                Converted Measurement
              </span>
              <p className="font-mono-tabular text-xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
                {conversionResult.primary}
              </p>
              {conversionResult.detail && (
                <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
                  {conversionResult.detail}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-4 sm:p-5 flex flex-col justify-between dark:border-[#5E286D] dark:bg-[#260E2E]">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-2">
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              Temperature (°C ↔ °F)
            </div>

            <div className="flex gap-1.5 mb-3">
              <button
                type="button"
                onClick={() => {
                  setTempDirection('c-to-f');
                  setTempValue('4');
                }}
                className={`flex-1 rounded-xl py-1.5 text-xs font-bold transition cursor-pointer ${
                  tempDirection === 'c-to-f'
                    ? 'bg-cc-cta text-white'
                    : 'bg-white border border-[#76127F]/18 text-[#4D075B] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                }`}
              >
                °C → °F
              </button>
              <button
                type="button"
                onClick={() => {
                  setTempDirection('f-to-c');
                  setTempValue('39');
                }}
                className={`flex-1 rounded-xl py-1.5 text-xs font-bold transition cursor-pointer ${
                  tempDirection === 'f-to-c'
                    ? 'bg-cc-cta text-white'
                    : 'bg-white border border-[#76127F]/18 text-[#4D075B] dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                }`}
              >
                °F → °C
              </button>
            </div>

            <label
              htmlFor="oreo3-temp-input"
              className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1"
            >
              Temperature ({tempDirection === 'c-to-f' ? '°C' : '°F'})
            </label>
            <input
              id="oreo3-temp-input"
              type="number"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3 py-2 font-mono-tabular text-base font-bold text-[#4D075B] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
          </div>

          <div className="mt-3 rounded-xl border border-[#EC278F]/25 bg-white px-3.5 py-2.5 dark:border-[#EC278F]/40 dark:bg-[#31123B]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              Converted Temperature
            </span>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {convertedTemp}
            </p>
            <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
              Chill at 4°C (39°F); warm milk to ~65–70°C (150–160°F).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

interface NutritionCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export const ThreeIngOreoNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  servings,
  onServingsChange,
}) => {
  const [viewMode, setViewMode] = useState<'per-slice' | 'selected-total'>('per-slice');
  const [includeOptionalToppings, setIncludeOptionalToppings] = useState(false);

  const {perServing, selectedTotal} = useMemo(
    () => calculateThreeIngOreoNutrition(servings, includeOptionalToppings),
    [servings, includeOptionalToppings],
  );

  const displayed = viewMode === 'per-slice' ? perServing : selectedTotal;

  const cards = [
    {label: 'Calories', value: `${displayed.calories} kcal`, accent: true},
    {label: 'Protein', value: `${displayed.proteinG} g`},
    {label: 'Carbohydrates', value: `${displayed.carbsG} g`},
    {label: 'Total Fat', value: `${displayed.fatG} g`},
    {label: 'Saturated Fat', value: `${displayed.saturatedFatG} g`},
    {label: 'Fibre', value: `${displayed.fibreG} g`},
    {label: 'Sugar', value: `${displayed.sugarG} g`},
    {label: 'Sodium', value: `${displayed.sodiumMg} mg`},
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Flame className="h-3.5 w-3.5" aria-hidden="true" />
            Estimated Nutrition (1–20 Slices)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Nutrition &amp; Calorie Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Calculated from the exact three-ingredient base (whole Oreo cookies, 50–55% dark
            chocolate, and whole milk), with optional toppings included only when checked below.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-[#76127F]/20 bg-[#FDF6FE] p-1 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <button
            type="button"
            onClick={() => setViewMode('per-slice')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === 'per-slice'
                ? 'bg-cc-cta text-white shadow-sm'
                : 'text-[#4D075B] dark:text-[#FDF4FA]'
            }`}
          >
            Per Slice
          </button>
          <button
            type="button"
            onClick={() => setViewMode('selected-total')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === 'selected-total'
                ? 'bg-cc-cta text-white shadow-sm'
                : 'text-[#4D075B] dark:text-[#FDF4FA]'
            }`}
          >
            Selected Total ({servings})
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
        <span className="text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2]">
          Slices calculated:
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Decrease nutrition servings"
            onClick={() => onServingsChange(Math.max(1, servings - 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono-tabular text-base font-extrabold text-[#4D075B] dark:text-[#FDF4FA] min-w-[2.5rem] text-center">
            {servings}
          </span>
          <button
            type="button"
            aria-label="Increase nutrition servings"
            onClick={() => onServingsChange(Math.min(20, servings + 1))}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        </div>
        <input
          type="range"
          aria-label="Nutrition calculator serving slider"
          min={1}
          max={20}
          value={servings}
          onChange={(e) => onServingsChange(Number(e.target.value))}
          className="flex-1 min-w-[140px] accent-[#EC278F] cursor-pointer"
        />
      </div>

      {/* Optional Toppings Toggle — Counted Only When Selected */}
      <label className="mb-5 flex items-center gap-2.5 rounded-xl border border-[#76127F]/14 bg-[#FFF6FA] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#4D075B] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <input
          type="checkbox"
          checked={includeOptionalToppings}
          onChange={(e) => setIncludeOptionalToppings(e.target.checked)}
          className="h-4 w-4 rounded accent-[#EC278F] cursor-pointer"
        />
        <span>
          Include optional toppings (extra crushed/halved Oreos &amp; dark chocolate shavings —
          adds ~44 kcal per slice)
        </span>
      </label>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {cards.map((item) => (
          <div
            key={item.label}
            className={`rounded-2xl border p-3.5 ${
              item.accent
                ? 'border-[#EC278F]/35 bg-[#FFF3F9] dark:border-[#EC278F]/50 dark:bg-[#3D164A]'
                : 'border-[#76127F]/14 bg-[#FDF6FE] dark:border-[#5E286D] dark:bg-[#260E2E]'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              {item.label}
            </p>
            <p className="font-mono-tabular text-lg sm:text-xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-1">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <strong>Estimate Disclaimer:</strong> All nutritional figures are estimates derived from
        standard USDA ingredient averages (not laboratory-tested) for one 6-inch no-bake
        3-Ingredient Oreo Cake cut into 8 slices. Actual values vary by chocolate cocoa percentage,
        cookie brand, milk fat content, and optional garnishes.
      </p>
    </div>
  );
};

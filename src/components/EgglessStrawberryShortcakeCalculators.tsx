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
  EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS,
  EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS,
  EGGLESS_STRAWBERRY_SHORTCAKE_META,
  calculateEgglessStrawberryShortcakeNutrition,
  formatScaledEgglessShortcakeQuantity,
} from '../data/egglessStrawberryShortcakeArticle';

interface ServingCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
  onCopyIngredients: () => void;
  copiedIngredients: boolean;
}

export const EgglessStrawberryShortcakeServingCalculator: React.FC<ServingCalculatorProps> = ({
  servings,
  onServingsChange,
  onCopyIngredients,
  copiedIngredients,
}) => {
  const clamp = (val: number) =>
    Math.max(
      EGGLESS_STRAWBERRY_SHORTCAKE_META.minServings,
      Math.min(EGGLESS_STRAWBERRY_SHORTCAKE_META.maxServings, Math.round(val)),
    );

  const scaleFactor = servings / EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings;

  const trayAdvice = useMemo(() => {
    if (servings <= 4) {
      return 'Small batch (1–4 shortcakes): arrange cut biscuits on a small parchment-lined baking tray and bake at 200°C (180°C fan / 400°F), checking for golden tops around 13–15 minutes.';
    }
    if (servings <= 10) {
      return 'Standard batch (5–10 shortcakes): fits cleanly on one large parchment-lined rimmed baking tray spaced 4 cm (1.5 inches) apart at 200°C (180°C fan / 400°F) for 14–17 minutes.';
    }
    return 'Large batch (11–20 shortcakes): divide cut biscuits across two parchment-lined baking trays so hot air circulates freely. Keep the oven at 200°C (180°C fan / 400°F), rotate trays top-to-bottom halfway through, and bake 15–18 minutes until tall and golden.';
  }, [servings]);

  return (
    <div className="rounded-[28px] border border-[#76127F]/16 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#EC278F] dark:text-[#F9A8D4] mb-1">
            <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
            Interactive Scaling Tool (1–20 Shortcakes)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Serving Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Scale from 1 to 20 shortcakes—every eggless biscuit, fresh strawberry filling, and
            homemade whipped cream measurement updates automatically.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onServingsChange(EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] transition cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset ({EGGLESS_STRAWBERRY_SHORTCAKE_META.baseServings})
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
            aria-label="Decrease shortcakes"
            onClick={() => onServingsChange(clamp(servings - 1))}
            disabled={servings <= EGGLESS_STRAWBERRY_SHORTCAKE_META.minServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Minus className="h-4 w-4" />
          </button>

          <div className="flex-1 text-center">
            <label
              htmlFor="ess-servings-input"
              className="block text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]"
            >
              Target Shortcakes
            </label>
            <input
              id="ess-servings-input"
              type="number"
              min={EGGLESS_STRAWBERRY_SHORTCAKE_META.minServings}
              max={EGGLESS_STRAWBERRY_SHORTCAKE_META.maxServings}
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
            aria-label="Increase shortcakes"
            onClick={() => onServingsChange(clamp(servings + 1))}
            disabled={servings >= EGGLESS_STRAWBERRY_SHORTCAKE_META.maxServings}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#76127F]/20 bg-white text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 transition cursor-pointer dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <div className="md:col-span-7">
          <div className="flex items-center justify-between text-xs font-semibold text-[#795D7B] dark:text-[#D9BEDF] mb-2">
            <span>1 shortcake</span>
            <span className="font-mono-tabular font-bold text-[#76127F] dark:text-[#F9A8D4]">
              Batch Scale: {scaleFactor.toFixed(2).replace(/\.?0+$/, '')}×
            </span>
            <span>20 shortcakes</span>
          </div>
          <input
            type="range"
            aria-label="Slide to choose number of eggless strawberry shortcakes"
            min={EGGLESS_STRAWBERRY_SHORTCAKE_META.minServings}
            max={EGGLESS_STRAWBERRY_SHORTCAKE_META.maxServings}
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
                {preset} shortcakes
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Currently Selected Key Quantities Only */}
      <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {EGGLESS_STRAWBERRY_SHORTCAKE_INGREDIENTS.filter((i) =>
          [
            'all-purpose-flour',
            'cold-unsalted-butter',
            'fresh-strawberries',
            'heavy-whipping-cream',
          ].includes(i.id),
        ).map((ing) => (
          <div
            key={ing.id}
            className="rounded-xl border border-[#76127F]/12 bg-white px-3 py-2.5 dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="text-[11px] font-semibold text-[#795D7B] dark:text-[#D9BEDF] truncate">
              {ing.name}
            </p>
            <p className="font-mono-tabular text-xs sm:text-sm font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5">
              {formatScaledEgglessShortcakeQuantity(ing, servings)}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-[#76127F]/14 bg-[#FFF6FA] p-3.5 text-xs sm:text-sm text-[#4D075B] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9DDF2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#EC278F]" aria-hidden="true" />
        <p className="leading-relaxed">
          <strong>Tray &amp; Baking Time Note:</strong> Never scale oven temperature or baking time
          linearly with servings. {trayAdvice}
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

export const EgglessStrawberryShortcakeGramsToCupsConverter: React.FC = () => {
  const [ingredientId, setIngredientId] = useState(
    EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS[0].id,
  );
  const [direction, setDirection] = useState<ConversionDirection>('g-to-cups');
  const [inputValue, setInputValue] = useState<string>('250');
  const [tempValue, setTempValue] = useState<string>('200');
  const [tempDirection, setTempDirection] = useState<'c-to-f' | 'f-to-c'>('c-to-f');

  const selectedIngredient = useMemo(
    () =>
      EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ??
      EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS[0],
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
    setIngredientId(EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS[0].id);
    setDirection('g-to-cups');
    setInputValue('250');
    setTempDirection('c-to-f');
    setTempValue('200');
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
            10 Ingredient-Specific Baking Densities
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Grams to Cups &amp; Oven Converter
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Uses accurate ingredient-specific densities for all-purpose flour, granulated sugar,
            powdered sugar, butter, milk, buttermilk, fresh sliced strawberries, and whipping cream.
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
                htmlFor="ess-conv-ingredient"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Baking Ingredient
              </label>
              <select
                id="ess-conv-ingredient"
                value={ingredientId}
                onChange={(e) => setIngredientId(e.target.value)}
                className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3 py-2.5 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
              >
                {EGGLESS_STRAWBERRY_SHORTCAKE_CONVERTER_INGREDIENTS.map((item) => (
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
                htmlFor="ess-conv-mode"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Conversion Type
              </label>
              <select
                id="ess-conv-mode"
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
                htmlFor="ess-conv-value"
                className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1.5"
              >
                Amount to Convert
              </label>
              <input
                id="ess-conv-value"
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
              Oven Temperature
            </div>

            <div className="flex gap-1.5 mb-3">
              <button
                type="button"
                onClick={() => {
                  setTempDirection('c-to-f');
                  setTempValue('200');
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
                  setTempValue('400');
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
              htmlFor="ess-temp-input"
              className="block text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2] mb-1"
            >
              Temperature ({tempDirection === 'c-to-f' ? '°C' : '°F'})
            </label>
            <input
              id="ess-temp-input"
              type="number"
              value={tempValue}
              onChange={(e) => setTempValue(e.target.value)}
              className="w-full rounded-xl border border-[#76127F]/22 bg-white px-3 py-2 font-mono-tabular text-base font-bold text-[#4D075B] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#31123B] dark:text-[#FDF4FA]"
            />
          </div>

          <div className="mt-3 rounded-xl border border-[#EC278F]/25 bg-white px-3.5 py-2.5 dark:border-[#EC278F]/40 dark:bg-[#31123B]">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              Equivalent Oven Setting
            </span>
            <p className="font-mono-tabular text-2xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
              {convertedTemp}
            </p>
            <p className="text-[11px] text-[#795D7B] dark:text-[#D9BEDF]">
              These eggless biscuits bake at 200°C (180°C fan / 400°F).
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

export const EgglessStrawberryShortcakeNutritionCalculator: React.FC<NutritionCalculatorProps> = ({
  servings,
  onServingsChange,
}) => {
  const [viewMode, setViewMode] = useState<'per-serving' | 'selected-total'>('per-serving');
  const {perServing, selectedTotal} = useMemo(
    () => calculateEgglessStrawberryShortcakeNutrition(servings),
    [servings],
  );

  const displayed = viewMode === 'per-serving' ? perServing : selectedTotal;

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
            Estimated Nutrition (1–20 Shortcakes)
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Nutrition &amp; Calorie Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Estimated from the complete Easy Eggless Strawberry Shortcake batch including eggless
            buttermilk biscuits, fresh macerated strawberries, and homemade vanilla whipped cream.
          </p>
        </div>

        <div className="inline-flex rounded-full border border-[#76127F]/20 bg-[#FDF6FE] p-1 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <button
            type="button"
            onClick={() => setViewMode('per-serving')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === 'per-serving'
                ? 'bg-cc-cta text-white shadow-sm'
                : 'text-[#4D075B] dark:text-[#FDF4FA]'
            }`}
          >
            Per Shortcake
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

      <div className="mb-5 flex flex-wrap items-center gap-3 rounded-2xl border border-[#76127F]/14 bg-[#FDF6FE] p-3.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
        <span className="text-xs font-bold text-[#4D075B] dark:text-[#F9DDF2]">
          Shortcakes calculated:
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
        <strong>Estimate Disclaimer:</strong> All nutrition figures are estimates calculated from
        standard ingredient averages (not laboratory-tested) for 8 assembled Easy Eggless Strawberry
        Shortcakes including biscuits, fresh sugared strawberries, and homemade whipped cream. Actual
        nutrition varies by cream milkfat percentage, optional coarse sugar topping, exact syrup
        spooned per serving, and portion size.
      </p>
    </div>
  );
};

import {ArrowLeftRight, Calculator, Minus, Plus, RotateCcw, Scale} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  calculateEgglessCakeNutrition,
  CONVERTER_INGREDIENTS,
  EGGLESS_CAKE_INGREDIENTS,
  EGGLESS_CAKE_META,
  formatCupFraction,
  formatScaledQuantity,
} from '../data/egglessChocolateCakeArticle';

const QUICK_SERVINGS = [4, 8, 12, 24, 50];

interface ServingCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function EgglessCakeServingCalculator({servings, onServingsChange}: ServingCalculatorProps) {
  const base = EGGLESS_CAKE_META.baseServings;
  const factor = servings / base;

  const updateServings = (val: number) => {
    if (!Number.isFinite(val)) return;
    onServingsChange(Math.max(1, Math.min(50, Math.round(val))));
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Serving Calculator
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Scale every ingredient proportionally from <strong>1 to 50 servings</strong>. Base
              recipe yields {base} slices (one 8-inch round cake).
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => updateServings(base)}
          disabled={servings === base}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/25 px-4 py-2 text-xs font-bold text-[#76127F] transition-colors hover:bg-[#F9DDF2]/50 disabled:opacity-45 disabled:cursor-not-allowed dark:border-[#5E286D] dark:text-[#F9A8D4] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset to {base}
        </button>
      </div>

      {/* Controls */}
      <div className="rounded-2xl bg-[#FDF6FE] border border-[#76127F]/12 p-4 sm:p-5 mb-6 dark:bg-[#260E2E] dark:border-[#5E286D]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => updateServings(servings - 1)}
              aria-label="Decrease servings"
              disabled={servings <= 1}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#76127F]/25 bg-white text-[#4D075B] shadow-sm transition hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA] cursor-pointer"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-baseline gap-2">
              <label htmlFor="cake-servings-input" className="sr-only">
                Number of servings (1 to 50)
              </label>
              <input
                id="cake-servings-input"
                type="number"
                min={1}
                max={50}
                value={servings}
                onChange={(e) => updateServings(Number(e.target.value))}
                className="w-20 rounded-xl border border-[#76127F]/25 bg-white px-3 py-2 text-center font-mono-tabular text-xl font-extrabold text-[#4D075B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:bg-[#190920] dark:border-[#5E286D] dark:text-[#FDF4FA]"
              />
              <span className="text-sm font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                {servings === 1 ? 'serving' : 'servings'} ({factor.toFixed(2).replace(/\.00$/, '')}x)
              </span>
            </div>

            <button
              type="button"
              onClick={() => updateServings(servings + 1)}
              aria-label="Increase servings"
              disabled={servings >= 50}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#76127F]/25 bg-white text-[#4D075B] shadow-sm transition hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA] cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {QUICK_SERVINGS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => updateServings(preset)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                  servings === preset
                    ? 'bg-cc-cta text-white shadow-sm'
                    : 'bg-white border border-[#76127F]/20 text-[#4D075B] hover:border-[#EC278F]/50 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        <input
          type="range"
          min={1}
          max={50}
          value={servings}
          aria-label="Adjust serving count slider"
          onChange={(e) => updateServings(Number(e.target.value))}
          className="w-full accent-[#EC278F] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF] mt-1">
          <span>1</span>
          <span>8 (Base Pan)</span>
          <span>25</span>
          <span>50</span>
        </div>
      </div>

      {/* Responsive Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#76127F]/12 dark:border-[#5E286D]">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-[#F9DDF2]/55 text-[#4D075B] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
              <th className="py-3 px-4 font-bold">Ingredient</th>
              <th className="py-3 px-3 font-bold text-right whitespace-nowrap">Original ({base})</th>
              <th className="py-3 px-3 font-bold text-right whitespace-nowrap">
                Scaled ({servings})
              </th>
              <th className="py-3 px-4 font-bold">Unit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#76127F]/10 dark:divide-[#5E286D]">
            {EGGLESS_CAKE_INGREDIENTS.map((ing) => (
              <tr
                key={ing.id}
                className="bg-white hover:bg-[#FDF6FE]/80 dark:bg-[#31123B] dark:hover:bg-[#3B1847]"
              >
                <td className="py-2.5 px-4 font-medium text-[#241426] dark:text-[#FDF4FA]">
                  {ing.name}
                </td>
                <td className="py-2.5 px-3 text-right font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF]">
                  {formatScaledQuantity(ing.amount)}
                </td>
                <td className="py-2.5 px-3 text-right font-mono-tabular font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
                  {formatScaledQuantity(ing.amount * factor)}
                </td>
                <td className="py-2.5 px-4 text-[#795D7B] dark:text-[#D9BEDF]">{ing.unit}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-3 leading-relaxed">
        Pan note: When scaling above 16 servings, divide the batter between multiple pans of even
        depth rather than overfilling one tin so the centres bake cleanly.
      </p>
    </div>
  );
}

export function EgglessCakeGramsToCupsConverter() {
  const [ingredientId, setIngredientId] = useState(CONVERTER_INGREDIENTS[0].id);
  const [mode, setMode] = useState<'gramsToCups' | 'cupsToGrams'>('gramsToCups');
  const [inputValue, setInputValue] = useState('190');

  const selected = useMemo(
    () =>
      CONVERTER_INGREDIENTS.find((item) => item.id === ingredientId) ?? CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );

  const numericValue = Number.parseFloat(inputValue);
  const isValid = Number.isFinite(numericValue) && numericValue >= 0;

  const result = useMemo(() => {
    if (!isValid) return null;
    if (mode === 'gramsToCups') {
      const cups = numericValue / selected.gramsPerCup;
      const tbsp = cups * 16;
      return {
        primary: formatCupFraction(cups),
        secondary: `${cups.toFixed(2)} US cups · ${tbsp.toFixed(1).replace(/\.0$/, '')} tbsp`,
      };
    }
    const grams = numericValue * selected.gramsPerCup;
    const oz = grams / 28.3495;
    return {
      primary: `${Math.round(grams * 10) / 10} g`,
      secondary: `${oz.toFixed(2)} oz · density ${selected.gramsPerCup} g / cup`,
    };
  }, [isValid, mode, numericValue, selected]);

  const handleSwap = () => {
    if (isValid && result) {
      if (mode === 'gramsToCups') {
        const nextCups = numericValue / selected.gramsPerCup;
        setInputValue(String(Math.round(nextCups * 100) / 100));
      } else {
        const nextGrams = numericValue * selected.gramsPerCup;
        setInputValue(String(Math.round(nextGrams * 10) / 10));
      }
    }
    setMode((prev) => (prev === 'gramsToCups' ? 'cupsToGrams' : 'gramsToCups'));
  };

  const handleReset = () => {
    setIngredientId(CONVERTER_INGREDIENTS[0].id);
    setMode('gramsToCups');
    setInputValue('190');
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#76127F] to-[#4D075B] text-white shadow-md">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Grams to Cups Converter
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Uses ingredient-specific baking densities (flour, cocoa, sugars, butter, yogurt, milk,
              oil) rather than a generic 1:1 ratio.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/25 px-4 py-2 text-xs font-bold text-[#76127F] hover:bg-[#F9DDF2]/50 dark:border-[#5E286D] dark:text-[#F9A8D4] cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Reset
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="converter-ingredient"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Ingredient
          </label>
          <select
            id="converter-ingredient"
            value={ingredientId}
            onChange={(e) => setIngredientId(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/25 bg-[#FDF6FE] px-3.5 py-3 text-sm font-medium text-[#241426] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:bg-[#190920] dark:border-[#5E286D] dark:text-[#FDF4FA]"
          >
            {CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({item.gramsPerCup} g/cup)
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="converter-amount"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            {mode === 'gramsToCups' ? 'Amount (grams)' : 'Amount (US cups)'}
          </label>
          <input
            id="converter-amount"
            type="number"
            min={0}
            step="any"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={mode === 'gramsToCups' ? 'e.g. 190' : 'e.g. 1.5'}
            className="w-full rounded-xl border border-[#76127F]/25 bg-[#FDF6FE] px-3.5 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:bg-[#190920] dark:border-[#5E286D] dark:text-[#FDF4FA]"
          />
        </div>

        <div className="md:col-span-4 flex items-center gap-2">
          <button
            type="button"
            onClick={handleSwap}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cc-cta px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:opacity-95 cursor-pointer"
          >
            <ArrowLeftRight className="h-4 w-4" aria-hidden="true" />
            {mode === 'gramsToCups' ? 'Swap to Cups → Grams' : 'Swap to Grams → Cups'}
          </button>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-gradient-to-r from-[#FDF6FE] to-[#F9DDF2]/55 border border-[#EC278F]/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 dark:from-[#260E2E] dark:to-[#3A1544] dark:border-[#EC278F]/35">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
            Converted Result ({mode === 'gramsToCups' ? 'Volume' : 'Weight'})
          </p>
          <p className="font-display text-3xl font-extrabold text-[#4D075B] dark:text-[#FDF4FA] mt-0.5 font-mono-tabular">
            {result ? result.primary : 'Enter a valid number'}
          </p>
          {result && (
            <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-1 font-mono-tabular">
              {result.secondary}
            </p>
          )}
        </div>
        <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] max-w-sm leading-relaxed">
          {selected.note}
        </p>
      </div>
    </div>
  );
}

interface NutritionCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function EgglessCakeNutritionCalculator({
  servings,
  onServingsChange,
}: NutritionCalculatorProps) {
  const stats = useMemo(() => calculateEgglessCakeNutrition(servings), [servings]);

  const metrics = [
    {label: 'Calories', value: `${stats.calories}`, unit: 'kcal', highlight: true},
    {label: 'Protein', value: `${stats.proteinG}`, unit: 'g'},
    {label: 'Carbohydrates', value: `${stats.carbsG}`, unit: 'g'},
    {label: 'Total Fat', value: `${stats.fatG}`, unit: 'g'},
    {label: 'Saturated Fat', value: `${stats.saturatedFatG}`, unit: 'g'},
    {label: 'Total Sugar', value: `${stats.sugarG}`, unit: 'g'},
    {label: 'Dietary Fibre', value: `${stats.fibreG}`, unit: 'g'},
    {label: 'Sodium', value: `${stats.sodiumMg}`, unit: 'mg'},
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Nutrition &amp; Calorie Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            Per-serving estimate for the <strong>plain, unfrosted</strong> eggless chocolate cake
            based on the actual recipe ingredient quantities. Updates live with your serving count.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-1.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <span className="text-xs font-bold text-[#795D7B] dark:text-[#D9BEDF]">Servings:</span>
          <button
            type="button"
            onClick={() => onServingsChange(Math.max(1, servings - 1))}
            aria-label="Decrease nutrition servings"
            className="h-7 w-7 rounded-full flex items-center justify-center bg-white text-[#4D075B] border border-[#76127F]/20 hover:border-[#EC278F] dark:bg-[#31123B] dark:text-[#FDF4FA] cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="w-8 text-center font-mono-tabular text-sm font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
            {stats.servings}
          </span>
          <button
            type="button"
            onClick={() => onServingsChange(Math.min(50, servings + 1))}
            aria-label="Increase nutrition servings"
            className="h-7 w-7 rounded-full flex items-center justify-center bg-white text-[#4D075B] border border-[#76127F]/20 hover:border-[#EC278F] dark:bg-[#31123B] dark:text-[#FDF4FA] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map((m) => (
          <div
            key={m.label}
            className={`rounded-2xl border p-4 text-center ${
              m.highlight
                ? 'bg-cc-hero border-white/15 text-white shadow-md'
                : 'bg-[#FDF6FE] border-[#76127F]/12 text-[#241426] dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#FDF4FA]'
            }`}
          >
            <p
              className={`text-[11px] font-bold uppercase tracking-wider ${
                m.highlight ? 'text-[#F9DDF2]' : 'text-[#795D7B] dark:text-[#D9BEDF]'
              }`}
            >
              {m.label}
            </p>
            <p className="font-mono-tabular text-2xl sm:text-3xl font-extrabold mt-1">
              {m.value}
              <span
                className={`text-xs font-semibold ml-1 ${
                  m.highlight ? 'text-[#F9DDF2]' : 'text-[#795D7B] dark:text-[#D9BEDF]'
                }`}
              >
                {m.unit}
              </span>
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] mt-4 leading-relaxed border-t border-[#76127F]/10 pt-3 dark:border-[#5E286D]">
        <strong>Nutritional estimate notice:</strong> These figures are calculated estimates based
        on standard ingredient nutrition profiles (USDA FoodData Central baselines) for the base
        unfrosted sponge divided evenly into {stats.servings}{' '}
        {stats.servings === 1 ? 'slice' : 'slices'}. Actual values vary depending on specific brands,
        optional espresso powder, frosting chosen, and exact slice size. They are not
        laboratory-verified measurements or medical/dietary advice.
      </p>
    </div>
  );
}

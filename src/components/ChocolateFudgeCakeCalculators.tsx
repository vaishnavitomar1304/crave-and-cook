import {ArrowLeftRight, Calculator, Minus, Plus, RotateCcw, Scale} from 'lucide-react';
import {Fragment, useMemo, useState} from 'react';
import {
  calculateFudgeCakeNutrition,
  formatFudgeCupFraction,
  formatFudgeScaledQuantity,
  FUDGE_CAKE_INGREDIENTS,
  FUDGE_CAKE_META,
  FUDGE_CONVERTER_INGREDIENTS,
} from '../data/chocolateFudgeCakeArticle';

const QUICK_SERVINGS = [6, 8, 12, 16, 20];

interface ServingCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function FudgeCakeServingCalculator({servings, onServingsChange}: ServingCalculatorProps) {
  const base = FUDGE_CAKE_META.baseServings;
  const min = FUDGE_CAKE_META.minServings;
  const max = FUDGE_CAKE_META.maxServings;
  const factor = servings / base;

  const updateServings = (val: number) => {
    if (!Number.isFinite(val)) return;
    onServingsChange(Math.max(min, Math.min(max, Math.round(val))));
  };

  const groups: Array<
    | 'Chocolate Cake Layers'
    | 'Chocolate Fudge Filling & Frosting'
    | 'Glossy Chocolate Ganache'
    | 'Optional Decoration'
  > = [
    'Chocolate Cake Layers',
    'Chocolate Fudge Filling & Frosting',
    'Glossy Chocolate Ganache',
    'Optional Decoration',
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#EC278F] to-[#76127F] text-white shadow-md">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Serving Calculator
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Scale cake layers, chocolate fudge frosting, and glossy ganache for{' '}
              <strong>
                {min} to {max} people
              </strong>
              .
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
          Reset ({base})
        </button>
      </div>

      {/* Controls */}
      <div className="rounded-2xl bg-[#FDF6FE] border border-[#76127F]/12 p-4 sm:p-5 mb-5 dark:bg-[#260E2E] dark:border-[#5E286D]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => updateServings(servings - 1)}
              aria-label="Decrease servings"
              disabled={servings <= min}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#76127F]/25 bg-white text-[#4D075B] shadow-sm transition hover:border-[#EC278F] hover:text-[#EC278F] disabled:opacity-40 dark:bg-[#31123B] dark:border-[#5E286D] dark:text-[#FDF4FA] cursor-pointer"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-baseline gap-2">
              <label htmlFor="fudge-servings-input" className="sr-only">
                Number of servings ({min} to {max})
              </label>
              <input
                id="fudge-servings-input"
                type="number"
                min={min}
                max={max}
                value={servings}
                onChange={(e) => updateServings(Number(e.target.value))}
                className="w-20 rounded-xl border border-[#76127F]/25 bg-white px-3 py-2 text-center font-mono-tabular text-xl font-extrabold text-[#4D075B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:bg-[#190920] dark:border-[#5E286D] dark:text-[#FDF4FA]"
              />
              <span className="text-sm font-semibold text-[#795D7B] dark:text-[#D9BEDF]">
                {servings === 1 ? 'person' : 'people'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => updateServings(servings + 1)}
              aria-label="Increase servings"
              disabled={servings >= max}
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
          min={min}
          max={max}
          value={servings}
          onChange={(e) => updateServings(Number(e.target.value))}
          aria-label="Adjust serving count slider"
          className="w-full accent-[#EC278F] cursor-pointer"
        />
        <div className="flex justify-between text-[11px] font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF] mt-1">
          <span>{min}</span>
          <span>
            Selected: <strong>{servings}</strong> {servings === 1 ? 'serving' : 'servings'} (
            {factor.toFixed(2)}× batch)
          </span>
          <span>{max}</span>
        </div>
      </div>

      {/* Selected Quantity Only Table */}
      <div className="overflow-x-auto rounded-2xl border border-[#76127F]/14 dark:border-[#5E286D]">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F9DDF2]/55 text-[#4D075B] dark:bg-[#260E2E] dark:text-[#F9A8D4]">
            <tr>
              <th className="px-4 py-3 font-bold">Ingredient</th>
              <th className="px-4 py-3 font-bold text-right whitespace-nowrap">
                For {servings} {servings === 1 ? 'person' : 'people'}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#76127F]/10 dark:divide-[#5E286D]">
            {groups.map((groupName) => (
              <Fragment key={groupName}>
                <tr className="bg-[#FDF6FE] dark:bg-[#260E2E]/65">
                  <td
                    colSpan={2}
                    className="px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4]"
                  >
                    {groupName}
                  </td>
                </tr>
                {FUDGE_CAKE_INGREDIENTS.filter((i) => i.group === groupName).map((item) => {
                  const scaledAmt = formatFudgeScaledQuantity(item.amount * factor);
                  const scaledUnit =
                    item.unit === 'eggs'
                      ? Number(scaledAmt) === 1
                        ? 'egg'
                        : 'eggs'
                      : item.unit;
                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#FDF6FE]/80 dark:hover:bg-[#260E2E]/50"
                    >
                      <td className="px-4 py-2.5 text-[#241426] dark:text-[#FDF4FA] font-medium">
                        {item.name}
                      </td>
                      <td className="px-4 py-2.5 text-right font-mono-tabular font-bold text-[#EC278F] dark:text-[#F9A8D4] whitespace-nowrap">
                        {scaledAmt} {scaledUnit}
                      </td>
                    </tr>
                  );
                })}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-3 text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <strong>Baking note:</strong> Oven temperature remains{' '}
        {FUDGE_CAKE_META.ovenTempCelsius}°C ({FUDGE_CAKE_META.ovenTempFahrenheit}°F) regardless of
        serving count. Baking time does not scale linearly—adjust pan size for smaller or larger
        batches and check doneness with a skewer until it returns clean or with a few moist crumbs.
      </p>
    </div>
  );
}

export function FudgeCakeGramsToCupsConverter() {
  const [ingredientId, setIngredientId] = useState(FUDGE_CONVERTER_INGREDIENTS[0].id);
  const [grams, setGrams] = useState<string>(String(FUDGE_CONVERTER_INGREDIENTS[0].defaultGrams));
  const [cupsInput, setCupsInput] = useState<string>('');
  const [mode, setMode] = useState<'g-to-c' | 'c-to-g'>('g-to-c');

  const selected = useMemo(
    () =>
      FUDGE_CONVERTER_INGREDIENTS.find((i) => i.id === ingredientId) ??
      FUDGE_CONVERTER_INGREDIENTS[0],
    [ingredientId],
  );

  const numericGrams = Math.max(0, Number(grams) || 0);
  const numericCups = Math.max(0, Number(cupsInput) || 0);

  const computedCups = numericGrams / selected.gramsPerCup;
  const computedGrams = numericCups * selected.gramsPerCup;

  const handleIngredientChange = (nextId: string) => {
    setIngredientId(nextId);
    const nextItem = FUDGE_CONVERTER_INGREDIENTS.find((i) => i.id === nextId);
    if (nextItem) {
      if (mode === 'g-to-c') {
        setGrams(String(nextItem.defaultGrams));
      } else {
        setCupsInput('1');
      }
    }
  };

  const toggleMode = () => {
    if (mode === 'g-to-c') {
      setMode('c-to-g');
      setCupsInput(computedCups > 0 ? computedCups.toFixed(2).replace(/\.00$/, '') : '1');
    } else {
      setMode('g-to-c');
      setGrams(computedGrams > 0 ? String(Math.round(computedGrams)) : String(selected.defaultGrams));
    }
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#76127F] to-[#EC278F] text-white shadow-md">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Grams to Cups Converter
            </h2>
            <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
              Ingredient-specific US cup (240 ml) densities for accurate fudge cake baking.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleMode}
          className="inline-flex items-center gap-2 rounded-full border border-[#76127F]/25 bg-[#FDF6FE] px-4 py-2 text-xs font-bold text-[#4D075B] transition hover:border-[#EC278F] hover:text-[#EC278F] dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4] cursor-pointer"
        >
          <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
          Switch to {mode === 'g-to-c' ? 'Cups → Grams' : 'Grams → Cups'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="fudge-conv-ingredient"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Ingredient
          </label>
          <select
            id="fudge-conv-ingredient"
            value={ingredientId}
            onChange={(e) => handleIngredientChange(e.target.value)}
            className="w-full rounded-2xl border border-[#76127F]/25 bg-[#FDF6FE] px-4 py-3 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
          >
            {FUDGE_CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({item.gramsPerCup} g/cup)
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="fudge-conv-value"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            {mode === 'g-to-c' ? 'Weight (grams)' : 'Volume (US cups)'}
          </label>
          <input
            id="fudge-conv-value"
            type="number"
            min={0}
            step={mode === 'g-to-c' ? 1 : 0.25}
            value={mode === 'g-to-c' ? grams : cupsInput}
            onChange={(e) =>
              mode === 'g-to-c' ? setGrams(e.target.value) : setCupsInput(e.target.value)
            }
            placeholder={mode === 'g-to-c' ? 'e.g. 280' : 'e.g. 1.5'}
            className="w-full rounded-2xl border border-[#76127F]/25 bg-[#FDF6FE] px-4 py-3 font-mono-tabular text-base font-extrabold text-[#4D075B] focus:border-[#EC278F] focus:outline-none focus:ring-2 focus:ring-[#EC278F]/25 dark:border-[#5E286D] dark:bg-[#190920] dark:text-[#FDF4FA]"
          />
        </div>

        <div className="md:col-span-4 rounded-2xl bg-cc-hero px-5 py-3.5 text-white shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#F9DDF2]">
            Converted Measure
          </p>
          {mode === 'g-to-c' ? (
            <p className="font-mono-tabular text-2xl font-extrabold leading-tight mt-0.5">
              {formatFudgeCupFraction(computedCups)}
              <span className="ml-2 text-xs font-medium text-[#F9DDF2]">
                ({computedCups.toFixed(2)} cups)
              </span>
            </p>
          ) : (
            <p className="font-mono-tabular text-2xl font-extrabold leading-tight mt-0.5">
              {Math.round(computedGrams)} g
              <span className="ml-2 text-xs font-medium text-[#F9DDF2]">
                ({(computedGrams / 28.3495).toFixed(1)} oz)
              </span>
            </p>
          )}
        </div>
      </div>

      <p className="mt-4 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
        <strong>{selected.label}:</strong> {selected.note} (1 US cup = {selected.gramsPerCup} g).
        Actual weight may vary slightly by humidity, brand, and packing.
      </p>
    </div>
  );
}

interface NutritionCalculatorProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function FudgeCakeNutritionCalculator({
  servings,
  onServingsChange,
}: NutritionCalculatorProps) {
  const min = FUDGE_CAKE_META.minServings;
  const max = FUDGE_CAKE_META.maxServings;

  const {perServing, batchTotal} = useMemo(
    () => calculateFudgeCakeNutrition(servings),
    [servings],
  );

  const updateServings = (val: number) => {
    if (!Number.isFinite(val)) return;
    onServingsChange(Math.max(min, Math.min(max, Math.round(val))));
  };

  const metrics: Array<{label: string; perServe: string; total: string}> = [
    {label: 'Calories', perServe: `${perServing.calories} kcal`, total: `${batchTotal.calories} kcal`},
    {label: 'Protein', perServe: `${perServing.proteinG} g`, total: `${batchTotal.proteinG} g`},
    {label: 'Carbohydrates', perServe: `${perServing.carbsG} g`, total: `${batchTotal.carbsG} g`},
    {label: 'Total Fat', perServe: `${perServing.fatG} g`, total: `${batchTotal.fatG} g`},
    {label: 'Saturated Fat', perServe: `${perServing.saturatedFatG} g`, total: `${batchTotal.saturatedFatG} g`},
    {label: 'Sugar', perServe: `${perServing.sugarG} g`, total: `${batchTotal.sugarG} g`},
    {label: 'Fibre', perServe: `${perServing.fibreG} g`, total: `${batchTotal.fibreG} g`},
    {label: 'Sodium', perServe: `${perServing.sodiumMg} mg`, total: `${batchTotal.sodiumMg} mg`},
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Nutrition &amp; Calorie Calculator
          </h2>
          <p className="text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-1">
            USDA-derived estimates for the three-layer cake <strong>with</strong> chocolate fudge
            frosting and 1:1 dark chocolate ganache.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-full bg-[#FDF6FE] border border-[#76127F]/20 px-3 py-1.5 dark:bg-[#260E2E] dark:border-[#5E286D]">
          <button
            type="button"
            onClick={() => updateServings(servings - 1)}
            disabled={servings <= min}
            aria-label="Decrease nutrition servings"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4D075B] border border-[#76127F]/20 disabled:opacity-40 dark:bg-[#31123B] dark:text-[#FDF4FA] cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <span className="min-w-[82px] text-center font-mono-tabular text-xs font-extrabold text-[#4D075B] dark:text-[#FDF4FA]">
            {servings} {servings === 1 ? 'serving' : 'servings'}
          </span>
          <button
            type="button"
            onClick={() => updateServings(servings + 1)}
            disabled={servings >= max}
            aria-label="Increase nutrition servings"
            className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#4D075B] border border-[#76127F]/20 disabled:opacity-40 dark:bg-[#31123B] dark:text-[#FDF4FA] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={servings}
        onChange={(e) => updateServings(Number(e.target.value))}
        aria-label="Select servings for nutrition totals"
        className="w-full accent-[#EC278F] mb-5 cursor-pointer"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
        {metrics.map((m, idx) => (
          <div
            key={m.label}
            className={`rounded-2xl p-4 border ${
              idx === 0
                ? 'bg-cc-hero text-white border-transparent shadow-sm'
                : 'bg-[#FDF6FE] border-[#76127F]/12 text-[#241426] dark:bg-[#260E2E] dark:border-[#5E286D] dark:text-[#FDF4FA]'
            }`}
          >
            <p
              className={`text-[11px] font-bold uppercase tracking-wider ${
                idx === 0 ? 'text-[#F9DDF2]' : 'text-[#76127F] dark:text-[#F9A8D4]'
              }`}
            >
              {m.label}
            </p>
            <p className="font-mono-tabular text-xl font-extrabold mt-1 leading-tight">
              {m.perServe}
            </p>
            <p
              className={`text-[11px] font-mono-tabular mt-0.5 ${
                idx === 0 ? 'text-[#F9DDF2]/90' : 'text-[#795D7B] dark:text-[#D9BEDF]'
              }`}
            >
              {servings} {servings === 1 ? 'serving' : 'servings'}: {m.total}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <strong>Nutrition disclaimer:</strong> All values shown are <strong>estimates</strong>{' '}
        calculated from standard USDA ingredient reference profiles for the cake layers, chocolate
        fudge frosting, and 1:1 dark chocolate ganache (optional chocolate curls garnish excluded).
        Actual nutrition varies with chocolate cacao percentage, butter/cream brands, and slice size.
      </p>
    </div>
  );
}

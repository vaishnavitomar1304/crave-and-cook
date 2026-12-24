import {Calculator, HeartPulse, Minus, Plus, Scale} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  calculateRedVelvetNutrition,
  formatRedVelvetCupFraction,
  formatRedVelvetScaledQuantity,
  RED_VELVET_CONVERTER_INGREDIENTS,
  RED_VELVET_INGREDIENTS,
  RED_VELVET_META,
} from '../data/redVelvetCakeArticle';

interface ServingsProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function RedVelvetServingCalculator({servings, onServingsChange}: ServingsProps) {
  const scaleFactor = servings / RED_VELVET_META.baseServings;

  const clampServings = (raw: number) =>
    Math.max(
      RED_VELVET_META.minServings,
      Math.min(RED_VELVET_META.maxServings, Math.round(raw) || RED_VELVET_META.baseServings),
    );

  const keyIngredients = useMemo(
    () =>
      RED_VELVET_INGREDIENTS.filter((item) =>
        [
          'rv-flour',
          'rv-sugar',
          'rv-butter',
          'rv-buttermilk',
          'cc-cream-cheese',
          'cc-powdered-sugar',
        ].includes(item.id),
      ),
    [],
  );

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cc-cta text-white shadow-sm">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Serving Calculator
            </h2>
            <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
              Scale the full three-layer cake &amp; frosting from {RED_VELVET_META.minServings} to{' '}
              {RED_VELVET_META.maxServings} slices—updates Ingredients &amp; Nutrition live.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] p-1.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <button
            type="button"
            onClick={() => onServingsChange(clampServings(servings - 1))}
            disabled={servings <= RED_VELVET_META.minServings}
            aria-label="Decrease servings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <input
            type="number"
            min={RED_VELVET_META.minServings}
            max={RED_VELVET_META.maxServings}
            value={servings}
            onChange={(e) => onServingsChange(clampServings(Number(e.target.value)))}
            aria-label="Number of slices"
            className="w-12 bg-transparent text-center font-mono-tabular text-base font-extrabold text-[#241426] focus:outline-none dark:text-[#FDF4FA]"
          />
          <button
            type="button"
            onClick={() => onServingsChange(clampServings(servings + 1))}
            disabled={servings >= RED_VELVET_META.maxServings}
            aria-label="Increase servings"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mb-5">
        <input
          type="range"
          min={RED_VELVET_META.minServings}
          max={RED_VELVET_META.maxServings}
          value={servings}
          onChange={(e) => onServingsChange(clampServings(Number(e.target.value)))}
          aria-label="Scale servings slider"
          className="w-full accent-[#EC278F] cursor-pointer"
        />
        <div className="flex items-center justify-between text-[11px] font-mono-tabular text-[#795D7B] dark:text-[#D9BEDF] mt-1">
          <span>1 slice</span>
          <span className="font-bold text-[#76127F] dark:text-[#F9A8D4]">
            {servings} {servings === 1 ? 'slice' : 'slices'} (
            {scaleFactor.toFixed(2).replace(/\.00$/, '')}× batch)
          </span>
          <span>20 slices</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {keyIngredients.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-3 text-center dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="font-mono-tabular text-base font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
              {formatRedVelvetScaledQuantity(item.amount * scaleFactor)} {item.unit}
            </p>
            <p className="text-[11px] font-medium text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 line-clamp-2">
              {item.name.split('(')[0].trim()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RedVelvetGramsToCupsConverter() {
  const [selectedId, setSelectedId] = useState<string>(RED_VELVET_CONVERTER_INGREDIENTS[0].id);
  const [grams, setGrams] = useState<number>(RED_VELVET_CONVERTER_INGREDIENTS[0].defaultGrams);

  const ingredient =
    RED_VELVET_CONVERTER_INGREDIENTS.find((i) => i.id === selectedId) ||
    RED_VELVET_CONVERTER_INGREDIENTS[0];

  const safeGrams = Number.isFinite(grams) && grams > 0 ? grams : 0;
  const cups = safeGrams / ingredient.gramsPerCup;
  const tbsp = cups * 16;
  const oz = safeGrams * 0.035274;

  const handleIngredientChange = (id: string) => {
    setSelectedId(id);
    const next = RED_VELVET_CONVERTER_INGREDIENTS.find((i) => i.id === id);
    if (next) setGrams(next.defaultGrams);
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex items-start gap-3 mb-5">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cc-purple-btn text-white shadow-sm">
          <Scale className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
            Grams to Cups Converter
          </h2>
          <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
            Density-based baking converter for red velvet cake and cream cheese frosting
            ingredients.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="rv-conv-ing"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Ingredient
          </label>
          <select
            id="rv-conv-ing"
            value={selectedId}
            onChange={(e) => handleIngredientChange(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            {RED_VELVET_CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({item.gramsPerCup} g/cup)
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="rv-conv-grams"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Weight (grams)
          </label>
          <input
            id="rv-conv-grams"
            type="number"
            min={0}
            max={5000}
            value={grams}
            onChange={(e) => setGrams(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          />
        </div>

        <div className="md:col-span-4 grid grid-cols-3 gap-2">
          <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
            <p className="font-mono-tabular text-sm font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
              {formatRedVelvetCupFraction(cups)}
            </p>
            <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
              US Cups
            </p>
          </div>
          <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
            <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
              {tbsp.toFixed(1).replace(/\.0$/, '')}
            </p>
            <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
              Tbsp
            </p>
          </div>
          <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
            <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
              {oz.toFixed(1)} oz
            </p>
            <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
              Ounces
            </p>
          </div>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
        Note: {ingredient.note} (reference density {ingredient.gramsPerCup} g per standard 240 ml US
        cup).
      </p>
    </div>
  );
}

export function RedVelvetNutritionCalculator({servings, onServingsChange}: ServingsProps) {
  const [viewMode, setViewMode] = useState<'perServing' | 'batchTotal'>('perServing');
  const calc = useMemo(() => calculateRedVelvetNutrition(servings), [servings]);
  const metrics = viewMode === 'perServing' ? calc.perServing : calc.batchTotal;

  const macroRows = [
    {label: 'Calories', value: `${metrics.calories} kcal`, highlight: true},
    {label: 'Total Fat', value: `${metrics.fatG} g`},
    {label: 'Saturated Fat', value: `${metrics.saturatedFatG} g`},
    {label: 'Carbohydrates', value: `${metrics.carbsG} g`},
    {label: 'Total Sugars', value: `${metrics.sugarG} g`},
    {label: 'Dietary Fibre', value: `${metrics.fibreG} g`},
    {label: 'Protein', value: `${metrics.proteinG} g`},
    {label: 'Sodium', value: `${metrics.sodiumMg} mg`},
  ];

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cc-cta text-white shadow-sm">
            <HeartPulse className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Nutrition &amp; Calorie Calculator
            </h2>
            <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
              USDA-derived estimates covering all three red velvet cake layers and cream cheese
              frosting.
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-full border border-[#76127F]/18 bg-[#FDF6FE] p-1 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <button
            type="button"
            onClick={() => setViewMode('perServing')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === 'perServing'
                ? 'bg-cc-cta text-white shadow-sm'
                : 'text-[#4D075B] dark:text-[#D9BEDF]'
            }`}
          >
            Per Slice
          </button>
          <button
            type="button"
            onClick={() => setViewMode('batchTotal')}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition cursor-pointer ${
              viewMode === 'batchTotal'
                ? 'bg-cc-cta text-white shadow-sm'
                : 'text-[#4D075B] dark:text-[#D9BEDF]'
            }`}
          >
            Full Batch ({calc.servings})
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-[#76127F] dark:text-[#F9A8D4]">
          Adjust slices (1–20):
        </span>
        <input
          type="range"
          min={RED_VELVET_META.minServings}
          max={RED_VELVET_META.maxServings}
          value={servings}
          onChange={(e) => onServingsChange(Number(e.target.value))}
          aria-label="Adjust slices for nutrition calculation"
          className="flex-1 min-w-[160px] accent-[#EC278F] cursor-pointer"
        />
        <span className="font-mono-tabular text-xs font-bold text-[#241426] dark:text-[#FDF4FA]">
          {calc.servings} {calc.servings === 1 ? 'slice' : 'slices'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {macroRows.map((row) => (
          <div
            key={row.label}
            className={`rounded-2xl border p-4 ${
              row.highlight
                ? 'border-[#EC278F]/35 bg-[#F9DDF2]/45 dark:bg-[#260E2E] dark:border-[#EC278F]/50'
                : 'border-[#76127F]/12 bg-[#FDF6FE] dark:border-[#5E286D] dark:bg-[#260E2E]'
            }`}
          >
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#795D7B] dark:text-[#D9BEDF]">
              {row.label}
            </p>
            <p className="font-mono-tabular text-xl font-extrabold text-[#241426] dark:text-[#FDF4FA] mt-1">
              {row.value}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        Disclaimer: Values are approximate estimates calculated from standard USDA ingredient
        composition profiles and will vary with exact cream cheese, butter, and slice size.
      </p>
    </div>
  );
}

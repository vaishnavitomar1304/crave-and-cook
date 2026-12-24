import {
  Calculator,
  Check,
  Copy,
  HeartPulse,
  Minus,
  Plus,
  RotateCcw,
  Scale,
  Thermometer,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  calculateRvCheesecakeNutrition,
  formatRvCheesecakeCupFraction,
  formatRvCheesecakeScaledQuantity,
  RV_CHEESECAKE_CONVERTER_INGREDIENTS,
  RV_CHEESECAKE_INGREDIENTS,
  RV_CHEESECAKE_META,
  type RvCheesecakeIngredientGroup,
} from '../data/redVelvetCheesecakeArticle';

interface ServingsProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function RvCheesecakeServingCalculator({servings, onServingsChange}: ServingsProps) {
  const [copied, setCopied] = useState(false);
  const scaleFactor = servings / RV_CHEESECAKE_META.baseServings;

  const clampServings = (raw: number) =>
    Math.max(
      RV_CHEESECAKE_META.minServings,
      Math.min(
        RV_CHEESECAKE_META.maxServings,
        Math.round(raw) || RV_CHEESECAKE_META.baseServings,
      ),
    );

  const keyIngredients = useMemo(
    () =>
      RV_CHEESECAKE_INGREDIENTS.filter((item) =>
        [
          'rvc-oreos',
          'rvc-crust-butter',
          'rvc-cream-cheese',
          'rvc-sugar',
          'rvc-sour-cream',
          'rvc-top-cc',
        ].includes(item.id),
      ),
    [],
  );

  const handleCopyIngredients = async () => {
    const groups: RvCheesecakeIngredientGroup[] = [
      'Oreo Crust',
      'Red Velvet Cheesecake Filling',
      'Cream Cheese Topping',
      'Decoration',
    ];
    const lines = [
      `${RV_CHEESECAKE_META.title} — ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const g of groups) {
      lines.push(g.toUpperCase());
      for (const item of RV_CHEESECAKE_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatRvCheesecakeScaledQuantity(item.amount * scaleFactor);
        const unit = item.unit === 'eggs' ? (Number(amt) === 1 ? 'egg' : 'eggs') : item.unit;
        lines.push(`- ${amt} ${unit} ${item.name}`);
      }
      lines.push('');
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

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
              Scale crust, filling, topping, and crumbs from {RV_CHEESECAKE_META.minServings} to{' '}
              {RV_CHEESECAKE_META.maxServings} slices—updates Ingredients &amp; Nutrition live.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] p-1.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <button
              type="button"
              onClick={() => onServingsChange(clampServings(servings - 1))}
              disabled={servings <= RV_CHEESECAKE_META.minServings}
              aria-label="Decrease servings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              type="number"
              min={RV_CHEESECAKE_META.minServings}
              max={RV_CHEESECAKE_META.maxServings}
              value={servings}
              onChange={(e) => onServingsChange(clampServings(Number(e.target.value)))}
              aria-label="Number of slices"
              className="w-12 bg-transparent text-center font-mono-tabular text-base font-extrabold text-[#241426] focus:outline-none dark:text-[#FDF4FA]"
            />
            <button
              type="button"
              onClick={() => onServingsChange(clampServings(servings + 1))}
              disabled={servings >= RV_CHEESECAKE_META.maxServings}
              aria-label="Increase servings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onServingsChange(RV_CHEESECAKE_META.baseServings)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>

          <button
            type="button"
            onClick={handleCopyIngredients}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3.5 py-2 text-xs font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
          >
            {copied ? (
              <Check className="h-3.5 w-3.5 text-[#EC278F]" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {copied ? 'Copied' : 'Copy Ingredients'}
          </button>
        </div>
      </div>

      <div className="mb-5">
        <input
          type="range"
          min={RV_CHEESECAKE_META.minServings}
          max={RV_CHEESECAKE_META.maxServings}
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

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-4">
        {keyIngredients.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#76127F]/12 bg-[#FDF6FE] p-3 text-center dark:border-[#5E286D] dark:bg-[#260E2E]"
          >
            <p className="font-mono-tabular text-base font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
              {formatRvCheesecakeScaledQuantity(item.amount * scaleFactor)} {item.unit}
            </p>
            <p className="text-[11px] font-medium text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 line-clamp-2">
              {item.name.split('(')[0].trim()}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <strong>Baking note:</strong> Do not scale oven temperature (160°C / 325°F) or bake time
        linearly. For 6 slices or fewer, use a 6-inch springform pan and check early (40–48 min);
        for 16–20 slices, divide between two pans or bake a wider 10-inch springform pan instead of
        overfilling one 9-inch tin.
      </p>
    </div>
  );
}

export function RvCheesecakeGramsToCupsConverter() {
  const [selectedId, setSelectedId] = useState<string>(RV_CHEESECAKE_CONVERTER_INGREDIENTS[0].id);
  const [grams, setGrams] = useState<number>(RV_CHEESECAKE_CONVERTER_INGREDIENTS[0].defaultGrams);
  const [tempC, setTempC] = useState<number>(RV_CHEESECAKE_META.ovenTempCelsius);

  const ingredient =
    RV_CHEESECAKE_CONVERTER_INGREDIENTS.find((i) => i.id === selectedId) ||
    RV_CHEESECAKE_CONVERTER_INGREDIENTS[0];

  const safeGrams = Number.isFinite(grams) && grams > 0 ? grams : 0;
  const cups = safeGrams / ingredient.gramsPerCup;
  const tbsp = cups * 16;
  const tsp = tbsp * 3;
  const ml = cups * 240;
  const oz = safeGrams * 0.035274;
  const tempF = Math.round((tempC * 9) / 5 + 32);

  const handleIngredientChange = (id: string) => {
    setSelectedId(id);
    const next = RV_CHEESECAKE_CONVERTER_INGREDIENTS.find((i) => i.id === id);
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
            Ingredient-specific density converter (never a universal ratio) plus oven temperature
            conversion.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end mb-4">
        <div className="md:col-span-5">
          <label
            htmlFor="rvc-conv-ing"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Ingredient
          </label>
          <select
            id="rvc-conv-ing"
            value={selectedId}
            onChange={(e) => handleIngredientChange(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            {RV_CHEESECAKE_CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({item.gramsPerCup} g/cup)
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="rvc-conv-grams"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Weight (grams)
          </label>
          <input
            id="rvc-conv-grams"
            type="number"
            min={0}
            max={5000}
            value={grams}
            onChange={(e) => setGrams(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          />
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="rvc-conv-temp"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            <span className="inline-flex items-center gap-1">
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              Oven Temp (°C &harr; °F)
            </span>
          </label>
          <div className="flex items-center gap-2">
            <input
              id="rvc-conv-temp"
              type="number"
              min={50}
              max={280}
              value={tempC}
              onChange={(e) => setTempC(Number(e.target.value) || 0)}
              className="w-24 rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            />
            <span className="text-xs font-bold text-[#795D7B] dark:text-[#D9BEDF]">
              °C ={' '}
              <strong className="font-mono-tabular text-[#EC278F] dark:text-[#F9A8D4]">
                {tempF}°F
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
            {formatRvCheesecakeCupFraction(cups)}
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
            {tsp.toFixed(1).replace(/\.0$/, '')}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            Tsp
          </p>
        </div>
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
            {Math.round(ml)} ml
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            Millilitres
          </p>
        </div>
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center col-span-2 sm:col-span-1 dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
            {oz.toFixed(1)} oz
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            Ounces
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
        Note: {ingredient.note} (density {ingredient.gramsPerCup} g per standard 240 ml US cup).
        Key oven temps: crust 175°C / 350°F, cheesecake water bath 160°C / 325°F.
      </p>
    </div>
  );
}

export function RvCheesecakeNutritionCalculator({servings, onServingsChange}: ServingsProps) {
  const [viewMode, setViewMode] = useState<'perServing' | 'batchTotal'>('perServing');
  const calc = useMemo(() => calculateRvCheesecakeNutrition(servings), [servings]);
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
              USDA-derived estimates covering the Oreo crust, red velvet filling, cream cheese
              topping, and red velvet crumbs.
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
          min={RV_CHEESECAKE_META.minServings}
          max={RV_CHEESECAKE_META.maxServings}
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
        Estimates only: All nutritional values are approximate calculations based on standard USDA
        ingredient data and vary depending on exact cream cheese brand, biscuit type, and slice
        portion size.
      </p>
    </div>
  );
}

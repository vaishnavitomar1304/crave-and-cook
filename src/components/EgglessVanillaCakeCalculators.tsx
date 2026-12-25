import {
  ArrowLeftRight,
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
  calculateEgglessVanillaNutrition,
  EGGLESS_VANILLA_CONVERTER_INGREDIENTS,
  EGGLESS_VANILLA_INGREDIENTS,
  EGGLESS_VANILLA_META,
  type EgglessVanillaIngredientGroup,
  formatEgglessVanillaCupFraction,
  formatEgglessVanillaScaledQuantity,
} from '../data/egglessVanillaCakeArticle';

interface ServingsProps {
  servings: number;
  onServingsChange: (next: number) => void;
}

export function EgglessVanillaServingCalculator({servings, onServingsChange}: ServingsProps) {
  const [copied, setCopied] = useState(false);
  const scaleFactor = servings / EGGLESS_VANILLA_META.baseServings;

  const clampServings = (raw: number) =>
    Math.max(
      EGGLESS_VANILLA_META.minServings,
      Math.min(
        EGGLESS_VANILLA_META.maxServings,
        Math.round(raw) || EGGLESS_VANILLA_META.baseServings,
      ),
    );

  const keyIngredients = useMemo(
    () =>
      EGGLESS_VANILLA_INGREDIENTS.filter((item) =>
        ['evc-flour', 'evc-sugar', 'evc-yogurt', 'evc-milk', 'evc-oil', 'evc-vinegar'].includes(
          item.id,
        ),
      ),
    [],
  );

  const handleCopyIngredients = async () => {
    const groups: EgglessVanillaIngredientGroup[] = ['Dry Ingredients', 'Wet Ingredients'];
    const lines = [
      `${EGGLESS_VANILLA_META.title} — ${servings} ${servings === 1 ? 'slice' : 'slices'}`,
      '',
    ];
    for (const g of groups) {
      lines.push(g.toUpperCase());
      for (const item of EGGLESS_VANILLA_INGREDIENTS.filter((i) => i.group === g)) {
        const amt = formatEgglessVanillaScaledQuantity(item.amount * scaleFactor);
        lines.push(`- ${amt} ${item.unit} ${item.name}`);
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
              Scale this Eggless Vanilla Cake from {EGGLESS_VANILLA_META.minServings} to{' '}
              {EGGLESS_VANILLA_META.maxServings} slices—updates Ingredients &amp; Nutrition live.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-2 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] p-1.5 dark:border-[#5E286D] dark:bg-[#260E2E]">
            <button
              type="button"
              onClick={() => onServingsChange(clampServings(servings - 1))}
              disabled={servings <= EGGLESS_VANILLA_META.minServings}
              aria-label="Decrease servings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              type="number"
              min={EGGLESS_VANILLA_META.minServings}
              max={EGGLESS_VANILLA_META.maxServings}
              value={servings}
              onChange={(e) => onServingsChange(clampServings(Number(e.target.value)))}
              aria-label="Number of slices"
              className="w-12 bg-transparent text-center font-mono-tabular text-base font-extrabold text-[#241426] focus:outline-none dark:text-[#FDF4FA]"
            />
            <button
              type="button"
              onClick={() => onServingsChange(clampServings(servings + 1))}
              disabled={servings >= EGGLESS_VANILLA_META.maxServings}
              aria-label="Increase servings"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#76127F] shadow-sm transition hover:bg-[#EC278F] hover:text-white disabled:opacity-40 cursor-pointer dark:bg-[#31123B] dark:text-[#F9A8D4]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => onServingsChange(EGGLESS_VANILLA_META.baseServings)}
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
          min={EGGLESS_VANILLA_META.minServings}
          max={EGGLESS_VANILLA_META.maxServings}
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
              {formatEgglessVanillaScaledQuantity(item.amount * scaleFactor)} {item.unit}
            </p>
            <p className="text-[11px] font-medium text-[#795D7B] dark:text-[#D9BEDF] mt-0.5 line-clamp-2">
              {item.id === 'evc-flour'
                ? 'All-Purpose Flour'
                : item.id === 'evc-sugar'
                  ? 'Granulated Sugar'
                  : item.id === 'evc-yogurt'
                    ? 'Plain Yogurt'
                    : item.id === 'evc-milk'
                      ? 'Whole Milk'
                      : item.id === 'evc-oil'
                        ? 'Vegetable Oil'
                        : 'White Vinegar'}
            </p>
          </div>
        ))}
      </div>

      <p className="text-xs text-[#795D7B] dark:text-[#D9BEDF] leading-relaxed">
        <strong>Baking note:</strong> Keep oven temperature constant at 175°C (160°C fan / 350°F).
        For a half batch (5 slices), bake in a 6-inch round pan and check around minute 24–26; for a
        double batch (20 slices), divide the batter evenly across two 8-inch round cake pans so both
        layers bake soft and level.
      </p>
    </div>
  );
}

type ConverterMode = 'grams' | 'cups' | 'ml' | 'oz';

export function EgglessVanillaGramsToCupsConverter() {
  const defaultIng = EGGLESS_VANILLA_CONVERTER_INGREDIENTS[0];
  const [selectedId, setSelectedId] = useState<string>(defaultIng.id);
  const [mode, setMode] = useState<ConverterMode>('grams');
  const [inputValue, setInputValue] = useState<number>(defaultIng.defaultGrams);
  const [tempValue, setTempValue] = useState<number>(EGGLESS_VANILLA_META.ovenTempCelsius);
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');

  const ingredient =
    EGGLESS_VANILLA_CONVERTER_INGREDIENTS.find((i) => i.id === selectedId) || defaultIng;

  const safeVal = Number.isFinite(inputValue) && inputValue >= 0 ? inputValue : 0;

  let grams = 0;
  if (mode === 'grams') grams = safeVal;
  else if (mode === 'cups') grams = safeVal * ingredient.gramsPerCup;
  else if (mode === 'ml') grams = (safeVal / 240) * ingredient.gramsPerCup;
  else grams = safeVal * 28.3495;

  const cups = grams / ingredient.gramsPerCup;
  const tbsp = cups * 16;
  const tsp = tbsp * 3;
  const ml = cups * 240;
  const oz = grams * 0.035274;

  const convertedTemp =
    tempUnit === 'C'
      ? `${Math.round((tempValue * 9) / 5 + 32)}°F`
      : `${Math.round(((tempValue - 32) * 5) / 9)}°C`;

  const handleIngredientChange = (id: string) => {
    setSelectedId(id);
    const next = EGGLESS_VANILLA_CONVERTER_INGREDIENTS.find((i) => i.id === id);
    if (next) {
      if (mode === 'grams') setInputValue(next.defaultGrams);
      else if (mode === 'cups')
        setInputValue(Number((next.defaultGrams / next.gramsPerCup).toFixed(2)));
      else if (mode === 'ml')
        setInputValue(Math.round((next.defaultGrams / next.gramsPerCup) * 240));
      else setInputValue(Number((next.defaultGrams * 0.035274).toFixed(1)));
    }
  };

  const handleModeChange = (nextMode: ConverterMode) => {
    setMode(nextMode);
    if (nextMode === 'grams') setInputValue(Math.round(grams));
    else if (nextMode === 'cups') setInputValue(Number(cups.toFixed(2)));
    else if (nextMode === 'ml') setInputValue(Math.round(ml));
    else setInputValue(Number(oz.toFixed(1)));
  };

  const handleSwapGramsCups = () => {
    const nextMode: ConverterMode = mode === 'grams' ? 'cups' : 'grams';
    handleModeChange(nextMode);
  };

  const handleReset = () => {
    setSelectedId(defaultIng.id);
    setMode('grams');
    setInputValue(defaultIng.defaultGrams);
    setTempValue(EGGLESS_VANILLA_META.ovenTempCelsius);
    setTempUnit('C');
  };

  const modeLabels: Record<ConverterMode, string> = {
    grams: 'Grams (g)',
    cups: 'US Cups',
    ml: 'Millilitres (ml)',
    oz: 'Ounces (oz)',
  };

  return (
    <div className="rounded-[28px] border border-[#76127F]/14 bg-white/95 p-5 sm:p-8 shadow-cc-card dark:border-[#5E286D] dark:bg-[#31123B]">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cc-purple-btn text-white shadow-sm">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#241426] dark:text-[#FDF4FA]">
              Grams to Cups Converter
            </h2>
            <p className="text-xs sm:text-sm text-[#795D7B] dark:text-[#D9BEDF] mt-0.5">
              Ingredient-specific density converter (g, cups, tbsp, tsp, ml, oz) with swap, reset,
              and °C &harr; °F oven temperature.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap gap-1 rounded-full border border-[#76127F]/18 bg-[#FDF6FE] p-1 dark:border-[#5E286D] dark:bg-[#260E2E]">
            {(['grams', 'cups', 'ml', 'oz'] as ConverterMode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => handleModeChange(m)}
                className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition cursor-pointer ${
                  mode === m
                    ? 'bg-cc-cta text-white shadow-sm'
                    : 'text-[#4D075B] dark:text-[#D9BEDF]'
                }`}
              >
                {m === 'grams' ? 'g' : m === 'cups' ? 'cups' : m}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSwapGramsCups}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-1.5 text-[11px] font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
            Swap
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-1.5 text-[11px] font-bold text-[#4D075B] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end mb-4">
        <div className="md:col-span-5">
          <label
            htmlFor="evc-conv-ing"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Ingredient
          </label>
          <select
            id="evc-conv-ing"
            value={selectedId}
            onChange={(e) => handleIngredientChange(e.target.value)}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 text-sm font-semibold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          >
            {EGGLESS_VANILLA_CONVERTER_INGREDIENTS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label} ({item.gramsPerCup} g/cup)
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <label
            htmlFor="evc-conv-val"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            Input ({modeLabels[mode]})
          </label>
          <input
            id="evc-conv-val"
            type="number"
            min={0}
            step="any"
            value={inputValue}
            onChange={(e) => setInputValue(Math.max(0, Number(e.target.value)))}
            className="w-full rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-4 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
          />
        </div>

        <div className="md:col-span-4">
          <label
            htmlFor="evc-conv-temp"
            className="block text-xs font-bold uppercase tracking-wider text-[#76127F] dark:text-[#F9A8D4] mb-1.5"
          >
            <span className="inline-flex items-center gap-1">
              <Thermometer className="h-3.5 w-3.5" aria-hidden="true" />
              Oven Temp (°C &harr; °F)
            </span>
          </label>
          <div className="flex items-center gap-2">
            <input
              id="evc-conv-temp"
              type="number"
              value={tempValue}
              onChange={(e) => setTempValue(Number(e.target.value) || 0)}
              className="w-20 rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-3 py-3 font-mono-tabular text-sm font-bold text-[#241426] focus:border-[#EC278F] focus:outline-none dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#FDF4FA]"
            />
            <button
              type="button"
              onClick={() => {
                if (tempUnit === 'C') {
                  setTempValue(Math.round((tempValue * 9) / 5 + 32));
                  setTempUnit('F');
                } else {
                  setTempValue(Math.round(((tempValue - 32) * 5) / 9));
                  setTempUnit('C');
                }
              }}
              aria-label="Switch temperature unit"
              className="rounded-xl border border-[#76127F]/20 bg-[#FDF6FE] px-2.5 py-3 text-xs font-bold text-[#76127F] hover:border-[#EC278F] hover:text-[#EC278F] cursor-pointer dark:border-[#5E286D] dark:bg-[#260E2E] dark:text-[#F9A8D4]"
            >
              °{tempUnit}
            </button>
            <span className="text-xs font-bold text-[#795D7B] dark:text-[#D9BEDF]">
              ={' '}
              <strong className="font-mono-tabular text-[#EC278F] dark:text-[#F9A8D4]">
                {convertedTemp}
              </strong>
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#EC278F] dark:text-[#F9A8D4]">
            {Math.round(grams)} g
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            Grams
          </p>
        </div>
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
            {formatEgglessVanillaCupFraction(cups)}
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            US Cups (approx.)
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
        <div className="rounded-xl border border-[#76127F]/14 bg-[#FDF6FE] px-3 py-2.5 text-center dark:border-[#5E286D] dark:bg-[#260E2E]">
          <p className="font-mono-tabular text-sm font-extrabold text-[#76127F] dark:text-[#F9A8D4]">
            {oz.toFixed(1)} oz
          </p>
          <p className="text-[10px] font-bold uppercase text-[#795D7B] dark:text-[#D9BEDF]">
            Ounces
          </p>
        </div>
      </div>

      <p className="mt-3 text-xs text-[#795D7B] dark:text-[#D9BEDF]">
        Cup measurements are approximate based on ingredient density ({ingredient.gramsPerCup} g per
        standard 240 ml US cup). {ingredient.note}
      </p>
    </div>
  );
}

export function EgglessVanillaNutritionCalculator({servings, onServingsChange}: ServingsProps) {
  const [viewMode, setViewMode] = useState<'perServing' | 'batchTotal'>('perServing');
  const calc = useMemo(() => calculateEgglessVanillaNutrition(servings), [servings]);
  const metrics = viewMode === 'perServing' ? calc.perServing : calc.batchTotal;

  const macroRows = [
    {label: 'Calories', value: `${metrics.calories} kcal`, highlight: true},
    {label: 'Protein', value: `${metrics.proteinG} g`},
    {label: 'Carbohydrates', value: `${metrics.carbsG} g`},
    {label: 'Total Fat', value: `${metrics.fatG} g`},
    {label: 'Saturated Fat', value: `${metrics.saturatedFatG} g`},
    {label: 'Fibre', value: `${metrics.fibreG} g`},
    {label: 'Sugar', value: `${metrics.sugarG} g`},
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
              Estimated nutrition calculated from the unfrosted 8-inch homemade eggless vanilla cake
              ingredients (excluding optional frosting or glaze finishes).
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
            Selected Total ({calc.servings})
          </button>
        </div>
      </div>

      <div className="mb-5 flex flex-wrap items-center gap-3">
        <span className="text-xs font-bold text-[#76127F] dark:text-[#F9A8D4]">
          Adjust slices (1–20):
        </span>
        <input
          type="range"
          min={EGGLESS_VANILLA_META.minServings}
          max={EGGLESS_VANILLA_META.maxServings}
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
        Estimates only: Calculated from standard reference food nutrition tables for an unfrosted
        8-inch homemade eggless vanilla cake cut into 10 slices. Actual values vary by yogurt fat
        percentage, milk, oil type, optional frosting, and slice size.
      </p>
    </div>
  );
}

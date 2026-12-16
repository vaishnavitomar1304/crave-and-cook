import React, {useState} from 'react';
import {Plus, RotateCcw, Trash2, AlertCircle} from 'lucide-react';

function num(val: string | number, fallback = 0): number {
  const parsed = typeof val === 'number' ? val : parseFloat(val);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function fmt(val: number, decimals = 2): string {
  if (!Number.isFinite(val)) return '0';
  return Number(val.toFixed(decimals)).toLocaleString(undefined, {
    maximumFractionDigits: decimals,
  });
}

function FieldLabel({htmlFor, children}: {htmlFor?: string; children: React.ReactNode}) {
  return (
    <label
      htmlFor={htmlFor}
      className="block text-xs font-medium text-[#79543D] dark:text-[#C8C5B9] mb-1.5"
    >
      {children}
    </label>
  );
}

const inputCls =
  'w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm text-[#354B3C] dark:text-[#FFF7EB] font-mono-tabular focus:outline-none focus:ring-2 focus:ring-[#F4A261]';

const selectCls =
  'w-full min-w-0 px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm text-[#354B3C] dark:text-[#FFF7EB] focus:outline-none focus:ring-2 focus:ring-[#F4A261]';

function ResultBox({
  headline,
  subline,
  details,
  error,
}: {
  headline: string;
  subline?: string;
  details?: {label: string; value: string}[];
  error?: string;
}) {
  if (error) {
    return (
      <div className="rounded-2xl bg-[#F9DFCC]/65 dark:bg-[#1D251F] border border-[#F4A261]/50 p-4 sm:p-5 flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-[#79543D] dark:text-[#F4A261] shrink-0 mt-0.5" />
        <p className="text-sm font-medium text-[#354B3C] dark:text-[#FFF7EB] break-words">{error}</p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#F9DFCC]/45 dark:bg-[#1D251F] border border-[#79543D]/18 dark:border-[#A9B99A]/20 p-5 sm:p-6 space-y-4 min-w-0">
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-wider text-[#79543D] dark:text-[#F4A261] font-medium mb-1">
          Calculated Result
        </p>
        <p className="font-serif-display text-2xl sm:text-4xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] font-mono-tabular break-words">
          {headline}
        </p>
        {subline && (
          <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] mt-1.5 leading-relaxed break-words">
            {subline}
          </p>
        )}
      </div>

      {details && details.length > 0 && (
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-[#79543D]/12 dark:border-[#A9B99A]/15">
          {details.map((d) => (
            <div key={d.label} className="flex flex-wrap items-baseline justify-between gap-2 text-sm min-w-0">
              <dt className="text-[#79543D] dark:text-[#C8C5B9]">{d.label}</dt>
              <dd className="font-mono-tabular font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                {d.value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

function ActionRow({onCalculate, onReset}: {onCalculate?: () => void; onReset: () => void}) {
  return (
    <div className="flex flex-wrap items-center gap-3 pt-2">
      {onCalculate && (
        <button
          type="button"
          onClick={onCalculate}
          className="px-5 py-2.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold cursor-pointer hover:opacity-90 transition-opacity"
        >
          Calculate
        </button>
      )}
      <button
        type="button"
        onClick={onReset}
        className="px-4 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-xs font-semibold text-[#354B3C] dark:text-[#FFF7EB] inline-flex items-center gap-1.5 cursor-pointer hover:bg-[#F9DFCC]/40 transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
        Reset
      </button>
    </div>
  );
}

// 1. Recipe Serving Calculator
function CalcRecipeServing() {
  const [origServings, setOrigServings] = useState('4');
  const [targetServings, setTargetServings] = useState('6');
  const [qty, setQty] = useState('250');
  const [unit, setUnit] = useState('g');
  const [submitted, setSubmitted] = useState(true);

  const o = num(origServings);
  const t = num(targetServings);
  const q = num(qty);
  const valid = o > 0 && t > 0 && q >= 0;
  const factor = valid ? t / o : 1;
  const scaled = valid ? q * factor : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel htmlFor="rs-orig">Original Servings</FieldLabel>
          <input id="rs-orig" type="number" min="1" step="1" value={origServings} onChange={(e) => setOrigServings(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel htmlFor="rs-target">Target Servings</FieldLabel>
          <input id="rs-target" type="number" min="1" step="1" value={targetServings} onChange={(e) => setTargetServings(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel htmlFor="rs-qty">Ingredient Amount</FieldLabel>
          <input id="rs-qty" type="number" min="0" step="0.1" value={qty} onChange={(e) => setQty(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel htmlFor="rs-unit">Unit</FieldLabel>
          <select id="rs-unit" value={unit} onChange={(e) => setUnit(e.target.value)} className={selectCls}>
            {['g', 'kg', 'ml', 'L', 'cups', 'tbsp', 'tsp', 'oz', 'pieces'].map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <FieldLabel htmlFor="rs-slider">Quick Target Servings Slider: {targetServings}</FieldLabel>
        <input
          id="rs-slider"
          type="range"
          min="1"
          max="24"
          value={Math.min(24, Math.max(1, Math.round(t || 1)))}
          onChange={(e) => setTargetServings(e.target.value)}
          className="w-full accent-[#F4A261]"
        />
      </div>

      <ActionRow
        onCalculate={() => setSubmitted(true)}
        onReset={() => {
          setOrigServings('4');
          setTargetServings('6');
          setQty('250');
          setUnit('g');
        }}
      />

      {submitted && (
        <ResultBox
          error={!valid ? 'Please enter positive numbers greater than zero for servings.' : undefined}
          headline={`${fmt(scaled)} ${unit}`}
          subline={`Scaling factor: ${fmt(factor, 2)}× (${origServings} → ${targetServings} servings).`}
          details={[
            {label: 'Original amount', value: `${fmt(q)} ${unit}`},
            {label: 'Multiplier', value: `${fmt(factor, 2)}×`},
          ]}
        />
      )}
    </div>
  );
}

// 2. Ingredient Quantity Calculator
function CalcIngredientQuantity() {
  const [perServing, setPerServing] = useState('85');
  const [unit, setUnit] = useState('g');
  const [people, setPeople] = useState('4');
  const [batches, setBatches] = useState('2');
  const [bufferPct, setBufferPct] = useState('10');

  const p = num(perServing);
  const n = num(people);
  const b = num(batches);
  const buf = num(bufferPct);
  const valid = p >= 0 && n > 0 && b > 0 && buf >= 0;
  const baseTotal = p * n * b;
  const withBuffer = baseTotal * (1 + buf / 100);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <FieldLabel>Amount / Serving</FieldLabel>
          <input type="number" min="0" step="1" value={perServing} onChange={(e) => setPerServing(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Unit</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value)} className={selectCls}>
            {['g', 'ml', 'cups', 'tbsp', 'oz', 'pieces'].map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Servings / Batch</FieldLabel>
          <input type="number" min="1" value={people} onChange={(e) => setPeople(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Batches</FieldLabel>
          <input type="number" min="1" value={batches} onChange={(e) => setBatches(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Prep Buffer (%)</FieldLabel>
          <input type="number" min="0" max="50" value={bufferPct} onChange={(e) => setBufferPct(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow
        onReset={() => {
          setPerServing('85');
          setUnit('g');
          setPeople('4');
          setBatches('2');
          setBufferPct('10');
        }}
      />

      <ResultBox
        error={!valid ? 'Servings and batches must be greater than zero.' : undefined}
        headline={`${fmt(withBuffer)} ${unit}`}
        subline={`Includes ${buf}% prep buffer over ${fmt(baseTotal)} ${unit} base requirement.`}
        details={[
          {label: 'Total portions', value: `${fmt(n * b, 0)}`},
          {label: 'Exact base total', value: `${fmt(baseTotal)} ${unit}`},
        ]}
      />
    </div>
  );
}

// 3 & 25. Volume vs Weight Converter (strict separation!)
function CalcVolumeWeight({defaultMode = 'volume'}: {defaultMode?: 'volume' | 'weight'}) {
  const [mode, setMode] = useState<'volume' | 'weight'>(defaultMode);
  const [val, setVal] = useState('2');
  const [fromUnit, setFromUnit] = useState(defaultMode === 'volume' ? 'cup' : 'g');
  const [toUnit, setToUnit] = useState(defaultMode === 'volume' ? 'ml' : 'oz');

  const volumeFactors: Record<string, number> = {
    ml: 1,
    L: 1000,
    tsp: 5,
    tbsp: 15,
    'fl oz': 29.5735,
    cup: 240,
    pint: 473.176,
  };

  const weightFactors: Record<string, number> = {
    g: 1,
    kg: 1000,
    oz: 28.3495,
    lb: 453.592,
  };

  const map = mode === 'volume' ? volumeFactors : weightFactors;
  const units = Object.keys(map);
  const safeFrom = units.includes(fromUnit) ? fromUnit : units[0];
  const safeTo = units.includes(toUnit) ? toUnit : units[1] ?? units[0];
  const v = num(val);
  const valid = v >= 0;
  const result = valid ? (v * map[safeFrom]) / map[safeTo] : 0;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap sm:inline-flex w-full sm:w-auto gap-1 rounded-xl p-1 bg-[#F9DFCC]/60 dark:bg-[#151A17] border border-[#79543D]/15 dark:border-[#A9B99A]/15">
        <button
          type="button"
          onClick={() => {
            setMode('volume');
            setFromUnit('cup');
            setToUnit('ml');
          }}
          className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            mode === 'volume'
              ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]'
              : 'text-[#79543D] dark:text-[#C8C5B9]'
          }`}
        >
          Liquid Volume (ml, cups, tbsp)
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('weight');
            setFromUnit('g');
            setToUnit('oz');
          }}
          className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
            mode === 'weight'
              ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]'
              : 'text-[#79543D] dark:text-[#C8C5B9]'
          }`}
        >
          Dry / Solid Weight (g, kg, oz, lb)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Value</FieldLabel>
          <input type="number" min="0" step="0.01" value={val} onChange={(e) => setVal(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>From Unit</FieldLabel>
          <select value={safeFrom} onChange={(e) => setFromUnit(e.target.value)} className={selectCls}>
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>To Unit</FieldLabel>
          <select value={safeTo} onChange={(e) => setToUnit(e.target.value)} className={selectCls}>
            {units.map((u) => <option key={u} value={u}>{u}</option>)}
          </select>
        </div>
      </div>

      <ActionRow
        onReset={() => {
          setVal('2');
          setFromUnit(mode === 'volume' ? 'cup' : 'g');
          setToUnit(mode === 'volume' ? 'ml' : 'oz');
        }}
      />

      <ResultBox
        error={!valid ? 'Value cannot be negative.' : undefined}
        headline={`${fmt(result, 2)} ${safeTo}`}
        subline={`Strictly converts within ${mode} units. To convert grams to cups for dry ingredients, use our density-based Grams to Cups Converter.`}
      />
    </div>
  );
}

// 4. Calories Calculator
function CalcCalories() {
  const [protein, setProtein] = useState('22');
  const [carbs, setCarbs] = useState('54');
  const [fat, setFat] = useState('14');

  const p = num(protein);
  const c = num(carbs);
  const f = num(fat);
  const valid = p >= 0 && c >= 0 && f >= 0;
  const total = p * 4 + c * 4 + f * 9;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Protein (g)</FieldLabel>
          <input type="number" min="0" value={protein} onChange={(e) => setProtein(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Carbohydrates (g)</FieldLabel>
          <input type="number" min="0" value={carbs} onChange={(e) => setCarbs(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Fat (g)</FieldLabel>
          <input type="number" min="0" value={fat} onChange={(e) => setFat(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setProtein('22'); setCarbs('54'); setFat('14'); }} />

      <ResultBox
        error={!valid ? 'Macro grams must be zero or positive.' : undefined}
        headline={`~${fmt(total, 0)} kcal`}
        subline="Estimated meal energy using standard 4 kcal/g protein & carbs and 9 kcal/g fat."
        details={[
          {label: 'From Protein', value: `${fmt(p * 4, 0)} kcal (${total > 0 ? fmt((p * 4 * 100) / total, 0) : 0}%)`},
          {label: 'From Carbs', value: `${fmt(c * 4, 0)} kcal (${total > 0 ? fmt((c * 4 * 100) / total, 0) : 0}%)`},
          {label: 'From Fat', value: `${fmt(f * 9, 0)} kcal (${total > 0 ? fmt((f * 9 * 100) / total, 0) : 0}%)`},
        ]}
      />
    </div>
  );
}

// 5. Daily Calorie Needs Calculator (Mifflin-St Jeor)
function CalcDailyCalorieNeeds() {
  const [sex, setSex] = useState<'female' | 'male'>('female');
  const [age, setAge] = useState('25');
  const [weightKg, setWeightKg] = useState('62');
  const [heightCm, setHeightCm] = useState('166');
  const [activity, setActivity] = useState('1.55');

  const a = num(age);
  const w = num(weightKg);
  const h = num(heightCm);
  const act = num(activity);
  const valid = a >= 15 && a <= 100 && w >= 30 && h >= 100;

  const bmr = valid ? 10 * w + 6.25 * h - 5 * a + (sex === 'male' ? 5 : -161) : 0;
  const tdee = bmr * act;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <FieldLabel>Reference Sex</FieldLabel>
          <select value={sex} onChange={(e) => setSex(e.target.value as 'female' | 'male')} className={selectCls}>
            <option value="female">Female</option>
            <option value="male">Male</option>
          </select>
        </div>
        <div>
          <FieldLabel>Age (years)</FieldLabel>
          <input type="number" min="15" max="100" value={age} onChange={(e) => setAge(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Weight (kg)</FieldLabel>
          <input type="number" min="30" max="250" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Height (cm)</FieldLabel>
          <input type="number" min="100" max="240" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Activity Level</FieldLabel>
          <select value={activity} onChange={(e) => setActivity(e.target.value)} className={selectCls}>
            <option value="1.2">Sedentary (1.2×)</option>
            <option value="1.375">Lightly Active (1.375×)</option>
            <option value="1.55">Moderately Active (1.55×)</option>
            <option value="1.725">Very Active (1.725×)</option>
          </select>
        </div>
      </div>

      <ActionRow
        onReset={() => {
          setSex('female');
          setAge('25');
          setWeightKg('62');
          setHeightCm('166');
          setActivity('1.55');
        }}
      />

      <ResultBox
        error={!valid ? 'Enter realistic adult inputs (age 15–100, weight ≥30 kg, height ≥100 cm).' : undefined}
        headline={`~${fmt(tdee, 0)} kcal / day`}
        subline="Estimated daily maintenance energy expenditure using the Mifflin-St Jeor formula."
        details={[
          {label: 'Estimated Resting BMR', value: `~${fmt(bmr, 0)} kcal`},
          {label: 'Gentle Deficit (~-300)', value: `~${fmt(Math.max(1200, tdee - 300), 0)} kcal`},
          {label: 'Gentle Surplus (~+300)', value: `~${fmt(tdee + 300, 0)} kcal`},
        ]}
      />
    </div>
  );
}

// 6. Protein Intake Calculator
function CalcProteinIntake() {
  const [weightKg, setWeightKg] = useState('65');
  const [factor, setFactor] = useState('1.2');

  const w = num(weightKg);
  const f = num(factor);
  const valid = w >= 25 && w <= 250;
  const grams = w * f;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Body Weight (kg)</FieldLabel>
          <input type="number" min="25" max="250" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Lifestyle / Activity Target</FieldLabel>
          <select value={factor} onChange={(e) => setFactor(e.target.value)} className={selectCls}>
            <option value="0.8">Baseline Adult (0.8 g/kg)</option>
            <option value="1.2">Lightly Active / Balanced (1.2 g/kg)</option>
            <option value="1.5">Regular Exercise (1.5 g/kg)</option>
            <option value="1.8">Intensive Training (1.8 g/kg)</option>
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setWeightKg('65'); setFactor('1.2'); }} />

      <ResultBox
        error={!valid ? 'Please enter body weight between 25 and 250 kg.' : undefined}
        headline={`~${fmt(grams, 0)} g protein / day`}
        subline={`Spread evenly across 3 meals (~${fmt(grams / 3, 0)} g per meal) plus snacks.`}
        details={[
          {label: 'Calorie contribution', value: `~${fmt(grams * 4, 0)} kcal`},
          {label: 'Factor selected', value: `${factor} g/kg`},
        ]}
      />
    </div>
  );
}

// 7 & 8. Carb or Fat Intake from Calories
function CalcMacroShare({kind}: {kind: 'carbs' | 'fat'}) {
  const [calories, setCalories] = useState('2000');
  const [pct, setPct] = useState(kind === 'carbs' ? '50' : '30');

  const cal = num(calories);
  const p = num(pct);
  const valid = cal >= 800 && cal <= 6000 && p >= 5 && p <= 85;
  const kcalPerGram = kind === 'carbs' ? 4 : 9;
  const grams = (cal * (p / 100)) / kcalPerGram;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Daily Calorie Budget (kcal)</FieldLabel>
          <input type="number" min="800" max="6000" value={calories} onChange={(e) => setCalories(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>{kind === 'carbs' ? 'Carbohydrate' : 'Fat'} Share ({pct}%)</FieldLabel>
          <input
            type="range"
            min={kind === 'carbs' ? '20' : '15'}
            max={kind === 'carbs' ? '70' : '45'}
            value={pct}
            onChange={(e) => setPct(e.target.value)}
            className="w-full accent-[#F4A261] mt-3"
          />
        </div>
      </div>

      <ActionRow onReset={() => { setCalories('2000'); setPct(kind === 'carbs' ? '50' : '30'); }} />

      <ResultBox
        error={!valid ? 'Enter calories between 800 and 6,000 kcal.' : undefined}
        headline={`~${fmt(grams, 0)} g ${kind} / day`}
        subline={`${pct}% of ${fmt(cal, 0)} kcal ÷ ${kcalPerGram} kcal/g.`}
        details={[
          {label: `Calories from ${kind}`, value: `~${fmt((cal * p) / 100, 0)} kcal`},
        ]}
      />
    </div>
  );
}

// 9. BMI Calculator
function CalcBmi() {
  const [unitMode, setUnitMode] = useState<'metric' | 'imperial'>('metric');
  const [weight, setWeight] = useState('64');
  const [height, setHeight] = useState('168');

  const w = num(weight);
  const h = num(height);
  const valid = w > 20 && h > 40;

  const bmi = valid
    ? unitMode === 'metric'
      ? w / Math.pow(h / 100, 2)
      : (w * 703) / Math.pow(h, 2)
    : 0;

  let bracket = 'Normal reference bracket';
  if (bmi < 18.5) bracket = 'Below 18.5 screening bracket';
  else if (bmi >= 25 && bmi < 30) bracket = '25.0–29.9 screening bracket';
  else if (bmi >= 30) bracket = '30.0+ screening bracket';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap sm:inline-flex w-full sm:w-auto gap-1 rounded-xl p-1 bg-[#F9DFCC]/60 dark:bg-[#151A17] border border-[#79543D]/15">
        <button
          type="button"
          onClick={() => { setUnitMode('metric'); setWeight('64'); setHeight('168'); }}
          className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${unitMode === 'metric' ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]' : 'text-[#79543D] dark:text-[#C8C5B9]'}`}
        >
          Metric (kg / cm)
        </button>
        <button
          type="button"
          onClick={() => { setUnitMode('imperial'); setWeight('141'); setHeight('66'); }}
          className={`flex-1 sm:flex-initial px-3.5 sm:px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${unitMode === 'imperial' ? 'bg-[#354B3C] text-[#FFF8EF] dark:bg-[#F4A261] dark:text-[#151A17]' : 'text-[#79543D] dark:text-[#C8C5B9]'}`}
        >
          Imperial (lb / in)
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Weight ({unitMode === 'metric' ? 'kg' : 'lb'})</FieldLabel>
          <input type="number" min="20" step="0.5" value={weight} onChange={(e) => setWeight(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Height ({unitMode === 'metric' ? 'cm' : 'inches'})</FieldLabel>
          <input type="number" min="40" step="0.5" value={height} onChange={(e) => setHeight(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setUnitMode('metric'); setWeight('64'); setHeight('168'); }} />

      <ResultBox
        error={!valid ? 'Enter positive height and weight.' : undefined}
        headline={`${fmt(bmi, 1)} kg/m²`}
        subline={`${bracket}. Note: BMI is a general population ratio and does not measure muscle, bone density, or health.`}
      />
    </div>
  );
}

// 10. Ideal Weight Estimator
function CalcIdealWeight() {
  const [heightCm, setHeightCm] = useState('168');
  const [sex, setSex] = useState<'female' | 'male'>('female');

  const h = num(heightCm);
  const valid = h >= 120 && h <= 230;
  const hM = h / 100;
  const low = valid ? 18.5 * hM * hM : 0;
  const high = valid ? 24.9 * hM * hM : 0;
  const inchesOver5Ft = Math.max(0, h / 2.54 - 60);
  const devine = valid ? (sex === 'male' ? 50 : 45.5) + 2.3 * inchesOver5Ft : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <FieldLabel>Height (cm)</FieldLabel>
          <input type="number" min="120" max="230" value={heightCm} onChange={(e) => setHeightCm(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Reference Frame (Devine Formula)</FieldLabel>
          <select value={sex} onChange={(e) => setSex(e.target.value as 'female' | 'male')} className={selectCls}>
            <option value="female">Female Reference</option>
            <option value="male">Male Reference</option>
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setHeightCm('168'); setSex('female'); }} />

      <ResultBox
        error={!valid ? 'Please enter height between 120 cm and 230 cm.' : undefined}
        headline={`${fmt(low, 1)} – ${fmt(high, 1)} kg`}
        subline="Reference span matching a 18.5–24.9 BMI range for your height."
        details={[{label: 'Devine single-point estimate', value: `~${fmt(devine, 1)} kg`}]}
      />
    </div>
  );
}

// 11. Daily Water Intake Calculator
function CalcWaterIntake() {
  const [weightKg, setWeightKg] = useState('65');
  const [exerciseMin, setExerciseMin] = useState('30');
  const [warmClimate, setWarmClimate] = useState(false);

  const w = num(weightKg);
  const ex = num(exerciseMin);
  const valid = w >= 20 && ex >= 0;
  const ml = w * 33 + (ex / 30) * 350 + (warmClimate ? 400 : 0);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        <div>
          <FieldLabel>Body Weight (kg)</FieldLabel>
          <input type="number" min="20" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Daily Exercise (minutes)</FieldLabel>
          <input type="number" min="0" value={exerciseMin} onChange={(e) => setExerciseMin(e.target.value)} className={inputCls} />
        </div>
        <label className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={warmClimate}
            onChange={(e) => setWarmClimate(e.target.checked)}
            className="accent-[#F4A261]"
          />
          Warm / humid weather (+400 ml)
        </label>
      </div>

      <ActionRow onReset={() => { setWeightKg('65'); setExerciseMin('30'); setWarmClimate(false); }} />

      <ResultBox
        error={!valid ? 'Enter positive body weight and non-negative exercise minutes.' : undefined}
        headline={`~${fmt(ml / 1000, 2)} L / day`}
        subline={`Equivalent to ~${fmt(ml, 0)} ml or about ${fmt(ml / 250, 1)} standard 250 ml glasses.`}
      />
    </div>
  );
}

// 12. Recipe Cost Calculator (Dynamic ingredient lines)
function CalcRecipeCost() {
  const [servings, setServings] = useState('4');
  const [currency, setCurrency] = useState('$');
  const [rows, setRows] = useState([
    {name: 'Chickpeas & Lentils', pkgPrice: '4.00', pkgSize: '500', usedQty: '300'},
    {name: 'Tomatoes & Onions', pkgPrice: '3.20', pkgSize: '1000', usedQty: '450'},
    {name: 'Spices, Oil & Herbs', pkgPrice: '5.00', pkgSize: '250', usedQty: '40'},
  ]);

  const s = num(servings);
  const totalCost = rows.reduce((sum, r) => {
    const pSize = num(r.pkgSize);
    const lineCost = pSize > 0 ? (num(r.usedQty) / pSize) * num(r.pkgPrice) : 0;
    return sum + lineCost;
  }, 0);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
        <div>
          <FieldLabel>Servings Produced</FieldLabel>
          <input type="number" min="1" value={servings} onChange={(e) => setServings(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Currency Symbol</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectCls}>
            <option value="$">$ (USD)</option>
            <option value="₹">₹ (INR)</option>
            <option value="€">€ (EUR)</option>
            <option value="£">£ (GBP)</option>
          </select>
        </div>
      </div>

      <div className="space-y-2.5">
        {rows.map((row, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={row.name}
              onChange={(e) => {
                const next = [...rows];
                next[idx].name = e.target.value;
                setRows(next);
              }}
              placeholder="Ingredient"
              className={`${inputCls} sm:col-span-4`}
            />
            <input
              type="number"
              min="0"
              step="0.1"
              value={row.pkgPrice}
              onChange={(e) => {
                const next = [...rows];
                next[idx].pkgPrice = e.target.value;
                setRows(next);
              }}
              placeholder="Pack price"
              aria-label="Package price"
              className={`${inputCls} sm:col-span-2`}
            />
            <input
              type="number"
              min="1"
              value={row.pkgSize}
              onChange={(e) => {
                const next = [...rows];
                next[idx].pkgSize = e.target.value;
                setRows(next);
              }}
              placeholder="Pack g/ml"
              aria-label="Package weight or volume"
              className={`${inputCls} sm:col-span-3`}
            />
            <div className="sm:col-span-3 flex items-center gap-2 min-w-0">
              <input
                type="number"
                min="0"
                value={row.usedQty}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx].usedQty = e.target.value;
                  setRows(next);
                }}
                placeholder="Used g/ml"
                aria-label="Amount used in recipe"
                className={inputCls}
              />
              {rows.length > 1 && (
                <button
                  type="button"
                  aria-label="Remove ingredient line"
                  onClick={() => setRows(rows.filter((_, i) => i !== idx))}
                  className="p-2 text-[#79543D] hover:text-[#354B3C] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setRows([...rows, {name: '', pkgPrice: '0', pkgSize: '100', usedQty: '50'}])}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Ingredient Row
        </button>
      </div>

      <ResultBox
        error={s <= 0 ? 'Servings must be at least 1.' : undefined}
        headline={`${currency}${fmt(totalCost, 2)} total`}
        subline={`Cost per serving: ${currency}${fmt(s > 0 ? totalCost / s : 0, 2)} across ${servings} servings.`}
      />
    </div>
  );
}

// 13. Food Budget Calculator
function CalcFoodBudget() {
  const [monthly, setMonthly] = useState('450');
  const [diningOut, setDiningOut] = useState('90');
  const [people, setPeople] = useState('2');
  const [currency, setCurrency] = useState('$');

  const m = num(monthly);
  const d = num(diningOut);
  const p = num(people);
  const valid = m >= 0 && d >= 0 && d <= m && p >= 1;
  const groceryMonth = m - d;
  const weekly = groceryMonth / 4.33;
  const dailyPerPerson = m / 30 / p;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Total Monthly Food Budget</FieldLabel>
          <input type="number" min="0" value={monthly} onChange={(e) => setMonthly(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Dining Out / Coffee Allocation</FieldLabel>
          <input type="number" min="0" value={diningOut} onChange={(e) => setDiningOut(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Household Members</FieldLabel>
          <input type="number" min="1" value={people} onChange={(e) => setPeople(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectCls}>
            {['$', '₹', '€', '£'].map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setMonthly('450'); setDiningOut('90'); setPeople('2'); }} />

      <ResultBox
        error={!valid ? 'Dining out allocation cannot exceed total monthly budget.' : undefined}
        headline={`${currency}${fmt(weekly, 2)} / week groceries`}
        subline={`Leaves ${currency}${fmt(groceryMonth, 2)}/month for home groceries after dining out.`}
        details={[
          {label: 'Daily budget / person', value: `${currency}${fmt(dailyPerPerson, 2)}`},
          {label: 'Monthly grocery share', value: `${m > 0 ? fmt((groceryMonth * 100) / m, 0) : 0}%`},
        ]}
      />
    </div>
  );
}

// 14. Grocery Cost Calculator
function CalcGroceryCost() {
  const [taxPct, setTaxPct] = useState('5');
  const [items, setItems] = useState([
    {name: 'Fresh Produce Basket', price: '18.50', qty: '1'},
    {name: 'Grains & Lentils (2 kg)', price: '6.20', qty: '2'},
    {name: 'Olive Oil & Spices', price: '11.40', qty: '1'},
  ]);

  const subtotal = items.reduce((sum, i) => sum + Math.max(0, num(i.price)) * Math.max(0, num(i.qty)), 0);
  const tax = subtotal * (Math.max(0, num(taxPct)) / 100);
  const total = subtotal + tax;

  return (
    <div className="space-y-5">
      <div className="max-w-xs">
        <FieldLabel>Estimated Tax (%)</FieldLabel>
        <input type="number" min="0" max="30" step="0.5" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={inputCls} />
      </div>

      <div className="space-y-2.5">
        {items.map((item, idx) => (
          <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
            <input
              type="text"
              value={item.name}
              onChange={(e) => {
                const next = [...items];
                next[idx].name = e.target.value;
                setItems(next);
              }}
              placeholder="Grocery item"
              className={`${inputCls} sm:col-span-6`}
            />
            <input
              type="number"
              min="0"
              step="0.01"
              value={item.price}
              onChange={(e) => {
                const next = [...items];
                next[idx].price = e.target.value;
                setItems(next);
              }}
              aria-label="Unit price"
              className={`${inputCls} sm:col-span-3`}
            />
            <div className="sm:col-span-3 flex items-center gap-2 min-w-0">
              <input
                type="number"
                min="0"
                step="1"
                value={item.qty}
                onChange={(e) => {
                  const next = [...items];
                  next[idx].qty = e.target.value;
                  setItems(next);
                }}
                aria-label="Quantity"
                className={inputCls}
              />
              {items.length > 1 && (
                <button
                  type="button"
                  onClick={() => setItems(items.filter((_, i) => i !== idx))}
                  aria-label="Remove item"
                  className="p-2 text-[#79543D] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setItems([...items, {name: '', price: '0', qty: '1'}])}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#354B3C] dark:text-[#F4A261] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add Grocery Item
        </button>
      </div>

      <ResultBox
        headline={fmt(total, 2)}
        subline="Basket total including estimated tax."
        details={[
          {label: 'Subtotal', value: fmt(subtotal, 2)},
          {label: 'Tax amount', value: fmt(tax, 2)},
        ]}
      />
    </div>
  );
}

// 15. Cooking Time Calculator
function CalcCookingTime() {
  const [serveTime, setServeTime] = useState('20:00');
  const [prepMin, setPrepMin] = useState('15');
  const [cookMin, setCookMin] = useState('35');
  const [restMin, setRestMin] = useState('10');

  const totalMin = Math.max(0, num(prepMin)) + Math.max(0, num(cookMin)) + Math.max(0, num(restMin));
  const [hh, mm] = serveTime.split(':').map((x) => parseInt(x, 10));
  const serveTotalMinutes = (Number.isFinite(hh) ? hh : 20) * 60 + (Number.isFinite(mm) ? mm : 0);
  const startMinutesRaw = (serveTotalMinutes - totalMin + 1440) % 1440;
  const startH = String(Math.floor(startMinutesRaw / 60)).padStart(2, '0');
  const startM = String(startMinutesRaw % 60).padStart(2, '0');
  const cookStartRaw = (serveTotalMinutes - num(cookMin) - num(restMin) + 1440) % 1440;
  const cookH = String(Math.floor(cookStartRaw / 60)).padStart(2, '0');
  const cookM = String(cookStartRaw % 60).padStart(2, '0');

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Target Dinner Time</FieldLabel>
          <input type="time" value={serveTime} onChange={(e) => setServeTime(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Prep Duration (mins)</FieldLabel>
          <input type="number" min="0" value={prepMin} onChange={(e) => setPrepMin(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Cook / Bake (mins)</FieldLabel>
          <input type="number" min="0" value={cookMin} onChange={(e) => setCookMin(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Rest / Plate (mins)</FieldLabel>
          <input type="number" min="0" value={restMin} onChange={(e) => setRestMin(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setServeTime('20:00'); setPrepMin('15'); setCookMin('35'); setRestMin('10'); }} />

      <ResultBox
        headline={`Start prep at ${startH}:${startM}`}
        subline={`Total kitchen duration: ${totalMin} minutes (${Math.floor(totalMin / 60)}h ${totalMin % 60}m).`}
        details={[
          {label: 'Begin cooking / baking at', value: `${cookH}:${cookM}`},
          {label: 'Ready to serve', value: serveTime},
        ]}
      />
    </div>
  );
}

// 16 & 17. Oven Temperature & Celsius/Fahrenheit Converters
function CalcTemperature({ovenMode = false}: {ovenMode?: boolean}) {
  const [temp, setTemp] = useState('180');
  const [scale, setScale] = useState<'C' | 'F'>('C');

  const t = num(temp);
  const c = scale === 'C' ? t : ((t - 32) * 5) / 9;
  const f = scale === 'F' ? t : (t * 9) / 5 + 32;
  const fanC = c - 20;
  const gasMark = Math.max(1, Math.min(9, Math.round((f - 250) / 25)));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        <div>
          <FieldLabel>Temperature Value</FieldLabel>
          <input type="number" step="1" value={temp} onChange={(e) => setTemp(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Input Scale</FieldLabel>
          <select value={scale} onChange={(e) => setScale(e.target.value as 'C' | 'F')} className={selectCls}>
            <option value="C">Celsius (°C)</option>
            <option value="F">Fahrenheit (°F)</option>
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setTemp('180'); setScale('C'); }} />

      <ResultBox
        headline={scale === 'C' ? `${fmt(f, 1)} °F` : `${fmt(c, 1)} °C`}
        subline={
          ovenMode
            ? `Conventional ${fmt(c, 0)}°C / ${fmt(f, 0)}°F corresponds to ~${fmt(fanC, 0)}°C in a fan-assisted oven.`
            : `Water freezes at 0°C (32°F) and boils at 100°C (212°F).`
        }
        details={
          ovenMode
            ? [
                {label: 'Fan / Convection (°C)', value: `~${fmt(fanC, 0)} °C`},
                {label: 'Approx. Gas Mark', value: `Gas Mark ${gasMark}`},
              ]
            : undefined
        }
      />
    </div>
  );
}

// 18, 26, 27. Density-Based Converters (Grams to Cups, Flour, Sugar)
const INGREDIENT_DENSITIES: Record<string, {gPerCup: number; group: 'general' | 'flour' | 'sugar'}> = {
  'All-Purpose Flour (Spooned)': {gPerCup: 120, group: 'flour'},
  'Whole Wheat Flour': {gPerCup: 128, group: 'flour'},
  'Bread Flour': {gPerCup: 127, group: 'flour'},
  'Cake Flour': {gPerCup: 114, group: 'flour'},
  'Almond Flour': {gPerCup: 96, group: 'flour'},
  'Chickpea Flour (Besan)': {gPerCup: 95, group: 'flour'},
  'Granulated White Sugar': {gPerCup: 200, group: 'sugar'},
  'Packed Brown Sugar': {gPerCup: 213, group: 'sugar'},
  'Powdered / Icing Sugar': {gPerCup: 120, group: 'sugar'},
  'Honey': {gPerCup: 340, group: 'sugar'},
  'Maple Syrup': {gPerCup: 315, group: 'sugar'},
  'Rolled Oats': {gPerCup: 90, group: 'general'},
  'Butter': {gPerCup: 227, group: 'general'},
  'Uncooked Basmati Rice': {gPerCup: 185, group: 'general'},
  'Water or Milk': {gPerCup: 240, group: 'general'},
  'Cocoa Powder': {gPerCup: 85, group: 'general'},
};

function CalcDensityConverter({filterGroup}: {filterGroup?: 'flour' | 'sugar'}) {
  const options = Object.entries(INGREDIENT_DENSITIES)
    .filter(([, meta]) => !filterGroup || meta.group === filterGroup)
    .map(([name]) => name);

  const [ingredient, setIngredient] = useState(options[0]);
  const [direction, setDirection] = useState<'g-to-cups' | 'cups-to-g'>(
    filterGroup ? 'cups-to-g' : 'g-to-cups',
  );
  const [amount, setAmount] = useState(filterGroup ? '1.5' : '240');

  const density = INGREDIENT_DENSITIES[ingredient]?.gPerCup ?? 120;
  const val = num(amount);
  const valid = val >= 0;

  const resultCups = direction === 'g-to-cups' ? val / density : val;
  const resultGrams = direction === 'g-to-cups' ? val : val * density;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Ingredient (Density Specific)</FieldLabel>
          <select value={ingredient} onChange={(e) => setIngredient(e.target.value)} className={selectCls}>
            {options.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>
        <div>
          <FieldLabel>Conversion Direction</FieldLabel>
          <select
            value={direction}
            onChange={(e) => setDirection(e.target.value as 'g-to-cups' | 'cups-to-g')}
            className={selectCls}
          >
            <option value="g-to-cups">Grams &rarr; Cups</option>
            <option value="cups-to-g">Cups &rarr; Grams</option>
          </select>
        </div>
        <div>
          <FieldLabel>{direction === 'g-to-cups' ? 'Weight (g)' : 'Volume (US cups)'}</FieldLabel>
          <input type="number" min="0" step="0.25" value={amount} onChange={(e) => setAmount(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow
        onReset={() => {
          setIngredient(options[0]);
          setDirection(filterGroup ? 'cups-to-g' : 'g-to-cups');
          setAmount(filterGroup ? '1.5' : '240');
        }}
      />

      <ResultBox
        error={!valid ? 'Enter a non-negative measurement.' : undefined}
        headline={
          direction === 'g-to-cups'
            ? `${fmt(resultCups, 2)} cups`
            : `${fmt(resultGrams, 0)} g`
        }
        subline={`Density used for ${ingredient}: ${density} g per 240 ml US cup.`}
        details={[
          {label: 'Ounces equivalent', value: `${fmt(resultGrams / 28.3495, 2)} oz`},
          {label: 'Tablespoons equivalent', value: `${fmt(resultCups * 16, 1)} tbsp`},
        ]}
      />
    </div>
  );
}

// 19. Tablespoon to Teaspoon Converter
function CalcSpoonConverter() {
  const [val, setVal] = useState('3');
  const [unit, setUnit] = useState<'tbsp' | 'tsp' | 'ml'>('tbsp');

  const v = num(val);
  const valid = v >= 0;
  const ml = unit === 'ml' ? v : unit === 'tbsp' ? v * 15 : v * 5;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md">
        <div>
          <FieldLabel>Amount</FieldLabel>
          <input type="number" min="0" step="0.25" value={val} onChange={(e) => setVal(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Input Spoon / Volume</FieldLabel>
          <select value={unit} onChange={(e) => setUnit(e.target.value as 'tbsp' | 'tsp' | 'ml')} className={selectCls}>
            <option value="tbsp">Tablespoons (tbsp)</option>
            <option value="tsp">Teaspoons (tsp)</option>
            <option value="ml">Millilitres (ml)</option>
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setVal('3'); setUnit('tbsp'); }} />

      <ResultBox
        error={!valid ? 'Enter a non-negative quantity.' : undefined}
        headline={`${fmt(ml / 15, 2)} tbsp · ${fmt(ml / 5, 2)} tsp`}
        subline={`Equivalent to ${fmt(ml, 1)} ml (based on standard 15 ml tbsp = 3 tsp).`}
        details={[{label: 'Cups (240 ml)', value: `${fmt(ml / 240, 3)} cups`}]}
      />
    </div>
  );
}

// 20. Meal Portion Calculator
function CalcMealPortion() {
  const [adults, setAdults] = useState('4');
  const [children, setChildren] = useState('2');
  const [foodType, setFoodType] = useState('pasta');

  const bases: Record<string, {label: string; grams: number}> = {
    pasta: {label: 'Dry Pasta', grams: 90},
    rice: {label: 'Dry Rice', grams: 75},
    lentils: {label: 'Dry Lentils / Dal', grams: 65},
    greens: {label: 'Fresh Salad Greens', grams: 70},
    vegetables: {label: 'Raw Roasting Vegetables', grams: 180},
  };

  const a = num(adults);
  const c = num(children);
  const valid = a >= 0 && c >= 0 && a + c > 0;
  const gPerAdult = bases[foodType].grams;
  const totalGrams = a * gPerAdult + c * gPerAdult * 0.6;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Adults</FieldLabel>
          <input type="number" min="0" value={adults} onChange={(e) => setAdults(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Children</FieldLabel>
          <input type="number" min="0" value={children} onChange={(e) => setChildren(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Ingredient Category</FieldLabel>
          <select value={foodType} onChange={(e) => setFoodType(e.target.value)} className={selectCls}>
            {Object.entries(bases).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setAdults('4'); setChildren('2'); setFoodType('pasta'); }} />

      <ResultBox
        error={!valid ? 'Add at least 1 adult or child diner.' : undefined}
        headline={`${fmt(totalGrams, 0)} g raw`}
        subline={`Standard preparation estimate for ${bases[foodType].label.toLowerCase()} (${gPerAdult} g/adult, ${Math.round(gPerAdult * 0.6)} g/child).`}
      />
    </div>
  );
}

// 21. Macro Nutrient Calculator
function CalcMacros() {
  const [calories, setCalories] = useState('2000');
  const [pPct, setPPct] = useState('25');
  const [cPct, setCPct] = useState('45');
  const [fPct, setFPct] = useState('30');

  const cal = num(calories);
  const p = num(pPct);
  const c = num(cPct);
  const f = num(fPct);
  const totalPct = p + c + f;
  const valid = cal >= 800 && Math.abs(totalPct - 100) < 0.01;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Daily Calories (kcal)</FieldLabel>
          <input type="number" min="800" value={calories} onChange={(e) => setCalories(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Protein (%)</FieldLabel>
          <input type="number" min="5" max="70" value={pPct} onChange={(e) => setPPct(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Carbs (%)</FieldLabel>
          <input type="number" min="5" max="80" value={cPct} onChange={(e) => setCPct(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Fat (%)</FieldLabel>
          <input type="number" min="5" max="70" value={fPct} onChange={(e) => setFPct(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setCalories('2000'); setPPct('25'); setCPct('45'); setFPct('30'); }} />

      <ResultBox
        error={!valid ? `Macro percentages currently total ${totalPct}%. Adjust them to equal 100%.` : undefined}
        headline={`${fmt((cal * p) / 100 / 4, 0)}g P · ${fmt((cal * c) / 100 / 4, 0)}g C · ${fmt((cal * f) / 100 / 9, 0)}g F`}
        subline="Daily macronutrient gram breakdown based on your calorie budget."
      />
    </div>
  );
}

// 22. Smoothie Nutrition Calculator
function CalcSmoothie() {
  const [liquid, setLiquid] = useState('milk');
  const [fruit, setFruit] = useState('strawberry');
  const [boost, setBoost] = useState('chia');
  const [yogurt, setYogurt] = useState(true);

  const liquids: Record<string, {label: string; kcal: number; p: number; c: number; f: number}> = {
    milk: {label: 'Dairy Milk (240 ml)', kcal: 145, p: 8, c: 12, f: 8},
    soy: {label: 'Unsweetened Soy Milk (240 ml)', kcal: 80, p: 7, c: 4, f: 4},
    almond: {label: 'Unsweetened Almond Milk (240 ml)', kcal: 35, p: 1, c: 1, f: 3},
    orange: {label: 'Fresh Orange Juice (240 ml)', kcal: 112, p: 2, c: 26, f: 0},
  };
  const fruits: Record<string, {label: string; kcal: number; p: number; c: number; f: number}> = {
    strawberry: {label: 'Strawberries (150 g)', kcal: 48, p: 1, c: 11, f: 0.5},
    banana: {label: '1 Medium Banana (118 g)', kcal: 105, p: 1.3, c: 27, f: 0.4},
    mango: {label: 'Diced Mango (150 g)', kcal: 90, p: 1.2, c: 22, f: 0.6},
  };
  const boosts: Record<string, {label: string; kcal: number; p: number; c: number; f: number}> = {
    chia: {label: '1 tbsp Chia Seeds', kcal: 60, p: 2, c: 5, f: 4},
    oats: {label: '20 g Rolled Oats', kcal: 76, p: 2.6, c: 13, f: 1.4},
    peanut: {label: '1 tbsp Peanut Butter', kcal: 95, p: 4, c: 3, f: 8},
    none: {label: 'No extra seed/nut boost', kcal: 0, p: 0, c: 0, f: 0},
  };

  const L = liquids[liquid];
  const F = fruits[fruit];
  const B = boosts[boost];
  const Y = yogurt ? {kcal: 75, p: 8, c: 4, f: 2} : {kcal: 0, p: 0, c: 0, f: 0};

  const kcal = L.kcal + F.kcal + B.kcal + Y.kcal;
  const protein = L.p + F.p + B.p + Y.p;
  const carbs = L.c + F.c + B.c + Y.c;
  const fat = L.f + F.f + B.f + Y.f;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
        <div>
          <FieldLabel>Base Liquid</FieldLabel>
          <select value={liquid} onChange={(e) => setLiquid(e.target.value)} className={selectCls}>
            {Object.entries(liquids).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Primary Fruit</FieldLabel>
          <select value={fruit} onChange={(e) => setFruit(e.target.value)} className={selectCls}>
            {Object.entries(fruits).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Seed / Oat / Nut Boost</FieldLabel>
          <select value={boost} onChange={(e) => setBoost(e.target.value)} className={selectCls}>
            {Object.entries(boosts).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <label className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm cursor-pointer">
          <input type="checkbox" checked={yogurt} onChange={(e) => setYogurt(e.target.checked)} className="accent-[#F4A261]" />
          + 100g Greek Yogurt
        </label>
      </div>

      <ResultBox
        headline={`~${fmt(kcal, 0)} kcal`}
        subline="Approximate smoothie nutrition estimate."
        details={[
          {label: 'Protein', value: `~${fmt(protein, 1)} g`},
          {label: 'Carbohydrates', value: `~${fmt(carbs, 1)} g`},
          {label: 'Fat', value: `~${fmt(fat, 1)} g`},
        ]}
      />
    </div>
  );
}

// 23. Baking Ingredient Calculator (Baker's %)
function CalcBakingPercentages() {
  const [flourG, setFlourG] = useState('500');
  const [hydrationPct, setHydrationPct] = useState('68');
  const [saltPct, setSaltPct] = useState('2');
  const [fatPct, setFatPct] = useState('4');
  const [yeastPct, setYeastPct] = useState('1.4');

  const fl = num(flourG);
  const valid = fl > 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <div>
          <FieldLabel>Total Flour (g = 100%)</FieldLabel>
          <input type="number" min="50" value={flourG} onChange={(e) => setFlourG(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Water / Liquid (%)</FieldLabel>
          <input type="number" min="20" max="110" value={hydrationPct} onChange={(e) => setHydrationPct(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Salt (%)</FieldLabel>
          <input type="number" min="0" max="5" step="0.1" value={saltPct} onChange={(e) => setSaltPct(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Butter / Oil (%)</FieldLabel>
          <input type="number" min="0" max="50" step="0.5" value={fatPct} onChange={(e) => setFatPct(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Yeast / Leavener (%)</FieldLabel>
          <input type="number" min="0" max="10" step="0.1" value={yeastPct} onChange={(e) => setYeastPct(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setFlourG('500'); setHydrationPct('68'); setSaltPct('2'); setFatPct('4'); setYeastPct('1.4'); }} />

      <ResultBox
        error={!valid ? 'Flour weight must be greater than zero.' : undefined}
        headline={`${fmt(fl + (fl * num(hydrationPct)) / 100 + (fl * num(saltPct)) / 100 + (fl * num(fatPct)) / 100 + (fl * num(yeastPct)) / 100, 0)} g total dough`}
        subline="Computed via baker's percentages anchored to 100% flour weight."
        details={[
          {label: 'Water / Liquid', value: `${fmt((fl * num(hydrationPct)) / 100, 1)} g`},
          {label: 'Salt', value: `${fmt((fl * num(saltPct)) / 100, 1)} g`},
          {label: 'Oil / Butter', value: `${fmt((fl * num(fatPct)) / 100, 1)} g`},
          {label: 'Yeast / Leavener', value: `${fmt((fl * num(yeastPct)) / 100, 1)} g`},
        ]}
      />
    </div>
  );
}

// 24. Rice and Water Ratio Calculator
function CalcRiceWater() {
  const [variety, setVariety] = useState('basmati');
  const [cups, setCups] = useState('1.5');

  const ratios: Record<string, {label: string; ratio: number; simmer: string}> = {
    basmati: {label: 'Aged Basmati Rice', ratio: 1.75, simmer: '12 mins + 8 mins covered rest'},
    jasmine: {label: 'Jasmine Rice', ratio: 1.5, simmer: '12 mins + 5 mins covered rest'},
    brown: {label: 'Long-Grain Brown Rice', ratio: 2.25, simmer: '40 mins + 10 mins covered rest'},
    sushi: {label: 'Short-Grain Sushi Rice', ratio: 1.25, simmer: '12 mins + 10 mins covered rest'},
    quinoa: {label: 'Quinoa (Rinsed)', ratio: 1.75, simmer: '14 mins + 5 mins covered rest'},
  };

  const c = num(cups);
  const valid = c > 0;
  const spec = ratios[variety];
  const waterCups = c * spec.ratio;
  const waterMl = waterCups * 240;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        <div>
          <FieldLabel>Grain Variety</FieldLabel>
          <select value={variety} onChange={(e) => setVariety(e.target.value)} className={selectCls}>
            {Object.entries(ratios).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </div>
        <div>
          <FieldLabel>Dry Grain Volume (US cups)</FieldLabel>
          <input type="number" min="0.25" step="0.25" value={cups} onChange={(e) => setCups(e.target.value)} className={inputCls} />
        </div>
      </div>

      <ActionRow onReset={() => { setVariety('basmati'); setCups('1.5'); }} />

      <ResultBox
        error={!valid ? 'Enter a positive cup quantity.' : undefined}
        headline={`${fmt(waterCups, 2)} cups water (${fmt(waterMl, 0)} ml)`}
        subline={`Ratio 1 : ${spec.ratio} for ${spec.label}. Simmer timing: ${spec.simmer}.`}
      />
    </div>
  );
}

// 28. Pasta Portion Calculator
function CalcPastaPortion() {
  const [diners, setDiners] = useState('3');
  const [course, setCourse] = useState<'starter' | 'standard' | 'hearty'>('standard');

  const map = {starter: 70, standard: 95, hearty: 120};
  const d = num(diners);
  const valid = d >= 1;
  const dryGrams = d * map[course];
  const waterLitres = Math.max(1.5, dryGrams / 100);
  const saltGrams = waterLitres * 7;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
        <div>
          <FieldLabel>Number of Diners</FieldLabel>
          <input type="number" min="1" value={diners} onChange={(e) => setDiners(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Portion Style</FieldLabel>
          <select value={course} onChange={(e) => setCourse(e.target.value as 'starter' | 'standard' | 'hearty')} className={selectCls}>
            <option value="starter">Light Starter (70 g / person)</option>
            <option value="standard">Standard Main (95 g / person)</option>
            <option value="hearty">Hearty Sole Course (120 g / person)</option>
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setDiners('3'); setCourse('standard'); }} />

      <ResultBox
        error={!valid ? 'Enter at least 1 diner.' : undefined}
        headline={`${fmt(dryGrams, 0)} g dry pasta`}
        subline={`Yields approximately ${fmt(dryGrams * 2.15, 0)} g cooked pasta.`}
        details={[
          {label: 'Recommended boiling water', value: `~${fmt(waterLitres, 1)} L`},
          {label: 'Cooking water salt (~7g/L)', value: `~${fmt(saltGrams, 0)} g`},
        ]}
      />
    </div>
  );
}

// 29. Pizza Dough Calculator
function CalcPizzaDough() {
  const [balls, setBalls] = useState('4');
  const [ballWeight, setBallWeight] = useState('250');
  const [hydration, setHydration] = useState('65');

  const b = num(balls);
  const w = num(ballWeight);
  const h = num(hydration);
  const valid = b >= 1 && w >= 100;
  const totalDough = b * w;
  const divisor = 1 + h / 100 + 0.02 + 0.02 + 0.005;
  const flour = totalDough / divisor;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <FieldLabel>Dough Balls</FieldLabel>
          <input type="number" min="1" value={balls} onChange={(e) => setBalls(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Weight per Ball (g)</FieldLabel>
          <input type="number" min="100" step="10" value={ballWeight} onChange={(e) => setBallWeight(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Hydration ({hydration}%)</FieldLabel>
          <input type="range" min="55" max="75" value={hydration} onChange={(e) => setHydration(e.target.value)} className="w-full accent-[#F4A261] mt-3" />
        </div>
      </div>

      <ActionRow onReset={() => { setBalls('4'); setBallWeight('250'); setHydration('65'); }} />

      <ResultBox
        error={!valid ? 'Enter at least 1 dough ball weighing 100 g or more.' : undefined}
        headline={`${fmt(flour, 0)} g Flour · ${fmt((flour * h) / 100, 0)} g Water`}
        subline={`Total batch weight: ${fmt(totalDough, 0)} g (${balls} × ${ballWeight} g balls).`}
        details={[
          {label: 'Fine Sea Salt (2%)', value: `${fmt(flour * 0.02, 1)} g`},
          {label: 'Olive Oil (2%)', value: `${fmt(flour * 0.02, 1)} g`},
          {label: 'Instant Dry Yeast (0.5%)', value: `${fmt(flour * 0.005, 1)} g`},
        ]}
      />
    </div>
  );
}

// 30. Food Price Per Serving Calculator
function CalcPricePerServing() {
  const [totalCost, setTotalCost] = useState('12.50');
  const [servings, setServings] = useState('5');
  const [takeoutPrice, setTakeoutPrice] = useState('11.00');
  const [currency, setCurrency] = useState('$');

  const c = num(totalCost);
  const s = num(servings);
  const t = num(takeoutPrice);
  const valid = c >= 0 && s >= 1;
  const perServing = s > 0 ? c / s : 0;
  const totalSavings = Math.max(0, (t - perServing) * s);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <FieldLabel>Total Dish Cost</FieldLabel>
          <input type="number" min="0" step="0.1" value={totalCost} onChange={(e) => setTotalCost(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Servings Yielded</FieldLabel>
          <input type="number" min="1" value={servings} onChange={(e) => setServings(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Takeout Price / Portion (Compare)</FieldLabel>
          <input type="number" min="0" step="0.1" value={takeoutPrice} onChange={(e) => setTakeoutPrice(e.target.value)} className={inputCls} />
        </div>
        <div>
          <FieldLabel>Currency</FieldLabel>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className={selectCls}>
            {['$', '₹', '€', '£'].map((cur) => <option key={cur} value={cur}>{cur}</option>)}
          </select>
        </div>
      </div>

      <ActionRow onReset={() => { setTotalCost('12.50'); setServings('5'); setTakeoutPrice('11.00'); }} />

      <ResultBox
        error={!valid ? 'Servings must be at least 1.' : undefined}
        headline={`${currency}${fmt(perServing, 2)} / serving`}
        subline={
          t > perServing
            ? `Estimated savings of ${currency}${fmt(totalSavings, 2)} across ${servings} meals compared to ${currency}${fmt(t, 2)} takeout.`
            : 'Home-cooked cost per serving calculated.'
        }
      />
    </div>
  );
}

export function CalculatorEngine({slug}: {slug: string}) {
  switch (slug) {
    case 'recipe-serving-calculator':
      return <CalcRecipeServing />;
    case 'ingredient-quantity-calculator':
      return <CalcIngredientQuantity />;
    case 'cooking-measurement-converter':
      return <CalcVolumeWeight defaultMode="volume" />;
    case 'calories-calculator':
      return <CalcCalories />;
    case 'daily-calorie-needs-calculator':
      return <CalcDailyCalorieNeeds />;
    case 'protein-intake-calculator':
      return <CalcProteinIntake />;
    case 'carbohydrate-calculator':
      return <CalcMacroShare kind="carbs" />;
    case 'fat-intake-calculator':
      return <CalcMacroShare kind="fat" />;
    case 'bmi-calculator':
      return <CalcBmi />;
    case 'ideal-weight-estimator':
      return <CalcIdealWeight />;
    case 'daily-water-intake-calculator':
      return <CalcWaterIntake />;
    case 'recipe-cost-calculator':
      return <CalcRecipeCost />;
    case 'food-budget-calculator':
      return <CalcFoodBudget />;
    case 'grocery-cost-calculator':
      return <CalcGroceryCost />;
    case 'cooking-time-calculator':
      return <CalcCookingTime />;
    case 'oven-temperature-converter':
      return <CalcTemperature ovenMode />;
    case 'celsius-to-fahrenheit-converter':
      return <CalcTemperature ovenMode={false} />;
    case 'grams-to-cups-converter':
      return <CalcDensityConverter />;
    case 'tablespoon-to-teaspoon-converter':
      return <CalcSpoonConverter />;
    case 'meal-portion-calculator':
      return <CalcMealPortion />;
    case 'macro-nutrient-calculator':
      return <CalcMacros />;
    case 'smoothie-nutrition-calculator':
      return <CalcSmoothie />;
    case 'baking-ingredient-calculator':
      return <CalcBakingPercentages />;
    case 'rice-and-water-ratio-calculator':
      return <CalcRiceWater />;
    case 'kitchen-unit-converter':
      return <CalcVolumeWeight defaultMode="weight" />;
    case 'flour-measurement-calculator':
      return <CalcDensityConverter filterGroup="flour" />;
    case 'sugar-measurement-converter':
      return <CalcDensityConverter filterGroup="sugar" />;
    case 'pasta-portion-calculator':
      return <CalcPastaPortion />;
    case 'pizza-dough-calculator':
      return <CalcPizzaDough />;
    case 'food-price-per-serving-calculator':
      return <CalcPricePerServing />;
    default:
      return null;
  }
}

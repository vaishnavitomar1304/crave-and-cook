import React, {useEffect, useMemo, useState} from 'react';
import {
  Check,
  Edit3,
  Plus,
  Printer,
  RotateCcw,
  Save,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import {SeoHead} from '../components/SeoHead';
import {Breadcrumbs} from '../components/Breadcrumbs';
import {RECIPES} from '../data/recipes';

const DAYS = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

const SLOTS = ['Breakfast', 'Lunch', 'Evening Snack', 'Dinner'] as const;

type DayName = (typeof DAYS)[number];
type SlotName = (typeof SLOTS)[number];

interface PlannedMeal {
  id: string;
  title: string;
  recipeSlug?: string;
  estimatedCalories: number;
}

type WeekPlan = Record<DayName, Record<SlotName, PlannedMeal | null>>;

const STORAGE_PLAN_KEY = 'crave_and_cook_weekly_meal_plan_v1';
const STORAGE_GROCERY_KEY = 'crave_and_cook_grocery_checked_v1';

function createEmptyWeek(): WeekPlan {
  const plan = {} as WeekPlan;
  for (const d of DAYS) {
    plan[d] = {
      Breakfast: null,
      Lunch: null,
      'Evening Snack': null,
      Dinner: null,
    };
  }
  return plan;
}

function createSampleWeek(): WeekPlan {
  const plan = createEmptyWeek();
  plan.Monday.Breakfast = {
    id: 'm-b',
    title: 'Strawberry, Fig & Cardamom Morning Oat Bowl',
    recipeSlug: 'strawberry-fig-cardamom-oat-bowl',
    estimatedCalories: 365,
  };
  plan.Monday.Lunch = {
    id: 'm-l',
    title: 'Citrus Tahini & Roasted Sweet Potato Harvest Bowl',
    recipeSlug: 'citrus-tahini-sweet-potato-harvest-bowl',
    estimatedCalories: 495,
  };
  plan.Monday['Evening Snack'] = {
    id: 'm-s',
    title: 'Crispy Roasted Masala Chickpeas',
    recipeSlug: 'crispy-spiced-masala-chickpea-snack',
    estimatedCalories: 185,
  };
  plan.Monday.Dinner = {
    id: 'm-d',
    title: 'Spiced Chickpea & Red Lentil Masala',
    recipeSlug: 'spiced-chickpea-red-lentil-masala',
    estimatedCalories: 325,
  };
  plan.Tuesday.Breakfast = {
    id: 't-b',
    title: 'Citrus Ginger & Strawberry Morning Smoothie',
    recipeSlug: 'citrus-ginger-berry-sunrise-smoothie',
    estimatedCalories: 210,
  };
  plan.Tuesday.Lunch = {
    id: 't-l',
    title: 'Herb-Roasted Cauliflower & Lemon Quinoa Salad',
    recipeSlug: 'herb-roasted-cauliflower-lemon-bowl',
    estimatedCalories: 260,
  };
  plan.Tuesday.Dinner = {
    id: 't-d',
    title: 'Roasted Garlic & Fresh Basil Tagliatelle',
    recipeSlug: 'roasted-garlic-basil-tagliatelle',
    estimatedCalories: 540,
  };
  plan.Wednesday.Dinner = {
    id: 'w-d',
    title: 'Sesame Ginger Crispy Noodle Bowl',
    recipeSlug: 'sesame-ginger-crispy-tofu-noodles',
    estimatedCalories: 440,
  };
  plan.Thursday.Dinner = {
    id: 'th-d',
    title: 'Charred Corn & Black Bean Lime Tacos',
    recipeSlug: 'charred-corn-black-bean-lime-tacos',
    estimatedCalories: 390,
  };
  plan.Sunday['Evening Snack'] = {
    id: 'su-s',
    title: 'Blood Orange & Pistachio Almond Tart',
    recipeSlug: 'blood-orange-pistachio-almond-tart',
    estimatedCalories: 380,
  };
  return plan;
}

export function MealPlannerPage() {
  const [plan, setPlan] = useState<WeekPlan>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_PLAN_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback to starter week
    }
    return createSampleWeek();
  });

  const [checkedGroceries, setCheckedGroceries] = useState<Record<string, boolean>>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_GROCERY_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [customGroceries, setCustomGroceries] = useState<string[]>([]);
  const [newGroceryText, setNewGroceryText] = useState('');
  const [saveNotice, setSaveNotice] = useState('');

  // Modal state for adding/editing a meal slot
  const [editingSlot, setEditingSlot] = useState<{day: DayName; slot: SlotName} | null>(null);
  const [selectedRecipeSlug, setSelectedRecipeSlug] = useState<string>('');
  const [customTitle, setCustomTitle] = useState('');
  const [customCalories, setCustomCalories] = useState('350');

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PLAN_KEY, JSON.stringify(plan));
    } catch {
      // ignore
    }
  }, [plan]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_GROCERY_KEY, JSON.stringify(checkedGroceries));
    } catch {
      // ignore
    }
  }, [checkedGroceries]);

  const openEditor = (day: DayName, slot: SlotName) => {
    const existing = plan[day][slot];
    setEditingSlot({day, slot});
    if (existing) {
      setSelectedRecipeSlug(existing.recipeSlug ?? 'custom');
      setCustomTitle(existing.title);
      setCustomCalories(String(existing.estimatedCalories));
    } else {
      setSelectedRecipeSlug(RECIPES[0].slug);
      setCustomTitle('');
      setCustomCalories('350');
    }
  };

  const handleSaveSlot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;

    let nextMeal: PlannedMeal;
    if (selectedRecipeSlug && selectedRecipeSlug !== 'custom') {
      const found = RECIPES.find((r) => r.slug === selectedRecipeSlug);
      if (!found) return;
      nextMeal = {
        id: `${editingSlot.day}-${editingSlot.slot}-${Date.now()}`,
        title: found.title,
        recipeSlug: found.slug,
        estimatedCalories: found.nutrition.calories,
      };
    } else {
      const titleClean = customTitle.trim();
      if (!titleClean) return;
      const kcal = Math.max(0, parseInt(customCalories, 10) || 0);
      nextMeal = {
        id: `${editingSlot.day}-${editingSlot.slot}-${Date.now()}`,
        title: titleClean,
        estimatedCalories: kcal,
      };
    }

    setPlan((prev) => ({
      ...prev,
      [editingSlot.day]: {
        ...prev[editingSlot.day],
        [editingSlot.slot]: nextMeal,
      },
    }));
    setEditingSlot(null);
  };

  const handleDeleteSlot = (day: DayName, slot: SlotName) => {
    setPlan((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [slot]: null,
      },
    }));
  };

  const stats = useMemo(() => {
    let totalMeals = 0;
    let totalCalories = 0;
    const dayCalories: Record<DayName, number> = {} as Record<DayName, number>;
    const recipeCounts: Record<string, number> = {};

    for (const d of DAYS) {
      let daySum = 0;
      for (const s of SLOTS) {
        const meal = plan[d][s];
        if (meal) {
          totalMeals += 1;
          totalCalories += meal.estimatedCalories;
          daySum += meal.estimatedCalories;
          if (meal.recipeSlug) {
            recipeCounts[meal.recipeSlug] = (recipeCounts[meal.recipeSlug] || 0) + 1;
          }
        }
      }
      dayCalories[d] = daySum;
    }

    const activeDays = DAYS.filter((d) => dayCalories[d] > 0).length || 1;
    return {
      totalMeals,
      totalCalories,
      avgCaloriesPerPlannedDay: Math.round(totalCalories / activeDays),
      dayCalories,
      recipeCounts,
    };
  }, [plan]);

  // Consolidated grocery list derived from selected CRAVE & COOK recipes + custom items
  const groceryList = useMemo(() => {
    const map = new Map<string, {label: string; timesUsed: number}>();
    Object.entries(stats.recipeCounts).forEach(([slug, count]) => {
      const recipe = RECIPES.find((r) => r.slug === slug);
      if (!recipe) return;
      recipe.ingredients.forEach((ing) => {
        const key = ing.item.toLowerCase();
        const prev = map.get(key);
        map.set(key, {
          label: ing.item,
          timesUsed: (prev?.timesUsed || 0) + count,
        });
      });
    });

    const items = Array.from(map.entries()).map(([key, val]) => ({
      key,
      label: val.label,
      meta: val.timesUsed > 1 ? `Used in ${val.timesUsed} planned meals` : '1 planned meal',
    }));

    customGroceries.forEach((item, idx) => {
      items.push({
        key: `custom-${idx}-${item}`,
        label: item,
        meta: 'Added manually',
      });
    });

    return items;
  }, [stats.recipeCounts, customGroceries]);

  const handleManualSave = () => {
    try {
      window.localStorage.setItem(STORAGE_PLAN_KEY, JSON.stringify(plan));
      setSaveNotice('Weekly meal plan saved to your browser.');
      setTimeout(() => setSaveNotice(''), 3000);
    } catch {
      setSaveNotice('Could not save locally.');
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 print-full min-w-0">
      <SeoHead
        title="Smart Weekly Meal Planner & Grocery Generator"
        description="Plan Monday to Sunday meals across Breakfast, Lunch, Evening Snacks, and Dinner, track estimated calories, and generate a consolidated grocery list."
        canonicalPath="/meal-planner"
      />

      <div className="no-print">
        <Breadcrumbs items={[{label: 'Meal Planner'}]} />
      </div>

      {/* Header & Workspace Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="text-xs tracking-[0.16em] uppercase text-[#79543D] dark:text-[#F4A261] font-medium mb-2">
            Weekly Kitchen Workspace
          </p>
          <h1 className="font-serif-display text-4xl sm:text-5xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-2">
            Smart Weekly Meal Planner
          </h1>
          <p className="text-sm sm:text-base text-[#79543D] dark:text-[#C8C5B9] max-w-2xl">
            Plan Monday through Sunday, monitor estimated daily calories, and build an automatic grocery checklist saved locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 no-print">
          <button
            type="button"
            onClick={() => setPlan(createSampleWeek())}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-[#F9DFCC]/40 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#F4A261]" />
            Load Sample Week
          </button>
          <button
            type="button"
            onClick={handleManualSave}
            className="px-4 py-2.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            Save Plan Locally
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            Print Plan
          </button>
          <button
            type="button"
            onClick={() => {
              setPlan(createEmptyWeek());
              setCustomGroceries([]);
            }}
            className="px-3.5 py-2.5 rounded-xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/25 dark:border-[#A9B99A]/25 text-xs font-semibold text-[#79543D] dark:text-[#C8C5B9] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Clear
          </button>
        </div>
      </div>

      {saveNotice && (
        <div className="mb-6 rounded-xl bg-[#A9B99A]/25 border border-[#A9B99A]/40 px-4 py-2.5 text-xs font-semibold text-[#354B3C] dark:text-[#FFF7EB] no-print">
          {saveNotice}
        </div>
      )}

      {/* Weekly Overview KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4 sm:p-5">
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-1">Planned Meals</p>
          <p className="font-serif-display text-2xl sm:text-3xl font-semibold font-mono-tabular">
            {stats.totalMeals} <span className="text-xs sm:text-sm font-normal opacity-60">/ 28</span>
          </p>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4 sm:p-5">
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-1">Weekly Est. Calories</p>
          <p className="font-serif-display text-2xl sm:text-3xl font-semibold font-mono-tabular">
            ~{stats.totalCalories.toLocaleString()}
          </p>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4 sm:p-5">
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-1">Avg / Planned Day</p>
          <p className="font-serif-display text-2xl sm:text-3xl font-semibold font-mono-tabular">
            ~{stats.avgCaloriesPerPlannedDay.toLocaleString()} <span className="text-xs font-normal">kcal</span>
          </p>
        </div>
        <div className="min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-4 sm:p-5">
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-1">Grocery Items</p>
          <p className="font-serif-display text-2xl sm:text-3xl font-semibold font-mono-tabular">
            {groceryList.length}
          </p>
        </div>
      </section>

      {/* Main Split: 7-Day Grid + Consolidated Grocery Drawer */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        {/* 7-Day Planner Matrix */}
        <section className="xl:col-span-8 min-w-0 space-y-4">
          {DAYS.map((day) => (
            <div
              key={day}
              className="rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-5"
            >
              <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#79543D]/10 dark:border-[#A9B99A]/15">
                <h2 className="font-serif-display text-xl font-semibold text-[#354B3C] dark:text-[#FFF7EB]">
                  {day}
                </h2>
                <span className="text-xs font-mono-tabular text-[#79543D] dark:text-[#C8C5B9]">
                  Est. {stats.dayCalories[day]} kcal
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {SLOTS.map((slot) => {
                  const meal = plan[day][slot];
                  return (
                    <div
                      key={slot}
                      className="rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/12 dark:border-[#A9B99A]/15 p-3.5 flex flex-col justify-between min-h-[108px]"
                    >
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-[#79543D] dark:text-[#F4A261] mb-1.5">
                          {slot}
                        </p>
                        {meal ? (
                          <>
                            <p className="text-xs font-semibold text-[#354B3C] dark:text-[#FFF7EB] leading-snug line-clamp-2 mb-1">
                              {meal.title}
                            </p>
                            <p className="text-[11px] font-mono-tabular text-[#79543D] dark:text-[#C8C5B9]">
                              ~{meal.estimatedCalories} kcal
                            </p>
                          </>
                        ) : (
                          <p className="text-xs text-[#79543D]/60 dark:text-[#C8C5B9]/55 italic">
                            No meal planned
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-2 pt-2.5 mt-2 border-t border-[#79543D]/10 dark:border-[#A9B99A]/10 no-print">
                        <button
                          type="button"
                          onClick={() => openEditor(day, slot)}
                          className="text-[11px] font-semibold text-[#354B3C] dark:text-[#F4A261] hover:underline inline-flex items-center gap-1 cursor-pointer"
                        >
                          {meal ? (
                            <>
                              <Edit3 className="w-3 h-3" /> Edit
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" /> Add Meal
                            </>
                          )}
                        </button>
                        {meal && (
                          <button
                            type="button"
                            onClick={() => handleDeleteSlot(day, slot)}
                            aria-label={`Remove ${meal.title}`}
                            className="ml-auto text-[11px] text-[#79543D] dark:text-[#C8C5B9] hover:text-[#354B3C] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* Grocery List Generator Panel */}
        <aside className="xl:col-span-4 min-w-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/15 dark:border-[#A9B99A]/15 p-5 sm:p-6 xl:sticky xl:top-24">
          <h2 className="font-serif-display text-2xl font-semibold text-[#354B3C] dark:text-[#FFF7EB] mb-1">
            Grocery List
          </h2>
          <p className="text-xs text-[#79543D] dark:text-[#C8C5B9] mb-4">
            Automatically compiled from CRAVE &amp; COOK recipes in your week.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              const clean = newGroceryText.trim();
              if (!clean) return;
              setCustomGroceries((prev) => [...prev, clean]);
              setNewGroceryText('');
            }}
            className="flex gap-2 mb-4 min-w-0 no-print"
          >
            <input
              type="text"
              value={newGroceryText}
              onChange={(e) => setNewGroceryText(e.target.value)}
              placeholder="Add extra item (e.g. Fresh lemons)"
              aria-label="Add custom grocery item"
              className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-xs focus:outline-none focus:ring-2 focus:ring-[#F4A261]"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold shrink-0 cursor-pointer"
            >
              Add
            </button>
          </form>

          {groceryList.length === 0 ? (
            <p className="text-sm text-[#79543D] dark:text-[#C8C5B9] py-6 text-center">
              Add CRAVE &amp; COOK recipes to any day to generate your grocery checklist automatically.
            </p>
          ) : (
            <ul className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              {groceryList.map((item) => {
                const done = !!checkedGroceries[item.key];
                return (
                  <li key={item.key}>
                    <button
                      type="button"
                      onClick={() =>
                        setCheckedGroceries((prev) => ({
                          ...prev,
                          [item.key]: !prev[item.key],
                        }))
                      }
                      className="w-full text-left flex items-start gap-2.5 p-2 rounded-lg hover:bg-[#FFF8EF] dark:hover:bg-[#151A17] transition-colors cursor-pointer"
                    >
                      <span
                        className={`mt-0.5 w-4 h-4 rounded border flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[#354B3C] dark:bg-[#F4A261] border-[#354B3C] dark:border-[#F4A261] text-[#FFF8EF] dark:text-[#151A17]'
                            : 'border-[#79543D]/35 dark:border-[#A9B99A]/35'
                        }`}
                      >
                        {done && <Check className="w-3 h-3" />}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block text-xs font-medium capitalize ${
                            done
                              ? 'line-through opacity-50'
                              : 'text-[#354B3C] dark:text-[#FFF7EB]'
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="block text-[11px] text-[#79543D] dark:text-[#C8C5B9]">
                          {item.meta}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          <p className="mt-5 pt-4 border-t border-[#79543D]/10 dark:border-[#A9B99A]/15 text-[11px] text-[#79543D] dark:text-[#C8C5B9]">
            Calorie figures are estimates only for general planning purposes.
          </p>
        </aside>
      </div>

      {/* Add / Edit Meal Modal */}
      {editingSlot && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 no-print"
          role="dialog"
          aria-modal="true"
          aria-label={`Plan ${editingSlot.slot} for ${editingSlot.day}`}
        >
          <div className="w-full max-w-md rounded-2xl bg-[#FFFFFF] dark:bg-[#242E27] border border-[#79543D]/20 dark:border-[#A9B99A]/20 p-6 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-xs text-[#79543D] dark:text-[#F4A261] font-medium">
                  {editingSlot.day} &middot; {editingSlot.slot}
                </p>
                <h3 className="font-serif-display text-2xl font-semibold">Select or Enter Meal</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditingSlot(null)}
                aria-label="Close modal"
                className="p-2 text-[#79543D] dark:text-[#C8C5B9] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveSlot} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#79543D] dark:text-[#C8C5B9] mb-1.5">
                  Choose Recipe or Custom Meal
                </label>
                <select
                  value={selectedRecipeSlug}
                  onChange={(e) => setSelectedRecipeSlug(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm"
                >
                  {RECIPES.map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.title} (~{r.nutrition.calories} kcal)
                    </option>
                  ))}
                  <option value="custom">Custom Meal Entry...</option>
                </select>
              </div>

              {selectedRecipeSlug === 'custom' && (
                <>
                  <div>
                    <label className="block text-xs font-medium text-[#79543D] dark:text-[#C8C5B9] mb-1.5">
                      Custom Meal Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customTitle}
                      onChange={(e) => setCustomTitle(e.target.value)}
                      placeholder="e.g. Besan Chilla & Mint Chutney"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#79543D] dark:text-[#C8C5B9] mb-1.5">
                      Estimated Calories (kcal)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={customCalories}
                      onChange={(e) => setCustomCalories(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFF8EF] dark:bg-[#151A17] border border-[#79543D]/20 dark:border-[#A9B99A]/20 text-sm font-mono-tabular"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingSlot(null)}
                  className="px-4 py-2.5 rounded-xl border border-[#79543D]/25 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#354B3C] dark:bg-[#F4A261] text-[#FFF8EF] dark:text-[#151A17] text-xs font-semibold cursor-pointer"
                >
                  Save Meal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

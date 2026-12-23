export const GERMAN_CAKE_SLUG = 'german-chocolate-cake';
export const GERMAN_CAKE_PATH =
  '/recipes/category/cakes-baking/chocolate-cakes/german-chocolate-cake';

export const GERMAN_CAKE_IMAGES = {
  hero: '/src/assets/images/german_choc_cake_hero_1798030087033.jpg',
  ingredients: '/src/assets/images/german_choc_cake_ingredients_1798030087430.jpg',
  meltChoc: '/src/assets/images/german_step_melt_choc_1798032261485.jpg',
  dryMix: '/src/assets/images/german_step_dry_mix_1798032262766.jpg',
  creamWet: '/src/assets/images/german_step_cream_wet_1798032262730.jpg',
  foldWhites: '/src/assets/images/german_step_fold_whites_1798032262863.jpg',
  layersPans: '/src/assets/images/german_choc_cake_layers_pans_1798030087755.jpg',
  bakeOven: '/src/assets/images/german_step_bake_oven_1798032262742.jpg',
  bakedLayers: '/src/assets/images/german_choc_cake_baked_layers_1798030088055.jpg',
  frostingCook: '/src/assets/images/german_choc_cake_frosting_cook_1798030089063.jpg',
  assembleSlice: '/src/assets/images/german_choc_cake_assemble_slice_1798030089098.jpg',
  sliceServe: '/src/assets/images/german_step_slice_serve_1798032263416.jpg',
} as const;

export const GERMAN_CAKE_META = {
  title: 'German Chocolate Cake Recipe – Moist Chocolate Cake with Coconut Pecan Frosting',
  seoTitle: 'German Chocolate Cake Recipe – Moist Chocolate Cake with Coconut Pecan Frosting',
  metaDescription:
    'Bake an authentic-style homemade German Chocolate Cake with soft, moist chocolate layers and traditional cooked coconut-pecan frosting. Includes 1–20 serving calculator, grams-to-cups converter, USDA-based nutrition estimates, storage safety guide, and FAQs.',
  shortSummary:
    'An authentic-style American classic featuring three tender sweet-chocolate cake layers filled and topped with rich, cooked golden coconut-pecan frosting—complete with 1–20 serving scaling, grams-to-cups conversion, and nutrition estimates.',
  originNote:
    'German Chocolate Cake is an American chocolate cake, not originally from Germany. It is named after Samuel German, an English-American baker who developed a mild sweet baking chocolate bar in 1852; the cake became famous across the United States in 1957 when a Dallas newspaper published Mrs. George Clay’s recipe using that chocolate.',
  categoryMainName: 'Cake Recipes',
  categoryMainSlug: 'cakes-baking',
  subcategoryName: 'Chocolate Cakes',
  subcategorySlug: 'chocolate-cakes',
  authorName: 'Vaishnavi Tomar',
  authorRole: 'Founder & Creator, CRAVE & COOK',
  authorEducation: 'BA Honours in Philosophy — Final Year',
  authorEmail: 'vaishnavitomar1304@gmail.com',
  publishedAt: '2026-12-23',
  lastUpdated: '2026-12-23',
  baseServings: 12,
  minServings: 1,
  maxServings: 20,
  prepMinutes: 30,
  cookMinutes: 32,
  totalMinutes: 62,
  ovenTempCelsius: 175,
  ovenTempFahrenheit: 350,
  panSize: 'Three 8-inch (20 cm) round cake pans',
  difficulty: 'Medium',
  keywords:
    'German Chocolate Cake Recipe, Traditional German Chocolate Cake, Homemade German Chocolate Cake, German Chocolate Cake with Coconut Pecan Frosting, Moist Chocolate Layer Cake, German Chocolate Cake from Scratch',
  tags: ['Layer Cake', 'Traditional', 'Vegetarian', 'Dessert'],
} as const;

export interface QuickJumpItem {
  id: string;
  label: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const GERMAN_CAKE_QUICK_JUMP: QuickJumpItem[] = [
  {id: 'serving-calculator', label: 'Serving Calculator', iconKey: 'calculator'},
  {id: 'grams-to-cups', label: 'Grams to Cups Converter', iconKey: 'scale'},
  {id: 'ingredients', label: 'Ingredients', iconKey: 'list'},
  {id: 'instructions', label: 'Recipe', iconKey: 'recipe'},
  {id: 'nutrition-calculator', label: 'Nutrition & Calorie Calculator', iconKey: 'nutrition'},
];

export interface Per100gNutrition {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export interface GermanCakeIngredient {
  id: string;
  name: string;
  group: 'Chocolate Cake Layers' | 'Traditional Coconut-Pecan Frosting' | 'Optional Garnish';
  amount: number;
  unit: string;
  metricGrams: number;
  altMeasure: string;
  includeInBaseNutrition: boolean;
  nutritionPer100g: Per100gNutrition;
}

/**
 * Coherent, classic 3-layer American German Chocolate Cake (12 generous slices).
 * Per-100g nutrition values reflect standard USDA FoodData Central baseline estimates
 * for the complete cake WITH traditional coconut-pecan frosting & filling.
 */
export const GERMAN_CAKE_INGREDIENTS: GermanCakeIngredient[] = [
  // A. Chocolate Cake Layers
  {
    id: 'sweet-chocolate',
    name: 'Sweet Baking Chocolate (48% cocoa, chopped)',
    group: 'Chocolate Cake Layers',
    amount: 115,
    unit: 'g',
    metricGrams: 115,
    altMeasure: '4 oz',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 505,
      proteinG: 4.5,
      carbsG: 62.0,
      fatG: 29.0,
      saturatedFatG: 17.5,
      sugarG: 54.0,
      fibreG: 6.0,
      sodiumMg: 12,
    },
  },
  {
    id: 'hot-water',
    name: 'Hot Water',
    group: 'Chocolate Cake Layers',
    amount: 120,
    unit: 'ml',
    metricGrams: 120,
    altMeasure: '½ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  },
  {
    id: 'flour',
    name: 'All-Purpose Flour (spooned & levelled)',
    group: 'Chocolate Cake Layers',
    amount: 250,
    unit: 'g',
    metricGrams: 250,
    altMeasure: '2 cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 364,
      proteinG: 10.3,
      carbsG: 76.3,
      fatG: 1.0,
      saturatedFatG: 0.2,
      sugarG: 0.3,
      fibreG: 2.7,
      sodiumMg: 2,
    },
  },
  {
    id: 'cocoa-powder',
    name: 'Unsweetened Cocoa Powder',
    group: 'Chocolate Cake Layers',
    amount: 25,
    unit: 'g',
    metricGrams: 25,
    altMeasure: '¼ cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 228,
      proteinG: 19.6,
      carbsG: 57.9,
      fatG: 13.7,
      saturatedFatG: 8.1,
      sugarG: 1.8,
      fibreG: 33.2,
      sodiumMg: 21,
    },
  },
  {
    id: 'baking-soda',
    name: 'Baking Soda',
    group: 'Chocolate Cake Layers',
    amount: 5,
    unit: 'g',
    metricGrams: 5,
    altMeasure: '1 tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 27360,
    },
  },
  {
    id: 'cake-salt',
    name: 'Fine Salt',
    group: 'Chocolate Cake Layers',
    amount: 3,
    unit: 'g',
    metricGrams: 3,
    altMeasure: '½ tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 38758,
    },
  },
  {
    id: 'cake-butter',
    name: 'Unsalted Butter, softened',
    group: 'Chocolate Cake Layers',
    amount: 227,
    unit: 'g',
    metricGrams: 227,
    altMeasure: '1 cup (2 sticks)',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 717,
      proteinG: 0.9,
      carbsG: 0.1,
      fatG: 81.1,
      saturatedFatG: 51.4,
      sugarG: 0.1,
      fibreG: 0,
      sodiumMg: 11,
    },
  },
  {
    id: 'cake-sugar',
    name: 'Granulated White Sugar',
    group: 'Chocolate Cake Layers',
    amount: 350,
    unit: 'g',
    metricGrams: 350,
    altMeasure: '1¾ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 99.8,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'eggs',
    name: 'Large Eggs, separated (room temperature)',
    group: 'Chocolate Cake Layers',
    amount: 4,
    unit: 'eggs',
    metricGrams: 200,
    altMeasure: '4 yolks + 4 whites',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 143,
      proteinG: 12.6,
      carbsG: 0.7,
      fatG: 9.5,
      saturatedFatG: 3.1,
      sugarG: 0.4,
      fibreG: 0,
      sodiumMg: 142,
    },
  },
  {
    id: 'cake-vanilla',
    name: 'Pure Vanilla Extract',
    group: 'Chocolate Cake Layers',
    amount: 5,
    unit: 'ml',
    metricGrams: 4.5,
    altMeasure: '1 tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 288,
      proteinG: 0.1,
      carbsG: 12.7,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 12.7,
      fibreG: 0,
      sodiumMg: 9,
    },
  },
  {
    id: 'buttermilk',
    name: 'Buttermilk (room temperature)',
    group: 'Chocolate Cake Layers',
    amount: 240,
    unit: 'ml',
    metricGrams: 245,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 40,
      proteinG: 3.3,
      carbsG: 4.8,
      fatG: 0.9,
      saturatedFatG: 0.5,
      sugarG: 4.8,
      fibreG: 0,
      sodiumMg: 105,
    },
  },

  // B. Traditional Coconut-Pecan Frosting & Filling
  {
    id: 'evaporated-milk',
    name: 'Evaporated Milk',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 354,
    unit: 'ml',
    metricGrams: 370,
    altMeasure: '1½ cups (12 fl oz can)',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 134,
      proteinG: 6.8,
      carbsG: 10.0,
      fatG: 7.6,
      saturatedFatG: 4.6,
      sugarG: 10.0,
      fibreG: 0,
      sodiumMg: 106,
    },
  },
  {
    id: 'frosting-sugar',
    name: 'Granulated White Sugar',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 200,
    unit: 'g',
    metricGrams: 200,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 387,
      proteinG: 0,
      carbsG: 100,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 99.8,
      fibreG: 0,
      sodiumMg: 1,
    },
  },
  {
    id: 'egg-yolks',
    name: 'Large Egg Yolks, lightly beaten',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 3,
    unit: 'yolks',
    metricGrams: 51,
    altMeasure: '3 large yolks',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 322,
      proteinG: 15.9,
      carbsG: 3.6,
      fatG: 26.5,
      saturatedFatG: 9.6,
      sugarG: 0.6,
      fibreG: 0,
      sodiumMg: 48,
    },
  },
  {
    id: 'frosting-butter',
    name: 'Unsalted Butter',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 113,
    unit: 'g',
    metricGrams: 113,
    altMeasure: '½ cup (1 stick)',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 717,
      proteinG: 0.9,
      carbsG: 0.1,
      fatG: 81.1,
      saturatedFatG: 51.4,
      sugarG: 0.1,
      fibreG: 0,
      sodiumMg: 11,
    },
  },
  {
    id: 'frosting-vanilla',
    name: 'Pure Vanilla Extract',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 5,
    unit: 'ml',
    metricGrams: 4.5,
    altMeasure: '1 tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 288,
      proteinG: 0.1,
      carbsG: 12.7,
      fatG: 0.1,
      saturatedFatG: 0,
      sugarG: 12.7,
      fibreG: 0,
      sodiumMg: 9,
    },
  },
  {
    id: 'frosting-salt',
    name: 'Fine Salt',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 1.5,
    unit: 'g',
    metricGrams: 1.5,
    altMeasure: '¼ tsp',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 38758,
    },
  },
  {
    id: 'coconut',
    name: 'Sweetened Shredded Coconut (lightly toasted optional)',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 130,
    unit: 'g',
    metricGrams: 130,
    altMeasure: '1⅓ cups',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 501,
      proteinG: 3.3,
      carbsG: 47.0,
      fatG: 32.0,
      saturatedFatG: 28.4,
      sugarG: 36.2,
      fibreG: 4.5,
      sodiumMg: 270,
    },
  },
  {
    id: 'pecans',
    name: 'Pecans, toasted & chopped',
    group: 'Traditional Coconut-Pecan Frosting',
    amount: 110,
    unit: 'g',
    metricGrams: 110,
    altMeasure: '1 cup',
    includeInBaseNutrition: true,
    nutritionPer100g: {
      calories: 691,
      proteinG: 9.2,
      carbsG: 13.9,
      fatG: 72.0,
      saturatedFatG: 6.2,
      sugarG: 4.0,
      fibreG: 9.6,
      sodiumMg: 0,
    },
  },

  // C. Optional Chocolate Garnish (excluded from base calculation unless added)
  {
    id: 'chocolate-shavings',
    name: 'Dark Chocolate Shavings (optional top garnish)',
    group: 'Optional Garnish',
    amount: 25,
    unit: 'g',
    metricGrams: 25,
    altMeasure: '¼ cup curls',
    includeInBaseNutrition: false,
    nutritionPer100g: {
      calories: 546,
      proteinG: 4.9,
      carbsG: 61.2,
      fatG: 31.3,
      saturatedFatG: 18.5,
      sugarG: 47.9,
      fibreG: 7.0,
      sodiumMg: 24,
    },
  },
];

export interface DensityIngredient {
  id: string;
  label: string;
  gramsPerCup: number;
  note: string;
}

export const GERMAN_CONVERTER_INGREDIENTS: DensityIngredient[] = [
  {id: 'all-purpose-flour', label: 'All-Purpose Flour (spooned & levelled)', gramsPerCup: 120, note: 'Fluff and spoon into cups rather than scooping straight from the bag.'},
  {id: 'granulated-sugar', label: 'Granulated White Sugar', gramsPerCup: 200, note: 'Level smoothly across the top of a dry measuring cup.'},
  {id: 'unsalted-butter', label: 'Unsalted Butter', gramsPerCup: 227, note: '1 US cup = 2 sticks = 16 tbsp.'},
  {id: 'cocoa-powder', label: 'Unsweetened Cocoa Powder', gramsPerCup: 85, note: 'Sift lightly to remove clumps before measuring.'},
  {id: 'shredded-coconut', label: 'Sweetened Shredded Coconut', gramsPerCup: 93, note: 'Lightly packed in a dry measuring cup.'},
  {id: 'chopped-pecans', label: 'Chopped Pecans', gramsPerCup: 110, note: 'Weigh after chopping for most consistent frosting texture.'},
  {id: 'chocolate-chips', label: 'Chopped Baking Chocolate / Chips', gramsPerCup: 170, note: 'Density varies slightly by chop size.'},
  {id: 'buttermilk', label: 'Buttermilk', gramsPerCup: 245, note: 'Use at room temperature so butter batter stays smooth.'},
  {id: 'evaporated-milk', label: 'Evaporated Milk', gramsPerCup: 252, note: 'Heavier than regular milk due to reduced water content.'},
  {id: 'powdered-sugar', label: 'Powdered / Icing Sugar', gramsPerCup: 120, note: 'Useful if making an optional chocolate buttercream border.'},
];

export interface EquipmentItem {
  id: string;
  name: string;
  iconKey: 'flame' | 'bowl' | 'scale' | 'utensils' | 'circle' | 'sparkles';
  alternative: string;
}

export const GERMAN_CAKE_EQUIPMENT: EquipmentItem[] = [
  {
    id: 'oven',
    name: 'Oven (175°C / 350°F)',
    iconKey: 'flame',
    alternative: 'Bake single layers sequentially if only one rack fits comfortably.',
  },
  {
    id: 'pans',
    name: 'Three 8-Inch (20 cm) Round Pans',
    iconKey: 'circle',
    alternative: 'Two 9-inch pans (bake 3–5 min longer for thicker twin layers).',
  },
  {
    id: 'bowls-saucepan',
    name: 'Mixing Bowls & Heavy Saucepan',
    iconKey: 'bowl',
    alternative: 'Any thick-bottomed pot prevents scorching the egg-yolk frosting.',
  },
  {
    id: 'mixer',
    name: 'Hand/Stand Mixer & Whisk',
    iconKey: 'utensils',
    alternative: 'Needed to whip egg whites to stiff peaks for classic airy layers.',
  },
  {
    id: 'scale',
    name: 'Kitchen Scale or Measuring Cups',
    iconKey: 'scale',
    alternative: 'Use the grams-to-cups converter above for exact cup weights.',
  },
  {
    id: 'spatula',
    name: 'Silicone & Offset Spatula',
    iconKey: 'sparkles',
    alternative: 'A flat butter knife or wide spoon works well for rustic frosting swirls.',
  },
];

export interface RecipeStep {
  stepNumber: number;
  stage: 'Cake Layers' | 'Coconut-Pecan Frosting' | 'Assembly & Serving';
  title: string;
  timeHint: string;
  instruction: string;
  visualCue: string;
  image: string;
  imageAlt: string;
}

/**
 * 10 complete chronological steps — every single step features its own unique,
 * photorealistic photograph matching the exact cooking stage and same visual
 * kitchen, pan style, chocolate colour, and coconut-pecan frosting.
 */
export const GERMAN_CAKE_STEPS: RecipeStep[] = [
  {
    stepNumber: 1,
    stage: 'Cake Layers',
    title: 'Prep Cake Pans & Melt Sweet Chocolate',
    timeHint: '10 min',
    instruction:
      'Preheat oven to 175°C (350°F). Grease three 8-inch (20 cm) round dark metal cake pans and line each base with a fitted parchment paper circle. Place 115 g chopped sweet baking chocolate and 120 ml hot water in a heatproof glass bowl; let rest 2 minutes, then stir slowly with a wooden spoon until glossy and smooth. Set aside to cool to lukewarm.',
    visualCue: 'Three empty parchment-lined round pans ready beside smooth melted sweet chocolate.',
    image: GERMAN_CAKE_IMAGES.meltChoc,
    imageAlt: 'Three empty parchment-lined 8-inch round metal cake pans beside a glass bowl of smoothly melting sweet baking chocolate stirred with a wooden spoon',
  },
  {
    stepNumber: 2,
    stage: 'Cake Layers',
    title: 'Sift & Whisk the Dry Ingredients',
    timeHint: '2 min',
    instruction:
      'Set a fine-mesh sieve over a medium mixing bowl and sift together 250 g all-purpose flour, 25 g unsweetened cocoa powder, 5 g (1 tsp) baking soda, and 3 g (½ tsp) fine salt. Whisk gently so cocoa and leaveners distribute evenly with no lumps.',
    visualCue: 'Light, aerated, pale cocoa-tinted dry flour blend.',
    image: GERMAN_CAKE_IMAGES.dryMix,
    imageAlt: 'Fine-mesh sieve dusting sifted flour, cocoa powder, baking soda, and salt into a ceramic bowl with a balloon whisk',
  },
  {
    stepNumber: 3,
    stage: 'Cake Layers',
    title: 'Cream Butter, Sugar, Yolks & Melted Chocolate',
    timeHint: '5 min',
    instruction:
      'Using a hand or stand mixer, beat 227 g softened unsalted butter and 350 g granulated sugar for 3–4 minutes until pale and fluffy. Add 4 egg yolks one at a time, mixing well after each. Blend in 5 ml vanilla extract and the cooled melted sweet chocolate on low speed until silky.',
    visualCue: 'Glossy, velvety whipped chocolate-butter base lifting smoothly off the beaters.',
    image: GERMAN_CAKE_IMAGES.creamWet,
    imageAlt: 'Hand mixer lifting stainless beaters coated in silky whipped chocolate-butter batter above a clear glass mixing bowl',
  },
  {
    stepNumber: 4,
    stage: 'Cake Layers',
    title: 'Alternate Buttermilk & Fold Whipped Egg Whites',
    timeHint: '5 min',
    instruction:
      'Mix on low while alternating the dry flour mixture (3 additions) with 240 ml room-temperature buttermilk (2 additions), starting and ending with flour. In a spotless, grease-free bowl, whip the 4 egg whites to stiff glossy peaks. Gently fold the whites into the chocolate batter in three batches with a silicone spatula to keep maximum airy lift.',
    visualCue: 'Mousse-like airy dark chocolate batter with white meringue streaks folding in cleanly.',
    image: GERMAN_CAKE_IMAGES.foldWhites,
    imageAlt: 'Silicone spatula gently folding fluffy white stiff-peak whipped egg whites into rich airy dark chocolate batter inside a glass bowl',
  },
  {
    stepNumber: 5,
    stage: 'Cake Layers',
    title: 'Divide Batter Evenly Into Three Cake Pans',
    timeHint: '2 min',
    instruction:
      'Divide the finished batter evenly across the three prepared 8-inch pans (roughly 470 g per pan if weighing). Smooth the tops lightly with a spatula and tap each pan gently on the marble counter once or twice to release large air bubbles.',
    visualCue: 'Equal glossy dark chocolate batter depth inside all three lined round pans.',
    image: GERMAN_CAKE_IMAGES.layersPans,
    imageAlt: 'Three 8-inch round parchment-lined metal cake pans filled evenly with glossy dark German Chocolate Cake batter',
  },
  {
    stepNumber: 6,
    stage: 'Cake Layers',
    title: 'Bake the Chocolate Cake Layers',
    timeHint: '28–32 min',
    instruction:
      'Arrange the three pans on the centre rack(s) of the preheated 175°C (350°F) oven and bake for 28 to 32 minutes. Avoid opening the oven door during the first 22 minutes so the whipped egg-white structure sets cleanly without falling.',
    visualCue: 'Three dark chocolate layers rising evenly with softly domed, fragrant crusts.',
    image: GERMAN_CAKE_IMAGES.bakeOven,
    imageAlt: 'Three 8-inch round metal cake pans with evenly rising dark chocolate cake layers baking inside a warmly lit home oven',
  },
  {
    stepNumber: 7,
    stage: 'Cake Layers',
    title: 'Check Doneness & Cool All Three Layers Completely',
    timeHint: '45 min cool',
    instruction:
      'Test the centre of each layer with a clean wooden toothpick—it is done when it emerges clean or carrying 1–2 tiny moist crumbs. Rest in pans for 10 minutes, loosen rims gently with a thin knife, invert onto a wire rack, peel off parchment, and cool all three layers completely to room temperature before frosting.',
    visualCue: 'Three tender, flat, completely cool dark chocolate layers side by side on a wire rack.',
    image: GERMAN_CAKE_IMAGES.bakedLayers,
    imageAlt: 'Three freshly baked tender round dark chocolate sponge cake layers cooling side by side on a black wire rack',
  },
  {
    stepNumber: 8,
    stage: 'Coconut-Pecan Frosting',
    title: 'Toast Pecans, Cook Thick Frosting & Cool',
    timeHint: '15 min + 35 min cool',
    instruction:
      'Toast 110 g chopped pecans in a dry skillet over medium-low heat for 3–4 minutes until fragrant. Off the heat in a heavy saucepan, whisk 354 ml evaporated milk, 200 g sugar, 3 lightly beaten egg yolks, 113 g butter, and 1.5 g (¼ tsp) salt. Cook over medium heat, stirring constantly with a wooden spoon, for 10–12 minutes until golden-amber and thick enough to coat the spoon. Remove from heat, stir in 5 ml vanilla, 130 g sweetened shredded coconut, and toasted pecans, then transfer to a wide bowl and cool 35–45 minutes until thickly spreadable.',
    visualCue: 'Rich golden-amber custard packed with chewy coconut and toasted pecans; cools to scoopable thickness.',
    image: GERMAN_CAKE_IMAGES.frostingCook,
    imageAlt: 'Golden-amber coconut-pecan frosting simmering and thickening inside a steel saucepan lifted on a wooden spoon',
  },
  {
    stepNumber: 9,
    stage: 'Assembly & Serving',
    title: 'Assemble Cooled Layers & Spread Coconut-Pecan Filling',
    timeHint: '8 min',
    instruction:
      'Once both cake layers and coconut-pecan frosting are completely cool, place the first dark chocolate layer on a white pedestal cake stand (tuck parchment strips underneath to keep the stand clean). Spread roughly one-third of frosting smoothly to the rim. Repeat with the second layer and filling, then set the final layer on top and finish with the remaining golden coconut-pecan frosting while keeping the sides traditionally bare.',
    visualCue: 'Even golden toasted coconut-pecan ribbons visibly layered between all three moist dark chocolate tiers.',
    image: GERMAN_CAKE_IMAGES.assembleSlice,
    imageAlt: 'Home baker spreading thick golden toasted coconut-pecan frosting smoothly over the middle layer of a dark chocolate layer cake on a white pedestal stand',
  },
  {
    stepNumber: 10,
    stage: 'Assembly & Serving',
    title: 'Garnish, Chill Briefly, Slice & Serve',
    timeHint: '15 min set',
    instruction:
      'Optionally scatter dark chocolate shavings over the crown. Chill for 15–20 minutes so the filling settles cleanly, pull away the parchment strips, and cut neat slices using a long sharp knife wiped warm between cuts. Let refrigerated slices rest 15 minutes at room temperature before serving.',
    visualCue: 'Crisp, clean slice revealing three moist dark chocolate layers and golden coconut-pecan filling.',
    image: GERMAN_CAKE_IMAGES.sliceServe,
    imageAlt: 'Long stainless knife cleanly slicing a completed three-layer German Chocolate Cake topped with golden coconut-pecan frosting and chocolate curls on a white pedestal stand',
  },
];

export const GERMAN_CAKE_TIPS: string[] = [
  'Use room-temperature butter, eggs, and buttermilk so the batter emulsifies smoothly without curdling.',
  'Whip egg whites in a spotless, grease-free bowl—even a tiny drop of yolk stops them from reaching stiff peaks.',
  'Stir the coconut-pecan frosting continuously over medium heat so the egg yolks thicken smoothly without scrambling.',
  'Toast the pecans lightly before stirring in; gentle toasting unlocks rich nutty depth that balances sweet chocolate.',
  'Cool both the cake layers and the frosting fully before stacking, or the filling will slide toward the edges.',
  'Leave the cake sides naked for authentic traditional presentation—or pipe a thin chocolate buttercream border if desired.',
];

export interface StoragePoint {
  label: string;
  timing: string;
  detail: string;
}

export const GERMAN_CAKE_STORAGE: StoragePoint[] = [
  {
    label: 'Room-Temperature Serving Window',
    timing: 'Assembled: max 2 hrs · Unfrosted plain layers: up to 3 days',
    detail:
      'Because traditional coconut-pecan frosting contains cooked egg yolks and evaporated milk (dairy), keep the frosted cake out at room temperature only while serving (up to 2 hours).',
  },
  {
    label: 'Refrigerator (4°C / 40°F or below)',
    timing: 'Assembled cake: 4–5 days',
    detail:
      'Cover tightly inside an airtight cake dome or lightly tented wrap. Let slices sit 15–20 minutes at room temperature before eating so the butter-based cake softens back to tender perfection.',
  },
  {
    label: 'Freezer (-18°C / 0°F)',
    timing: 'Unfrosted layers: up to 3 months · Assembled slices: up to 1 month',
    detail:
      'Plain chocolate layers freeze exceptionally well. If freezing assembled slices, flash-freeze uncovered on a tray for 1 hour first so the frosting sets before wrapping.',
  },
  {
    label: 'Proper Airtight Wrapping',
    timing: 'Double-layer wrap',
    detail:
      'Wrap cooled cake layers snugly in plastic wrap followed by aluminium foil, then slide into a labelled freezer bag with air pressed out.',
  },
  {
    label: 'Safe Thawing',
    timing: 'Overnight in refrigerator',
    detail:
      'Thaw wrapped cake overnight inside the fridge to keep condensation off the sponge and safely chill the egg-dairy frosting before bringing slices to serving temperature.',
  },
];

export const GERMAN_CAKE_STORAGE_NOTE =
  'Food-safety note: Always distinguish plain unfrosted chocolate cake (shelf-stable for up to 3 days wrapped airtight) from a cake frosted with egg-yolk and evaporated-milk coconut-pecan filling (perishable—refrigerate promptly after 2 hours out). Discard immediately if you notice sour odour, mould, weeping, or slimy texture.';

export const GERMAN_CAKE_FROSTING_GUIDE = {
  mainTitle: 'Traditional Coconut-Pecan Frosting & Decoration',
  summary:
    'The signature of German Chocolate Cake is its rich, golden, caramel-like cooked coconut-pecan topping—traditionally spread generously between layers and across the crown while leaving the dark chocolate sides bare.',
  consistencyGuide: [
    'Cook constantly over medium heat for 10–12 minutes until the mixture thickens enough to coat a wooden spoon and gently hold a trailing path.',
    'If undercooked, it stays runny and slides off the cake; if overcooked on high heat, egg yolks can scramble.',
    'Cool in a wide bowl for 35–45 minutes, stirring occasionally, until thick and glossy yet softly spreadable.',
  ],
  decorationSteps: [
    'Spread roughly ⅓ of cooled frosting on each of the two lower cake layers, reaching right to the rim so golden edges peek out.',
    'Mound the final third neatly on top and swirl gently toward the border with the back of a spoon or offset spatula.',
    'Optionally finish the crown with dark chocolate curls or a neat ring of whole toasted pecan halves.',
  ],
  optionalAlternative: {
    title: 'Optional Alternative (Not Traditional): Chocolate Buttercream or Ganache',
    description:
      'Classic German Chocolate Cake leaves the sides unfrosted, showing off the rich dark layers. If you prefer a fully covered bakery look for celebrations, you may wrap the outer sides with a thin coat of lightly sweetened chocolate buttercream or pour a subtle dark chocolate ganache collar around the top rim—clearly as a modern variation rather than the original recipe finish.',
  },
};

export interface RecipeFaqEntry {
  question: string;
  answer: string;
}

/**
 * Exactly 5 practical, accurate FAQs covering origin, frosting, substitutions,
 * baking, and food-safe storage.
 */
export const GERMAN_CAKE_FAQS: RecipeFaqEntry[] = [
  {
    question: 'Is German Chocolate Cake actually from Germany?',
    answer:
      'No. German Chocolate Cake is an American cake named after Samuel German, an English-American baker who developed a sweet dark baking chocolate bar in 1852. It rose to popularity in the United States in 1957 when a Dallas newspaper published a recipe featuring that chocolate.',
  },
  {
    question: 'How do I keep the coconut-pecan frosting from turning runny or curdling?',
    answer:
      'Cook the evaporated milk, sugar, butter, and egg yolks over steady medium heat while stirring continuously—especially along the pot bottom—for 10 to 12 minutes until thickened. Avoid boiling fiercely, fold in coconut and pecans off the heat, and cool completely before spreading.',
  },
  {
    question: 'Can I make substitutions for buttermilk, sweet chocolate, or pecans?',
    answer:
      'Yes. Make a quick buttermilk swap by stirring 1 tbsp lemon juice or white vinegar into 240 ml milk and resting 5 minutes. Replace sweet baking chocolate with half semisweet chocolate and 1 extra tbsp sugar, and swap pecans for toasted walnuts if preferred.',
  },
  {
    question: 'Can I bake this cake in two 9-inch pans instead of three 8-inch pans?',
    answer:
      'Yes. Divide the batter evenly between two parchment-lined 9-inch round pans and bake slightly longer—usually 32 to 37 minutes—checking doneness with a clean wooden toothpick at the centre. Slice the frosting portion in half between the middle and top.',
  },
  {
    question: 'Does German Chocolate Cake need to be refrigerated?',
    answer:
      'Yes once frosted. Because traditional coconut-pecan frosting contains cooked egg yolks and evaporated milk, it should not sit out at room temperature longer than 2 hours. Refrigerate covered for 4–5 days and let slices soften for 15–20 minutes before serving.',
  },
];

/**
 * Valid existing CRAVE & COOK recipe slugs + our published Eggless Chocolate Cake!
 */
export const GERMAN_RELATED_RECIPES: Array<{
  title: string;
  to: string;
  image: string;
  imageAlt: string;
  summary: string;
  prepMinutes: number;
  cookMinutes: number;
  badge: string;
}> = [
  {
    title: 'Easy Homemade Eggless Chocolate Cake',
    to: '/recipes/category/cakes-baking/chocolate-cakes/easy-homemade-eggless-chocolate-cake',
    image: '/src/assets/images/eggless_choc_cake_hero_1798009512834.jpg',
    imageAlt: 'Easy Homemade Eggless Chocolate Cake frosted richly and sliced on a cake stand',
    summary:
      'Soft, moist two-bowl eggless chocolate sponge with step-by-step photos, serving scaler, and frosting guides.',
    prepMinutes: 15,
    cookMinutes: 35,
    badge: 'Chocolate Cakes',
  },
];

export const GERMAN_RELATED_RECIPE_SLUGS: string[] = [
  'rich-dark-chocolate-fudge-cake',
  'classic-black-forest-cake',
  'velvety-red-velvet-cake',
  'classic-vanilla-celebration-cake',
  'chewy-walnut-chocolate-brownies',
];

export interface NutritionMetrics {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  sugarG: number;
  fibreG: number;
  sodiumMg: number;
}

export interface CalculatedBatchNutrition {
  servings: number;
  perServing: NutritionMetrics;
  batchTotal: NutritionMetrics;
}

/**
 * Calculates USDA-baseline ingredient-derived nutrition estimates for the base
 * 3-layer German Chocolate Cake WITH traditional coconut-pecan frosting & filling.
 * Scalable across 1–20 servings (default 12).
 */
export function calculateGermanCakeNutrition(servings: number): CalculatedBatchNutrition {
  const safeServings = Math.max(
    GERMAN_CAKE_META.minServings,
    Math.min(
      GERMAN_CAKE_META.maxServings,
      Math.round(servings) || GERMAN_CAKE_META.baseServings,
    ),
  );
  const scale = safeServings / GERMAN_CAKE_META.baseServings;

  const baseTotals = GERMAN_CAKE_INGREDIENTS.filter((i) => i.includeInBaseNutrition).reduce<NutritionMetrics>(
    (acc, ing) => {
      const factor = ing.metricGrams / 100;
      acc.calories += ing.nutritionPer100g.calories * factor;
      acc.proteinG += ing.nutritionPer100g.proteinG * factor;
      acc.carbsG += ing.nutritionPer100g.carbsG * factor;
      acc.fatG += ing.nutritionPer100g.fatG * factor;
      acc.saturatedFatG += ing.nutritionPer100g.saturatedFatG * factor;
      acc.sugarG += ing.nutritionPer100g.sugarG * factor;
      acc.fibreG += ing.nutritionPer100g.fibreG * factor;
      acc.sodiumMg += ing.nutritionPer100g.sodiumMg * factor;
      return acc;
    },
    {
      calories: 0,
      proteinG: 0,
      carbsG: 0,
      fatG: 0,
      saturatedFatG: 0,
      sugarG: 0,
      fibreG: 0,
      sodiumMg: 0,
    },
  );

  const perServing: NutritionMetrics = {
    calories: Math.round(baseTotals.calories / GERMAN_CAKE_META.baseServings),
    proteinG: Number((baseTotals.proteinG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    carbsG: Number((baseTotals.carbsG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    fatG: Number((baseTotals.fatG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    sugarG: Number((baseTotals.sugarG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    fibreG: Number((baseTotals.fibreG / GERMAN_CAKE_META.baseServings).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg / GERMAN_CAKE_META.baseServings),
  };

  const batchTotal: NutritionMetrics = {
    calories: Math.round(baseTotals.calories * scale),
    proteinG: Number((baseTotals.proteinG * scale).toFixed(1)),
    carbsG: Number((baseTotals.carbsG * scale).toFixed(1)),
    fatG: Number((baseTotals.fatG * scale).toFixed(1)),
    saturatedFatG: Number((baseTotals.saturatedFatG * scale).toFixed(1)),
    sugarG: Number((baseTotals.sugarG * scale).toFixed(1)),
    fibreG: Number((baseTotals.fibreG * scale).toFixed(1)),
    sodiumMg: Math.round(baseTotals.sodiumMg * scale),
  };

  return {
    servings: safeServings,
    perServing,
    batchTotal,
  };
}

export function formatGermanScaledQuantity(value: number): string {
  if (!Number.isFinite(value) || value <= 0) return '0';
  if (value < 10) {
    return Number(value.toFixed(2)).toString();
  }
  if (value < 100) {
    return Number(value.toFixed(1)).toString();
  }
  return String(Math.round(value * 10) / 10).replace(/\.0$/, '');
}

export function formatGermanCupFraction(cups: number): string {
  if (!Number.isFinite(cups) || cups <= 0) return '0 cups';
  const whole = Math.floor(cups);
  const remainder = cups - whole;
  const fractions: {val: number; label: string}[] = [
    {val: 0, label: ''},
    {val: 0.125, label: '⅛'},
    {val: 0.25, label: '¼'},
    {val: 0.333, label: '⅓'},
    {val: 0.5, label: '½'},
    {val: 0.667, label: '⅔'},
    {val: 0.75, label: '¾'},
    {val: 1, label: ''},
  ];
  let best = fractions[0];
  let minDiff = Infinity;
  for (const f of fractions) {
    const diff = Math.abs(remainder - f.val);
    if (diff < minDiff) {
      minDiff = diff;
      best = f;
    }
  }
  const adjWhole = best.val === 1 ? whole + 1 : whole;
  if (adjWhole === 0 && !best.label) {
    return `${(cups * 16).toFixed(1).replace(/\.0$/, '')} tbsp`;
  }
  const parts = [adjWhole > 0 ? String(adjWhole) : '', best.label].filter(Boolean).join(' ');
  const isSingular = adjWhole === 1 && !best.label;
  return `${parts} ${isSingular ? 'cup' : 'cups'}`;
}

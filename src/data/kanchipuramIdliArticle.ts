import {BAKERY_AND_DRINK_RECIPES} from './bakeryDrinkRecipes';
import {OFFICIAL_AUTHOR} from './author';
import {CLOUD_SOFT_IDLI_IMAGES, CLOUD_SOFT_IDLI_META, CLOUD_SOFT_IDLI_PATH} from './cloudSoftIdliArticle';
import {BATATA_POHA_IMAGES, BATATA_POHA_META, BATATA_POHA_PATH} from './batataPohaArticle';
import {KANDA_POHA_IMAGES, KANDA_POHA_META, KANDA_POHA_PATH} from './kandaPohaArticle';
import {PUNJABI_RAJMA_IMAGES, PUNJABI_RAJMA_META, PUNJABI_RAJMA_PATH} from './punjabiRajmaMasalaArticle';
import type {Recipe} from './recipes';

export type KanchipuramIdliLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const KANCHIPURAM_IDLI_SLUG = 'best-kanchipuram-idli-recipe';
export const KANCHIPURAM_IDLI_PATH =
  '/recipes/category/breakfast/south-indian-breakfast-recipes/best-kanchipuram-idli-recipe';

export const KANCHIPURAM_IDLI_IMAGES = {
  hero: '/src/assets/images/kanchipuram_idli_hero_landscape_1798826965459.jpg',
  stepSoak: '/src/assets/images/kanchipuram_idli_soak_grains_1798826965635.jpg',
  stepCoarseFerment: '/src/assets/images/kanchipuram_idli_coarse_ferment_1798826968917.jpg',
  stepTempering: '/src/assets/images/kanchipuram_idli_ghee_tempering_1798826968472.jpg',
  stepMoulds: '/src/assets/images/kanchipuram_idli_spiced_moulds_1798826968304.jpg',
  stepSteamed: '/src/assets/images/kanchipuram_idli_steamed_plated_1798826968838.jpg',
} as const;

export const KANCHIPURAM_IDLI_META = {
  slug: KANCHIPURAM_IDLI_SLUG,
  path: KANCHIPURAM_IDLI_PATH,
  title: 'Best Kanchipuram Idli Recipe – Authentic Temple Style',
  titleHi: 'बेस्ट कांचीपुरम इडली रेसिपी – पारंपरिक टेम्पल स्टाइल मसालेदार इडली',
  seoTitle: 'Best Kanchipuram Idli Recipe – Authentic Temple Style | CRAVE & COOK',
  metaDescription:
    'Make authentic temple-style Kanchipuram Idli at home with a slightly coarse fermented rice and urad dal batter enriched with ghee, crushed black pepper, cumin, dry ginger, and curry leaves.',
  shortSummary:
    'An authentic temple-style Kanchipuram Idli recipe made with a slightly coarse fermented blend of idli rice, raw rice, and urad dal, folded after fermentation with warm ghee tempering, coarsely crushed black pepper, cumin, dry ginger, and curry leaves, then steamed soft on medium heat.',
  shortSummaryHi:
    'पारंपरिक टेम्पल-स्टाइल कांचीपुरम इडली रेसिपी—इडली चावल, कच्चे चावल और उड़द दाल के हल्के दरदरे खमीर वाले घोल में खमीर उठने के बाद देसी घी का तड़का, दरदरी कुटी काली मिर्च, जीरा, सोंठ (सूखा अदरक) और करी पत्ता मिलाकर मध्यम आंच पर भाप में पकाई गई मुलायम व सुगंधित इडली।',
  primaryKeyword: 'Kanchipuram Idli Recipe',
  secondaryKeywords: [
    'Kanchipuram Idli',
    'Authentic Kanchipuram Idli',
    'Temple Style Idli',
    'South Indian Idli Recipe',
    'Traditional Kanchipuram Idli',
    'Spiced Idli Recipe',
    'Kanchipuram Style Idli',
    'South Indian Breakfast Recipe',
    'Homemade Kanchipuram Idli',
  ],
  longTailKeywords: [
    'How to make Kanchipuram Idli at home',
    'Authentic temple style Kanchipuram Idli recipe',
    'Traditional Kanchipuram Idli with pepper and cumin',
    'How to make soft Kanchipuram Idli',
    'Kanchipuram Idli batter fermentation',
    'Kanchipuram Idli with ghee and dry ginger',
    'How to steam Kanchipuram Idli',
    'Difference between Kanchipuram Idli and regular idli',
    'South Indian temple style breakfast recipe',
  ],
  categoryName: 'Breakfast Recipes',
  categoryNameHi: 'ब्रेकफास्ट रेसिपीज़',
  categorySlug: 'breakfast',
  subcategoryName: 'South Indian Breakfast Recipes',
  subcategoryNameHi: 'साउथ इंडियन ब्रेकफास्ट रेसिपीज़',
  subcategorySlug: 'south-indian-breakfast-recipes',
  cuisine: 'Indian · South Indian (Tamil Nadu)',
  cuisineHi: 'भारतीय · साउथ इंडियन (तमिलनाडु)',
  difficulty: 'Medium',
  difficultyHi: 'मध्यम',
  dietLabel: 'Vegetarian · Naturally Gluten-Free (check hing label) · Vegan-Adaptable',
  dietLabelHi: 'शाकाहारी · प्राकृतिक रूप से ग्लूटेन-फ्री (हींग लेबल जांचें) · वीगन विकल्प',
  cookingMethod: 'Stovetop Steamer / Idli Cooker',
  cookingMethodHi: 'गैस स्टोव स्टीमर / इडली कुकर',
  /**
   * Verified honest master timing (consistent across visible card, steps, tips, FAQs, EN/HI & JSON-LD):
   * - Active Prep: 30 mins (5 mins measuring & rinsing + 15 mins coarse grinding + 10 mins crushing spices, ghee tempering & filling moulds)
   * - Soaking: 4 hrs (idli rice, raw rice, and urad dal with fenugreek soaked separately)
   * - Fermentation: 8–10 hrs (9 hrs midpoint used in elapsed total; depends on room temperature)
   * - Spiced Batter Rest: 10 mins (supplied exact resting time before pouring into moulds)
   * - Steaming / Cook Time: 15–18 mins on medium heat for regular idli moulds (18 mins upper bound for schema cookTime; deep steel tumblers require longer steaming until a skewer tests clean)
   * - Cooling Before Unmoulding: 5 mins (supplied exact cooling time)
   * - Total Elapsed Time: 14 hrs 3 mins (30m + 4h + 9h + 10m + 18m + 5m = 843 mins = PT14H3M)
   */
  prepMinutes: 30,
  soakHours: 4,
  fermentHoursRange: '8–10 hrs',
  fermentHoursRangeHi: '8–10 घंटे',
  fermentMidpointMinutes: 540,
  spicedRestMinutes: 10,
  cookMinutesMin: 15,
  cookMinutes: 18,
  coolMinutes: 5,
  totalElapsedMinutes: 843,
  totalElapsedIso: 'PT14H3M',
  baseServings: 4,
  idlisPerServing: 3,
  minServings: 1,
  maxServings: 20,
  authorName: OFFICIAL_AUTHOR.name,
  authorRole: OFFICIAL_AUTHOR.roleCard,
  authorRoleHi: OFFICIAL_AUTHOR.roleHi,
  publishedDate: '2027-01-01',
  lastUpdated: '2027-01-01',
  tags: [
    'Kanchipuram Idli',
    'Temple Style Idli',
    'South Indian Breakfast',
    'Spiced Idli',
    'Stovetop Steamed',
    'Bilingual',
  ],
  heroAlt:
    'Wide 16:9 landscape view of authentic temple-style golden-tinted Kanchipuram Idlis served on a fresh green banana leaf over a dark matte stoneware plate, displaying a slightly coarse spiced crumb flecked with crushed black pepper, cumin seeds, roasted cashews, and curry leaves alongside brass bowls of coconut chutney and sambar.',
  heroAltHi:
    'हरे केले के पत्ते और गहरे सेरामिक प्लेट पर परोसी गई पारंपरिक टेम्पल-स्टाइल सुनहरी कांचीपुरम इडली—दरदरी कुटी काली मिर्च, जीरा, भुने काजू, करी पत्ते और पास में नारियल चटनी व सांबर के साथ।',
} as const;

/**
 * Exact Owner-Supplied "About This Recipe" text preserved verbatim in English,
 * accompanied by a faithful, natural Hindi translation.
 */
export const KANCHIPURAM_IDLI_ABOUT = {
  sectionTitle: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'I had no idea what Kanchipuram Idli was until my hostel days, when a South Indian friend brought a batch back from home. One bite completely won me over—unlike plain white idlis, this spiced South Indian breakfast was rich with ghee, warmly flavoured with crushed black pepper, cumin, and dry ginger, and had the most comforting coarse texture.',
      hi: 'मेरे हॉस्टल के दिनों तक मुझे पता भी नहीं था कि कांचीपुरम इडली क्या होती है, जब तक मेरी एक साउथ इंडियन दोस्त इसे घर से बनाकर नहीं लाई। पहले ही निवाले ने मेरा दिल जीत लिया—सादी सफेद इडली के उलट, यह मसालेदार साउथ इंडियन नाश्ता देसी घी की खुशबू से भरपूर था, इसमें दरदरी कुटी काली मिर्च, जीरा और सोंठ का हल्का तीखा-गर्म स्वाद था और इसका दरदरा टेक्सचर बेहद सुकून देने वाला था।',
    },
    {
      en: 'I immediately asked her for this authentic Kanchipuram Idli recipe. After quite a few trial-and-error batches—getting the batter consistency, fermentation, and spice balance just right—I finally nailed it. Traditionally offered as a temple-style idli at Tamil Nadu’s Varadaraja Perumal Temple, this easy homemade Kanchipuram Idli is soft on the inside, deeply aromatic, and delicious on its own with a drizzle of melted ghee or coconut chutney.',
      hi: 'मैंने तुरंत उनसे यह पारंपरिक कांचीपुरम इडली रेसिपी पूछी। घोल की सही गाढ़ापन, खमीर और मसालों का संतुलन बैठाने में कई बार किचन में कोशिश करने के बाद आखिरकार यह एकदम सही बनी। तमिलनाडु के वरदराज पेरुमल मंदिर में पारंपरिक टेम्पल-स्टाइल प्रसाद के रूप में प्रसिद्ध इस प्रेरणा पर आधारित यह आसान होममेड कांचीपुरम इडली अंदर से मुलायम, बेहद सुगंधित और पिघले हुए घी या ताज़ी नारियल चटनी के साथ अपने आप में बेहद स्वादिष्ट लगती है।',
    },
  ] as readonly BilingualText[],
} as const;

export interface KanchipuramIdliQuickJumpItem {
  label: BilingualText;
  href: string;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const KANCHIPURAM_IDLI_QUICK_JUMP: KanchipuramIdliQuickJumpItem[] = [
  {
    label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'},
    href: '#serving-calculator',
    iconKey: 'calculator',
  },
  {
    label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'},
    href: '#grams-to-cups',
    iconKey: 'scale',
  },
  {
    label: {en: 'Ingredients', hi: 'सामग्री'},
    href: '#ingredients',
    iconKey: 'list',
  },
  {
    label: {en: 'Recipe', hi: 'रेसिपी विधि'},
    href: '#instructions',
    iconKey: 'recipe',
  },
  {
    label: {en: 'Nutrition & Calorie Calculator', hi: 'न्यूट्रिशन और कैलोरी कैलकुलेटर'},
    href: '#nutrition-calculator',
    iconKey: 'nutrition',
  },
];

export type KanchipuramIngredientGroupId = 'batter' | 'spices-tempering';

export interface KanchipuramIdliIngredient {
  id: string;
  groupId: KanchipuramIngredientGroupId;
  name: BilingualText;
  baseGrams: number;
  baseCount?: number;
  countUnit?: BilingualText;
  countUnitSingular?: BilingualText;
  gramsPerCup?: number;
  isLiquidMl?: boolean;
  customMeasure?: {
    unit: 'tsp' | 'tbsp';
    baseAmount: number;
    labelHi: string;
  };
  note?: BilingualText;
  optional?: boolean;
  schemaLine: string;
}

export const KANCHIPURAM_IDLI_INGREDIENT_GROUPS: {
  id: KanchipuramIngredientGroupId;
  label: BilingualText;
}[] = [
  {
    id: 'batter',
    label: {
      en: 'Coarse Fermented Batter (4:1 Rice-to-Dal Blend)',
      hi: 'दरदरा खमीर वाला घोल (चावल और उड़द दाल)',
    },
  },
  {
    id: 'spices-tempering',
    label: {
      en: 'Crushed Spices, Ghee & Tempering (Added After Fermentation)',
      hi: 'कुटे मसाले, घी और तड़का (खमीर उठने के बाद)',
    },
  },
];

/**
 * Verified Kanchipuram Idli formulation (Base = 4 servings / 12 hearty spiced idlis):
 * Equal parboiled idli rice (200 g) + raw rice (200 g) to 100 g whole white urad dal + fenugreek.
 * Ghee, crushed pepper & cumin, dry ginger, turmeric, and tempering are folded in AFTER fermentation.
 */
export const KANCHIPURAM_IDLI_INGREDIENTS: KanchipuramIdliIngredient[] = [
  {
    id: 'idli-parboiled-rice',
    groupId: 'batter',
    name: {
      en: 'Idli parboiled rice (puzhungal arisi)',
      hi: 'इडली पारबॉइल्ड चावल (उबला इडली चावल)',
    },
    baseGrams: 200,
    gramsPerCup: 200,
    note: {
      en: 'Adds body and lasting softness to the coarse Kanchipuram crumb.',
      hi: 'दरदरी कांचीपुरम इडली को अंदर से मुलायम और स्पंजी बनाए रखता है।',
    },
    schemaLine: '200 g (1 US cup) idli parboiled rice (puzhungal arisi)',
  },
  {
    id: 'raw-rice',
    groupId: 'batter',
    name: {
      en: 'Raw rice (pacharisi or Sona Masoori)',
      hi: 'कच्चा चावल (सोना मसूरी या सामान्य कच्चा चावल)',
    },
    baseGrams: 200,
    gramsPerCup: 200,
    note: {
      en: 'Paired 1:1 with parboiled rice for the signature slightly grainy temple-style bite.',
      hi: 'पारबॉइल्ड चावल के साथ बराबर मात्रा में मिलाकर पारंपरिक हल्का दानेदार टेक्सचर देता है।',
    },
    schemaLine: '200 g (1 US cup) raw rice (pacharisi or Sona Masoori)',
  },
  {
    id: 'urad-dal',
    groupId: 'batter',
    name: {
      en: 'Whole white urad dal (skinned black gram)',
      hi: 'साबुत सफेद उड़द दाल (बिना छिलके की)',
    },
    baseGrams: 100,
    gramsPerCup: 200,
    note: {
      en: 'Ground until light and airy so it lifts the heavier spiced batter naturally.',
      hi: 'हल्का और फ्लफी पीसें ताकि मसालेदार भारी घोल में अच्छी हवा और नरमी आए।',
    },
    schemaLine: '100 g (1/2 US cup) whole white urad dal',
  },
  {
    id: 'fenugreek-seeds',
    groupId: 'batter',
    name: {en: 'Fenugreek seeds (methi dana)', hi: 'मेथी दाना'},
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Soaked with the urad dal to encourage natural fermentation and gentle aroma.',
      hi: 'प्राकृतिक खमीर और कोमलता के लिए उड़द दाल के साथ भिगोएं।',
    },
    schemaLine: '1 tsp (5 g) fenugreek seeds (methi)',
  },
  {
    id: 'grinding-water',
    groupId: 'batter',
    name: {en: 'Cool water (for grinding, added gradually)', hi: 'ठंडा पानी (पीसने के लिए, थोड़ा-थोड़ा)'},
    baseGrams: 360,
    gramsPerCup: 240,
    isLiquidMl: true,
    note: {
      en: 'Add slowly so the fermented batter stays thick enough to hold suspended spices.',
      hi: 'धीरे-धीरे डालें ताकि घोल गाढ़ा रहे और मसाले नीचे न बैठें।',
    },
    schemaLine: '360 ml (1.5 US cups) cool water for grinding, added gradually',
  },
  {
    id: 'salt',
    groupId: 'batter',
    name: {en: 'Non-iodised rock salt (or sea salt)', hi: 'सेंधा या बिना आयोडीन नमक'},
    baseGrams: 9,
    customMeasure: {unit: 'tsp', baseAmount: 1.5, labelHi: 'छोटे चम्मच'},
    note: {
      en: 'Mixed into the ground batter before fermentation; adjust to taste.',
      hi: 'खमीर उठाने से पहले पिसे हुए घोल में मिलाएं; स्वादानुसार कम-ज़्यादा करें।',
    },
    schemaLine: '1.5 tsp (9 g) non-iodised salt',
  },
  {
    id: 'ghee',
    groupId: 'spices-tempering',
    name: {
      en: 'Melted ghee (plus extra for greasing moulds)',
      hi: 'पिघला हुआ देसी घी (तड़के और सांचों के लिए)',
    },
    baseGrams: 46,
    isLiquidMl: false,
    customMeasure: {unit: 'tbsp', baseAmount: 3.25, labelHi: 'बड़े चम्मच'},
    note: {
      en: '3 tbsp for tempering and folding in after fermentation + ~1 tsp to grease moulds. Swap with neutral plant oil for vegan.',
      hi: '3 बड़े चम्मच खमीर के बाद तड़के के लिए + 1 छोटा चम्मच सांचे ग्रीस करने के लिए। वीगन के लिए वनस्पति तेल लें।',
    },
    schemaLine: '3 tbsp melted ghee for tempering plus 1 tsp for greasing moulds (46 g total)',
  },
  {
    id: 'black-pepper',
    groupId: 'spices-tempering',
    name: {en: 'Whole black peppercorns (coarsely crushed)', hi: 'साबुत काली मिर्च (दरदरी कुटी हुई)'},
    baseGrams: 4.5,
    customMeasure: {unit: 'tsp', baseAmount: 1.5, labelHi: 'छोटे चम्मच'},
    note: {
      en: 'Lightly crack in a mortar and pestle—do not grind into a fine powder.',
      hi: 'ओखली में हल्का दरदरा कूटें—बारीक पाउडर न बनाएं।',
    },
    schemaLine: '1.5 tsp (4.5 g) whole black peppercorns, coarsely crushed',
  },
  {
    id: 'cumin-seeds',
    groupId: 'spices-tempering',
    name: {en: 'Cumin seeds / jeera (coarsely crushed)', hi: 'साबुत जीरा (दरदरा कुटा हुआ)'},
    baseGrams: 3.5,
    customMeasure: {unit: 'tsp', baseAmount: 1.5, labelHi: 'छोटे चम्मच'},
    note: {
      en: 'Coarsely crushed alongside the peppercorns to release warm aroma evenly.',
      hi: 'काली मिर्च के साथ हल्का दरदरा कूटें ताकि खुशबू बराबर फैले।',
    },
    schemaLine: '1.5 tsp (3.5 g) cumin seeds, coarsely crushed',
  },
  {
    id: 'dry-ginger',
    groupId: 'spices-tempering',
    name: {en: 'Dry ginger powder (sukku / sonth)', hi: 'सोंठ पाउडर (सूखा अदरक पाउडर)'},
    baseGrams: 2.5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Gives Kanchipuram Idli its unmistakable warm, comforting temple-style finish.',
      hi: 'कांचीपुरम इडली को इसकी खास गर्माहट और पारंपरिक खुशबू देता है।',
    },
    schemaLine: '1 tsp (2.5 g) dry ginger powder (sukku)',
  },
  {
    id: 'turmeric',
    groupId: 'spices-tempering',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseGrams: 0.7,
    customMeasure: {unit: 'tsp', baseAmount: 0.25, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Lends a gentle, natural golden-ivory tint to the steamed idlis.',
      hi: 'इडली को हल्का सुनहरा प्राकृतिक रंग देता है।',
    },
    schemaLine: '1/4 tsp (0.7 g) turmeric powder',
  },
  {
    id: 'mustard-seeds',
    groupId: 'spices-tempering',
    name: {en: 'Black mustard seeds (rai)', hi: 'राई (सरसों के दाने)'},
    baseGrams: 2,
    customMeasure: {unit: 'tsp', baseAmount: 0.5, labelHi: 'छोटा चम्मच'},
    schemaLine: '1/2 tsp (2 g) black mustard seeds',
  },
  {
    id: 'chana-dal',
    groupId: 'spices-tempering',
    name: {en: 'Chana dal (split Bengal gram)', hi: 'चना दाल'},
    baseGrams: 5,
    customMeasure: {unit: 'tsp', baseAmount: 1, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Toasted in ghee until golden for delicate nutty crunch.',
      hi: 'घी में सुनहरा भूनने पर हल्का क्रंच और सोंधापन देती है।',
    },
    schemaLine: '1 tsp (5 g) chana dal',
  },
  {
    id: 'asafoetida',
    groupId: 'spices-tempering',
    name: {en: 'Asafoetida (hing)', hi: 'हींग'},
    baseGrams: 0.5,
    customMeasure: {unit: 'tsp', baseAmount: 0.25, labelHi: 'छोटा चम्मच'},
    note: {
      en: 'Optional; use pure/certified gluten-free hing or omit if cooking strictly gluten-free.',
      hi: 'वैकल्पिक; सख्त ग्लूटेन-फ्री डाइट के लिए शुद्ध ग्लूटेन-फ्री हींग लें या छोड़ दें।',
    },
    optional: true,
    schemaLine: '1/4 tsp (0.5 g) asafoetida (hing, omit or use certified gluten-free if needed)',
  },
  {
    id: 'curry-leaves',
    groupId: 'spices-tempering',
    name: {en: 'Fresh curry leaves (roughly torn)', hi: 'ताज़ा करी पत्ता (हल्का तोड़ा हुआ)'},
    baseGrams: 3,
    baseCount: 15,
    countUnit: {en: 'fresh leaves', hi: 'ताज़े पत्ते'},
    countUnitSingular: {en: 'fresh leaf', hi: 'ताज़ा पत्ता'},
    schemaLine: '15 fresh curry leaves, roughly torn',
  },
  {
    id: 'cashews',
    groupId: 'spices-tempering',
    name: {en: 'Broken raw cashew nuts', hi: 'टूटे हुए कच्चे काजू'},
    baseGrams: 20,
    gramsPerCup: 130,
    customMeasure: {unit: 'tbsp', baseAmount: 2, labelHi: 'बड़े चम्मच'},
    note: {
      en: 'Optional—toasted golden in the ghee tempering for rich nutty bites.',
      hi: 'वैकल्पिक—घी के तड़के में सुनहरा भूनने पर बेहतरीन स्वाद देते हैं।',
    },
    optional: true,
    schemaLine: '2 tbsp (20 g) broken cashew nuts (optional)',
  },
];

function formatFraction(value: number): string {
  if (value <= 0) return '0';
  const rounded = Math.round(value * 100) / 100;
  const whole = Math.floor(rounded);
  const frac = rounded - whole;
  const commonFractions: [number, string][] = [
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
  ];
  for (const [f, sym] of commonFractions) {
    if (Math.abs(frac - f) < 0.055) {
      return whole > 0 ? `${whole} ${sym}` : sym;
    }
  }
  if (Math.abs(frac) < 0.04) return String(whole);
  if (Math.abs(frac - 1) < 0.04) return String(whole + 1);
  return rounded.toFixed(1).replace(/\.0$/, '');
}

export function formatScaledKanchipuramQuantity(
  ing: KanchipuramIdliIngredient,
  servings: number,
  lang: KanchipuramIdliLang,
): string {
  const factor = servings / KANCHIPURAM_IDLI_META.baseServings;
  const scaledGrams = ing.baseGrams * factor;
  const roundedMass =
    scaledGrams < 10
      ? Math.round(scaledGrams * 10) / 10
      : Math.round(scaledGrams);
  const massUnit = ing.isLiquidMl ? 'ml' : 'g';

  if (ing.baseCount !== undefined && ing.countUnit) {
    const scaledCount = ing.baseCount * factor;
    const countStr = formatFraction(scaledCount);
    const unitLabel =
      scaledCount <= 1.05 && ing.countUnitSingular
        ? ing.countUnitSingular[lang]
        : ing.countUnit[lang];
    return `${countStr} ${unitLabel}`;
  }

  if (ing.customMeasure) {
    const scaledMeasure = ing.customMeasure.baseAmount * factor;
    const measureStr = formatFraction(scaledMeasure);
    const unitStr = lang === 'hi' ? ing.customMeasure.labelHi : ing.customMeasure.unit;
    return `${measureStr} ${unitStr} (${roundedMass} ${massUnit})`;
  }

  if (ing.gramsPerCup) {
    const cups = scaledGrams / ing.gramsPerCup;
    const cupStr = formatFraction(cups);
    const cupWord = lang === 'hi' ? 'कप' : cups <= 1.05 ? 'cup' : 'cups';
    return `${roundedMass} ${massUnit} (${cupStr} ${cupWord})`;
  }

  return `${roundedMass} ${massUnit}`;
}

export interface KanchipuramConverterIngredient {
  id: string;
  label: BilingualText;
  gramsPerCup: number;
  note: BilingualText;
}

/**
 * Ingredient-specific densities (g per US cup = 240 ml) — never a universal ratio.
 */
export const KANCHIPURAM_CONVERTER_INGREDIENTS: KanchipuramConverterIngredient[] = [
  {
    id: 'idli-parboiled-rice',
    label: {en: 'Idli Parboiled Rice (Dry)', hi: 'सूखा इडली पारबॉइल्ड चावल'},
    gramsPerCup: 200,
    note: {
      en: '1 US cup dry idli parboiled rice weighs ~200 g.',
      hi: '1 स्टैंडर्ड कप सूखे इडली पारबॉइल्ड चावल का वजन लगभग 200 ग्राम होता है।',
    },
  },
  {
    id: 'raw-rice',
    label: {en: 'Raw Rice / Sona Masoori (Dry)', hi: 'कच्चा चावल / सोना मसूरी'},
    gramsPerCup: 200,
    note: {
      en: '1 US cup dry raw rice (pacharisi / Sona Masoori) weighs ~200 g.',
      hi: '1 कप कच्चे चावल का वजन लगभग 200 ग्राम होता है।',
    },
  },
  {
    id: 'urad-dal',
    label: {en: 'Whole White Urad Dal (Dry)', hi: 'साबुत सफेद उड़द दाल (सूखी)'},
    gramsPerCup: 200,
    note: {
      en: '1 US cup dry whole skinned urad dal weighs ~200 g (½ cup ≈ 100 g).',
      hi: '1 कप सूखी साबुत सफेद उड़द दाल लगभग 200 ग्राम (½ कप ≈ 100 ग्राम) होती है।',
    },
  },
  {
    id: 'melted-ghee',
    label: {en: 'Melted Ghee', hi: 'पिघला हुआ देसी घी'},
    gramsPerCup: 205,
    note: {
      en: 'Melted ghee is lighter than water—1 US cup weighs ~205 g (1 tbsp ≈ 13–14 g).',
      hi: 'पिघला घी पानी से हल्का होता है—1 कप ≈ 205 ग्राम (1 बड़ा चम्मच ≈ 13–14 ग्राम)।',
    },
  },
  {
    id: 'broken-cashews',
    label: {en: 'Broken Raw Cashew Nuts', hi: 'टूटे हुए कच्चे काजू'},
    gramsPerCup: 130,
    note: {
      en: '1 US cup raw cashew pieces weighs ~130 g (2 tbsp ≈ 16–20 g).',
      hi: '1 कप टूटे हुए कच्चे काजू लगभग 130 ग्राम (2 बड़े चम्मच ≈ 16–20 ग्राम) होते हैं।',
    },
  },
  {
    id: 'black-peppercorns',
    label: {en: 'Whole Black Peppercorns', hi: 'साबुत काली मिर्च'},
    gramsPerCup: 140,
    note: {
      en: '1 US cup whole peppercorns weighs ~140 g (1 tsp ≈ 3 g).',
      hi: '1 कप साबुत काली मिर्च ≈ 140 ग्राम (1 छोटा चम्मच ≈ 3 ग्राम)।',
    },
  },
  {
    id: 'cumin-seeds',
    label: {en: 'Whole Cumin Seeds (Jeera)', hi: 'साबुत जीरा'},
    gramsPerCup: 112,
    note: {
      en: '1 US cup whole cumin seeds weighs ~112 g (1 tsp ≈ 2.3 g).',
      hi: '1 कप साबुत जीरा ≈ 112 ग्राम (1 छोटा चम्मच ≈ 2.3 ग्राम)।',
    },
  },
  {
    id: 'dry-ginger-powder',
    label: {en: 'Dry Ginger Powder (Sukku)', hi: 'सोंठ पाउडर (सूखा अदरक)'},
    gramsPerCup: 96,
    note: {
      en: 'Light ground dry ginger powder weighs ~96 g per US cup (1 tsp ≈ 2–2.5 g).',
      hi: 'हल्का सोंठ पाउडर 1 कप ≈ 96 ग्राम (1 छोटा चम्मच ≈ 2–2.5 ग्राम) होता है।',
    },
  },
];

export interface KanchipuramEquipmentItem {
  id: string;
  name: BilingualText;
  iconKey: 'bowls' | 'grinder' | 'cups' | 'tadka' | 'spatula' | 'moulds' | 'steamer';
}

/**
 * Exact 7 essential kitchen equipment items (short lines only, per Part 11).
 */
export const KANCHIPURAM_IDLI_EQUIPMENT: KanchipuramEquipmentItem[] = [
  {id: 'bowls', name: {en: 'Mixing bowls', hi: 'मिक्सिंग बाउल्स'}, iconKey: 'bowls'},
  {
    id: 'grinder',
    name: {en: 'Grinder or blender', hi: 'ग्राइंडर या मिक्सर ब्लेंडर'},
    iconKey: 'grinder',
  },
  {
    id: 'cups',
    name: {en: 'Measuring cups or scale', hi: 'मेज़रिंग कप या किचन स्केल'},
    iconKey: 'cups',
  },
  {
    id: 'tadka',
    name: {en: 'Small tempering pan', hi: 'छोटा तड़का पैन'},
    iconKey: 'tadka',
  },
  {id: 'spatula', name: {en: 'Spatula', hi: 'स्पैचुला / कलछी'}, iconKey: 'spatula'},
  {
    id: 'moulds',
    name: {
      en: 'Idli moulds or suitable steel tumblers',
      hi: 'इडली सांचे या उपयुक्त स्टील गिलास (टम्बलर)',
    },
    iconKey: 'moulds',
  },
  {
    id: 'steamer',
    name: {en: 'Steamer or idli cooker', hi: 'स्टीमर या इडली कुकर'},
    iconKey: 'steamer',
  },
];

export interface KanchipuramIdliStep {
  stepNumber: number;
  stageLabel: BilingualText;
  title: BilingualText;
  durationHint: BilingualText;
  heatLevel: BilingualText;
  image: string;
  imageAlt: BilingualText;
  instruction: BilingualText;
  tip?: BilingualText;
}

/**
 * Chronological 5-stage instructions covering all 13 preparation stages from Part 6,
 * each paired with its own unique human-free stage photograph.
 */
export const KANCHIPURAM_IDLI_STEPS: KanchipuramIdliStep[] = [
  {
    stepNumber: 1,
    stageLabel: {en: 'Measure, Wash & Soak Grains', hi: 'मापें, धोएं और भिगोएं'},
    title: {
      en: 'Wash and Soak Idli Rice, Raw Rice, Urad Dal & Fenugreek Seeds',
      hi: 'इडली चावल, कच्चा चावल, उड़द दाल और मेथी दाना धोकर भिगोएं',
    },
    durationHint: {en: '5 mins prep + 4 hrs soak', hi: '5 मिनट तैयारी + 4 घंटे भिगोना'},
    heatLevel: {en: 'No heat (Soaking)', hi: 'बिना आंच (भिगोना)'},
    image: KANCHIPURAM_IDLI_IMAGES.stepSoak,
    imageAlt: {
      en: 'Stainless steel bowls holding soaked idli parboiled rice, raw rice, and whole white urad dal with fenugreek seeds beside small brass katoris of black peppercorns, cumin seeds, dry ginger powder, turmeric, mustard seeds, chana dal, cashews, curry leaves, and ghee.',
      hi: 'स्टील के कटोरों में भीगे हुए इडली चावल, कच्चा चावल और मेथी दाना सहित उड़द दाल, और पास में पीतल की कटोरियों में साबुत काली मिर्च, जीरा, सोंठ, हल्दी, राई, चना दाल, काजू, करी पत्ते और घी।',
    },
    instruction: {
      en: 'Rinse 200 g (1 cup) idli parboiled rice and 200 g (1 cup) raw rice together until the water runs clear. Separately rinse 100 g (½ cup) whole white urad dal with 1 tsp fenugreek seeds, then soak both bowls in plenty of fresh water for 4 hours.',
      hi: '200 ग्राम (1 कप) इडली पारबॉइल्ड चावल और 200 ग्राम (1 कप) कच्चे चावल को पानी साफ होने तक धोएं। अलग बाउल में 100 ग्राम (½ कप) साबुत सफेद उड़द दाल और 1 छोटा चम्मच मेथी दाना धोकर दोनों को साफ पानी में 4 घंटे के लिए भिगो दें।',
    },
    tip: {
      en: 'Soaking urad dal separately lets you whip it light and fluffy while keeping the rice grind distinctly coarse.',
      hi: 'उड़द दाल को अलग भिगोने से आप उसे हल्का-फ्लफी पीस सकते हैं और चावल को हल्का दरदरा रख सकते हैं।',
    },
  },
  {
    stepNumber: 2,
    stageLabel: {en: 'Coarse Grinding & Natural Fermentation', hi: 'दरदरा पीसना और खमीर उठाना'},
    title: {
      en: 'Grind Slightly Coarse Batter & Ferment Overnight Until Airy',
      hi: 'हल्का दरदरा घोल पीसें और रातभर प्राकृतिक खमीर उठाएं',
    },
    durationHint: {en: '15 mins grind + 8–10 hrs ferment', hi: '15 मिनट पिसाई + 8–10 घंटे खमीर'},
    heatLevel: {en: 'Warm room temperature', hi: 'गर्म कमरे का तापमान'},
    image: KANCHIPURAM_IDLI_IMAGES.stepCoarseFerment,
    imageAlt: {
      en: 'A large stainless steel mixing vessel filled with risen, bubbly fermented Kanchipuram Idli batter showing a fine coarse grainy texture, beside a stone mortar and pestle holding coarsely crushed black peppercorns and cumin seeds.',
      hi: 'बड़े स्टील के बर्तन में फूला और जालीदार खमीर उठा हल्का दरदरा कांचीपुरम इडली घोल, और पास में पत्थर की ओखली में दरदरी कुटी काली मिर्च और जीरा।',
    },
    instruction: {
      en: 'Grind drained urad dal and fenugreek with cool water until fluffy and smooth. Grind the soaked rice slightly coarse—like fine semolina—using remaining water (~360 ml total). Combine with 1½ tsp salt in a large vessel and ferment covered 8–10 hours until risen and bubbly.',
      hi: 'भीगी उड़द दाल व मेथी को ठंडे पानी से हल्का और चिकना पीस लें। फिर भीगे चावल को बारीक सूजी जैसा हल्का दरदरा पीसें (कुल ~360 ml पानी)। बड़े बर्तन में दोनों को 1½ छोटे चम्मच नमक के साथ मिलाकर ढक दें और 8–10 घंटे तक फूला व जालीदार होने तक खमीर उठाएं।',
    },
    tip: {
      en: 'Rub a pinch of rice batter between your thumb and forefinger before mixing: you should feel fine, gentle grit—over-grinding makes Kanchipuram Idli gummy.',
      hi: 'मिलाने से पहले चावल के घोल को हल्का छूकर देखें—बारीक सूजी जैसा दाना महसूस होना चाहिए; बहुत चिकना पीसने से इडली चिपचिपी हो जाती है।',
    },
  },
  {
    stepNumber: 3,
    stageLabel: {en: 'Crushed Spices, Ghee Tempering & 10-Min Rest', hi: 'कुटे मसाले, घी तड़का और 10 मिनट रेस्ट'},
    title: {
      en: 'Crush Spices, Prepare Ghee Tempering, Fold After Fermentation & Rest 10 Mins',
      hi: 'काली मिर्च-जीरा कूटें, घी का तड़का लगाएं, खमीर के बाद मिलाएं और 10 मिनट रेस्ट दें',
    },
    durationHint: {en: '5 mins temper + 10 mins rest', hi: '5 मिनट तड़का + 10 मिनट रेस्ट'},
    heatLevel: {en: 'Low–medium heat (Tempering)', hi: 'धीमी–मध्यम आंच (तड़का)'},
    image: KANCHIPURAM_IDLI_IMAGES.stepTempering,
    imageAlt: {
      en: 'A dark cast-iron tempering pan holding sizzling golden melted ghee with mustard seeds, golden chana dal, roasted cashews, green curry leaves, and coarsely crushed pepper and cumin beside a bowl of fermented idli batter dusted with dry ginger powder and turmeric.',
      hi: 'छोटे तड़का पैन में पिघले सुनहरे घी में तड़कती राई, भुनी चना दाल, काजू, ताज़ा करी पत्ता और दरदरी कुटी काली मिर्च-जीरा, और पास के बाउल में खमीर उठे घोल पर रखी सोंठ और हल्दी।',
    },
    instruction: {
      en: 'Lightly crush 1½ tsp black peppercorns and 1½ tsp cumin seeds (do not powder). Warm 3 tbsp ghee on low-medium heat, crackle ½ tsp mustard seeds, then toast 1 tsp chana dal, 2 tbsp cashews, 15 torn curry leaves, ¼ tsp hing, and crushed spices for 30 seconds. Fold tempering, 1 tsp dry ginger, and ¼ tsp turmeric gently into fermented batter and rest 10 minutes.',
      hi: '1½ छोटे चम्मच काली मिर्च और 1½ छोटे चम्मच जीरा दरदरा कूटें (पाउडर न बनाएं)। 3 बड़े चम्मच घी गरम कर ½ छोटा चम्मच राई तड़काएं, फिर 1 छोटा चम्मच चना दाल, 2 बड़े चम्मच काजू, 15 करी पत्ते, ¼ छोटा चम्मच हींग और कुटे मसाले 30 सेकंड भूनें। इसे 1 छोटा चम्मच सोंठ और ¼ छोटा चम्मच हल्दी के साथ खमीर उठे घोल में हल्के से मिलाएं और 10 मिनट रेस्ट दें।',
    },
    tip: {
      en: 'Always add ghee and spices after fermentation so fat never weighs down the rise; the 10-minute rest lets the warm spices perfume the whole batter evenly.',
      hi: 'घी और मसाले हमेशा खमीर उठने के बाद ही मिलाएं ताकि घोल हल्का रहे; 10 मिनट रेस्ट से मसालों की खुशबू पूरे घोल में समा जाती है।',
    },
  },
  {
    stepNumber: 4,
    stageLabel: {en: 'Fill Moulds ¾ Full & Steam on Medium Heat', hi: 'सांचे ¾ भरें और मध्यम आंच पर भाप दें'},
    title: {
      en: 'Grease Moulds, Fill Three-Quarters Full & Steam Covered Until Clean Skewer',
      hi: 'सांचे ग्रीस करें, तीन-चौथाई भरें और मध्यम आंच पर पूरी तरह भाप में पकाएं',
    },
    durationHint: {en: '5 mins fill + 15–18 mins steam', hi: '5 मिनट भरना + 15–18 मिनट भाप'},
    heatLevel: {en: 'Medium heat (Stovetop steamer)', hi: 'मध्यम आंच (स्टोव स्टीमर)'},
    image: KANCHIPURAM_IDLI_IMAGES.stepMoulds,
    imageAlt: {
      en: 'Lightly ghee-greased stainless steel idli mould plates and two small steel tumblers filled three-quarters full with golden-tinted spiced Kanchipuram Idli batter speckled with crushed black pepper, cumin, curry leaves, and cashews in front of a stovetop steamer.',
      hi: 'घी से ग्रीस किए हुए स्टील इडली सांचे और दो छोटे स्टील गिलास, जिनमें तीन-चौथाई तक काली मिर्च, जीरा, करी पत्ता और काजू वाला सुनहरा मसालेदार घोल भरा है।',
    },
    instruction: {
      en: 'Bring 2 inches of water to a steady boil in an idli cooker or steamer. Lightly grease idli moulds (or small steel tumblers) with ghee and fill each cavity three-quarters full. Steam covered on medium heat for 15–18 minutes (longer for deep tumblers) until a skewer inserted in the centre comes out clean.',
      hi: 'इडली कुकर या स्टीमर में लगभग 2 इंच पानी उबाल लें। इडली सांचों (या छोटे स्टील गिलासों) पर हल्का घी लगाएं और प्रत्येक को तीन-चौथाई तक भरें। ढककर मध्यम आंच पर 15–18 मिनट (गहरे गिलास में थोड़ा अधिक समय) भाप में पकाएं, जब तक बीच में डाली गई टूथपिक साफ न निकले।',
    },
    tip: {
      en: 'Because ghee and spices make this batter heavier than plain idli batter, filling moulds three-quarters full and steaming on steady medium heat gives an even domed rise.',
      hi: 'घी और मसालों से घोल थोड़ा भारी होता है, इसलिए तीन-चौथाई भरकर स्थिर मध्यम आंच पर पकाने से इडली अच्छी तरह फूलती है।',
    },
  },
  {
    stepNumber: 5,
    stageLabel: {en: '5-Min Cool, Clean Unmoulding & Serve', hi: '5 मिनट ठंडा करें, निकालें और परोसें'},
    title: {
      en: 'Cool for 5 Minutes Before Unmoulding & Serve Warm',
      hi: 'निकालने से पहले 5 मिनट ठंडा होने दें और गरमागरम परोसें',
    },
    durationHint: {en: '5 mins cooling', hi: '5 मिनट ठंडा होना'},
    heatLevel: {en: 'Heat off', hi: 'गैस बंद'},
    image: KANCHIPURAM_IDLI_IMAGES.stepSteamed,
    imageAlt: {
      en: 'Freshly steamed puffed golden-tinted Kanchipuram Idlis cooling cleanly on a stainless steel idli stand beside two unmoulded idlis on a banana leaf plate, one halved to reveal the soft airy coarse spiced crumb alongside coconut chutney and a spoon of melted ghee.',
      hi: 'स्टील के इडली स्टैंड पर ठंडी होती ताज़ी भाप में पकी सुनहरी कांचीपुरम इडली और केले के पत्ते पर निकाली गई आधी कटी इडली जिसका जालीदार दरदरा मसालेदार टेक्सचर साफ दिख रहा है।',
    },
    instruction: {
      en: 'Turn off the flame, lift the idli stand out of the steamer, and let the Kanchipuram Idlis cool for 5 minutes so the coarse crumb firms slightly at the edges. Loosen gently with a wet spoon and serve warm with melted ghee, coconut chutney, sambar, or ghee podi.',
      hi: 'गैस बंद करें, इडली स्टैंड को स्टीमर से बाहर निकालें और 5 मिनट तक हल्का ठंडा होने दें ताकि दरदरे किनारे टूटें नहीं। गीले चम्मच से किनारे छुड़ाते हुए सावधानी से निकालें और पिघले घी, ताज़ी नारियल चटनी, सांबर या घी पोडी के साथ गरमागरम परोसें।',
    },
    tip: {
      en: 'Unmoulding straight from the steamer causes the tender grainy edges to crumble—those 5 minutes of cooling give neat, intact idlis every time.',
      hi: 'भाप से उतारते ही निकालने पर दरदरे किनारे टूट सकते हैं—5 मिनट रुकने से हर इडली बिल्कुल साफ और साबुत निकलती है।',
    },
  },
];

export interface KanchipuramIdliTipItem {
  id: string;
  heading: BilingualText;
  body: BilingualText;
}

/**
 * Exact 6 Owner-Supplied Important Tips preserved under "Important Tips" (Part 3 & Part 14).
 */
export const KANCHIPURAM_IDLI_TIPS_SECTION = {
  eyebrow: {
    en: '6 Essential Temple-Style Secrets',
    hi: 'परफेक्ट कांचीपुरम इडली के 6 ज़रूरी राज़',
  },
  heading: {
    en: 'Important Tips',
    hi: 'ज़रूरी टिप्स',
  },
  items: [
    {
      id: 'tip-coarse-batter',
      heading: {
        en: 'Keep the batter slightly coarse',
        hi: 'घोल को हल्का दरदरा रखें',
      },
      body: {
        en: 'Grinding it too smooth makes the idlis gummy instead of light and grainy.',
        hi: 'घोल को बहुत ज़्यादा चिकना पीसने से इडली हल्की व दानेदार बनने के बजाय चिपचिपी (गमी) हो जाती है।',
      },
    },
    {
      id: 'tip-crush-dont-powder',
      heading: {
        en: "Crush, don't powder",
        hi: 'दरदरा कूटें, बारीक पाउडर न बनाएं',
      },
      body: {
        en: 'Lightly crush the black pepper and cumin so the aroma comes through without feeling overpowering.',
        hi: 'काली मिर्च और जीरे को हल्का दरदरा कूटें ताकि उनकी खुशबू उभरकर आए लेकिन स्वाद बहुत तीखा या हावी न लगे।',
      },
    },
    {
      id: 'tip-add-after-fermentation',
      heading: {
        en: 'Add ghee and spices after fermentation',
        hi: 'घी और मसाले खमीर उठने के बाद मिलाएं',
      },
      body: {
        en: 'Stir in ghee, dry ginger, and tempering just before steaming so the batter stays airy.',
        hi: 'भाप में पकाने से ठीक पहले ही घी, सोंठ और तड़का मिलाएं ताकि खमीर उठा हुआ घोल हल्का और हवादार बना रहे।',
      },
    },
    {
      id: 'tip-rest-10-mins',
      heading: {
        en: 'Rest for 10 minutes',
        hi: '10 मिनट के लिए रेस्ट दें',
      },
      body: {
        en: 'Let the spiced batter sit briefly before pouring so the flavours blend evenly.',
        hi: 'सांचों में डालने से पहले मसालेदार घोल को 10 मिनट रखा रहने दें ताकि सभी मसालों का स्वाद एक समान घुल-मिल जाए।',
      },
    },
    {
      id: 'tip-fill-three-quarters',
      heading: {
        en: 'Fill moulds three-quarters full',
        hi: 'सांचों को तीन-चौथाई तक ही भरें',
      },
      body: {
        en: 'This batter is heavier than regular idli batter, so give it room to rise on medium heat.',
        hi: 'यह घोल सामान्य इडली घोल से थोड़ा भारी होता है, इसलिए मध्यम आंच पर फूलने के लिए पर्याप्त जगह छोड़ें।',
      },
    },
    {
      id: 'tip-cool-5-mins',
      heading: {
        en: 'Cool for 5 minutes before unmoulding',
        hi: 'निकालने से पहले 5 मिनट ठंडा होने दें',
      },
      body: {
        en: 'Unmoulding too early makes the idlis crumble; a short rest keeps the edges clean.',
        hi: 'तुरंत निकालने से इडलियां टूटने लगती हैं; 5 मिनट का छोटा रेस्ट किनारों को साफ और साबुत रखता है।',
      },
    },
  ] as KanchipuramIdliTipItem[],
} as const;

export const KANCHIPURAM_IDLI_STORAGE = {
  heading: {
    en: 'Storage & Safe Reheating',
    hi: 'स्टोरेज और सुरक्षित रीहीटिंग गाइड',
  },
  points: [
    {
      title: {
        en: 'Cool & Refrigerate Promptly',
        hi: 'ठंडा कर समय पर फ्रिज में रखें',
      },
      body: {
        en: 'Once leftover Kanchipuram Idlis have cooled to room temperature (without sitting out for long), place them in a clean, covered airtight container and store promptly in the refrigerator so they stay safe and do not absorb fridge odours.',
        hi: 'बची हुई कांचीपुरम इडली कमरे के तापमान पर आते ही (ज़्यादा देर बाहर छोड़े बिना) साफ ढक्कन वाले एयरटाइट डिब्बे में बंद करके तुरंत फ्रिज में रख दें।',
      },
    },
    {
      title: {
        en: 'Reheat Gently with Steam to Prevent Drying',
        hi: 'सूखने से बचाने के लिए हल्की भाप में गरम करें',
      },
      body: {
        en: 'Because chilled ghee firms up and rice grains stiffen in the fridge, re-steaming idlis for a few minutes in a steamer—or microwaving covered with a damp kitchen towel or light sprinkle of water—restores their soft, warm texture without drying them out.',
        hi: 'फ्रिज में ठंडा घी जमने और चावल सख्त होने के कारण इडली सूखी लग सकती है—दोबारा स्टीमर में कुछ मिनट भाप देने या हल्का पानी छिड़ककर ढककर माइक्रोवेव करने से ये फिर से मुलायम हो जाती हैं।',
      },
    },
    {
      title: {
        en: 'Food-Safety Check & Single Reheat',
        hi: 'फूड सेफ्टी और एक बार रीहीटिंग',
      },
      body: {
        en: 'Steamed rice-and-lentil dishes are best enjoyed fresh or consumed promptly after refrigeration. Reheat only the portion you plan to eat until piping hot throughout, and discard any batch that smells sour or feels slimy.',
        hi: 'भाप में पके चावल-दाल के व्यंजन ताज़ा या फ्रिज से निकालकर जल्दी ही खा लेना सबसे सुरक्षित होता है। जितनी ज़रूरत हो उतनी ही इडली एक बार अच्छे से गरम करें और खट्टी गंध या चिपचिपाहट होने पर न खाएं।',
      },
    },
    {
      title: {
        en: 'Refresh with Warm Ghee & Chutney',
        hi: 'गरम घी और चटनी के साथ ताज़ा स्वाद',
      },
      body: {
        en: 'After reheating, drizzle a few drops of warm melted ghee over the steaming idlis and serve immediately alongside fresh coconut chutney, warm sambar, or ghee podi.',
        hi: 'रीहीट करने के बाद गरमागरम इडली पर कुछ बूंदें पिघले देसी घी की डालें और ताज़ी नारियल चटनी, सांबर या घी पोडी के साथ तुरंत परोसें।',
      },
    },
  ],
} as const;

export interface KanchipuramNutritionSnapshot {
  calories: number;
  proteinG: number;
  carbsG: number;
  fatG: number;
  saturatedFatG: number;
  fibreG: number;
  sugarG: number;
  sodiumMg: number;
}

/**
 * Verified nutrition computed from exact 4-serving (12-idli) ingredient quantities:
 * - Base without fat or cashews: 200 g parboiled idli rice + 200 g raw rice + 100 g whole urad dal
 *   + 5 g fenugreek + 9 g salt + pepper, cumin, dry ginger, turmeric, mustard, chana dal, hing, curry leaves.
 * - Ghee (46 g for 4 servings) vs Plant-Based Oil (46 g for vegan option).
 * - Optional broken cashews (20 g for 4 servings).
 */
const BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS: KanchipuramNutritionSnapshot = {
  calories: 1855,
  proteinG: 56.9,
  carbsG: 389.9,
  fatG: 6.0,
  saturatedFatG: 1.3,
  fibreG: 28.3,
  sugarG: 3.1,
  sodiumMg: 3559,
};

const GHEE_FOUR_SERVINGS: KanchipuramNutritionSnapshot = {
  calories: 414,
  proteinG: 0,
  carbsG: 0,
  fatG: 46.0,
  saturatedFatG: 28.5,
  fibreG: 0,
  sugarG: 0,
  sodiumMg: 0,
};

const PLANT_OIL_FOUR_SERVINGS: KanchipuramNutritionSnapshot = {
  calories: 406,
  proteinG: 0,
  carbsG: 0,
  fatG: 46.0,
  saturatedFatG: 5.5,
  fibreG: 0,
  sugarG: 0,
  sodiumMg: 0,
};

const CASHEWS_FOUR_SERVINGS: KanchipuramNutritionSnapshot = {
  calories: 111,
  proteinG: 3.6,
  carbsG: 6.0,
  fatG: 8.8,
  saturatedFatG: 1.6,
  fibreG: 0.7,
  sugarG: 1.2,
  sodiumMg: 2,
};

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function calculateKanchipuramIdliNutrition(
  servings: number,
  includeCashews = true,
  useVeganOil = false,
): {
  perServing: KanchipuramNutritionSnapshot;
  perIdli: KanchipuramNutritionSnapshot;
  totalForSelectedServings: KanchipuramNutritionSnapshot;
} {
  const fatSource = useVeganOil ? PLANT_OIL_FOUR_SERVINGS : GHEE_FOUR_SERVINGS;
  const fourBatch: KanchipuramNutritionSnapshot = {
    calories:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.calories +
      fatSource.calories +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.calories : 0),
    proteinG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.proteinG +
      fatSource.proteinG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.proteinG : 0),
    carbsG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.carbsG +
      fatSource.carbsG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.carbsG : 0),
    fatG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.fatG +
      fatSource.fatG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.fatG : 0),
    saturatedFatG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.saturatedFatG +
      fatSource.saturatedFatG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.saturatedFatG : 0),
    fibreG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.fibreG +
      fatSource.fibreG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.fibreG : 0),
    sugarG:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.sugarG +
      fatSource.sugarG +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.sugarG : 0),
    sodiumMg:
      BASE_FOUR_SERVINGS_NO_FAT_NO_CASHEWS.sodiumMg +
      fatSource.sodiumMg +
      (includeCashews ? CASHEWS_FOUR_SERVINGS.sodiumMg : 0),
  };

  const perServing: KanchipuramNutritionSnapshot = {
    calories: Math.round(fourBatch.calories / 4),
    proteinG: round1(fourBatch.proteinG / 4),
    carbsG: round1(fourBatch.carbsG / 4),
    fatG: round1(fourBatch.fatG / 4),
    saturatedFatG: round1(fourBatch.saturatedFatG / 4),
    fibreG: round1(fourBatch.fibreG / 4),
    sugarG: round1(fourBatch.sugarG / 4),
    sodiumMg: Math.round(fourBatch.sodiumMg / 4),
  };

  const totalIdlisInBase =
    KANCHIPURAM_IDLI_META.baseServings * KANCHIPURAM_IDLI_META.idlisPerServing;
  const perIdli: KanchipuramNutritionSnapshot = {
    calories: Math.round(fourBatch.calories / totalIdlisInBase),
    proteinG: round1(fourBatch.proteinG / totalIdlisInBase),
    carbsG: round1(fourBatch.carbsG / totalIdlisInBase),
    fatG: round1(fourBatch.fatG / totalIdlisInBase),
    saturatedFatG: round1(fourBatch.saturatedFatG / totalIdlisInBase),
    fibreG: round1(fourBatch.fibreG / totalIdlisInBase),
    sugarG: round1(fourBatch.sugarG / totalIdlisInBase),
    sodiumMg: Math.round(fourBatch.sodiumMg / totalIdlisInBase),
  };

  const scale = servings / 4;
  const totalForSelectedServings: KanchipuramNutritionSnapshot = {
    calories: Math.round(fourBatch.calories * scale),
    proteinG: round1(fourBatch.proteinG * scale),
    carbsG: round1(fourBatch.carbsG * scale),
    fatG: round1(fourBatch.fatG * scale),
    saturatedFatG: round1(fourBatch.saturatedFatG * scale),
    fibreG: round1(fourBatch.fibreG * scale),
    sugarG: round1(fourBatch.sugarG * scale),
    sodiumMg: Math.round(fourBatch.sodiumMg * scale),
  };

  return {perServing, perIdli, totalForSelectedServings};
}

export interface KanchipuramFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * Exact 10 Owner-Supplied FAQ questions preserved verbatim in English,
 * with accurate, recipe-consistent answers and natural Hindi translations.
 */
export const KANCHIPURAM_IDLI_FAQS: KanchipuramFaqItem[] = [
  {
    id: 'faq-difference-plain-idli',
    question: {
      en: 'What is Kanchipuram idli, and how is it different from regular plain idli?',
      hi: 'कांचीपुरम इडली क्या है, और यह सामान्य प्लेन इडली से कैसे अलग है?',
    },
    answer: {
      en: 'Kanchipuram Idli is a spiced, temple-style South Indian idli inspired by the traditional offering associated with Kanchipuram’s Varadaraja Perumal Temple in Tamil Nadu. Unlike plain white idlis—which use a finely ground, unspiced batter for a cloud-soft neutral crumb—traditional Kanchipuram Idli uses a slightly coarse rice-and-urad-dal batter enriched after fermentation with melted ghee, coarsely crushed black pepper, cumin, dry ginger powder, curry leaves, and tempering.',
      hi: 'कांचीपुरम इडली तमिलनाडु के कांचीपुरम स्थित वरदराज पेरुमल मंदिर की परंपरा से प्रेरित एक सुगंधित, मसालेदार साउथ इंडियन इडली है। सामान्य सफेद प्लेन इडली के विपरीत—जो बिना मसाले के चिकने घोल से बनती है—पारंपरिक कांचीपुरम इडली में हल्का दरदरा चावल-उड़द दाल घोल इस्तेमाल होता है, जिसमें खमीर उठने के बाद देसी घी, दरदरी कुटी काली मिर्च, जीरा, सोंठ पाउडर, करी पत्ता और तड़का मिलाया जाता है।',
    },
  },
  {
    id: 'faq-leftover-regular-batter',
    question: {
      en: 'Can I make authentic Kanchipuram idli using leftover regular idli batter?',
      hi: 'क्या मैं बचे हुए सामान्य इडली घोल से पारंपरिक कांचीपुरम इडली बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Stirring the ghee tempering, crushed black pepper, cumin, and dry ginger into leftover regular idli batter makes a quick spiced idli variation, but it will not fully replicate authentic Kanchipuram Idli. Regular idli batter is ground much smoother and uses a different rice balance, so it lacks the characteristic slightly coarse, grainy texture of a freshly ground Kanchipuram batter.',
      hi: 'बचे हुए सामान्य इडली घोल में घी का तड़का, कुटी काली मिर्च, जीरा और सोंठ मिलाकर एक झटपट मसालेदार इडली तो बनाई जा सकती है, लेकिन इससे पारंपरिक कांचीपुरम इडली का असली टेक्सचर पूरी तरह नहीं मिलता। सामान्य इडली का घोल काफी चिकना पिसा होता है, जबकि असली कांचीपुरम इडली के लिए हल्का दरदरा घोल ज़रूरी होता है।',
    },
  },
  {
    id: 'faq-best-rice',
    question: {
      en: 'Which rice is best for traditional Kanchipuram idli—raw rice, parboiled rice, or idli rice?',
      hi: 'पारंपरिक कांचीपुरम इडली के लिए कौन-सा चावल सबसे अच्छा है—कच्चा चावल, पारबॉइल्ड चावल या इडली चावल?',
    },
    answer: {
      en: 'Traditional home recipes vary, and this verified formulation combines equal parts idli parboiled rice (puzhungal arisi) and raw rice (pacharisi or Sona Masoori)—200 g of each paired with 100 g whole white urad dal. The idli parboiled rice keeps the interior soft and spongy, while the raw rice delivers the classic slightly grainy, temple-style mouthfeel.',
      hi: 'पारंपरिक तरीकों में थोड़ा अंतर हो सकता है, और इस रेसिपी में बराबर मात्रा में इडली पारबॉइल्ड चावल (200 ग्राम) और कच्चा चावल / सोना मसूरी (200 ग्राम) के साथ 100 ग्राम साबुत सफेद उड़द दाल ली गई है। इडली पारबॉइल्ड चावल इडली को अंदर से मुलायम रखता है और कच्चा चावल पारंपरिक हल्का दानेदार टेक्सचर देता है।',
    },
  },
  {
    id: 'faq-hard-dense-gummy',
    question: {
      en: 'Why is my Kanchipuram idli turning out hard, dense, or gummy?',
      hi: 'मेरी कांचीपुरम इडली सख्त, भारी या चिपचिपी (गमी) क्यों बन रही है?',
    },
    answer: {
      en: 'Four common causes explain dense or gummy results: grinding the rice too smooth instead of slightly coarse, under-fermenting the batter in a cool kitchen, stirring ghee and spices in before fermentation (which weighs down the rise), or overfilling the moulds and steaming on low or overly high heat. Keep the rice slightly coarse, ferment until visibly bubbly, add ghee and spices after fermentation, rest 10 minutes, and fill moulds three-quarters full.',
      hi: 'इसके चार मुख्य कारण होते हैं: चावल को हल्का दरदरा रखने के बजाय बहुत चिकना पीस देना, ठंडे मौसम में घोल में पूरा खमीर न उठना, खमीर से पहले ही घी व मसाले मिला देना, या सांचों को ऊपर तक भर देना। चावल को हल्का दरदरा पीसें, घोल अच्छे से फूलने दें, घी-मसाले खमीर के बाद मिलाएं, 10 मिनट रेस्ट दें और सांचे तीन-चौथाई ही भरें।',
    },
  },
  {
    id: 'faq-without-bamboo-mandharai',
    question: {
      en: 'How do you make Kanchipuram idli at home without bamboo baskets or mandharai leaves?',
      hi: 'बिना बांस की टोकरी या मंदारई पत्तों के घर पर कांचीपुरम इडली कैसे बनाएं?',
    },
    answer: {
      en: 'You do not need bamboo baskets (kuduvai) or dried mandharai leaves to cook Kanchipuram Idli at home. Regular stainless steel idli moulds—or small, flat-bottomed heat-safe steel tumblers or katoris greased lightly with ghee—work reliably inside any standard stovetop idli cooker or steamer.',
      hi: 'घर पर कांचीपुरम इडली बनाने के लिए बांस की टोकरी (कुडुवई) या मंदारई के पत्तों की आवश्यकता नहीं है। आप हल्के घी से ग्रीस किए हुए सामान्य स्टील इडली सांचों या छोटे स्टील के गिलास (टम्बलर) व कटोरियों का उपयोग किसी भी घरेलू इडली कुकर या स्टीमर में आसानी से कर सकते हैं।',
    },
  },
  {
    id: 'faq-ghee-spices-timing',
    question: {
      en: 'Should I add ghee, dry ginger powder, and crushed spices before or after fermenting the batter?',
      hi: 'क्या मुझे घी, सोंठ पाउडर और कुटे मसाले घोल में खमीर उठने से पहले या बाद में मिलाने चाहिए?',
    },
    answer: {
      en: 'Always add melted ghee, dry ginger powder, turmeric, coarsely crushed black pepper and cumin, and the tempering AFTER fermentation is complete—just before steaming. Fat and heavy spices slow down natural fermentation and weigh down the batter, whereas folding them into risen batter and resting 10 minutes keeps the idlis airy and evenly aromatic.',
      hi: 'पिघला हुआ घी, सोंठ पाउडर, हल्दी, दरदरी कुटी काली मिर्च-जीरा और तड़का हमेशा खमीर उठने के बाद—भाप में पकाने से ठीक पहले मिलाएं। पहले घी और मसाले डालने से खमीर धीमा पड़ जाता है और घोल भारी हो जाता है, जबकि बाद में मिलाकर 10 मिनट रेस्ट देने से इडलियां हल्की व सुगंधित बनती हैं।',
    },
  },
  {
    id: 'faq-steaming-tumblers-vs-moulds',
    question: {
      en: 'How long should you steam Kanchipuram idli in steel tumblers versus regular idli moulds?',
      hi: 'स्टील के गिलास (टम्बलर) बनाम सामान्य इडली सांचों में कांचीपुरम इडली को कितनी देर भाप में पकाना चाहिए?',
    },
    answer: {
      en: 'In standard stainless steel idli moulds filled three-quarters full, Kanchipuram Idli steams through in 15–18 minutes on medium heat. Because steel tumblers hold a deeper, thicker column of spiced batter and vary in width and height, they need noticeably longer steaming than shallow idli moulds—always check doneness by inserting a wooden skewer or knife into the very centre; if any wet batter clings, continue steaming on medium heat until it comes out clean.',
      hi: 'तीन-चौथाई भरे सामान्य स्टील इडली सांचों में कांचीपुरम इडली मध्यम आंच पर 15–18 मिनट में पक जाती है। चूँकि स्टील के गिलास ज़्यादा गहरे होते हैं और उनका आकार अलग-अलग होता है, उनमें पकने में सामान्य सांचों से अधिक समय लगता है—हमेशा बिल्कुल बीच में टूथपिक या चाकू डालकर जांचें; जब तक वह पूरी तरह साफ न निकले, मध्यम आंच पर भाप देते रहें।',
    },
  },
  {
    id: 'faq-best-way-to-serve',
    question: {
      en: 'What is the best way to serve Kanchipuram idli—sambar, coconut chutney, or ghee podi?',
      hi: 'कांचीपुरम इडली परोसने का सबसे अच्छा तरीका क्या है—सांबर, नारियल चटनी या घी पोडी?',
    },
    answer: {
      en: 'Because Kanchipuram Idli is already richly spiced with black pepper, cumin, dry ginger, and ghee, it is genuinely delicious on its own with a warm drizzle of melted ghee. For a full South Indian breakfast, serve it alongside cooling fresh coconut chutney, classic tangy sambar, or idli milagai podi mixed with warm ghee—all three pair wonderfully.',
      hi: 'क्योंकि कांचीपुरम इडली में पहले से ही काली मिर्च, जीरा, सोंठ और घी का भरपूर स्वाद होता है, यह केवल थोड़े पिघले घी के साथ भी बहुत स्वादिष्ट लगती है। संपूर्ण साउथ इंडियन नाश्ते के लिए इसे ताज़ी नारियल चटनी, गरमागरम सांबर या घी मिली इडली पोडी—तीनों में से किसी के भी साथ परोसा जा सकता है।',
    },
  },
  {
    id: 'faq-gluten-free-vegan',
    question: {
      en: 'Is Kanchipuram idli gluten-free, and how can I make a vegan version?',
      hi: 'क्या कांचीपुरम इडली ग्लूटेन-फ्री है, और इसका वीगन वर्ज़न कैसे बनाया जा सकता है?',
    },
    answer: {
      en: 'Rice, urad dal, fenugreek, whole spices, curry leaves, and cashews are naturally gluten-free; however, many commercial asafoetida (hing) blends contain wheat flour as a binder, so omit hing or choose a certified gluten-free brand and check all spice labels for cross-contact if you have celiac disease or gluten sensitivity. For a vegan version, replace the melted ghee with a neutral plant-based oil (or cold-pressed sesame/gingelly oil), keeping in mind that the aroma will be lighter and less buttery than traditional ghee.',
      hi: 'चावल, उड़द दाल, मेथी, साबुत मसाले, करी पत्ता और काजू प्राकृतिक रूप से ग्लूटेन-फ्री होते हैं; लेकिन बाज़ार की कई हींग में गेहूं का आटा मिला होता है—इसलिए सख्त ग्लूटेन-फ्री डाइट के लिए हींग छोड़ दें या सर्टिफाइड ग्लूटेन-फ्री हींग चुनें और क्रॉस-कॉन्टैक्ट की जांच करें। वीगन वर्ज़न के लिए घी की जगह रिफाइंड वनस्पति तेल या तिल का तेल इस्तेमाल करें (ध्यान रखें कि स्वाद पारंपरिक घी की तुलना में थोड़ा हल्का रहेगा)।',
    },
  },
  {
    id: 'faq-storage-refrigeration',
    question: {
      en: 'How long does homemade Kanchipuram idli stay fresh, and should you refrigerate it?',
      hi: 'होममेड कांचीपुरम इडली कितनी देर ताज़ा रहती है, और क्या इसे फ्रिज में रखना चाहिए?',
    },
    answer: {
      en: 'Homemade Kanchipuram Idli tastes best warm on the day it is steamed. Cool any leftovers promptly and store them in a clean, covered airtight container in the refrigerator rather than leaving cooked rice-and-lentil dishes at room temperature for long. Consume refrigerated leftovers promptly, re-steam or microwave covered with a light splash of water until piping hot so they stay soft, and discard any batch with a sour odour or slimy texture.',
      hi: 'होममेड कांचीपुरम इडली उसी दिन गरमागरम खाने में सबसे बढ़िया लगती है। बची हुई इडलियों को कमरे के तापमान पर ज़्यादा देर न छोड़ें—हल्का ठंडा होते ही साफ एयरटाइट डिब्बे में ढककर फ्रिज में रखें। फ्रिज में रखी इडलियों का जल्दी ही उपयोग कर लें, हल्का पानी छिड़ककर भाप में या ढककर अच्छे से गरम करें, और खट्टी गंध या चिपचिपाहट लगने पर न खाएं।',
    },
  },
];

export interface KanchipuramRelatedItem {
  title: BilingualText;
  path: string;
  image: string;
  categoryLabel: BilingualText;
  timeLabel: BilingualText;
  difficultyLabel: BilingualText;
  summary: BilingualText;
}

const BLUEBERRY_MUFFINS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'bakery-blueberry-muffins',
);
const BUTTER_CROISSANTS = BAKERY_AND_DRINK_RECIPES.find(
  (r) => r.slug === 'flaky-butter-croissants',
);

export const KANCHIPURAM_IDLI_RELATED: KanchipuramRelatedItem[] = [
  {
    title: {en: CLOUD_SOFT_IDLI_META.title, hi: CLOUD_SOFT_IDLI_META.titleHi},
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    categoryLabel: {en: 'South Indian Breakfast', hi: 'साउथ इंडियन ब्रेकफास्ट'},
    timeLabel: {
      en: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} mins active`,
      hi: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} मिनट सक्रिय`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {en: CLOUD_SOFT_IDLI_META.shortSummary, hi: CLOUD_SOFT_IDLI_META.shortSummaryHi},
  },
  {
    title: {en: BATATA_POHA_META.title, hi: BATATA_POHA_META.titleHi},
    path: BATATA_POHA_PATH,
    image: BATATA_POHA_IMAGES.hero,
    categoryLabel: {en: 'Indian Breakfast', hi: 'इंडियन ब्रेकफास्ट'},
    timeLabel: {
      en: `${BATATA_POHA_META.totalMinutes} mins`,
      hi: `${BATATA_POHA_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {en: BATATA_POHA_META.shortSummary, hi: BATATA_POHA_META.shortSummaryHi},
  },
  {
    title: {en: KANDA_POHA_META.title, hi: KANDA_POHA_META.titleHi},
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    categoryLabel: {en: 'Indian Breakfast', hi: 'इंडियन ब्रेकफास्ट'},
    timeLabel: {
      en: `${KANDA_POHA_META.totalMinutes} mins`,
      hi: `${KANDA_POHA_META.totalMinutes} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {en: KANDA_POHA_META.shortSummary, hi: KANDA_POHA_META.shortSummaryHi},
  },
  {
    title: {en: PUNJABI_RAJMA_META.title, hi: PUNJABI_RAJMA_META.titleHi},
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    categoryLabel: {en: 'Indian Lunch', hi: 'इंडियन लंच'},
    timeLabel: {
      en: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} mins active`,
      hi: `${PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes} मिनट सक्रिय`,
    },
    difficultyLabel: {en: 'Medium', hi: 'मध्यम'},
    summary: {en: PUNJABI_RAJMA_META.shortSummary, hi: PUNJABI_RAJMA_META.shortSummaryHi},
  },
  {
    title: {
      en: BLUEBERRY_MUFFINS?.title ?? 'Bakery-Style Blueberry Muffins',
      hi: 'सॉफ्ट बेकरी ब्लूबेरी मफिन्स',
    },
    path: '/recipes/bakery-blueberry-muffins',
    image: BLUEBERRY_MUFFINS?.image ?? KANCHIPURAM_IDLI_IMAGES.hero,
    categoryLabel: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    timeLabel: {
      en: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} mins`,
      hi: `${(BLUEBERRY_MUFFINS?.prepMinutes ?? 10) + (BLUEBERRY_MUFFINS?.cookMinutes ?? 22)} मिनट`,
    },
    difficultyLabel: {en: 'Easy', hi: 'आसान'},
    summary: {
      en: BLUEBERRY_MUFFINS?.summary ?? 'Soft, tender bakery-style blueberry muffins for morning tea or coffee.',
      hi: 'सुबह की चाय या कॉफी के साथ परफेक्ट सॉफ्ट और रसीले बेकरी-स्टाइल ब्लूबेरी मफिन्स।',
    },
  },
  {
    title: {
      en: BUTTER_CROISSANTS?.title ?? 'Flaky Butter Croissants',
      hi: 'गोल्डन फ्लेकी बटर क्रोइसैंट्स',
    },
    path: '/recipes/flaky-butter-croissants',
    image: BUTTER_CROISSANTS?.image ?? KANCHIPURAM_IDLI_IMAGES.hero,
    categoryLabel: {en: 'Breakfast Bakes', hi: 'ब्रेकफास्ट बेक्स'},
    timeLabel: {
      en: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} mins`,
      hi: `${(BUTTER_CROISSANTS?.prepMinutes ?? 25) + (BUTTER_CROISSANTS?.cookMinutes ?? 20)} मिनट`,
    },
    difficultyLabel: {en: 'Refined', hi: 'खास'},
    summary: {
      en: BUTTER_CROISSANTS?.summary ?? 'Golden, flaky layered butter croissants baked crisp for weekend mornings.',
      hi: 'परतदार और कुरकुरे गोल्डन बटर क्रोइसैंट्स जो सुबह के नाश्ते को खास बना दें।',
    },
  },
];

/**
 * Catalog entry registered in RECIPES so this article appears automatically inside:
 * - Breakfast Recipes (/recipes/category/breakfast)
 * - South Indian Breakfast Recipes (/recipes/category/breakfast/south-indian-breakfast-recipes)
 * - Indian Breakfast Recipes (/recipes/category/breakfast/indian-breakfast-recipes)
 * - Global Search, All Recipes, Favourites & XML Sitemap
 */
export const KANCHIPURAM_IDLI_CATALOG_RECIPE: Recipe = {
  slug: KANCHIPURAM_IDLI_SLUG,
  customPath: KANCHIPURAM_IDLI_PATH,
  title: KANCHIPURAM_IDLI_META.title,
  summary: KANCHIPURAM_IDLI_META.shortSummary,
  intro: KANCHIPURAM_IDLI_ABOUT.paragraphs.map((p) => p.en).join(' '),
  image: KANCHIPURAM_IDLI_IMAGES.hero,
  imageAlt: KANCHIPURAM_IDLI_META.heroAlt,
  author: OFFICIAL_AUTHOR.name,
  publishedAt: KANCHIPURAM_IDLI_META.publishedDate,
  prepMinutes: KANCHIPURAM_IDLI_META.prepMinutes,
  cookMinutes: KANCHIPURAM_IDLI_META.cookMinutes,
  servings: KANCHIPURAM_IDLI_META.baseServings,
  difficulty: 'Medium',
  cuisine: 'South Indian',
  foodType: 'Breakfast',
  keywords: [
    KANCHIPURAM_IDLI_META.primaryKeyword,
    ...KANCHIPURAM_IDLI_META.secondaryKeywords,
    ...KANCHIPURAM_IDLI_META.longTailKeywords,
    'south indian breakfast',
    'kanchipuram idli',
    'temple style idli',
  ],
  dietary: ['Vegetarian', 'Gluten-Free'],
  categories: ['breakfast', 'indian', 'vegetarian'],
  ingredients: KANCHIPURAM_IDLI_INGREDIENTS.map((ing) => ({
    amount: ing.baseGrams,
    unit: ing.isLiquidMl ? 'ml' : 'g',
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: KANCHIPURAM_IDLI_STEPS.map((s) => s.instruction.en),
  cookingTips: KANCHIPURAM_IDLI_TIPS_SECTION.items.map((t) => `${t.heading.en}: ${t.body.en}`),
  substitutions: [
    'Replace melted ghee with neutral plant-based oil or sesame oil for a vegan version (note the flavour will be lighter than ghee).',
    'Omit asafoetida (hing) or use certified gluten-free hing if cooking strictly gluten-free.',
    'Omit broken cashews for a nut-free temple-style Kanchipuram Idli.',
  ],
  storage: KANCHIPURAM_IDLI_STORAGE.points.map((p) => p.body.en).join(' '),
  servingSuggestions:
    'Serve warm on its own with a drizzle of melted ghee or alongside fresh coconut chutney, warm sambar, or ghee podi.',
  nutrition: {
    calories: calculateKanchipuramIdliNutrition(KANCHIPURAM_IDLI_META.baseServings, true, false)
      .perServing.calories,
    proteinG: calculateKanchipuramIdliNutrition(KANCHIPURAM_IDLI_META.baseServings, true, false)
      .perServing.proteinG,
    carbsG: calculateKanchipuramIdliNutrition(KANCHIPURAM_IDLI_META.baseServings, true, false)
      .perServing.carbsG,
    fatG: calculateKanchipuramIdliNutrition(KANCHIPURAM_IDLI_META.baseServings, true, false)
      .perServing.fatG,
    fibreG: calculateKanchipuramIdliNutrition(KANCHIPURAM_IDLI_META.baseServings, true, false)
      .perServing.fibreG,
  },
  faqs: KANCHIPURAM_IDLI_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};

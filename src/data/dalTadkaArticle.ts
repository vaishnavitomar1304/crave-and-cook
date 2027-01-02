import {
  PUNJABI_CHHOLE_IMAGES,
  PUNJABI_CHHOLE_META,
  PUNJABI_CHHOLE_PATH,
} from './punjabiChholeMasalaArticle';
import {
  PUNJABI_RAJMA_IMAGES,
  PUNJABI_RAJMA_META,
  PUNJABI_RAJMA_PATH,
} from './punjabiRajmaMasalaArticle';
import {
  EGGPLANT_PARMESAN_IMAGES,
  EGGPLANT_PARMESAN_META,
  EGGPLANT_PARMESAN_PATH,
} from './eggplantParmesanArticle';
import {
  VEGETABLE_LASAGNA_IMAGES,
  VEGETABLE_LASAGNA_META,
  VEGETABLE_LASAGNA_PATH,
} from './vegetableLasagnaArticle';
import {
  INDORI_POHA_IMAGES,
  INDORI_POHA_META,
  INDORI_POHA_PATH,
} from './indoriPohaArticle';
import {
  KANCHIPURAM_IDLI_IMAGES,
  KANCHIPURAM_IDLI_META,
  KANCHIPURAM_IDLI_PATH,
} from './kanchipuramIdliArticle';
import type {Recipe} from './recipes';

export type DalTadkaLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const DAL_TADKA_SLUG = 'dal-tadka-recipe';
export const DAL_TADKA_PATH =
  '/recipes/category/lunch/indian-lunch-recipes/dal-tadka-recipe';

export const DAL_TADKA_IMAGES = {
  hero: '/src/assets/images/dal_tadka_hero_1798911367034.jpg',
  ingredients: '/src/assets/images/dal_tadka_ingredients_1798911367621.jpg',
  stepSoaking: '/src/assets/images/dal_tadka_step_soaking_1798914109399.jpg',
  stepPressureCook: '/src/assets/images/dal_tadka_step_pressure_cook_1798914109185.jpg',
  stepCookedDal: '/src/assets/images/dal_tadka_cooked_dal_1798911369207.jpg',
  stepGoldenOnions: '/src/assets/images/dal_tadka_step_golden_onions_1798914112111.jpg',
  stepFirstMasala: '/src/assets/images/dal_tadka_first_masala_1798911369490.jpg',
  stepSimmering: '/src/assets/images/dal_tadka_simmering_1798911369144.jpg',
  stepGheeTempering: '/src/assets/images/dal_tadka_step_ghee_tempering_1798914111502.jpg',
  stepSecondTadka: '/src/assets/images/dal_tadka_second_tadka_1798911372222.jpg',
} as const;

export const DAL_TADKA_META = {
  slug: DAL_TADKA_SLUG,
  path: DAL_TADKA_PATH,
  title: 'Dal Tadka Recipe (Restaurant-Style & Easy)',
  titleHi: 'दाल तड़का रेसिपी (रेस्टोरेंट स्टाइल और आसान)',
  seoTitle: 'Dal Tadka Recipe (Restaurant-Style & Easy) | CRAVE & COOK',
  seoTitleHi: 'दाल तड़का रेसिपी (रेस्टोरेंट स्टाइल और आसान) | CRAVE & COOK',
  metaDescription:
    'Make authentic restaurant-style yellow Punjabi Dal Tadka at home with soft, lightly mashed toor dal, a golden onion-tomato masala, and a sizzling second desi ghee tadka with garlic, jeera, hing, and red chillies.',
  metaDescriptionHi:
    'घर पर बनाएं असली रेस्टोरेंट और ढाबा स्टाइल पंजाबी दाल तड़का—नरम, हल्की मैश की हुई तूर दाल, सुनहरे प्याज़-टमाटर मसाले और देसी घी, लहसुन, जीरा, हींग व लाल मिर्च के दूसरे तड़के के साथ।',
  shortSummary:
    'Creamy, comforting restaurant-style Punjabi yellow dal tadka made with soaked toor dal, a flavourful onion-tomato first tadka, and a sizzling second desi ghee tempering of golden garlic, jeera, hing, and Kashmiri red chilli.',
  shortSummaryHi:
    'भिगोई हुई तूर दाल, स्वादिष्ट प्याज़-टमाटर के पहले तड़के और शुद्ध देसी घी में लहसुन, जीरा, हींग व कश्मीरी लाल मिर्च के दूसरे स्मोकी तड़के से बनी असली ढाबा स्टाइल पीली दाल तड़का।',
  primaryKeyword: 'Dal Tadka Recipe',
  secondaryKeywords: [
    'Restaurant style dal tadka',
    'Dhaba style yellow dal tadka',
    'Punjabi dal tadka recipe',
    'Toor dal tadka with double tadka',
    'Easy Indian lunch dal recipe',
    'Yellow dal tadka with jeera rice',
  ],
  categoryName: 'Lunch Recipes',
  categoryNameHi: 'लंच रेसिपीज़',
  categorySlug: 'lunch',
  subcategoryName: 'Indian Lunch Recipes',
  subcategoryNameHi: 'इंडियन लंच रेसिपीज़',
  subcategorySlug: 'indian-lunch-recipes',
  cuisine: 'Indian / Punjabi',
  cuisineHi: 'इंडियन / पंजाबी',
  course: 'Main Course / Lunch',
  courseHi: 'मुख्य व्यंजन / लंच',
  difficulty: 'Easy' as const,
  difficultyHi: 'आसान',
  dietaryLabel: 'Vegetarian · Naturally Gluten-Free',
  dietaryLabelHi: 'शाकाहारी · प्राकृतिक रूप से ग्लूटेन-फ्री',
  /**
   * Verified non-overlapping timing set:
   * - Prep & Soak: 20 mins (20-30 min toor dal soak; chop onion, tomato, garlic, ginger & chillies during the soak -> 10 mins active prep)
   * - Cook Time: 30 mins (15 mins pressure cooking 3-4 whistles + natural release; 12 mins first tadka & simmering; 3 mins second desi ghee tadka & 2-min covered rest)
   * - Total Elapsed Time: 50 mins (30 mins active cooking once dal is soaked)
   */
  prepMinutes: 20,
  activePrepMinutes: 10,
  soakRange: '20–30 mins',
  soakRangeHi: '20–30 मिनट',
  cookMinutes: 30,
  totalMinutes: 50,
  baseServings: 4,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  heroAlt: {
    en: 'Hammered brass handi bowl filled with restaurant-style yellow Punjabi Dal Tadka topped with desi ghee tadka, golden garlic slices, cumin seeds, whole red chillies, and fresh coriander alongside jeera rice, sliced red onions, and lemon wedges',
    hi: 'पीतल की हांडी में परोसी गई रेस्टोरेंट स्टाइल पीली पंजाबी दाल तड़का, ऊपर देसी घी, सुनहरे लहसुन, जीरा, साबुत लाल मिर्च और ताज़ा धनिया, साथ में जीरा राइस, कटे प्याज़ और नींबू',
  },
  ingredientsAlt: {
    en: 'Overhead view of Dal Tadka ingredients on a wooden countertop including yellow toor dal, chopped red onions, chopped tomatoes, minced and sliced garlic, grated ginger, slit green chillies, whole dried red chillies, cumin seeds, hing, spice powders, fresh coriander, and desi ghee',
    hi: 'दाल तड़का की सामग्री: पीली तूर दाल, बारीक कटा प्याज़, कटे टमाटर, बारीक व पतला कटा लहसुन, कद्दूकस अदरक, हरी मिर्च, साबुत लाल मिर्च, जीरा, हींग, मसाले, ताज़ा धनिया और शुद्ध देसी घी',
  },
  tags: [
    'Dal Tadka',
    'Punjabi Dal',
    'Dhaba Style',
    'Indian Lunch',
    'Toor Dal',
    'Vegetarian & Gluten-Free',
  ],
};

/**
 * Exact readable personal story from user-supplied screenshot.
 * No cut-off ending sentences invented.
 */
export const DAL_TADKA_ABOUT: {
  heading: BilingualText;
  paragraphs: BilingualText[];
} = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  paragraphs: [
    {
      en: 'I make this restaurant-style dal tadka at least once a week because it is the one dish my papa loves the most when I cook it. He usually asks for this yellow dal tadka with hot jeera rice, ghee on top, and sliced onions on the side.',
      hi: 'मैं यह रेस्टोरेंट-स्टाइल दाल तड़का हफ्ते में कम से कम एक बार ज़रूर बनाती हूँ क्योंकि जब मैं इसे पकाती हूँ, तो मेरे पापा को यह डिश सबसे ज़्यादा पसंद आती है। वह अक्सर यह पीली दाल तड़का गरमागरम जीरा राइस, ऊपर से घी और साथ में कटे प्याज़ के साथ मांगते हैं।',
    },
    {
      en: 'Plain toor dal used to taste simple until I started doing a double tadka in pure desi ghee with garlic, jeera, hing, and red chillies. That quick smoky tadka completely changes the flavour and gives it an authentic dhaba style dal tadka taste.',
      hi: 'पहले सादी तूर दाल का स्वाद बिल्कुल साधारण लगता था, जब तक मैंने शुद्ध देसी घी में लहसुन, जीरा, हींग और लाल मिर्च का डबल तड़का लगाना शुरू नहीं किया। वह झटपट लगने वाला स्मोकी तड़का स्वाद को पूरी तरह बदल देता है और इसे असली ढाबा स्टाइल दाल तड़का का स्वाद देता है।',
    },
    {
      en: 'The smell of garlic in ghee fills the whole house, and everyone reaches the table right away. This easy Punjabi dal tadka recipe gets ready fast.',
      hi: 'घी में भुने लहसुन की खुशबू पूरे घर में फैल जाती है और सब तुरंत खाने की मेज़ पर आ जाते हैं। यह आसान पंजाबी दाल तड़का रेसिपी जल्दी बनकर तैयार हो जाती है।',
    },
  ],
};

export interface DalTadkaQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

export const DAL_TADKA_QUICK_JUMP: DalTadkaQuickJumpItem[] = [
  {
    id: 'serving-calculator',
    label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'},
    iconKey: 'calculator',
  },
  {
    id: 'grams-converter',
    label: {en: 'Grams to Cups', hi: 'ग्राम से कप कन्वर्टर'},
    iconKey: 'scale',
  },
  {
    id: 'ingredients-section',
    label: {en: 'Ingredients', hi: 'सामग्री'},
    iconKey: 'list',
  },
  {
    id: 'step-by-step-recipe',
    label: {en: 'Step-by-Step Recipe', hi: 'स्टेप-बाय-स्टेप रेसिपी'},
    iconKey: 'recipe',
  },
  {
    id: 'nutrition-calculator',
    label: {en: 'Nutrition Calculator', hi: 'न्यूट्रिशन कैलकुलेटर'},
    iconKey: 'nutrition',
  },
];

export type DalTadkaIngredientGroupKey = 'boiling' | 'firstTadka' | 'secondTadka';

export interface DalTadkaIngredient {
  id: string;
  group: DalTadkaIngredientGroupKey;
  name: BilingualText;
  baseQty: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'count' | 'inch';
  cupHintEn?: string;
  cupHintHi?: string;
  note?: BilingualText;
}

export const DAL_TADKA_INGREDIENT_GROUPS: {
  key: DalTadkaIngredientGroupKey;
  title: BilingualText;
}[] = [
  {
    key: 'boiling',
    title: {
      en: 'For Pressure-Cooking the Toor Dal',
      hi: 'तूर दाल उबालने के लिए',
    },
  },
  {
    key: 'firstTadka',
    title: {
      en: 'For the First Onion-Tomato Masala Tadka',
      hi: 'पहले प्याज़-टमाटर मसाला तड़के के लिए',
    },
  },
  {
    key: 'secondTadka',
    title: {
      en: 'For the Second Desi Ghee Smoky Tadka',
      hi: 'दूसरे देसी घी स्मोकी तड़के के लिए',
    },
  },
];

export const DAL_TADKA_INGREDIENTS: DalTadkaIngredient[] = [
  // Group 1: Pressure-Cooking the Dal
  {
    id: 'toor-dal',
    group: 'boiling',
    name: {en: 'Toor dal (arhar dal / split yellow pigeon peas)', hi: 'तूर दाल (अरहर दाल)'},
    baseQty: 200,
    unit: 'g',
    cupHintEn: '1 cup',
    cupHintHi: '1 कप',
    note: {en: 'rinsed 3–4 times & soaked 20–30 mins', hi: '3–4 बार धोकर 20–30 मिनट भिगोई हुई'},
  },
  {
    id: 'cooking-water',
    group: 'boiling',
    name: {en: 'Water (for pressure cooking)', hi: 'पानी (दाल उबालने के लिए)'},
    baseQty: 720,
    unit: 'ml',
    cupHintEn: '3 cups',
    cupHintHi: '3 कप',
  },
  {
    id: 'boil-turmeric',
    group: 'boiling',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseQty: 0.5,
    unit: 'tsp',
  },
  {
    id: 'boil-salt',
    group: 'boiling',
    name: {en: 'Salt (for boiling dal)', hi: 'नमक (दाल उबालने के लिए)'},
    baseQty: 0.75,
    unit: 'tsp',
    note: {en: 'adjust to taste', hi: 'स्वादानुसार'},
  },
  {
    id: 'boil-ghee',
    group: 'boiling',
    name: {en: 'Pure desi ghee (for pressure cooker)', hi: 'शुद्ध देसी घी (उबालते समय)'},
    baseQty: 1,
    unit: 'tsp',
    note: {en: 'prevents excess frothing while whistling', hi: 'सीटी के समय झाग बाहर आने से रोकता है'},
  },

  // Group 2: First Onion-Tomato Masala Tadka
  {
    id: 'first-ghee',
    group: 'firstTadka',
    name: {en: 'Desi ghee (or neutral cooking oil)', hi: 'देसी घी (या सामान्य कुकिंग ऑयल)'},
    baseQty: 1,
    unit: 'tbsp',
  },
  {
    id: 'first-jeera',
    group: 'firstTadka',
    name: {en: 'Cumin seeds (jeera)', hi: 'साबुत जीरा'},
    baseQty: 1,
    unit: 'tsp',
  },
  {
    id: 'first-hing',
    group: 'firstTadka',
    name: {en: 'Asafoetida (hing)', hi: 'हींग'},
    baseQty: 0.25,
    unit: 'tsp',
  },
  {
    id: 'red-onion',
    group: 'firstTadka',
    name: {en: 'Red onion', hi: 'लाल प्याज़'},
    baseQty: 100,
    unit: 'g',
    cupHintEn: '1 medium, finely chopped',
    cupHintHi: '1 मध्यम, बारीक कटा हुआ',
  },
  {
    id: 'minced-garlic',
    group: 'firstTadka',
    name: {en: 'Garlic cloves (for first tadka)', hi: 'लहसुन की कलियाँ (पहले तड़के के लिए)'},
    baseQty: 4,
    unit: 'count',
    note: {en: 'finely minced (about 12 g)', hi: 'बारीक कटा हुआ (लगभग 12 ग्राम)'},
  },
  {
    id: 'fresh-ginger',
    group: 'firstTadka',
    name: {en: 'Fresh ginger', hi: 'ताज़ा अदरक'},
    baseQty: 1,
    unit: 'inch',
    note: {en: 'peeled and finely grated (about 8 g)', hi: 'छीलकर बारीक कद्दूकस किया हुआ (लगभग 8 ग्राम)'},
  },
  {
    id: 'green-chillies',
    group: 'firstTadka',
    name: {en: 'Green chillies', hi: 'हरी मिर्च'},
    baseQty: 2,
    unit: 'count',
    note: {en: 'slit lengthwise, adjust to spice level', hi: 'लंबाई में चीरी हुई, तीखेपन अनुसार'},
  },
  {
    id: 'ripe-tomatoes',
    group: 'firstTadka',
    name: {en: 'Ripe red tomatoes', hi: 'पके लाल टमाटर'},
    baseQty: 160,
    unit: 'g',
    cupHintEn: '2 medium, finely chopped',
    cupHintHi: '2 मध्यम, बारीक कटे हुए',
  },
  {
    id: 'masala-turmeric',
    group: 'firstTadka',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseQty: 0.25,
    unit: 'tsp',
  },
  {
    id: 'coriander-powder',
    group: 'firstTadka',
    name: {en: 'Coriander powder (dhania powder)', hi: 'धनिया पाउडर'},
    baseQty: 1,
    unit: 'tsp',
  },
  {
    id: 'first-kashmiri-chilli',
    group: 'firstTadka',
    name: {en: 'Kashmiri red chilli powder', hi: 'कश्मीरी लाल मिर्च पाउडर'},
    baseQty: 0.5,
    unit: 'tsp',
  },
  {
    id: 'masala-salt',
    group: 'firstTadka',
    name: {en: 'Salt (for onion-tomato masala)', hi: 'नमक (मसाले के लिए)'},
    baseQty: 0.25,
    unit: 'tsp',
    note: {en: 'plus more to taste after simmering', hi: 'उबलने के बाद स्वादानुसार संतुलित करें'},
  },
  {
    id: 'warm-water',
    group: 'firstTadka',
    name: {en: 'Warm water (to adjust dal thickness)', hi: 'गुनगुना पानी (दाल की गाढ़ापन संतुलित करने के लिए)'},
    baseQty: 120,
    unit: 'ml',
    cupHintEn: '½ cup',
    cupHintHi: '½ कप',
  },
  {
    id: 'garam-masala',
    group: 'firstTadka',
    name: {en: 'Garam masala', hi: 'गरम मसाला'},
    baseQty: 0.25,
    unit: 'tsp',
  },
  {
    id: 'kasuri-methi',
    group: 'firstTadka',
    name: {en: 'Kasuri methi (dried fenugreek leaves)', hi: 'कसूरी मेथी'},
    baseQty: 1,
    unit: 'tsp',
    note: {en: 'optional, lightly crushed between palms', hi: 'वैकल्पिक, हथेलियों से हल्का मसलकर'},
  },
  {
    id: 'fresh-coriander',
    group: 'firstTadka',
    name: {en: 'Fresh coriander leaves (dhania)', hi: 'ताज़ा हरा धनिया'},
    baseQty: 3,
    unit: 'tbsp',
    note: {en: 'finely chopped, divided for simmering & garnish', hi: 'बारीक कटा हुआ, पकाने और गार्निश के लिए'},
  },

  // Group 3: Second Desi Ghee Smoky Tadka
  {
    id: 'second-ghee',
    group: 'secondTadka',
    name: {en: 'Pure desi ghee (for second tadka)', hi: 'शुद्ध देसी घी (दूसरे तड़के के लिए)'},
    baseQty: 2,
    unit: 'tbsp',
  },
  {
    id: 'second-jeera',
    group: 'secondTadka',
    name: {en: 'Cumin seeds (jeera)', hi: 'साबुत जीरा'},
    baseQty: 0.5,
    unit: 'tsp',
  },
  {
    id: 'second-hing',
    group: 'secondTadka',
    name: {en: 'Asafoetida (hing)', hi: 'हींग'},
    baseQty: 0.25,
    unit: 'tsp',
  },
  {
    id: 'sliced-garlic',
    group: 'secondTadka',
    name: {en: 'Garlic cloves (for second tadka)', hi: 'लहसुन की कलियाँ (दूसरे तड़के के लिए)'},
    baseQty: 4,
    unit: 'count',
    note: {en: 'thinly sliced (about 12 g)', hi: 'पतले स्लाइस किए हुए (लगभग 12 ग्राम)'},
  },
  {
    id: 'dried-red-chillies',
    group: 'secondTadka',
    name: {en: 'Whole dried red chillies (sabut lal mirch)', hi: 'साबुत सूखी लाल मिर्च'},
    baseQty: 2,
    unit: 'count',
    note: {en: 'stems trimmed', hi: 'डंठल हटाए हुए'},
  },
  {
    id: 'second-kashmiri-chilli',
    group: 'secondTadka',
    name: {en: 'Kashmiri red chilli powder', hi: 'कश्मीरी लाल मिर्च पाउडर'},
    baseQty: 0.75,
    unit: 'tsp',
    note: {en: 'added off the heat for bright red colour', hi: 'गैस बंद करके डालें ताकि रंग चमकीला लाल रहे'},
  },
];

export interface DalTadkaEquipmentItem {
  name: BilingualText;
  purpose: BilingualText;
  iconKey: 'cooker' | 'kadai' | 'tadkaPan' | 'bowl' | 'ladle' | 'board';
}

export const DAL_TADKA_EQUIPMENT: DalTadkaEquipmentItem[] = [
  {
    name: {en: '3-Litre Pressure Cooker', hi: '3-लीटर प्रेशर कुकर'},
    purpose: {
      en: 'Cooks soaked toor dal soft and creamy in 3 to 4 whistles on medium heat.',
      hi: 'भीगी हुई तूर दाल को मध्यम आंच पर 3 से 4 सीटी में मुलायम और क्रीमी पकाने के लिए।',
    },
    iconKey: 'cooker',
  },
  {
    name: {en: 'Heavy-Bottomed Kadhai or Deep Pan', hi: 'भारी तले की कड़ाही या गहरा पैन'},
    purpose: {
      en: 'Roasts onions to light golden evenly and simmers the mashed dal without sticking.',
      hi: 'प्याज़ को बिना जले हल्का सुनहरा भूनने और दाल को समान रूप से उबालने के लिए।',
    },
    iconKey: 'kadai',
  },
  {
    name: {en: 'Small Tadka Pan (Vaghar Pan)', hi: 'छोटा तड़का पैन'},
    purpose: {
      en: 'Tempers pure desi ghee, garlic slices, jeera, hing, and red chillies for the final smoky tadka.',
      hi: 'शुद्ध देसी घी में लहसुन, जीरा, हींग और लाल मिर्च का अंतिम स्मोकी तड़का लगाने के लिए।',
    },
    iconKey: 'tadkaPan',
  },
  {
    name: {en: 'Mixing & Soaking Bowl', hi: 'भिगोने का बाउल'},
    purpose: {
      en: 'For rinsing toor dal 3 to 4 times and soaking it cleanly for 20 to 30 minutes.',
      hi: 'तूर दाल को 3–4 बार धोकर 20–30 मिनट भिगोने के लिए।',
    },
    iconKey: 'bowl',
  },
  {
    name: {en: 'Wooden Ladle or Hand Whisk (Mathani)', hi: 'लकड़ी की करछी या मथनी'},
    purpose: {
      en: 'Lightly mashes the pressure-cooked dal so it turns thick and velvety instead of watery.',
      hi: 'उबली दाल को हल्का मैश करने के लिए ताकि दाल पतली नहीं बल्कि गाढ़ी और क्रीमी बने।',
    },
    iconKey: 'ladle',
  },
  {
    name: {en: 'Serving Bowl with Lid', hi: 'ढक्कन वाला सर्विंग बाउल या हांडी'},
    purpose: {
      en: 'Covers the dal for 2 minutes after pouring the second tadka to trap the smoky aroma.',
      hi: 'दूसरा तड़का डालने के बाद दाल को 2 मिनट ढककर खुशबू अंदर लॉक करने के लिए।',
    },
    iconKey: 'board',
  },
];

export interface DalTadkaStep {
  stepNumber: number;
  stage: BilingualText;
  title: BilingualText;
  duration: BilingualText;
  heatLevel: BilingualText;
  instruction: BilingualText;
  image: string;
  imageAlt: BilingualText;
}

export const DAL_TADKA_STEPS: DalTadkaStep[] = [
  {
    stepNumber: 1,
    stage: {
      en: 'Prep & Soak',
      hi: 'तैयारी और भिगोना',
    },
    title: {
      en: 'Rinse and Soak the Toor Dal',
      hi: 'तूर दाल धोएं और भिगोएं',
    },
    duration: {
      en: '20–30 mins soak',
      hi: '20–30 मिनट भिगोना',
    },
    heatLevel: {
      en: 'No heat',
      hi: 'बिना आंच के',
    },
    instruction: {
      en: 'Rinse 1 cup (200 g) toor dal 3 to 4 times until the water runs mostly clear, then soak it in fresh water for 20 to 30 minutes. While the dal soaks, chop the onion, tomatoes, garlic, ginger, green chillies, and coriander so everything is ready.',
      hi: '1 कप (200 ग्राम) तूर दाल को 3 से 4 बार पानी से अच्छी तरह धो लें जब तक पानी लगभग साफ न दिखे, फिर साफ पानी में 20 से 30 मिनट भिगो दें। इस दौरान प्याज़, टमाटर, लहसुन, अदरक, हरी मिर्च और हरा धनिया काटकर तैयार रखें।',
    },
    image: DAL_TADKA_IMAGES.stepSoaking,
    imageAlt: {
      en: 'Washed yellow toor dal soaking in clear water inside a stainless steel bowl beside finely chopped onion, tomatoes, garlic, ginger, and slit green chillies',
      hi: 'स्टील के बाउल में साफ पानी में भीगती पीली तूर दाल, पास में कटा प्याज़, टमाटर, लहसुन, अदरक और चीरी हरी मिर्च',
    },
  },
  {
    stepNumber: 2,
    stage: {
      en: 'Cooking the Dal',
      hi: 'दाल पकाना',
    },
    title: {
      en: 'Pressure-Cook the Soaked Dal',
      hi: 'भीगी हुई दाल को प्रेशर कुक करें',
    },
    duration: {
      en: '15 mins',
      hi: '15 मिनट',
    },
    heatLevel: {
      en: 'Medium heat (3–4 whistles)',
      hi: 'मध्यम आंच (3–4 सीटी)',
    },
    instruction: {
      en: 'Drain the soaked dal into a 3-litre pressure cooker with 3 cups (720 ml) water, ½ tsp turmeric, ¾ tsp salt, and 1 tsp desi ghee. Pressure-cook on medium heat for 3 to 4 whistles until soft. Turn off the flame and let the pressure release naturally.',
      hi: 'भीगी हुई दाल का पानी छानकर 3-लीटर प्रेशर कुकर में डालें और 3 कप (720 मि.ली.) पानी, ½ छोटा चम्मच हल्दी, ¾ छोटा चम्मच नमक व 1 छोटा चम्मच देसी घी मिलाएं। मध्यम आंच पर 3 से 4 सीटी आने तक पकाएं। गैस बंद करें और प्रेशर अपने-आप निकलने दें।',
    },
    image: DAL_TADKA_IMAGES.stepPressureCook,
    imageAlt: {
      en: 'Soaked yellow toor dal in a stainless steel pressure cooker with golden turmeric water, salt, and a glistening swirl of desi ghee ready to cook',
      hi: 'स्टील प्रेशर कुकर में भीगी तूर दाल, हल्दी वाला पानी, नमक और देसी घी, प्रेशर कुक होने के लिए तैयार',
    },
  },
  {
    stepNumber: 3,
    stage: {
      en: 'Dal Texture',
      hi: 'दाल की बनावट',
    },
    title: {
      en: 'Lightly Mash the Boiled Dal',
      hi: 'उबली हुई दाल को हल्का मैश करें',
    },
    duration: {
      en: '1 min',
      hi: '1 मिनट',
    },
    heatLevel: {
      en: 'Off heat',
      hi: 'गैस बंद',
    },
    instruction: {
      en: 'Open the cooker once all pressure has dropped and check that the lentils press easily between your fingers. Lightly mash the warm dal with the back of a ladle for 15 to 20 seconds. Gentle mashing gives yellow dal tadka a thick, creamy body instead of turning watery.',
      hi: 'प्रेशर पूरी तरह निकलने पर ढक्कन खोलें और देखें कि दाल के दाने उंगली से दबाने पर आसानी से मैश हो रहे हैं। अब करछी के पिछले हिस्से से गरम दाल को 15 से 20 सेकंड हल्का मैश करें। हल्की मैशिंग से पीली दाल तड़का पतली नहीं होती बल्कि गाढ़ी और क्रीमी बनती है।',
    },
    image: DAL_TADKA_IMAGES.stepCookedDal,
    imageAlt: {
      en: 'Softly pressure-cooked golden yellow toor dal lightly mashed inside a stainless steel pressure cooker with a wooden ladle resting beside it',
      hi: 'स्टेनलेस स्टील प्रेशर कुकर में नरम और हल्की मैश की हुई सुनहरी पीली तूर दाल, पास में लकड़ी की करछी',
    },
  },
  {
    stepNumber: 4,
    stage: {
      en: 'First Tadka Base',
      hi: 'पहला तड़का बेस',
    },
    title: {
      en: 'Sauté Onions, Garlic, and Ginger',
      hi: 'प्याज़, लहसुन और अदरक भूनें',
    },
    duration: {
      en: '6 mins',
      hi: '6 मिनट',
    },
    heatLevel: {
      en: 'Medium heat',
      hi: 'मध्यम आंच',
    },
    instruction: {
      en: 'Heat 1 tbsp desi ghee in a kadhai over medium heat, then crackle 1 tsp cumin seeds and ¼ tsp hing. Sauté 1 medium finely chopped onion for 5 to 6 minutes until light golden, not dark brown. Add 4 minced garlic cloves, 1-inch grated ginger, and 2 slit green chillies for 20 to 30 seconds until fragrant.',
      hi: 'भारी कड़ाही में मध्यम आंच पर 1 बड़ा चम्मच देसी घी गरम करें और 1 छोटा चम्मच जीरा व ¼ छोटा चम्मच हींग चटकाएं। 1 मध्यम बारीक कटा प्याज़ डालकर 5 से 6 मिनट हल्का सुनहरा होने तक भूनें, गहरा भूरा न करें। अब 4 बारीक कटे लहसुन, 1 इंच कद्दूकस अदरक और 2 चीरी हरी मिर्च डालकर 20 से 30 सेकंड खुशबू आने तक भूनें।',
    },
    image: DAL_TADKA_IMAGES.stepGoldenOnions,
    imageAlt: {
      en: 'Finely chopped onions sautéed to a light golden colour with toasted cumin seeds, minced garlic, grated ginger, and slit green chillies in a stainless steel kadhai',
      hi: 'स्टील की कड़ाही में जीरा, बारीक कटे लहसुन, कद्दूकस अदरक और हरी मिर्च के साथ हल्के सुनहरे भुने प्याज़',
    },
  },
  {
    stepNumber: 5,
    stage: {
      en: 'Onion-Tomato Masala',
      hi: 'प्याज़-टमाटर मसाला',
    },
    title: {
      en: 'Cook the Tomatoes and Ground Spices',
      hi: 'टमाटर और सूखे मसाले पकाएं',
    },
    duration: {
      en: '4 mins',
      hi: '4 मिनट',
    },
    heatLevel: {
      en: 'Medium, then low heat',
      hi: 'मध्यम, फिर धीमी आंच',
    },
    instruction: {
      en: 'Add 2 medium finely chopped tomatoes and ¼ tsp salt to the kadhai. Cook on medium heat for 3 to 4 minutes, mashing gently until soft and glossy. Lower the flame to minimum and stir in ¼ tsp turmeric, 1 tsp coriander powder, and ½ tsp Kashmiri red chilli powder for 30 seconds so the spices bloom without burning.',
      hi: 'कड़ाही में 2 मध्यम बारीक कटे टमाटर और ¼ छोटा चम्मच नमक डालें। मध्यम आंच पर 3 से 4 मिनट तक हल्का मैश करते हुए नरम और चमकदार होने तक पकाएं। अब आंच बिल्कुल धीमी कर दें और ¼ छोटा चम्मच हल्दी, 1 छोटा चम्मच धनिया पाउडर व ½ छोटा चम्मच कश्मीरी लाल मिर्च पाउडर डालकर 30 सेकंड भून लें।',
    },
    image: DAL_TADKA_IMAGES.stepFirstMasala,
    imageAlt: {
      en: 'First tadka onion-tomato masala with softened red tomatoes, golden onions, slit green chillies, and bloomed Indian spices glistening inside a stainless steel kadhai',
      hi: 'स्टील की कड़ाही में नरम पके लाल टमाटर, सुनहरे प्याज़, हरी मिर्च और भुने हुए मसालों का पहला तड़का मसाला',
    },
  },
  {
    stepNumber: 6,
    stage: {
      en: 'Simmering the Dal',
      hi: 'दाल उबालना',
    },
    title: {
      en: 'Combine the Dal, Adjust Consistency, and Simmer',
      hi: 'दाल मिलाएं, गाढ़ापन संतुलित करें और उबालें',
    },
    duration: {
      en: '5 mins',
      hi: '5 मिनट',
    },
    heatLevel: {
      en: 'Medium-low heat',
      hi: 'मध्यम-धीमी आंच',
    },
    instruction: {
      en: 'Pour the mashed dal and ½ cup (120 ml) warm water into the masala until smooth and velvety. Simmer uncovered on medium-low heat for 4 to 5 minutes, stirring occasionally. Stir in ¼ tsp garam masala, 1 tsp crushed kasuri methi (optional), and 2 tbsp chopped coriander, check salt, and transfer to a serving bowl.',
      hi: 'हल्की मैश की हुई दाल और कुकर में घुमाया हुआ ½ कप (120 मि.ली.) गुनगुना पानी मसाले में मिलाएं ताकि गाढ़ापन क्रीमी और स्मूद हो जाए। मध्यम-धीमी आंच पर 4 से 5 मिनट बीच-बीच में चलाते हुए उबालें। अब ¼ छोटा चम्मच गरम मसाला, 1 छोटा चम्मच मसली कसूरी मेथी (वैकल्पिक) और 2 बड़े चम्मच हरा धनिया मिलाकर नमक चखें और दाल को सर्विंग बाउल में निकाल लें।',
    },
    image: DAL_TADKA_IMAGES.stepSimmering,
    imageAlt: {
      en: 'Creamy golden-yellow Punjabi toor dal gently simmering inside a stainless steel kadhai with soft red tomato flecks and chopped fresh green coriander leaves',
      hi: 'कड़ाही में हल्के उबाल पर पकती गाढ़ी क्रीमी पीली पंजाबी दाल, जिसमें टमाटर और ताज़ा हरा धनिया मिला है',
    },
  },
  {
    stepNumber: 7,
    stage: {
      en: 'Second Desi Ghee Tadka',
      hi: 'दूसरा देसी घी तड़का',
    },
    title: {
      en: 'Prepare the Final Desi Ghee Smoky Tadka',
      hi: 'शुद्ध देसी घी का दूसरा स्मोकी तड़का तैयार करें',
    },
    duration: {
      en: '1 min',
      hi: '1 मिनट',
    },
    heatLevel: {
      en: 'Medium-low, then heat OFF',
      hi: 'मध्यम-धीमी, फिर गैस बंद',
    },
    instruction: {
      en: 'Heat 2 tbsp pure desi ghee in a tadka pan over medium-low heat and crackle ½ tsp cumin seeds and 2 whole dried red chillies. Swirl in 4 thinly sliced garlic cloves for 20 to 30 seconds until light golden. Add ¼ tsp hing, switch off the heat, and stir in ¾ tsp Kashmiri red chilli powder so the tadka stays bright red.',
      hi: 'परोसने से ठीक पहले छोटे तड़का पैन में मध्यम-धीमी आंच पर 2 बड़े चम्मच शुद्ध देसी घी गरम करके ½ छोटा चम्मच जीरा और 2 साबुत सूखी लाल मिर्च चटकाएं। अब 4 पतले स्लाइस लहसुन डालकर सिर्फ 20 से 30 सेकंड हल्का सुनहरा होने तक घुमाएं। ¼ छोटा चम्मच हींग डालें, तुरंत गैस बंद करें और ¾ छोटा चम्मच कश्मीरी लाल मिर्च पाउडर मिलाएं ताकि तड़का चमकीला लाल रहे।',
    },
    image: DAL_TADKA_IMAGES.stepGheeTempering,
    imageAlt: {
      en: 'Sizzling bright red desi ghee tadka inside a small black iron tadka pan with toasted cumin seeds, light golden garlic slices, whole dried red chillies, and Kashmiri red chilli',
      hi: 'छोटे लोहे के तड़का पैन में चमकीला लाल शुद्ध देसी घी तड़का—भुना जीरा, हल्के सुनहरे लहसुन स्लाइस, साबुत सूखी लाल मिर्च और कश्मीरी मिर्च',
    },
  },
  {
    stepNumber: 8,
    stage: {
      en: 'Garnish & Serve',
      hi: 'गार्निश और परोसना',
    },
    title: {
      en: 'Pour Over the Dal, Rest Covered, and Serve Hot',
      hi: 'दाल पर तड़का डालें, 2 मिनट ढकें और गरमागरम परोसें',
    },
    duration: {
      en: '2 mins resting',
      hi: '2 मिनट ढककर रखना',
    },
    heatLevel: {
      en: 'Do not boil',
      hi: 'उबालें नहीं',
    },
    instruction: {
      en: 'Spoon the sizzling smoky ghee tadka immediately over the hot yellow dal—do not boil the dal after adding it. Cover the serving bowl with a lid for 2 minutes to trap the authentic dhaba-style aroma. Uncover, garnish with the remaining 1 tbsp fresh coriander, and serve hot with jeera rice, extra ghee, and sliced onions.',
      hi: 'गरमागरम स्मोकी घी तड़के को तुरंत पीली दाल के ऊपर फैला दें—अंतिम तड़का डालने के बाद दाल को बिल्कुल न उबालें। असली ढाबा-स्टाइल खुशबू अंदर लॉक करने के लिए बाउल को 2 मिनट ढककर रख दें। ढक्कन हटाएं, बचा हुआ 1 बड़ा चम्मच हरा धनिया छिड़कें और गरमागरम जीरा राइस, थोड़े घी व कटे प्याज़ के साथ परोसें।',
    },
    image: DAL_TADKA_IMAGES.stepSecondTadka,
    imageAlt: {
      en: 'Finished restaurant-style yellow Dal Tadka in a stoneware handi bowl swirled with bright red Kashmiri chilli desi ghee tempering, golden garlic slices, toasted cumin seeds, whole dried red chillies, and fresh coriander beside an iron tadka pan',
      hi: 'स्टोनवेयर हांडी में तैयार पीली दाल तड़का के ऊपर चमकीले लाल कश्मीरी मिर्च और शुद्ध देसी घी का दूसरा तड़का, सुनहरे लहसुन स्लाइस, जीरा, साबुत लाल मिर्च और ताज़ा धनिया, पास में लोहे का तड़का पैन',
    },
  },
];

/**
 * All 7 user-supplied cooking tips from the attached screenshots, preserved accurately
 * and aligned 100% with the developed recipe timings and heat instructions.
 */
export const DAL_TADKA_TIPS: {
  heading: BilingualText;
  tips: BilingualText[];
} = {
  heading: {
    en: 'My Cooking Tips',
    hi: 'मेरे कुकिंग टिप्स',
  },
  tips: [
    {
      en: 'Soak toor dal for 20 to 30 minutes: Cook it for 3 to 4 whistles on medium heat so it turns soft and creamy.',
      hi: 'तूर दाल को 20 से 30 मिनट भिगोएं: इसे मध्यम आंच पर 3 से 4 सीटी तक पकाएं ताकि दाल नरम और क्रीमी बने।',
    },
    {
      en: 'Mash the boiled dal lightly: Gentle mashing keeps yellow dal tadka thick instead of watery.',
      hi: 'उबली हुई दाल को हल्का मैश करें: हल्का मैश करने से पीली दाल तड़का पतली होने के बजाय गाढ़ी और मलाईदार बनी रहती है।',
    },
    {
      en: 'Cook onions to light golden: Fry onions for 5 to 6 minutes only; dark brown onions turn Punjabi dal tadka bitter.',
      hi: 'प्याज़ को हल्का सुनहरा ही भूनें: प्याज़ को केवल 5 से 6 मिनट तक भूनें; ज़्यादा गहरे भूरे प्याज़ पंजाबी दाल तड़का को कड़वा बना देते हैं।',
    },
    {
      en: 'Do not burn the garlic: Cook garlic for just 20 to 30 seconds until light golden and fragrant.',
      hi: 'लहसुन को जलने न दें: लहसुन को सिर्फ 20 से 30 सेकंड तक हल्का सुनहरा और खुशबूदार होने तक ही पकाएं।',
    },
    {
      en: 'Lower the flame for red chilli powder: Always turn off the heat before adding Kashmiri red chilli powder so the tadka stays bright red.',
      hi: 'लाल मिर्च पाउडर के लिए आंच कम या बंद रखें: दूसरे तड़के में कश्मीरी लाल मिर्च पाउडर डालने से पहले हमेशा गैस बंद कर दें ताकि तड़का चमकीला लाल बना रहे।',
    },
    {
      en: 'Use desi ghee for the second tadka: Hot ghee gives the real dhaba style dal tadka smell and taste.',
      hi: 'दूसरे तड़के के लिए देसी घी इस्तेमाल करें: गरम शुद्ध देसी घी से ही असली ढाबा स्टाइल दाल तड़का की खुशबू और स्वाद आता है।',
    },
    {
      en: 'Do not boil after the final tadka: Pour the smoky tadka right before serving and cover for 2 minutes to lock in the flavour.',
      hi: 'अंतिम तड़के के बाद दाल न उबालें: परोसने से ठीक पहले स्मोकी तड़का डालें और खुशबू अंदर लॉक करने के लिए 2 मिनट ढककर रख दें।',
    },
  ],
};

export const DAL_TADKA_STORAGE: {
  heading: BilingualText;
  items: {title: BilingualText; body: BilingualText}[];
} = {
  heading: {
    en: 'Storage & Reheating Instructions',
    hi: 'स्टोरेज और दोबारा गरम करने के निर्देश',
  },
  items: [
    {
      title: {en: 'Refrigerator Storage', hi: 'फ्रिज में स्टोर करें'},
      body: {
        en: 'Cool leftover dal tadka completely to room temperature within 2 hours, then transfer to an airtight glass or stainless steel container. It stays fresh in the refrigerator for 3 to 4 days.',
        hi: 'बची हुई दाल तड़का को 2 घंटे के भीतर कमरे के तापमान पर ठंडा होने दें और एयरटाइट कांच या स्टील के डिब्बे में भरकर रखें। यह फ्रिज में 3 से 4 दिन तक ताज़ी रहती है।',
      },
    },
    {
      title: {en: 'Freezer Storage', hi: 'फ्रीज़र में स्टोर करें'},
      body: {
        en: 'For longer storage, portion cooled dal into freezer-safe containers (leaving 1 inch of headspace) and freeze for up to 1 month. For best aroma, you can freeze the base simmered dal and pour a fresh desi ghee tadka after reheating.',
        hi: 'लंबे समय तक रखने के लिए ठंडी दाल को फ्रीज़र-सेफ डिब्बों में 1 महीने तक फ्रीज़ कर सकते हैं। सबसे बेहतरीन खुशबू के लिए आप पहले तड़के वाली दाल को फ्रीज़ कर लें और दोबारा गरम करने के बाद ऊपर से ताज़ा देसी घी तड़का लगाएं।',
      },
    },
    {
      title: {en: 'Reheating & Adjusting Thickness', hi: 'दोबारा गरम करना और गाढ़ापन सुधारना'},
      body: {
        en: 'Toor dal naturally thickens in the fridge. Add 2 to 4 tbsp hot water (or ½ cup for a full batch), stir well, and warm gently on low heat until simmering evenly. Avoid boiling aggressively if the second tadka is already mixed in.',
        hi: 'तूर दाल ठंडी होने पर अपने-आप गाढ़ी हो जाती है। दोबारा गरम करते समय 2 से 4 बड़े चम्मच गरम पानी मिलाएं और धीमी आंच पर हल्का चलाते हुए गरम करें। दूसरा तड़का पहले से मिला हो तो इसे तेज़ आंच पर न उबालें।',
      },
    },
    {
      title: {en: 'Serving Suggestions', hi: 'परोसने के सुझाव'},
      body: {
        en: 'Serve piping hot with steamed jeera rice, a spoonful of pure desi ghee on top, crisp sliced red onions, and lemon wedges. It also pairs beautifully with hot phulka roti, tandoori roti, lachha paratha, plain basmati rice, and roasted papad.',
        hi: 'गरमागरम जीरा राइस, ऊपर से थोड़ा शुद्ध देसी घी, कटे हुए लाल प्याज़ और नींबू के टुकड़ों के साथ परोसें। यह गरम फुल्का रोटी, तंदूरी रोटी, लच्छा पराठा, सादे बासमती चावल और भुने पापड़ के साथ भी लाजवाब लगती है।',
      },
    },
  ],
};

export interface DalTadkaFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

/**
 * Exact 12 FAQ questions from user-supplied screenshots.
 * Every answer matches the developed recipe ingredients, timings, and techniques.
 */
export const DAL_TADKA_FAQS: DalTadkaFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'What is the real difference between dal tadka and dal fry?',
      hi: 'दाल तड़का और दाल फ्राई में असली अंतर क्या है?',
    },
    answer: {
      en: 'In dal fry, cooked lentils are simmered directly into a sautéed onion-tomato masala in a single pan and served as is. In restaurant-style dal tadka, the dal is first simmered with the onion-tomato base and then finished right before serving with a second hot desi ghee tempering (tadka) of cumin seeds, golden garlic slices, hing, whole red chillies, and Kashmiri red chilli powder poured on top and covered for 2 minutes.',
      hi: 'दाल फ्राई में उबली दाल को एक ही बार भुने प्याज़-टमाटर मसाले में डालकर पकाया और परोसा जाता है। वहीं रेस्टोरेंट-स्टाइल दाल तड़का में पहले तड़के के बाद परोसने से ठीक पहले ऊपर से शुद्ध देसी घी में जीरा, सुनहरे लहसुन, हींग, साबुत लाल मिर्च और कश्मीरी लाल मिर्च का दूसरा गरम तड़का डालकर 2 मिनट ढककर रखा जाता है।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'Which dal is best for authentic restaurant-style dal tadka at home?',
      hi: 'घर पर असली रेस्टोरेंट-स्टाइल दाल तड़का के लिए कौन सी दाल सबसे अच्छी है?',
    },
    answer: {
      en: 'Toor dal (arhar dal / split yellow pigeon peas) is the classic choice for authentic restaurant-style yellow dal tadka because it cooks into a rich, nutty, velvety body that holds its thickness without turning gluey. Soaking 1 cup (200 g) toor dal for 20 to 30 minutes and cooking it for 3 to 4 whistles gives that signature creamy dhaba texture. Some home cooks also blend 75% toor dal with 25% yellow moong dal for an extra-smooth finish.',
      hi: 'असली रेस्टोरेंट-स्टाइल पीली दाल तड़का के लिए तूर दाल (अरहर दाल) सबसे बेहतरीन होती है क्योंकि पकने पर इसका स्वाद भरपूर और टेक्सचर मलाईदार व गाढ़ा बनता है। 1 कप (200 ग्राम) तूर दाल को 20–30 मिनट भिगोकर 3–4 सीटी पकाने से एकदम ढाबा जैसी क्रीमी दाल बनती है। चाहें तो अतिरिक्त मुलायम टेक्सचर के लिए ¾ हिस्सा तूर दाल और ¼ हिस्सा पीली मूंग दाल भी मिला सकते हैं।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'Can I make yellow dal tadka using moong dal or masoor dal instead of toor dal?',
      hi: 'क्या मैं तूर दाल की जगह मूंग दाल या मसूर दाल से पीली दाल तड़का बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes, you can use yellow moong dal or red masoor dal, or a 50:50 mix of both. Because moong and masoor dal are softer and cook faster than toor dal, soak them for only 10 to 15 minutes and reduce pressure cooking to 2 whistles on medium heat with 2½ cups water so they do not turn overly mushy. Both first and second tadka steps stay exactly the same.',
      hi: 'हाँ, आप पीली मूंग दाल, लाल मसूर दाल या दोनों को बराबर मात्रा में मिलाकर भी बना सकते हैं। चूँकि मूंग और मसूर दाल तूर दाल से जल्दी गल जाती हैं, इन्हें केवल 10–15 मिनट भिगोएं और 2½ कप पानी के साथ मध्यम आंच पर सिर्फ 2 सीटी ही पकाएं। पहले और दूसरे तड़के की विधि बिल्कुल वही रहेगी।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'How do dhabas and restaurants give dal tadka that smoky flavour without a tandoor?',
      hi: 'ढाबे और रेस्टोरेंट बिना तंदूर के दाल तड़का में वह स्मोकी फ्लेवर कैसे लाते हैं?',
    },
    answer: {
      en: 'Most of the smoky dhaba aroma comes from the hot second desi ghee tadka: sizzling cumin, whole dried red chillies, light golden garlic slices, hing, and bright Kashmiri red chilli powder poured straight over hot dal and covered immediately for 2 minutes to trap the smoke and aroma. If you want an even deeper dhungar charcoal note, you can optionally place a small steel katori with a glowing piece of charcoal and ½ tsp ghee inside the covered pot for 1 to 2 minutes, though our double desi ghee tadka already delivers rich restaurant flavour without needing charcoal.',
      hi: 'ढाबे जैसा स्मोकी स्वाद मुख्य रूप से गरमागरम शुद्ध देसी घी के दूसरे तड़के से आता है—जीरा, साबुत लाल मिर्च, सुनहरा लहसुन, हींग और कश्मीरी लाल मिर्च का तड़का गरम दाल पर डालकर तुरंत 2 मिनट ढकने से सारी खुशबू अंदर समा जाती है। अगर आप और गहरा स्मोकी स्वाद चाहें तो वैकल्पिक रूप से 1–2 मिनट के लिए कोयले का धुंगार भी दे सकते हैं, हालांकि इस रेसिपी का डबल देसी घी तड़का बिना कोयले के भी बेहतरीन ढाबा स्वाद देता है।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Can I make authentic Punjabi dal tadka without onion and garlic?',
      hi: 'क्या मैं बिना प्याज़ और लहसुन के असली पंजाबी दाल तड़का बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. Skip the chopped onion and both garlic portions, and build rich flavour by slightly increasing fresh grated ginger to 1½ inches and adding a generous pinch of good-quality hing (¼ tsp in each tadka) along with cumin seeds, ripe finely chopped tomatoes, slit green chillies, coriander powder, and kasuri methi. Finish with the second desi ghee tadka of jeera, whole dried red chillies, hing, and Kashmiri red chilli powder off the heat.',
      hi: 'हाँ, बिल्कुल बना सकते हैं। प्याज़ और दोनों तड़कों का लहसुन हटा दें और स्वाद बढ़ाने के लिए कद्दूकस अदरक 1½ इंच कर दें तथा अच्छी हींग (दोनों तड़कों में ¼ छोटा चम्मच), जीरा, पके टमाटर, हरी मिर्च, धनिया पाउडर और कसूरी मेथी का इस्तेमाल करें। अंत में देसी घी में जीरा, साबुत लाल मिर्च, हींग और गैस बंद करके कश्मीरी लाल मिर्च का दूसरा तड़का लगाएं।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'How do I make dhaba style dal tadka without a pressure cooker?',
      hi: 'बिना प्रेशर कुकर के ढाबा स्टाइल दाल तड़का कैसे बनाएं?',
    },
    answer: {
      en: 'Soak 1 cup (200 g) toor dal for 30 to 40 minutes, drain, and transfer to a heavy-bottomed deep pot with 4 cups (960 ml) water, ½ tsp turmeric, ¾ tsp salt, and 1 tsp ghee. Bring to a boil, skim off any foam on top, then cover partially and simmer on medium-low heat for 35 to 45 minutes until the lentils turn soft enough to mash easily with the back of a ladle. Add a splash of hot water if needed while boiling, then follow the exact same first and second tadka steps.',
      hi: '1 कप (200 ग्राम) तूर दाल को 30 से 40 मिनट भिगोएं, फिर भारी तले के गहरे बर्तन में 4 कप (960 मि.ली.) पानी, ½ छोटा चम्मच हल्दी, ¾ छोटा चम्मच नमक और 1 छोटा चम्मच घी के साथ उबालने रखें। उबाल आने पर ऊपर का झाग हटा दें और अधढके ढक्कन के साथ मध्यम-धीमी आंच पर 35 से 45 मिनट तक दाल के पूरी तरह नरम होने तक पकाएं। फिर हल्का मैश करके पहला और दूसरा तड़का उसी तरह लगाएं।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'What can I use if I want to make a vegan or oil-based dal tadka without ghee?',
      hi: 'अगर मैं बिना घी के वीगन या तेल वाला दाल तड़का बनाना चाहूँ तो क्या इस्तेमाल करूँ?',
    },
    answer: {
      en: 'Replace the desi ghee with a clean-tasting neutral oil such as sunflower, groundnut (peanut), or canola oil, or use vegan cultured plant butter for a closer buttery richness. Keep the exact same quantities (1 tsp for boiling, 1 tbsp for the first tadka, and 2 tbsp for the second tadka) and still turn off the heat before stirring in Kashmiri red chilli powder in the final tempering.',
      hi: 'देसी घी की जगह आप सनफ्लावर ऑयल, मूंगफली का तेल या प्लांट-बेस्ड वीगन बटर इस्तेमाल कर सकते हैं। मात्रा बिल्कुल वही रखें (उबालने में 1 छोटा चम्मच, पहले तड़के में 1 बड़ा चम्मच और दूसरे तड़के में 2 बड़े चम्मच) और अंतिम तड़के में कश्मीरी लाल मिर्च पाउडर हमेशा गैस बंद करने के बाद ही डालें।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'Why does my homemade toor dal tadka separate into water and dal after sitting for a while?',
      hi: 'घर पर बनी तूर दाल तड़का थोड़ी देर रखने पर पानी और दाल अलग-अलग क्यों हो जाते हैं?',
    },
    answer: {
      en: 'Water separation usually happens for three reasons: undercooked lentils that did not break down enough, skipping light mashing after pressure cooking, or pouring cold water into the dal without simmering it afterwards. Soaking toor dal for 20 to 30 minutes, cooking for 3 to 4 whistles on medium heat, lightly mashing with a ladle, adding warm water only, and simmering for 4 to 5 minutes keeps the starch bound smoothly so the dal never separates.',
      hi: 'दाल और पानी अलग होने के तीन मुख्य कारण होते हैं: दाल का थोड़ा कम गलना, उबलने के बाद उसे हल्का मैश न करना, या ठंडा पानी डालकर पर्याप्त न उबालना। तूर दाल को 20–30 मिनट भिगोकर 3–4 सीटी पकाने, करछी से हल्का मैश करने, केवल गुनगुना पानी डालने और 4–5 मिनट धीमी आंच पर उबालने से दाल एकसार व गाढ़ी बनी रहती है और पानी अलग नहीं होता।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'How do I adjust the consistency when leftover dal tadka becomes too thick?',
      hi: 'जब बची हुई दाल तड़का बहुत ज़्यादा गाढ़ी हो जाए तो उसकी कंसिस्टेंसी कैसे ठीक करें?',
    },
    answer: {
      en: 'Add hot or warm water 2 tablespoons at a time (about ¼ to ½ cup for a full leftover batch), stir gently until smooth, and reheat on low flame until steaming hot. Always use warm water rather than cold water so the texture stays creamy and emulsified, and taste once warmed to adjust salt or add a tiny squeeze of fresh lemon juice if needed.',
      hi: 'एक बार में 2 बड़े चम्मच गुनगुना या गरम पानी मिलाएं (पूरी बची दाल के लिए लगभग ¼ से ½ कप), हल्के हाथ से चलाकर एकसार करें और धीमी आंच पर गरम होने दें। हमेशा ठंडे पानी की जगह गरम पानी ही डालें ताकि दाल का क्रीमी टेक्सचर बना रहे, और गरम होने के बाद नमक या हल्का नींबू रस संतुलित कर लें।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'How long does homemade Punjabi dal tadka stay fresh in the fridge, and can I freeze it?',
      hi: 'घर पर बना पंजाबी दाल तड़का फ्रिज में कितने दिन ताज़ा रहता है और क्या इसे फ्रीज़ कर सकते हैं?',
    },
    answer: {
      en: 'Stored in a clean airtight container after cooling completely, homemade Punjabi dal tadka stays fresh in the refrigerator for 3 to 4 days. Yes, it also freezes very well for up to 1 month—thaw overnight in the fridge, thin with a splash of warm water, and reheat gently on the stovetop. If freezing ahead, freezing the simmered dal before the second tadka and adding a fresh desi ghee tadka when serving gives the brightest flavour.',
      hi: 'पूरी तरह ठंडा करके एयरटाइट डिब्बे में रखने पर घर का बना पंजाबी दाल तड़का फ्रिज में 3 से 4 दिन तक ताज़ा रहता है। हाँ, आप इसे 1 महीने तक फ्रीज़ भी कर सकते हैं—परोसने से पहले रातभर फ्रिज में डिफ्रॉस्ट करें, थोड़ा गरम पानी डालें और धीमी आंच पर गरम करें। पहले से फ्रीज़ करना हो तो दूसरे तड़के से पहले फ्रीज़ करें और परोसते समय ताज़ा देसी घी तड़का लगाएं।',
    },
  },
  {
    id: 'faq-11',
    question: {
      en: 'What are the best dishes to serve with restaurant-style yellow dal tadka besides jeera rice?',
      hi: 'जीरा राइस के अलावा रेस्टोरेंट-स्टाइल पीली दाल तड़का के साथ सबसे बेहतरीन क्या परोस सकते हैं?',
    },
    answer: {
      en: 'Alongside jeera rice, sliced onions, and extra ghee, restaurant-style yellow dal tadka pairs wonderfully with plain steamed basmati rice, soft phulka rotis, garlic naan, tandoori roti, or flaky lachha paratha. Complete the Indian lunch thali with roasted papad, fresh cucumber-onion kachumber salad, mango pickle (achar), or a dry sabzi like jeera aloo or bhindi masala.',
      hi: 'जीरा राइस, कटे प्याज़ और घी के अलावा यह पीली दाल तड़का सादे बासमती चावल, गरमागरम फुल्का रोटी, गार्लिक नान, तंदूरी रोटी और लच्छा पराठे के साथ बहुत स्वादिष्ट लगती है। पूरी इंडियन लंच थाली के लिए साथ में भुना पापड़, खीरा-प्याज़ कचूमर सलाद, आम का अचार या जीरा आलू व भिंडी मसाला जैसी सूखी सब्ज़ी परोसें।',
    },
  },
  {
    id: 'faq-12',
    question: {
      en: 'Can I use kasuri methi in dal tadka, and when is the right time to add it?',
      hi: 'क्या मैं दाल तड़का में कसूरी मेथी डाल सकता/सकती हूँ और इसे डालने का सही समय क्या है?',
    },
    answer: {
      en: 'Yes, 1 tsp of kasuri methi (dried fenugreek leaves) adds a lovely subtle restaurant aroma to yellow dal tadka. The best time to add it is near the end of Step 6—lightly crush the dry leaves between your palms and stir them into the simmering dal along with garam masala and coriander, just 1 minute before turning off the stove and pouring the second desi ghee tadka. Avoid frying kasuri methi for too long in hot oil or it can turn bitter.',
      hi: 'हाँ, 1 छोटा चम्मच कसूरी मेथी पीली दाल तड़का में बहुत बढ़िया रेस्टोरेंट जैसी खुशबू जोड़ती है। इसे डालने का सबसे सही समय स्टेप 6 के अंत में होता है—सूखी पत्तियों को हथेलियों के बीच हल्का मसलकर गरम मसाला और हरे धनिये के साथ उबलती दाल में गैस बंद करने से ठीक 1 मिनट पहले मिलाएं, फिर ऊपर से दूसरा देसी घी तड़का डालें। इसे ज़्यादा गरम तेल में देर तक न भूनें वरना कड़वाहट आ सकती है।',
    },
  },
];

export const DAL_TADKA_RELATED = [
  {
    title: PUNJABI_CHHOLE_META.title,
    titleHi: PUNJABI_CHHOLE_META.titleHi,
    path: PUNJABI_CHHOLE_PATH,
    image: PUNJABI_CHHOLE_IMAGES.hero,
    category: 'Indian Lunch Recipes',
    categoryHi: 'इंडियन लंच रेसिपीज़',
    totalMinutes: PUNJABI_CHHOLE_META.totalMinutes,
  },
  {
    title: PUNJABI_RAJMA_META.title,
    titleHi: PUNJABI_RAJMA_META.titleHi,
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    category: 'Indian Lunch Recipes',
    categoryHi: 'इंडियन लंच रेसिपीज़',
    totalMinutes: PUNJABI_RAJMA_META.prepMinutes + PUNJABI_RAJMA_META.cookMinutes,
  },
  {
    title: EGGPLANT_PARMESAN_META.title,
    titleHi: EGGPLANT_PARMESAN_META.titleHi,
    path: EGGPLANT_PARMESAN_PATH,
    image: EGGPLANT_PARMESAN_IMAGES.hero,
    category: 'Vegetarian Lunch Recipes',
    categoryHi: 'वेजिटेरियन लंच रेसिपीज़',
    totalMinutes: EGGPLANT_PARMESAN_META.totalMinutes,
  },
  {
    title: VEGETABLE_LASAGNA_META.title,
    titleHi: VEGETABLE_LASAGNA_META.titleHi,
    path: VEGETABLE_LASAGNA_PATH,
    image: VEGETABLE_LASAGNA_IMAGES.hero,
    category: 'Vegetarian Lunch Recipes',
    categoryHi: 'वेजिटेरियन लंच रेसिपीज़',
    totalMinutes: VEGETABLE_LASAGNA_META.totalMinutes,
  },
  {
    title: INDORI_POHA_META.title,
    titleHi: INDORI_POHA_META.titleHi,
    path: INDORI_POHA_PATH,
    image: INDORI_POHA_IMAGES.hero,
    category: 'Indian Breakfast Recipes',
    categoryHi: 'इंडियन ब्रेकफास्ट रेसिपीज़',
    totalMinutes: INDORI_POHA_META.totalMinutes,
  },
  {
    title: KANCHIPURAM_IDLI_META.title,
    titleHi: KANCHIPURAM_IDLI_META.titleHi,
    path: KANCHIPURAM_IDLI_PATH,
    image: KANCHIPURAM_IDLI_IMAGES.hero,
    category: 'South Indian Breakfast',
    categoryHi: 'साउथ इंडियन ब्रेकफास्ट',
    totalMinutes: KANCHIPURAM_IDLI_META.prepMinutes + KANCHIPURAM_IDLI_META.cookMinutes,
  },
];

/**
 * USDA-derived per-serving nutrition estimates for the base 4-serving recipe:
 * 200g dry toor dal + 47g total desi ghee (1 tsp + 1 tbsp + 2 tbsp) + 100g onion +
 * 160g ripe tomatoes + 24g garlic + 8g ginger + 10g green chillies + 15g coriander +
 * spices + 1 tsp total salt -> divided cleanly by 4 servings.
 */
const PER_SERVING_NUTRITION = {
  calories: 319,
  protein: 12.5,
  carbohydrates: 40.0,
  totalFat: 13.1,
  saturatedFat: 7.5,
  fibre: 9.6,
  sugar: 3.9,
  sodiumMg: 600,
};

export interface DalTadkaNutritionBreakdown {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodiumMg: number;
}

export function calculateDalTadkaNutrition(servings: number): {
  perServing: DalTadkaNutritionBreakdown;
  totalBatch: DalTadkaNutritionBreakdown;
} {
  const safeServings = Math.max(
    DAL_TADKA_META.minServings,
    Math.min(DAL_TADKA_META.maxServings, Math.round(servings)),
  );
  const round1 = (n: number) => Math.round(n * 10) / 10;

  return {
    perServing: {...PER_SERVING_NUTRITION},
    totalBatch: {
      calories: Math.round(PER_SERVING_NUTRITION.calories * safeServings),
      protein: round1(PER_SERVING_NUTRITION.protein * safeServings),
      carbohydrates: round1(PER_SERVING_NUTRITION.carbohydrates * safeServings),
      totalFat: round1(PER_SERVING_NUTRITION.totalFat * safeServings),
      saturatedFat: round1(PER_SERVING_NUTRITION.saturatedFat * safeServings),
      fibre: round1(PER_SERVING_NUTRITION.fibre * safeServings),
      sugar: round1(PER_SERVING_NUTRITION.sugar * safeServings),
      sodiumMg: Math.round(PER_SERVING_NUTRITION.sodiumMg * safeServings),
    },
  };
}

function formatKitchenFraction(value: number): string {
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: [number, string][] = [
    [0, ''],
    [0.125, '⅛'],
    [0.25, '¼'],
    [0.333, '⅓'],
    [0.5, '½'],
    [0.667, '⅔'],
    [0.75, '¾'],
    [1, '1'],
  ];
  let best = fractions[0];
  let minDiff = Math.abs(rem - best[0]);
  for (const frac of fractions) {
    const diff = Math.abs(rem - frac[0]);
    if (diff < minDiff) {
      minDiff = diff;
      best = frac;
    }
  }
  if (best[0] === 1) return String(whole + 1);
  if (!best[1]) return whole === 0 ? '⅛' : String(whole);
  return whole > 0 ? `${whole} ${best[1]}` : best[1];
}

export function formatScaledDalTadkaQuantity(
  ingredient: DalTadkaIngredient,
  servings: number,
  lang: DalTadkaLang,
): string {
  const ratio = servings / DAL_TADKA_META.baseServings;
  const scaled = ingredient.baseQty * ratio;

  if (ingredient.unit === 'g') {
    const rounded =
      scaled >= 10 ? Math.round(scaled) : Math.max(1, Math.round(scaled * 2) / 2);
    const baseText = lang === 'hi' ? `${rounded} ग्राम` : `${rounded} g`;
    if (servings === DAL_TADKA_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'ml') {
    const rounded = Math.max(10, Math.round(scaled));
    const baseText = lang === 'hi' ? `${rounded} मि.ली.` : `${rounded} ml`;
    if (servings === DAL_TADKA_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'tsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} छोटा चम्मच` : `${frac} tsp`;
  }

  if (ingredient.unit === 'tbsp') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} बड़ा चम्मच` : `${frac} tbsp`;
  }

  if (ingredient.unit === 'inch') {
    const frac = formatKitchenFraction(scaled);
    return lang === 'hi' ? `${frac} इंच` : `${frac}-inch`;
  }

  return formatKitchenFraction(scaled);
}

/**
 * Catalog entry registered in RECIPES so this article appears strictly inside:
 * - Lunch Recipes (/recipes/category/lunch)
 * - Indian Lunch Recipes (/recipes/category/lunch/indian-lunch-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 */
export const DAL_TADKA_CATALOG_RECIPE: Recipe = {
  slug: DAL_TADKA_SLUG,
  customPath: DAL_TADKA_PATH,
  title: DAL_TADKA_META.title,
  summary: DAL_TADKA_META.shortSummary,
  intro: DAL_TADKA_ABOUT.paragraphs.map((p) => p.en).join(' '),
  image: DAL_TADKA_IMAGES.hero,
  imageAlt: DAL_TADKA_META.heroAlt.en,
  author: DAL_TADKA_META.authorName,
  publishedAt: DAL_TADKA_META.publishedDate,
  prepMinutes: DAL_TADKA_META.prepMinutes,
  cookMinutes: DAL_TADKA_META.cookMinutes,
  servings: DAL_TADKA_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'North Indian',
  foodType: 'Lunch',
  keywords: [
    DAL_TADKA_META.primaryKeyword,
    ...DAL_TADKA_META.secondaryKeywords,
    'indian lunch',
    'yellow dal tadka',
    'toor dal tadka',
    'dhaba style dal',
  ],
  dietary: ['Vegetarian', 'Gluten-Free'],
  categories: ['lunch', 'indian', 'vegetarian'],
  ingredients: DAL_TADKA_INGREDIENTS.map((ing) => ({
    amount: ing.baseQty,
    unit: ing.unit,
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: DAL_TADKA_STEPS.map((s) => s.instruction.en),
  cookingTips: DAL_TADKA_TIPS.tips.map((t) => t.en),
  substitutions: [
    'Use sunflower oil, peanut oil, or cultured plant butter instead of desi ghee for a vegan dal tadka.',
    'Swap toor dal with yellow moong dal or red masoor dal (soak 10–15 minutes and cook for 2 whistles).',
    'Omit onion and garlic and increase grated ginger to 1½ inches with a pinch of hing for a satvik version.',
  ],
  storage: DAL_TADKA_STORAGE.items.map((i) => i.body.en).join(' '),
  servingSuggestions:
    'Serve hot with steamed jeera rice, pure desi ghee on top, crisp sliced onions, and lemon wedges, or pair with phulka roti, tandoori roti, or lachha paratha.',
  nutrition: {
    calories: PER_SERVING_NUTRITION.calories,
    proteinG: PER_SERVING_NUTRITION.protein,
    carbsG: PER_SERVING_NUTRITION.carbohydrates,
    fatG: PER_SERVING_NUTRITION.totalFat,
    fibreG: PER_SERVING_NUTRITION.fibre,
  },
  faqs: DAL_TADKA_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};

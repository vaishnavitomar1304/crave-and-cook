import {
  PUNJABI_RAJMA_IMAGES,
  PUNJABI_RAJMA_META,
  PUNJABI_RAJMA_PATH,
} from './punjabiRajmaMasalaArticle';
import {
  VEGETABLE_LASAGNA_IMAGES,
  VEGETABLE_LASAGNA_META,
  VEGETABLE_LASAGNA_PATH,
} from './vegetableLasagnaArticle';
import {
  BATATA_POHA_IMAGES,
  BATATA_POHA_META,
  BATATA_POHA_PATH,
} from './batataPohaArticle';
import {
  KANDA_POHA_IMAGES,
  KANDA_POHA_META,
  KANDA_POHA_PATH,
} from './kandaPohaArticle';
import {
  KANCHIPURAM_IDLI_IMAGES,
  KANCHIPURAM_IDLI_META,
  KANCHIPURAM_IDLI_PATH,
} from './kanchipuramIdliArticle';
import {
  CLOUD_SOFT_IDLI_IMAGES,
  CLOUD_SOFT_IDLI_META,
  CLOUD_SOFT_IDLI_PATH,
} from './cloudSoftIdliArticle';
import type {Recipe} from './recipes';

export type PunjabiChholeLang = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export const PUNJABI_CHHOLE_SLUG = 'punjabi-chhole-masala-recipe';
export const PUNJABI_CHHOLE_PATH =
  '/recipes/category/lunch/indian-lunch-recipes/punjabi-chhole-masala-recipe';

export const PUNJABI_CHHOLE_IMAGES = {
  hero: '/src/assets/images/punjabi_chhole_hero_1798891340386.jpg',
  ingredients: '/src/assets/images/punjabi_chhole_ingredients_1798891342797.jpg',
  stepBoiled: '/src/assets/images/punjabi_chhole_boiled_1798891342549.jpg',
  stepMasala: '/src/assets/images/punjabi_chhole_masala_1798891342234.jpg',
  stepSimmer: '/src/assets/images/punjabi_chhole_simmer_1798891345809.jpg',
  stepServe: '/src/assets/images/punjabi_chhole_serve_1798891345239.jpg',
} as const;

export const PUNJABI_CHHOLE_META = {
  slug: PUNJABI_CHHOLE_SLUG,
  path: PUNJABI_CHHOLE_PATH,
  title: 'Punjabi Chhole Masala Recipe – Easy, Tangy & Spicy',
  titleHi: 'पंजाबी छोले मसाला रेसिपी – आसान, चटपटा और मसालेदार',
  seoTitle: 'Punjabi Chhole Masala Recipe – Easy, Tangy & Spicy | CRAVE & COOK',
  seoTitleHi: 'पंजाबी छोले मसाला रेसिपी – आसान, चटपटा और मसालेदार | CRAVE & COOK',
  metaDescription:
    'Make authentic Amritsari-style Punjabi Chhole Masala at home with completely soft tea-infused chickpeas, deeply cooked onion-tomato masala, tangy anardana, and bold dhaba-style spices. Serve with hot bhature, kulcha, or puri.',
  metaDescriptionHi:
    'नरम चाय-रंगे काबुली चने, अच्छी तरह भुने प्याज़-टमाटर मसाले और चटपटे अनारदाना-छोले मसाले के साथ घर पर बनाएं असली अमृतसरी ढाबा-स्टाइल पंजाबी छोले मसाला।',
  shortSummary:
    'Authentic Amritsari-style Punjabi Chhole Masala with butter-soft dark chickpeas simmered in a thick, tangy, deeply roasted onion-tomato masala—perfect with hot bhature, kulcha, or puri.',
  shortSummaryHi:
    'असली अमृतसरी स्टाइल पंजाबी छोले मसाला—पूरी तरह नरम चने और अच्छी तरह भुना हुआ गाढ़ा, चटपटा व मसालेदार प्याज़-टमाटर ग्रेवी, गरमागरम भटूरे, कुलचे या पूरी के साथ लाजवाब।',
  primaryKeyword: 'Punjabi Chhole Masala Recipe',
  secondaryKeywords: [
    'Amritsari Chole Masala',
    'Dhaba style Punjabi chole',
    'Easy tangy spicy chole recipe',
    'Punjabi chole for bhature',
    'How to make Amritsari chole at home',
    'Indian vegetarian lunch curry',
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
  dietaryLabel: 'Vegetarian · Naturally Vegan & Gluten-Free',
  dietaryLabelHi: 'शाकाहारी · प्राकृतिक रूप से वीगन और ग्लूटेन-फ्री',
  prepMinutes: 15,
  soakHoursRange: '8–10 hrs',
  soakHoursRangeHi: '8–10 घंटे',
  cookMinutes: 45,
  restMinutes: 10,
  totalMinutes: 60,
  baseServings: 4,
  minServings: 1,
  maxServings: 20,
  authorName: 'Vaishnavi Tomar',
  publishedDate: '2027-01-02',
  lastUpdated: '2027-01-02',
  heroAlt: {
    en: 'Authentic Amritsari Punjabi Chhole Masala served in a dark matte ceramic bowl garnished with ginger juliennes, fresh coriander, and green chilli alongside warm puffed bhature, sliced red onion rings, lemon wedge, and green chutney',
    hi: 'गहरे सिरेमिक बाउल में परोसा गया असली अमृतसरी पंजाबी छोले मसाला—अदरक के लच्छे, हरे धनिये व हरी मिर्च से सजा, साथ में गरम भटूरे, लाल प्याज़ के छल्ले, नींबू और हरी चटनी',
  },
  ingredientsAlt: {
    en: 'Overhead view of Punjabi Chhole Masala ingredients including soaked kabuli chickpeas, finely chopped red onions, smooth tomato puree, ginger-garlic paste, black tea bags, whole spices, ground spices, kasuri methi, fresh coriander, and cooking oil',
    hi: 'पंजाबी छोले मसाला की मुख्य सामग्री: भीगे हुए काबुली चने, बारीक कटे लाल प्याज़, टमाटर प्यूरी, अदरक-लहसुन पेस्ट, ब्लैक टी बैग, साबुत मसाले, पिसे मसाले, कसूरी मेथी, हरा धनिया और तेल',
  },
  tags: [
    'Punjabi Chhole Masala',
    'Amritsari Chole',
    'Indian Lunch',
    'Dhaba Style',
    'Vegetarian Curry',
    'Vegan & Gluten-Free',
  ],
};

export interface PunjabiChholeQuickJumpItem {
  id: string;
  label: BilingualText;
  iconKey: 'calculator' | 'scale' | 'list' | 'recipe' | 'nutrition';
}

// EXACTLY 5 QUICK JUMP OPTIONS
export const PUNJABI_CHHOLE_QUICK_JUMP: PunjabiChholeQuickJumpItem[] = [
  {
    id: 'serving-calculator',
    label: {en: 'Serving Calculator', hi: 'सर्विंग कैलकुलेटर'},
    iconKey: 'calculator',
  },
  {
    id: 'grams-converter',
    label: {en: 'Grams to Cups Converter', hi: 'ग्राम से कप कन्वर्टर'},
    iconKey: 'scale',
  },
  {
    id: 'ingredients',
    label: {en: 'Ingredients', hi: 'सामग्री'},
    iconKey: 'list',
  },
  {
    id: 'recipe-steps',
    label: {en: 'Recipe', hi: 'रेसिपी'},
    iconKey: 'recipe',
  },
  {
    id: 'nutrition-calculator',
    label: {en: 'Nutrition & Calorie Calculator', hi: 'पोषण व कैलोरी कैलकुलेटर'},
    iconKey: 'nutrition',
  },
];

// EXACT SUPPLIED "About This Recipe" CONTENT — preserved verbatim in English
export const PUNJABI_CHHOLE_ABOUT = {
  heading: {
    en: 'About This Recipe',
    hi: 'इस रेसिपी के बारे में',
  },
  body: {
    en: 'During a family trip to Amritsar, I tasted authentic Amritsari Chole Masala at a hotel along the way. My whole family loved its rich, spicy flavour and delicious dhaba-style taste. After returning home, I decided to recreate those flavours in my own kitchen. With a little practice, I learned to make this authentic Amritsari Chole recipe with perfectly cooked chickpeas and a flavourful Punjabi chole masala. Now, it is one of our favourite family meals, especially when served with hot bhature, kulcha or puri!',
    hi: 'अमृतसर की एक पारिवारिक यात्रा के दौरान मैंने रास्ते के एक होटल में असली अमृतसरी छोले मसाला चखा था। मेरे पूरे परिवार को इसका भरपूर, मसालेदार स्वाद और लाजवाब ढाबा-स्टाइल ज़ायका बहुत पसंद आया। घर लौटने के बाद मैंने अपनी रसोई में वही स्वाद दोबारा बनाने का फैसला किया। थोड़ी सी प्रैक्टिस के साथ मैंने पूरी तरह पके हुए काबुली चनों और खुशबूदार पंजाबी छोले मसाले के साथ यह असली अमृतसरी छोले रेसिपी बनाना सीख लिया। अब यह हमारे परिवार के सबसे पसंदीदा भोजनों में से एक है, खासकर जब इसे गरमागरम भटूरे, कुलचे या पूरी के साथ परोसा जाए!',
  },
};

export interface PunjabiChholeIngredient {
  id: string;
  group: 'boiling' | 'masala' | 'garnish';
  name: BilingualText;
  note?: BilingualText;
  baseQty: number;
  unit: 'g' | 'ml' | 'tsp' | 'tbsp' | 'whole' | 'inch';
  cupHintEn?: string;
  cupHintHi?: string;
  gramsPerBase: number;
}

export const PUNJABI_CHHOLE_INGREDIENT_GROUPS: Array<{
  key: 'boiling' | 'masala' | 'garnish';
  label: BilingualText;
}> = [
  {
    key: 'boiling',
    label: {
      en: 'For Soaking & Pressure-Cooking Chickpeas',
      hi: 'छोले भिगोने और उबालने के लिए',
    },
  },
  {
    key: 'masala',
    label: {
      en: 'For the Tangy & Spicy Onion-Tomato Masala',
      hi: 'चटपटे और मसालेदार प्याज़-टमाटर मसाले के लिए',
    },
  },
  {
    key: 'garnish',
    label: {
      en: 'For Finishing & Garnishing',
      hi: 'फिनिशिंग और गार्निश के लिए',
    },
  },
];

// Base yield: 4 generous servings
export const PUNJABI_CHHOLE_INGREDIENTS: PunjabiChholeIngredient[] = [
  {
    id: 'chickpeas',
    group: 'boiling',
    name: {en: 'Dried white chickpeas (kabuli chana)', hi: 'सूखे सफेद काबुली चने'},
    note: {
      en: 'rinsed well and soaked overnight (8–10 hours), then drained',
      hi: 'अच्छी तरह धोकर रातभर (8–10 घंटे) भीगे और पानी निथारे हुए',
    },
    baseQty: 200,
    unit: 'g',
    cupHintEn: '1 cup dry',
    cupHintHi: '1 कप सूखे',
    gramsPerBase: 200,
  },
  {
    id: 'water',
    group: 'boiling',
    name: {en: 'Fresh water (for boiling)', hi: 'ताज़ा पानी (उबालने के लिए)'},
    note: {
      en: 'just enough to cover soaked chickpeas by about 1 inch so the gravy stays thick',
      hi: 'भीगे चनों से लगभग 1 इंच ऊपर तक ताकि ग्रेवी पतली न हो',
    },
    baseQty: 720,
    unit: 'ml',
    cupHintEn: '3 cups',
    cupHintHi: '3 कप',
    gramsPerBase: 720,
  },
  {
    id: 'tea-bags',
    group: 'boiling',
    name: {en: 'Black tea bags (or 2 tsp loose tea in clean muslin)', hi: 'ब्लैक टी बैग (या मलमल के कपड़े में 2 छोटे चम्मच चाय पत्ती)'},
    note: {
      en: 'imparts authentic dark Amritsari colour naturally; discard after boiling',
      hi: 'असली गहरा अमृतसरी रंग देने के लिए; उबलने के बाद निकाल दें',
    },
    baseQty: 2,
    unit: 'whole',
    gramsPerBase: 4,
  },
  {
    id: 'bay-leaf',
    group: 'boiling',
    name: {en: 'Bay leaf (tej patta)', hi: 'तेज पत्ता'},
    baseQty: 1,
    unit: 'whole',
    gramsPerBase: 1,
  },
  {
    id: 'black-cardamom',
    group: 'boiling',
    name: {en: 'Black cardamom (badi elaichi)', hi: 'बड़ी इलायची'},
    note: {en: 'lightly bruised', hi: 'हल्की कुचली हुई'},
    baseQty: 1,
    unit: 'whole',
    gramsPerBase: 1.5,
  },
  {
    id: 'cinnamon',
    group: 'boiling',
    name: {en: 'Cinnamon stick (dalchini)', hi: 'दालचीनी का टुकड़ा'},
    baseQty: 1,
    unit: 'inch',
    gramsPerBase: 2,
  },
  {
    id: 'cloves',
    group: 'boiling',
    name: {en: 'Whole cloves (laung)', hi: 'साबुत लौंग'},
    baseQty: 2,
    unit: 'whole',
    gramsPerBase: 0.5,
  },
  {
    id: 'boil-salt',
    group: 'boiling',
    name: {en: 'Salt (for boiling chickpeas)', hi: 'नमक (छोले उबालने के लिए)'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '3 g',
    cupHintHi: '3 ग्राम',
    gramsPerBase: 3,
  },
  {
    id: 'oil',
    group: 'masala',
    name: {en: 'Mustard oil or neutral cooking oil', hi: 'सरसों का तेल या साधारण कुकिंग ऑयल'},
    note: {
      en: 'or replace 1 tbsp with desi ghee for classic dhaba richness',
      hi: 'चाहें तो ढाबा स्वाद के लिए 1 बड़ा चम्मच देसी घी मिला सकते हैं',
    },
    baseQty: 45,
    unit: 'ml',
    cupHintEn: '3 tbsp',
    cupHintHi: '3 बड़े चम्मच',
    gramsPerBase: 41,
  },
  {
    id: 'cumin-seeds',
    group: 'masala',
    name: {en: 'Cumin seeds (jeera)', hi: 'साबुत जीरा'},
    baseQty: 1,
    unit: 'tsp',
    cupHintEn: '3 g',
    cupHintHi: '3 ग्राम',
    gramsPerBase: 3,
  },
  {
    id: 'onions',
    group: 'masala',
    name: {en: 'Red onions, finely chopped', hi: 'लाल प्याज़, बारीक कटे हुए'},
    note: {en: '2 medium onions', hi: '2 मध्यम आकार के प्याज़'},
    baseQty: 200,
    unit: 'g',
    cupHintEn: '1⅓ cups',
    cupHintHi: '1⅓ कप',
    gramsPerBase: 200,
  },
  {
    id: 'ginger-garlic',
    group: 'masala',
    name: {en: 'Fresh ginger-garlic paste', hi: 'ताज़ा अदरक-लहसुन पेस्ट'},
    baseQty: 1,
    unit: 'tbsp',
    cupHintEn: '15 g',
    cupHintHi: '15 ग्राम',
    gramsPerBase: 15,
  },
  {
    id: 'green-chillies',
    group: 'masala',
    name: {en: 'Green chillies, slit lengthwise', hi: 'हरी मिर्च, लंबाई में कटी हुई'},
    baseQty: 2,
    unit: 'whole',
    gramsPerBase: 10,
  },
  {
    id: 'tomatoes',
    group: 'masala',
    name: {en: 'Ripe red tomatoes, finely pureed or grated', hi: 'पके लाल टमाटर, प्यूरी या कद्दूकस किए हुए'},
    note: {en: '3 medium tomatoes', hi: '3 मध्यम आकार के टमाटर'},
    baseQty: 240,
    unit: 'g',
    cupHintEn: '1 cup puree',
    cupHintHi: '1 कप प्यूरी',
    gramsPerBase: 240,
  },
  {
    id: 'red-chilli',
    group: 'masala',
    name: {en: 'Kashmiri red chilli powder', hi: 'कश्मीरी लाल मिर्च पाउडर'},
    note: {
      en: 'add gradually so you control the heat to your taste',
      hi: 'धीरे-धीरे डालें ताकि तीखापन अपने स्वाद के अनुसार रहे',
    },
    baseQty: 1.5,
    unit: 'tsp',
    cupHintEn: '4.5 g',
    cupHintHi: '4.5 ग्राम',
    gramsPerBase: 4.5,
  },
  {
    id: 'turmeric',
    group: 'masala',
    name: {en: 'Turmeric powder (haldi)', hi: 'हल्दी पाउडर'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '1.5 g',
    cupHintHi: '1.5 ग्राम',
    gramsPerBase: 1.5,
  },
  {
    id: 'coriander-powder',
    group: 'masala',
    name: {en: 'Coriander powder (dhania)', hi: 'धनिया पाउडर'},
    baseQty: 2,
    unit: 'tsp',
    cupHintEn: '5 g',
    cupHintHi: '5 ग्राम',
    gramsPerBase: 5,
  },
  {
    id: 'chole-masala',
    group: 'masala',
    name: {en: 'Punjabi chole masala powder', hi: 'पंजाबी छोले मसाला पाउडर'},
    note: {en: 'store-bought or freshly ground homemade blend', hi: 'बाज़ार का या घर का ताज़ा पिसा मसाला'},
    baseQty: 2,
    unit: 'tsp',
    cupHintEn: '6 g',
    cupHintHi: '6 ग्राम',
    gramsPerBase: 6,
  },
  {
    id: 'anardana',
    group: 'masala',
    name: {en: 'Roasted anardana powder (dried pomegranate seeds)', hi: 'भुना अनारदाना पाउडर'},
    note: {
      en: 'signature Amritsari tang (or use 1 tsp dry mango / amchur powder)',
      hi: 'असली अमृतसरी खट्टे स्वाद के लिए (या 1 छोटा चम्मच अमचूर पाउडर)',
    },
    baseQty: 1,
    unit: 'tsp',
    cupHintEn: '3 g',
    cupHintHi: '3 ग्राम',
    gramsPerBase: 3,
  },
  {
    id: 'roasted-cumin',
    group: 'masala',
    name: {en: 'Roasted cumin powder (bhuna jeera)', hi: 'भुना जीरा पाउडर'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '1.5 g',
    cupHintHi: '1.5 ग्राम',
    gramsPerBase: 1.5,
  },
  {
    id: 'garam-masala',
    group: 'masala',
    name: {en: 'Garam masala', hi: 'गरम मसाला'},
    baseQty: 0.5,
    unit: 'tsp',
    cupHintEn: '2 g',
    cupHintHi: '2 ग्राम',
    gramsPerBase: 2,
  },
  {
    id: 'kasuri-methi',
    group: 'masala',
    name: {en: 'Kasuri methi (dried fenugreek leaves)', hi: 'कसूरी मेथी'},
    note: {en: 'crushed lightly between palms', hi: 'हथेलियों से हल्की मसलकर'},
    baseQty: 1,
    unit: 'tsp',
    cupHintEn: '1 g',
    cupHintHi: '1 ग्राम',
    gramsPerBase: 1,
  },
  {
    id: 'masala-salt',
    group: 'masala',
    name: {en: 'Salt (for masala, adjust to taste)', hi: 'नमक (मसाले के लिए, स्वादानुसार)'},
    baseQty: 0.75,
    unit: 'tsp',
    cupHintEn: '4.5 g',
    cupHintHi: '4.5 ग्राम',
    gramsPerBase: 4.5,
  },
  {
    id: 'fresh-coriander',
    group: 'garnish',
    name: {en: 'Fresh coriander leaves, finely chopped', hi: 'ताज़ा हरा धनिया, बारीक कटा हुआ'},
    baseQty: 2,
    unit: 'tbsp',
    cupHintEn: '8 g',
    cupHintHi: '8 ग्राम',
    gramsPerBase: 8,
  },
  {
    id: 'ginger-juliennes',
    group: 'garnish',
    name: {en: 'Fresh ginger, cut into fine juliennes', hi: 'ताज़ा अदरक, पतले लच्छों में कटा हुआ'},
    baseQty: 1,
    unit: 'inch',
    cupHintEn: '8 g',
    cupHintHi: '8 ग्राम',
    gramsPerBase: 8,
  },
  {
    id: 'lemon-juice',
    group: 'garnish',
    name: {en: 'Fresh lemon juice (optional)', hi: 'ताज़ा नींबू का रस (वैकल्पिक)'},
    baseQty: 1,
    unit: 'tsp',
    cupHintEn: '5 ml',
    cupHintHi: '5 मि.ली.',
    gramsPerBase: 5,
  },
];

export interface PunjabiChholeEquipmentItem {
  name: BilingualText;
  detail: BilingualText;
  iconKey: 'bowl' | 'cooker' | 'kadai' | 'strainer' | 'spoon' | 'scale';
}

export const PUNJABI_CHHOLE_EQUIPMENT: PunjabiChholeEquipmentItem[] = [
  {
    name: {en: 'Large soaking bowl', hi: 'बड़ा भिगोने वाला बाउल'},
    detail: {en: 'For soaking kabuli chana overnight', hi: 'काबुली चनों को रातभर भिगोने के लिए'},
    iconKey: 'bowl',
  },
  {
    name: {en: 'Pressure cooker (3–5 litre)', hi: 'प्रेशर कुकर (3–5 लीटर)'},
    detail: {en: 'Boils soaked chickpeas completely soft', hi: 'भीगे चनों को पूरी तरह नरम उबालने के लिए'},
    iconKey: 'cooker',
  },
  {
    name: {en: 'Heavy-bottomed kadhai or deep pan', hi: 'भारी तले की कड़ाही या गहरा पैन'},
    detail: {en: 'Roasts onion-tomato masala evenly without scorching', hi: 'प्याज़-टमाटर मसाला बिना जले भूनने के लिए'},
    iconKey: 'kadai',
  },
  {
    name: {en: 'Wooden spoon & serving ladle', hi: 'लकड़ी का चम्मच और कलछी'},
    detail: {en: 'For stirring masala and mashing a few chickpeas', hi: 'मसाला भूनने और थोड़े छोले मैश करने के लिए'},
    iconKey: 'spoon',
  },
  {
    name: {en: 'Blender or box grater', hi: 'मिक्सर या कद्दूकस'},
    detail: {en: 'For pureeing fresh ripe tomatoes', hi: 'ताज़े टमाटर की प्यूरी बनाने के लिए'},
    iconKey: 'strainer',
  },
];

export interface PunjabiChholeStep {
  stepNumber: number;
  title: BilingualText;
  instruction: BilingualText;
  cue: BilingualText;
  timingBadge: BilingualText;
  image: string;
  imageAlt: BilingualText;
  imageCaption: BilingualText;
}

export const PUNJABI_CHHOLE_STEPS: PunjabiChholeStep[] = [
  {
    stepNumber: 1,
    title: {
      en: 'Soak & pressure-cook chickpeas with tea bags until completely soft',
      hi: 'चने भिगोकर टी बैग और साबुत मसालों के साथ पूरी तरह नरम उबालें',
    },
    instruction: {
      en: 'Rinse 200 g dried kabuli chana and soak overnight (8–10 hours), then drain. Add to a pressure cooker with 720 ml water, 2 black tea bags, bay leaf, black cardamom, cinnamon, cloves, and ½ tsp salt. Cook on medium heat for 18–20 minutes (about 5–6 whistles) and let pressure release naturally. Discard the tea bags and keep the dark cooking liquid.',
      hi: '200 ग्राम काबुली चने धोकर 8–10 घंटे भिगोएं और पानी निथार लें। प्रेशर कुकर में चने, 720 मि.ली. पानी, 2 ब्लैक टी बैग, तेज पत्ता, बड़ी इलायची, दालचीनी, लौंग और ½ छोटा चम्मच नमक डालें। मध्यम आंच पर 18–20 मिनट (लगभग 5–6 सीटी) पकाएं और प्रेशर अपने-आप निकलने दें। टी बैग निकाल दें और गहरा पानी संभालकर रखें।',
    },
    cue: {
      en: 'Visual & texture cue: One chickpea should mash effortlessly with creamy softness when pressed between your thumb and finger—if still firm, pressure-cook 5 minutes longer.',
      hi: 'पहचान: एक चना दबाने पर मक्खन जैसा आसानी से मैश हो जाना चाहिए—यदि सख्त लगे तो 5 मिनट और पकाएं।',
    },
    timingBadge: {en: '20 mins pressure-cook', hi: '20 मिनट प्रेशर-कुक'},
    image: PUNJABI_CHHOLE_IMAGES.stepBoiled,
    imageAlt: {
      en: 'Open stainless pressure cooker filled with completely soft dark tea-infused boiled chickpeas, bay leaf, and black cardamom with a ladle resting on the rim',
      hi: 'खुले प्रेशर कुकर में चाय पत्ती के गहरे रंग में उबले पूरी तरह नरम काबुली चने, तेज पत्ता और बड़ी इलायची',
    },
    imageCaption: {
      en: 'Tea-steeped boiled chickpeas turn a natural deep Amritsari brown and hold rich spiced broth.',
      hi: 'टी बैग के साथ उबलकर चनों का रंग प्राकृतिक गहरा अमृतसरी भूरा हो जाता है।',
    },
  },
  {
    stepNumber: 2,
    title: {
      en: 'Slow-cook the onion-tomato masala and roast the ground spices',
      hi: 'प्याज़-टमाटर मसाला अच्छी तरह भूनें और पिसे मसाले पकाएं',
    },
    instruction: {
      en: 'Heat 3 tbsp oil in a heavy kadhai on medium heat and crackle 1 tsp cumin seeds. Sauté 200 g finely chopped onions for 7–8 minutes until deep golden brown, then stir in 1 tbsp ginger-garlic paste and 2 slit green chillies for 1 minute. Add 240 g pureed tomatoes with ¾ tsp salt and cook 6–7 minutes until thick and no raw smell remains. Lower the flame and stir in turmeric, coriander powder, 2 tsp chole masala, 1 tsp anardana powder, ½ tsp roasted cumin, and Kashmiri red chilli powder added gradually; cook spices 1–2 minutes until fragrant and oil separates along the edges.',
      hi: 'भारी कड़ाही में मध्यम आंच पर 3 बड़े चम्मच तेल गर्म करें और 1 छोटा चम्मच जीरा चटकाएं। 200 ग्राम बारीक कटे प्याज़ को 7–8 मिनट गहरा सुनहरा भूनें, फिर 1 बड़ा चम्मच अदरक-लहसुन पेस्ट और 2 कटी हरी मिर्च 1 मिनट भूनें। 240 ग्राम टमाटर प्यूरी व ¾ छोटा चम्मच नमक डालकर 6–7 मिनट गाढ़ा होने तक पकाएं ताकि कच्चापन बिल्कुल न रहे। आंच धीमी कर हल्दी, धनिया, 2 छोटे चम्मच छोले मसाला, 1 छोटा चम्मच अनारदाना, ½ छोटा चम्मच भुना जीरा और धीरे-धीरे कश्मीरी लाल मिर्च डालें; 1–2 मिनट खुशबू आने और किनारों से तेल अलग होने तक भूनें।',
    },
    cue: {
      en: 'Visual & aroma cue: The masala turns glossy brick-red, gathers into a cohesive paste, and releases a deep roasted spice aroma.',
      hi: 'पहचान: मसाला गाढ़े ईंट-लाल रंग का होकर एक साथ सिमटने लगता है और किनारों से हल्का तेल छोड़ता है।',
    },
    timingBadge: {en: '15 mins masala bhuna', hi: '15 मिनट मसाला भुनाई'},
    image: PUNJABI_CHHOLE_IMAGES.stepMasala,
    imageAlt: {
      en: 'Heavy black iron kadhai on a stove containing deeply cooked rich dark red Punjabi onion-tomato masala with roasted spices and gentle oil separation',
      hi: 'भारी लोहे की कड़ाही में अच्छी तरह भुना हुआ गहरा लाल पंजाबी प्याज़-टमाटर मसाला जिसके किनारों से तेल अलग हो रहा है',
    },
    imageCaption: {
      en: 'Cooking the onion-tomato base thoroughly removes any raw taste and unlocks the spices.',
      hi: 'प्याज़-टमाटर और मसालों की सही भुनाई से कच्चापन हटता है और असली ढाबा खुशबू आती है।',
    },
  },
  {
    stepNumber: 3,
    title: {
      en: 'Fold in boiled chickpeas and simmer on low for a thick gravy',
      hi: 'उबले छोले मसाले में मिलाएं और धीमी आंच पर गाढ़ी ग्रेवी पकाएं',
    },
    instruction: {
      en: 'Add the soft boiled chickpeas along with about 1½ cups of their dark reserved cooking liquid—avoid adding too much water so the gravy stays thick and clinging. Lightly mash 1 small ladle of chickpeas against the side of the kadhai to naturally thicken the sauce. Sprinkle in ½ tsp garam masala and 1 tsp crushed kasuri methi, cover partially, and simmer on low heat for 10 minutes, stirring once or twice.',
      hi: 'पूरी तरह नरम उबले छोले और लगभग 1½ कप उनका गहरा उबला पानी कड़ाही में डालें—ज़्यादा पानी न डालें वरना ग्रेवी पतली हो जाएगी। ग्रेवी को प्राकृतिक गाढ़ापन देने के लिए एक छोटी कलछी छोले कड़ाही के किनारे हल्के से मैश कर दें। अब ½ छोटा चम्मच गरम मसाला और 1 छोटा चम्मच मसली हुई कसूरी मेथी डालकर धीमी आंच पर 10 मिनट पकने दें।',
    },
    cue: {
      en: 'Visual cue: The dark tangy masala coats every chickpea thickly with slow bubbles around the rim—never watery or separated.',
      hi: 'पहचान: गाढ़ा चटपटा मसाला हर चने पर अच्छी तरह लिपट जाता है और किनारों पर हल्के बुलबुले उठते हैं।',
    },
    timingBadge: {en: '10 mins low simmer', hi: '10 मिनट धीमा उबाल'},
    image: PUNJABI_CHHOLE_IMAGES.stepSimmer,
    imageAlt: {
      en: 'Heavy black kadhai of dark Amritsari Punjabi Chhole Masala gently simmering in thick spiced gravy topped with crushed kasuri methi and fresh coriander',
      hi: 'भारी कड़ाही में गाढ़ी मसालेदार ग्रेवी में धीमी आंच पर पकते अमृतसरी पंजाबी छोले, ऊपर कसूरी मेथी और हरा धनिया',
    },
    imageCaption: {
      en: 'Simmering gently with controlled liquid creates a thick, clingy dhaba-style gravy.',
      hi: 'सीमित पानी के साथ धीमी आंच पर पकाने से ढाबा-स्टाइल गाढ़ी ग्रेवी तैयार होती है।',
    },
  },
  {
    stepNumber: 4,
    title: {
      en: 'Rest briefly to absorb masala flavours, garnish, and serve hot',
      hi: 'थोड़ी देर आराम देने के बाद गार्निश करें और गरमागरम परोसें',
    },
    instruction: {
      en: 'Turn off the heat, cover the kadhai, and let the chhole rest for 10 minutes so the chickpeas deeply absorb the tangy, spicy masala flavours. Taste and adjust salt or a 1 tsp splash of fresh lemon juice if desired. Ladle into a serving bowl, top with fresh ginger juliennes and chopped coriander, and serve hot with puffed bhature, Amritsari kulcha, or crisp puri.',
      hi: 'गैस बंद कर दें, कड़ाही ढक दें और छोले को 10 मिनट आराम करने दें ताकि चने मसाले का पूरा स्वाद सोख लें। स्वाद चखकर नमक या 1 छोटा चम्मच ताज़ा नींबू रस मिलाएं। बाउल में निकालकर अदरक के पतले लच्छों व हरे धनिये से सजाएं और गरमागरम भटूरे, कुलचे या पूरी के साथ परोसें।',
    },
    cue: {
      en: 'Serving cue: After resting, the gravy settles into a velvety, rich coat that clings to every bite of hot bhature or puri.',
      hi: 'परोसने का संकेत: थोड़ा आराम देने के बाद ग्रेवी और ज़्यादा गाढ़ी व स्वादिष्ट होकर हर निवाले में घुल जाती है।',
    },
    timingBadge: {en: '10 mins resting', hi: '10 मिनट रेस्टिंग'},
    image: PUNJABI_CHHOLE_IMAGES.stepServe,
    imageAlt: {
      en: 'Rested Amritsari Punjabi Chhole Masala in a cream stoneware bowl topped with ginger juliennes and coriander alongside warm puffed puris, sliced red onion rings, lemon wedge, and mango pickle',
      hi: 'क्रीम सिरेमिक बाउल में परोसे गए पंजाबी छोले मसाला, अदरक लच्छे और हरे धनिये के साथ, पास में गरम पूरी, लाल प्याज़, नींबू और आम का अचार',
    },
    imageCaption: {
      en: 'Resting lets the spices settle into the chickpeas before serving with hot bhature, kulcha, or puri.',
      hi: 'परोसने से पहले थोड़ी देर रखने से चनों में मसालों का स्वाद भीतर तक समा जाता है।',
    },
  },
];

// EXACT SUPPLIED "My Cooking Tips" — ALL 6 TIPS PRESERVED VERBATIM
export const PUNJABI_CHHOLE_TIPS = {
  heading: {
    en: 'My Cooking Tips',
    hi: 'मेरे कुकिंग टिप्स',
  },
  tips: [
    {
      en: 'Soak chickpeas properly and cook them until completely soft. Undercooked chole can ruin the texture.',
      hi: 'छोले को अच्छी तरह भिगोएं और पूरी तरह नरम होने तक पकाएं। अधपके छोले पूरा टेक्सचर खराब कर सकते हैं।',
    },
    {
      en: "Don't add too much water, or the gravy may become thin.",
      hi: 'बहुत ज़्यादा पानी न डालें, वरना ग्रेवी पतली हो सकती है।',
    },
    {
      en: 'Cook the onion-tomato masala well to remove its raw taste.',
      hi: 'प्याज़-टमाटर के मसाले को अच्छी तरह पकाएं ताकि उसका कच्चा स्वाद पूरी तरह निकल जाए।',
    },
    {
      en: 'Add red chilli powder gradually to avoid making the chole too spicy.',
      hi: 'लाल मिर्च पाउडर धीरे-धीरे डालें ताकि छोले ज़रूरत से ज़्यादा तीखे न हों।',
    },
    {
      en: 'Cook the spices properly to bring out their aroma and flavour.',
      hi: 'मसालों को सही ढंग से भूनें ताकि उनकी खुशबू और असली स्वाद उभरकर आए।',
    },
    {
      en: 'Let the chole rest for a while before serving so they absorb the masala flavours.',
      hi: 'परोसने से पहले छोले को थोड़ी देर आराम करने दें ताकि वे मसालों का स्वाद अच्छी तरह सोख लें।',
    },
  ],
};

export const PUNJABI_CHHOLE_STORAGE = {
  heading: {
    en: 'Storage & Reheating',
    hi: 'स्टोरेज और दोबारा गर्म करना',
  },
  items: [
    {
      title: {en: 'Refrigerator Storage', hi: 'फ्रिज में स्टोर करना'},
      body: {
        en: 'Cool cooked Punjabi Chhole Masala to room temperature within 2 hours of cooking, then transfer to a clean, tightly sealed glass or stainless-steel airtight container and refrigerate promptly at or below 4°C (40°F). Leftovers actually deepen in flavour overnight as the spices infuse further.',
        hi: 'पके हुए पंजाबी छोले मसाला को 2 घंटे के भीतर रूम टेम्परेचर पर ठंडा करके साफ, अच्छी तरह बंद होने वाले कांच या स्टील के एयरटाइट कंटेनर में भरें और तुरंत फ्रिज (4°C या उससे कम) में रखें। अगले दिन मसालों का स्वाद और भी बेहतर उभरता है।',
      },
    },
    {
      title: {en: 'Safe Reheating', hi: 'सुरक्षित तरीके से दोबारा गर्म करना'},
      body: {
        en: 'Because the thick chickpea gravy tightens further in the fridge, splash in 2–3 tablespoons of warm water and reheat thoroughly on the stovetop over medium-low heat—stirring occasionally—until piping hot throughout (at least 74°C / 165°F). Reheat only the portion you plan to serve and garnish with fresh coriander and ginger afterwards.',
        hi: 'फ्रिज में रखने से गाढ़ी ग्रेवी थोड़ी और थिक हो जाती है, इसलिए दोबारा गर्म करते समय 2–3 बड़े चम्मच गुनगुना पानी मिलाएं और धीमी-मध्यम आंच पर बीच-बीच में चलाते हुए पूरी तरह भाप निकलने तक गर्म करें। जितनी मात्रा खानी हो उतनी ही गर्म करें और अंत में ताज़ा धनिया व अदरक डालें।',
      },
    },
  ],
};

export interface PunjabiChholeFaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

// EXACTLY 14 SUPPLIED FAQ QUESTIONS — preserved verbatim in English
export const PUNJABI_CHHOLE_FAQS: PunjabiChholeFaqItem[] = [
  {
    id: 'faq-1',
    question: {
      en: 'What is the difference between Amritsari Chole and regular Punjabi Chole?',
      hi: 'अमृतसरी छोले और साधारण पंजाबी छोले में क्या अंतर है?',
    },
    answer: {
      en: 'Regular home-style Punjabi chole usually has a lighter reddish-brown onion-tomato gravy. Authentic Amritsari Chole—like this recipe—uses black tea bags (or dry amla) during boiling for a deeper dark brown hue, leans heavier on tangy roasted anardana and warm whole spices, and keeps the gravy thick and clinging rather than soupy.',
      hi: 'साधारण घर-स्टाइल पंजाबी छोले की ग्रेवी हल्की लाल-भूरी और थोड़ी पतली होती है। वहीं असली अमृतसरी छोले में उबालते समय ब्लैक टी बैग (या सूखे आंवले) से गहरा भूरा रंग लाया जाता है, चटपटे अनारदाना और साबुत मसालों का स्वाद ज़्यादा उभरा होता है, और ग्रेवी गाढ़ी व लिपटी हुई रहती है।',
    },
  },
  {
    id: 'faq-2',
    question: {
      en: 'How do you make Amritsari Chole taste like street-style chole?',
      hi: 'अमृतसरी छोले को स्ट्रीट-स्टाइल स्वाद जैसा कैसे बनाएं?',
    },
    answer: {
      en: 'Four steps deliver that signature Amritsari dhaba and street-cart taste: boiling the chickpeas completely soft with tea bags and whole spices, browning the onions deeply, roasting the ground spices with anardana until aromatic, and letting the finished chole rest for 10 minutes before serving so the chickpeas soak up the masala.',
      hi: 'चार बातें असली स्ट्रीट-स्टाइल स्वाद लाती हैं: टी बैग व साबुत मसालों के साथ चनों को पूरी तरह नरम उबालना, प्याज़ को गहरा सुनहरा भूनना, अनारदाना व पिसे मसालों को खुशबू आने तक भूनना, और परोसने से पहले 10 मिनट रेस्ट देना ताकि चने मसाला सोख लें।',
    },
  },
  {
    id: 'faq-3',
    question: {
      en: 'What gives authentic Amritsari Chole its dark colour?',
      hi: 'असली अमृतसरी छोले को उसका गहरा रंग किस चीज़ से मिलता है?',
    },
    answer: {
      en: 'In this recipe, 2 black tea bags (or 2 teaspoons loose black tea tied in muslin) steeped with the chickpeas during pressure cooking give the rich dark amber-brown shade naturally—without affecting the taste. Cooking the masala in a seasoned iron kadhai or adding a piece of dried amla darkens the colour even further.',
      hi: 'इस रेसिपी में प्रेशर कुकिंग के दौरान डाले गए 2 ब्लैक टी बैग (या मलमल में बंधी 2 छोटे चम्मच चाय पत्ती) स्वाद बदले बिना प्राकृतिक गहरा भूरा रंग देते हैं। लोहे की कड़ाही में पकाने या एक टुकड़ा सूखा आंवला डालने से रंग और भी गहरा हो जाता है।',
    },
  },
  {
    id: 'faq-4',
    question: {
      en: 'Can I make Amritsari Chole without tea bags?',
      hi: 'क्या मैं बिना टी बैग के अमृतसरी छोले बना सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes. You can tie 2 teaspoons of regular loose black tea leaves in a small square of clean muslin cloth, drop in 2–3 pieces of dried amla (Indian gooseberry) for both dark colour and subtle tang, or omit tea altogether. Without tea or amla the chickpeas stay lighter golden-brown, but the tangy, spicy Punjabi masala flavour remains delicious.',
      hi: 'हाँ। आप साफ मलमल के कपड़े में 2 छोटे चम्मच खुली चाय पत्ती की पोटली बांधकर डाल सकते हैं, या 2–3 टुकड़े सूखा आंवला डाल सकते हैं जिससे रंग और हल्की खटास दोनों मिलते हैं। बिना चाय के भी स्वाद लाजवाब रहेगा, बस रंग थोड़ा हल्का रहेगा।',
    },
  },
  {
    id: 'faq-5',
    question: {
      en: 'Can I use canned chickpeas for Amritsari Chole Masala?',
      hi: 'क्या अमृतसरी छोले मसाला के लिए डिब्बाबंद (कैंड) चने इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'Yes, for a quick weeknight shortcut, use two 400 g cans of chickpeas (drained and rinsed). Because canned chickpeas are already cooked, skip pressure cooking—just steep 1 black tea bag in 1½ cups hot water for 4 minutes, discard the bag, and simmer the rinsed chickpeas in the cooked onion-tomato masala with that tea water for 12–15 minutes.',
      hi: 'हाँ, जल्दी बनाने के लिए 400 ग्राम के दो कैन वाले चने धोकर इस्तेमाल कर सकते हैं। प्रेशर कुकिंग छोड़ दें—बस 1½ कप गर्म पानी में 1 टी बैग 4 मिनट भिगोकर निकाल दें और उसी पानी के साथ भुने प्याज़-टमाटर मसाले में चनों को 12–15 मिनट धीमी आंच पर पकाएं।',
    },
  },
  {
    id: 'faq-6',
    question: {
      en: 'Can I make Amritsari Chole without soaking chickpeas overnight?',
      hi: 'क्या रातभर भिगोए बिना भी अमृतसरी छोले बनाए जा सकते हैं?',
    },
    answer: {
      en: 'Overnight soaking (8–10 hours) gives the softest, most evenly cooked chickpeas, but if you forgot, use a quick-soak method: cover rinsed chickpeas with boiling water in a covered pot and let them stand for 1½ to 2 hours, then drain and pressure-cook 8–10 minutes longer than usual until completely soft when pressed.',
      hi: 'रातभर (8–10 घंटे) भिगोने से छोले सबसे मुलायम बनते हैं, लेकिन भूल जाने पर क्विक-सोक तरीका अपनाएं: धुले चनों पर उबलता पानी डालकर ढक दें और 1½ से 2 घंटे छोड़ दें, फिर सामान्य से 8–10 मिनट ज़्यादा प्रेशर-कुक करें जब तक चने पूरी तरह नरम न हो जाएं।',
    },
  },
  {
    id: 'faq-7',
    question: {
      en: 'What is the secret ingredient in authentic Amritsari Chole?',
      hi: 'असली अमृतसरी छोले की सीक्रेट सामग्री क्या है?',
    },
    answer: {
      en: 'Roasted anardana powder (dried pomegranate seeds) paired with black tea water and crushed kasuri methi is the real signature behind Amritsari chole. Anardana delivers a deep, fruity-tangy punch that balances the warm Punjabi spices far more distinctively than plain lemon juice alone.',
      hi: 'भुना अनारदाना पाउडर, ब्लैक टी का पानी और कसूरी मेथी ही असली अमृतसरी छोले की खास पहचान हैं। अनारदाना ग्रेवी में एक गहरा, चटपटा खट्टापन लाता है जो केवल नींबू के रस से नहीं मिल पाता।',
    },
  },
  {
    id: 'faq-8',
    question: {
      en: 'Which spices are used in traditional Amritsari Chole Masala?',
      hi: 'पारंपरिक अमृतसरी छोले मसाला में कौन-कौन से मसाले डाले जाते हैं?',
    },
    answer: {
      en: 'This recipe layers whole aromatics (bay leaf, black cardamom, cinnamon, cloves, and cumin seeds) with ground spices: coriander powder, Kashmiri red chilli powder, turmeric, Punjabi chole masala, roasted anardana powder, roasted cumin powder, garam masala, and dried kasuri methi.',
      hi: 'इस रेसिपी में साबुत मसाले (तेज पत्ता, बड़ी इलायची, दालचीनी, लौंग और जीरा) के साथ पिसे मसाले—धनिया पाउडर, कश्मीरी लाल मिर्च, हल्दी, पंजाबी छोले मसाला, भुना अनारदाना, भुना जीरा, गरम मसाला और कसूरी मेथी इस्तेमाल होते हैं।',
    },
  },
  {
    id: 'faq-9',
    question: {
      en: 'Can I make Amritsari Chole without onion and garlic?',
      hi: 'क्या बिना प्याज़ और लहसुन के अमृतसरी छोले बना सकते हैं?',
    },
    answer: {
      en: 'Yes! Skip the onions and garlic, add a generous pinch of hing (asafoetida) and 1 tablespoon finely grated fresh ginger right after the cumin seeds crackle, and increase the pureed ripe tomatoes slightly (to 4 medium tomatoes) plus mash an extra spoonful of boiled chickpeas into the masala so the gravy stays thick and flavourful.',
      hi: 'हाँ! प्याज़ और लहसुन छोड़ दें, जीरा चटकने के बाद चुटकी भर हींग और 1 बड़ा चम्मच कद्दूकस अदरक डालें, टमाटर प्यूरी थोड़ी बढ़ाएं (4 मध्यम टमाटर) और ग्रेवी गाढ़ी करने के लिए एक अतिरिक्त चम्मच उबले छोले मैश कर दें।',
    },
  },
  {
    id: 'faq-10',
    question: {
      en: 'What can I use instead of anardana powder in Amritsari Chole?',
      hi: 'अमृतसरी छोले में अनारदाना पाउडर की जगह क्या इस्तेमाल कर सकते हैं?',
    },
    answer: {
      en: 'Dry mango powder (amchur) is the closest 1-for-1 substitute—use 1 teaspoon amchur in place of 1 teaspoon anardana powder. If you have neither, stir in 1 teaspoon mild tamarind paste while simmering or finish with 1½ teaspoons fresh lemon juice after switching off the heat.',
      hi: 'अमचूर पाउडर सबसे सटीक 1:1 विकल्प है—1 छोटे चम्मच अनारदाना की जगह 1 छोटा चम्मच अमचूर डालें। दोनों न हों तो उबालते समय 1 छोटा चम्मच इमली पेस्ट या गैस बंद करने के बाद 1½ छोटा चम्मच नींबू का रस मिला सकते हैं।',
    },
  },
  {
    id: 'faq-11',
    question: {
      en: 'Can I use homemade Chole Masala instead of store-bought masala?',
      hi: 'क्या मैं बाज़ार के बजाय घर का बना छोले मसाला इस्तेमाल कर सकता/सकती हूँ?',
    },
    answer: {
      en: 'Absolutely—freshly dry-roasted and ground homemade chole masala makes the aroma even brighter. Use the exact same 2 teaspoons per 200 g dried chickpeas, and if your homemade blend already includes roasted anardana or amchur, start with ½ teaspoon extra anardana and taste before adding more.',
      hi: 'बिल्कुल—घर पर ताज़ा भुना और पिसा छोले मसाला और भी बढ़िया खुशबू देता है। 200 ग्राम सूखे चनों के लिए यही 2 छोटे चम्मच मात्रा रखें; यदि आपके होममेड मसाले में पहले से अनारदाना या अमचूर मिला हो, तो अतिरिक्त अनारदाना आधा करके स्वाद के अनुसार डालें।',
    },
  },
  {
    id: 'faq-12',
    question: {
      en: 'How can I make Amritsari Chole without baking soda?',
      hi: 'बिना बेकिंग सोडा के नरम अमृतसरी छोले कैसे बनाएं?',
    },
    answer: {
      en: 'This recipe is naturally baking-soda-free! The key is using reasonably fresh kabuli chana, soaking them thoroughly for 8–10 hours in plenty of water, adding ½ teaspoon salt while boiling, and pressure-cooking until completely soft with a full natural pressure release rather than quick-releasing.',
      hi: 'यह रेसिपी बिना बेकिंग सोडा के ही बनाई गई है! इसके लिए ताज़े काबुली चने लें, उन्हें भरपूर पानी में 8–10 घंटे अच्छी तरह भिगोएं, उबालते समय ½ छोटा चम्मच नमक डालें और प्रेशर कुक करने के बाद प्रेशर अपने-आप निकलने दें।',
    },
  },
  {
    id: 'faq-13',
    question: {
      en: 'Can I prepare Amritsari Chole in advance for a party?',
      hi: 'क्या मैं पार्टी के लिए अमृतसरी छोले पहले से बनाकर रख सकता/सकती हूँ?',
    },
    answer: {
      en: 'Yes, Punjabi Chhole Masala is one of the best make-ahead party curries because resting lets the chickpeas absorb the masala deeply. Cook it up to a day ahead, refrigerate once cool in an airtight container, then reheat gently with a splash of hot water and garnish with fresh ginger juliennes and coriander right before serving.',
      hi: 'हाँ, पार्टी के लिए यह सबसे बेहतरीन मेक-अहेड डिश है क्योंकि रखने पर चनों में मसाले का स्वाद और भी गहरा हो जाता है। इसे एक दिन पहले बनाकर ठंडा कर फ्रिज में रखें और परोसने से पहले थोड़ा गर्म पानी मिलाकर अच्छी तरह गर्म करें व ताज़ा अदरक-धनिया डालें।',
    },
  },
  {
    id: 'faq-14',
    question: {
      en: 'What are the best side dishes to serve with Amritsari Chole besides Bhature?',
      hi: 'भटूरे के अलावा अमृतसरी छोले के साथ सबसे अच्छी साइड डिश कौन सी हैं?',
    },
    answer: {
      en: 'Besides hot puffed bhature, Amritsari Chole pairs wonderfully with stuffed Amritsari aloo kulcha, crisp puffed puri, jeera rice or plain steamed basmati rice, tandoori roti, or laccha paratha—served alongside sliced red onions with lemon, pickled green chillies, and cooling boondi raita.',
      hi: 'गरमागरम भटूरे के अलावा अमृतसरी छोले स्टफ्ड अमृतसरी आलू कुलचा, फूली हुई पूरी, जीरा राइस या सादे बासमती चावल, तंदूरी रोटी या लच्छा पराठा के साथ लाजवाब लगते हैं—साथ में नींबू-प्याज़ के छल्ले, हरी मिर्च का अचार और बूंदी रायता परोसें।',
    },
  },
];

export interface PunjabiChholeRelatedRecipe {
  title: BilingualText;
  path: string;
  image: string;
  subcategory: BilingualText;
  timeText: BilingualText;
}

export const PUNJABI_CHHOLE_RELATED: PunjabiChholeRelatedRecipe[] = [
  {
    title: {en: PUNJABI_RAJMA_META.title, hi: PUNJABI_RAJMA_META.titleHi},
    path: PUNJABI_RAJMA_PATH,
    image: PUNJABI_RAJMA_IMAGES.hero,
    subcategory: {en: 'Indian Lunch Recipes', hi: 'इंडियन लंच रेसिपीज़'},
    timeText: {en: '70 mins active', hi: '70 मिनट कुकिंग'},
  },
  {
    title: {en: VEGETABLE_LASAGNA_META.title, hi: VEGETABLE_LASAGNA_META.titleHi},
    path: VEGETABLE_LASAGNA_PATH,
    image: VEGETABLE_LASAGNA_IMAGES.hero,
    subcategory: {en: 'Vegetarian Lunch Recipes', hi: 'वेजिटेरियन लंच रेसिपीज़'},
    timeText: {
      en: `${VEGETABLE_LASAGNA_META.prepMinutes + VEGETABLE_LASAGNA_META.cookMinutes} mins`,
      hi: `${VEGETABLE_LASAGNA_META.prepMinutes + VEGETABLE_LASAGNA_META.cookMinutes} मिनट`,
    },
  },
  {
    title: {en: BATATA_POHA_META.title, hi: BATATA_POHA_META.titleHi},
    path: BATATA_POHA_PATH,
    image: BATATA_POHA_IMAGES.hero,
    subcategory: {en: 'Indian Recipes', hi: 'इंडियन रेसिपीज़'},
    timeText: {
      en: `${BATATA_POHA_META.totalMinutes} mins`,
      hi: `${BATATA_POHA_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: KANDA_POHA_META.title, hi: KANDA_POHA_META.titleHi},
    path: KANDA_POHA_PATH,
    image: KANDA_POHA_IMAGES.hero,
    subcategory: {en: 'Indian Recipes', hi: 'इंडियन रेसिपीज़'},
    timeText: {
      en: `${KANDA_POHA_META.totalMinutes} mins`,
      hi: `${KANDA_POHA_META.totalMinutes} मिनट`,
    },
  },
  {
    title: {en: KANCHIPURAM_IDLI_META.title, hi: KANCHIPURAM_IDLI_META.titleHi},
    path: KANCHIPURAM_IDLI_PATH,
    image: KANCHIPURAM_IDLI_IMAGES.hero,
    subcategory: {en: 'South Indian Recipes', hi: 'साउथ इंडियन रेसिपीज़'},
    timeText: {
      en: `${KANCHIPURAM_IDLI_META.prepMinutes + KANCHIPURAM_IDLI_META.cookMinutes} mins active`,
      hi: `${KANCHIPURAM_IDLI_META.prepMinutes + KANCHIPURAM_IDLI_META.cookMinutes} मिनट`,
    },
  },
  {
    title: {en: CLOUD_SOFT_IDLI_META.title, hi: CLOUD_SOFT_IDLI_META.titleHi},
    path: CLOUD_SOFT_IDLI_PATH,
    image: CLOUD_SOFT_IDLI_IMAGES.hero,
    subcategory: {en: 'South Indian Recipes', hi: 'साउथ इंडियन रेसिपीज़'},
    timeText: {
      en: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} mins active`,
      hi: `${CLOUD_SOFT_IDLI_META.prepMinutes + CLOUD_SOFT_IDLI_META.cookMinutes} मिनट`,
    },
  },
];

// Nutrition totals for complete 4-serving base batch (USDA FoodData Central estimates)
const BASE_BATCH_NUTRITION = {
  calories: 1356,
  protein: 49.9,
  carbohydrates: 176.3,
  totalFat: 56.9,
  saturatedFat: 4.8,
  fibre: 38.4,
  sugar: 38.5,
  sodium: 2434,
};

export interface PunjabiChholeNutritionBreakdown {
  calories: number;
  protein: number;
  carbohydrates: number;
  totalFat: number;
  saturatedFat: number;
  fibre: number;
  sugar: number;
  sodium: number;
}

export function calculatePunjabiChholeNutrition(servings: number): {
  perServing: PunjabiChholeNutritionBreakdown;
  totalBatch: PunjabiChholeNutritionBreakdown;
} {
  const safeServings = Math.max(
    PUNJABI_CHHOLE_META.minServings,
    Math.min(PUNJABI_CHHOLE_META.maxServings, Math.round(servings) || 4),
  );
  const base = PUNJABI_CHHOLE_META.baseServings;
  const ratio = safeServings / base;

  const perServing: PunjabiChholeNutritionBreakdown = {
    calories: Math.round(BASE_BATCH_NUTRITION.calories / base),
    protein: Number((BASE_BATCH_NUTRITION.protein / base).toFixed(1)),
    carbohydrates: Number((BASE_BATCH_NUTRITION.carbohydrates / base).toFixed(1)),
    totalFat: Number((BASE_BATCH_NUTRITION.totalFat / base).toFixed(1)),
    saturatedFat: Number((BASE_BATCH_NUTRITION.saturatedFat / base).toFixed(1)),
    fibre: Number((BASE_BATCH_NUTRITION.fibre / base).toFixed(1)),
    sugar: Number((BASE_BATCH_NUTRITION.sugar / base).toFixed(1)),
    sodium: Math.round(BASE_BATCH_NUTRITION.sodium / base),
  };

  const totalBatch: PunjabiChholeNutritionBreakdown = {
    calories: Math.round(BASE_BATCH_NUTRITION.calories * ratio),
    protein: Number((BASE_BATCH_NUTRITION.protein * ratio).toFixed(1)),
    carbohydrates: Number((BASE_BATCH_NUTRITION.carbohydrates * ratio).toFixed(1)),
    totalFat: Number((BASE_BATCH_NUTRITION.totalFat * ratio).toFixed(1)),
    saturatedFat: Number((BASE_BATCH_NUTRITION.saturatedFat * ratio).toFixed(1)),
    fibre: Number((BASE_BATCH_NUTRITION.fibre * ratio).toFixed(1)),
    sugar: Number((BASE_BATCH_NUTRITION.sugar * ratio).toFixed(1)),
    sodium: Math.round(BASE_BATCH_NUTRITION.sodium * ratio),
  };

  return {perServing, totalBatch};
}

function formatKitchenFraction(value: number): string {
  if (value <= 0) return '0';
  const whole = Math.floor(value);
  const rem = value - whole;
  const fractions: Array<[number, string]> = [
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

export function formatScaledChholeQuantity(
  ingredient: PunjabiChholeIngredient,
  servings: number,
  lang: PunjabiChholeLang,
): string {
  const ratio = servings / PUNJABI_CHHOLE_META.baseServings;
  const scaled = ingredient.baseQty * ratio;

  if (ingredient.unit === 'g') {
    const rounded = scaled >= 10 ? Math.round(scaled) : Math.max(1, Math.round(scaled * 2) / 2);
    const baseText = lang === 'hi' ? `${rounded} ग्राम` : `${rounded} g`;
    if (servings === PUNJABI_CHHOLE_META.baseServings && ingredient.cupHintEn) {
      return lang === 'hi'
        ? `${baseText} (${ingredient.cupHintHi})`
        : `${baseText} (${ingredient.cupHintEn})`;
    }
    return baseText;
  }

  if (ingredient.unit === 'ml') {
    const rounded = Math.max(5, Math.round(scaled));
    const baseText = lang === 'hi' ? `${rounded} मि.ली.` : `${rounded} ml`;
    if (servings === PUNJABI_CHHOLE_META.baseServings && ingredient.cupHintEn) {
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

  const frac = formatKitchenFraction(scaled);
  return frac;
}

/**
 * Catalog entry registered in RECIPES so this article appears strictly inside:
 * - Lunch Recipes (/recipes/category/lunch)
 * - Indian Lunch Recipes (/recipes/category/lunch/indian-lunch-recipes)
 * - Global Search, All Recipes, Sitemap & Favourites
 * Strictly NOT placed under Breakfast, Dinner, or Cakes.
 */
export const PUNJABI_CHHOLE_CATALOG_RECIPE: Recipe = {
  slug: PUNJABI_CHHOLE_SLUG,
  customPath: PUNJABI_CHHOLE_PATH,
  title: PUNJABI_CHHOLE_META.title,
  summary: PUNJABI_CHHOLE_META.shortSummary,
  intro: PUNJABI_CHHOLE_ABOUT.body.en,
  image: PUNJABI_CHHOLE_IMAGES.hero,
  imageAlt: PUNJABI_CHHOLE_META.heroAlt.en,
  author: PUNJABI_CHHOLE_META.authorName,
  publishedAt: PUNJABI_CHHOLE_META.publishedDate,
  prepMinutes: PUNJABI_CHHOLE_META.prepMinutes,
  cookMinutes: PUNJABI_CHHOLE_META.cookMinutes,
  servings: PUNJABI_CHHOLE_META.baseServings,
  difficulty: 'Easy',
  cuisine: 'North Indian',
  foodType: 'Lunch',
  keywords: [
    PUNJABI_CHHOLE_META.primaryKeyword,
    ...PUNJABI_CHHOLE_META.secondaryKeywords,
    'indian lunch',
    'chhole masala',
    'chole bhature',
    'amritsari chole',
  ],
  dietary: ['Vegetarian', 'Vegan', 'Gluten-Free'],
  categories: ['lunch', 'indian', 'vegetarian'],
  ingredients: PUNJABI_CHHOLE_INGREDIENTS.map((ing) => ({
    amount: ing.baseQty,
    unit: ing.unit,
    item: ing.name.en,
    note: ing.note?.en,
  })),
  instructions: PUNJABI_CHHOLE_STEPS.map((s) => s.instruction.en),
  cookingTips: PUNJABI_CHHOLE_TIPS.tips.map((t) => t.en),
  substitutions: [
    'Use 1 tsp dry mango powder (amchur) if roasted anardana powder is unavailable.',
    'Use two drained cans of chickpeas simmered with steeped tea water for a quick weeknight version.',
  ],
  storage: PUNJABI_CHHOLE_STORAGE.items.map((i) => i.body.en).join(' '),
  servingSuggestions:
    'Serve hot with puffed bhature, Amritsari kulcha, crisp puri, or steamed jeera rice alongside sliced red onions and lemon wedges.',
  nutrition: {
    calories: calculatePunjabiChholeNutrition(PUNJABI_CHHOLE_META.baseServings).perServing.calories,
    proteinG: calculatePunjabiChholeNutrition(PUNJABI_CHHOLE_META.baseServings).perServing.protein,
    carbsG: calculatePunjabiChholeNutrition(PUNJABI_CHHOLE_META.baseServings).perServing.carbohydrates,
    fatG: calculatePunjabiChholeNutrition(PUNJABI_CHHOLE_META.baseServings).perServing.totalFat,
    fibreG: calculatePunjabiChholeNutrition(PUNJABI_CHHOLE_META.baseServings).perServing.fibre,
  },
  faqs: PUNJABI_CHHOLE_FAQS.map((f) => ({
    question: f.question.en,
    answer: f.answer.en,
  })),
  trending: true,
};

export type ComparisonCategory = 'natural' | 'artificial' | 'refined' | 'sugar-alcohol';

export interface ComparisonMetricRow {
  feature: string;
  sweetMonk: string;
  competitor: string;
  sweetMonkGood?: boolean;
  competitorStatus?: 'good' | 'warn' | 'bad' | 'neutral';
}

export interface SweetenerComparison {
  slug: string;
  name: string;
  shortName: string;
  emoji: string;
  iconBg: string;
  category: ComparisonCategory;
  gi: number;
  caloriesPerTsp: string;
  summary: string;
  verdictHeadline: string;
  verdictDetail: string;
  rows: ComparisonMetricRow[];
  keyTakeaways: string[];
}

export const SWEETENER_COMPARISONS: SweetenerComparison[] = [
  {
    slug: 'stevia',
    name: 'Stevia',
    shortName: 'STEVIA',
    emoji: '🌿',
    iconBg: 'bg-emerald-50 border-emerald-200',
    category: 'sugar-alcohol',
    gi: 0,
    caloriesPerTsp: '0',
    summary: 'Sweet Monk wins for taste and ease of use',
    verdictHeadline: 'Both are zero-GI, but Sweet Monk wins on clean taste without bitterness.',
    verdictDetail:
      'While both Stevia and Sweet Monk have 0 calories and 0 GI, Stevia is known for a lingering herbal/licorice aftertaste—especially in hot chai and coffee—and many commercial Stevia blends are bulked with Erythritol. Kosmico Sweet Monk is 100% erythritol-free and tastes just like real sugar.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '0', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '0', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit Extract', competitor: 'Stevia rebaudiana leaf extract' },
      { feature: 'Taste', sweetMonk: 'Clean sweetness, closest to real sugar', competitor: 'Sweet with herbal notes', competitorStatus: 'warn' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Bitter / licorice aftertaste', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Erythritol-Free', sweetMonk: 'Yes (100% Erythritol-Free)', competitor: 'Often mixed with Erythritol', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Can turn bitter on high heat', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Zero bitter or metallic aftertaste in Indian chai, filter coffee, and desserts.',
      '100% free from erythritol, maltodextrin, and artificial fillers.',
      'Heat-stable up to 200°C+ for halwa, kheer, and baking without losing sweetness.',
    ],
  },
  {
    slug: 'sugar-free-aspartame',
    name: 'Sugar Free (Aspartame)',
    shortName: 'SUGAR FREE...',
    emoji: '🧪',
    iconBg: 'bg-sky-50 border-sky-200',
    category: 'artificial',
    gi: 0,
    caloriesPerTsp: '~4 per packet (negligible)',
    summary: 'Sweet Monk wins — natural, tastier, and cooks better',
    verdictHeadline: 'Skip synthetic chemicals: Sweet Monk is 100% natural and heat-stable.',
    verdictDetail:
      'Aspartame-based Sugar Free tablets are synthetic chemicals that break down under heat, making them unsuitable for cooking or boiling chai. Sweet Monk comes from whole monk fruit, has zero synthetic chemicals, and stays sweet even when cooked.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '0', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '~4 kcal (fillers like lactose/dextrose)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Synthetic lab-made dipeptide', competitorStatus: 'bad' },
      { feature: 'Taste', sweetMonk: 'Pure cane-like sweetness', competitor: 'Artificial chemical sweetness', competitorStatus: 'warn' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Noticeable synthetic aftertaste', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Erythritol-Free', sweetMonk: 'Yes (100% Erythritol-Free)', competitor: 'Contains binders & artificial fillers', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'No — breaks down when heated', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Yes (with chemical caution)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes (with PKU warning)', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      '100% plant-derived sweetness instead of synthetic lab-made aspartame.',
      'Safe to boil in chai, milk, and mithai — aspartame loses sweetness on heating.',
      'No phenylalanine (PKU) warning or artificial chemical concerns.',
    ],
  },
  {
    slug: 'jaggery',
    name: 'Jaggery (Gud)',
    shortName: 'JAGGERY (G...',
    emoji: '🟫',
    iconBg: 'bg-amber-50 border-amber-200',
    category: 'natural',
    gi: 84,
    caloriesPerTsp: '20 per tsp (5g)',
    summary: 'Sweet Monk wins for health; jaggery wins for traditional flavour',
    verdictHeadline: 'Jaggery has an 84 GI — higher than white sugar! Sweet Monk has 0 GI.',
    verdictDetail:
      'Many people assume Jaggery (Gud) is diabetic-friendly because it is unrefined, but its Glycemic Index is ~84 and it packs ~380 kcal per 100g, causing sharp blood sugar spikes. Sweet Monk gives clean sweetness with 0 calories and 0 GI.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '84 (Very High)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '20 kcal / tsp (~380 / 100g)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Concentrated sugarcane juice' },
      { feature: 'Taste', sweetMonk: 'Clean, neutral sweetness', competitor: 'Strong earthy molasses flavour' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Earthy / caramel finish', sweetMonkGood: true, competitorStatus: 'neutral' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '1:1 (slightly less sweet than sugar)' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'No — spikes blood sugar fast', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No (high carb/sugar)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      '0 GI vs Jaggery’s 84 GI — safe for diabetics, PCOS, and insulin resistance.',
      'Zero calories vs ~380 kcal/100g in jaggery, making weight loss effortless.',
      'Neutral sweetness that works in coffee, lemon water, and shakes where gud clashes.',
    ],
  },
  {
    slug: 'honey',
    name: 'Honey',
    shortName: 'HONEY',
    emoji: '🍯',
    iconBg: 'bg-yellow-50 border-yellow-200',
    category: 'natural',
    gi: 58,
    caloriesPerTsp: '21 per tsp',
    summary: 'Sweet Monk for daily sweetening; honey for occasional therapeutic use',
    verdictHeadline: 'Honey still spikes blood sugar (GI 58) and adds 21 kcal per teaspoon.',
    verdictDetail:
      'Pure honey has trace enzymes, so it works well occasionally for sore throats, but nutritionally it is still ~80% sugar (fructose + glucose) with a GI of 58 and more calories per teaspoon than white sugar. For daily tea, coffee, and weight management, Sweet Monk is far cleaner.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '58 (Medium-High)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '21 kcal / tsp', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Bee nectar (fructose & glucose)' },
      { feature: 'Taste', sweetMonk: 'Clean sugar-like sweetness', competitor: 'Floral, viscous sweetness' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Floral / syrupy finish', sweetMonkGood: true, competitorStatus: 'neutral' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '~3/4 tsp honey = 1 tsp sugar' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Not recommended at high heat (Ayurveda)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'No — raises blood glucose', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No (17g carbs/tbsp)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      '0 calories and 0g carbs vs 21 kcal per tsp in honey.',
      'Safe to cook and stir into boiling tea/milk (unlike honey, which shouldn’t be heated).',
      '100% vegan and diabetic-friendly.',
    ],
  },
  {
    slug: 'sucralose',
    name: 'Sucralose (Splenda)',
    shortName: 'SUCRALOSE ...',
    emoji: '🛸',
    iconBg: 'bg-cyan-50 border-cyan-200',
    category: 'artificial',
    gi: 0,
    caloriesPerTsp: '0',
    summary: 'Sweet Monk wins — truly natural vs chemically modified sugar',
    verdictHeadline: 'Sucralose is chlorinated synthetic sugar; Sweet Monk is 100% natural fruit.',
    verdictDetail:
      'Sucralose is created by chemically chlorinating sucrose molecules in a lab, and research raises questions about gut microbiome impact and toxic compounds when heated at baking temperatures. Sweet Monk gives zero-calorie sweetness straight from natural monk fruit.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '0', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '0 (packets add dextrose/maltodextrin)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Chlorinated synthetic sugar', competitorStatus: 'bad' },
      { feature: 'Taste', sweetMonk: 'Clean, natural sweetness', competitor: 'Sweet with slight chemical edge', competitorStatus: 'warn' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Mild synthetic linger', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Erythritol-Free', sweetMonk: 'Yes (100% Erythritol-Free)', competitor: 'Often contains maltodextrin', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Degrades above 120°C–175°C', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Generally yes (gut concerns)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'Liquid yes / powder has carbs', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Pure plant extract with zero chlorine-modified molecules.',
      'Gut-friendly and 100% free from maltodextrin fillers found in tabletop sachets.',
      'Safe for high-temperature Indian cooking and baking.',
    ],
  },
  {
    slug: 'white-sugar',
    name: 'White Sugar (Refined)',
    shortName: 'WHITE SUG...',
    emoji: '🍬',
    iconBg: 'bg-rose-50 border-rose-200',
    category: 'refined',
    gi: 65,
    caloriesPerTsp: '16 per tsp',
    summary: 'Sweet Monk — same sweetness, none of the health damage',
    verdictHeadline: 'Get 100% of the sweetness of white sugar with 0 calories and 0 GI.',
    verdictDetail:
      'Refined white sugar (GI 65) drives insulin spikes, weight gain, fatty liver, energy crashes, and tooth decay while offering zero nutritional value. Kosmico Sweet Monk matches white sugar’s clean sweetness drop-for-drop without a single calorie.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '65 (High)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '16 kcal / tsp (~400 / 100g)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Refined & bleached sugarcane/beet', competitorStatus: 'bad' },
      { feature: 'Taste', sweetMonk: 'Clean sweetness, closest to real sugar', competitor: 'Pure sweetness — the baseline' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'None', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: 'Baseline (1:1)' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'No', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Drop-in replacement: 1 drop of Sweet Monk = 1 teaspoon of white sugar.',
      'Zero insulin spike, zero empty calories, and tooth-friendly.',
      '200+ cups per 10ml bottle (~₹2.50 per cup).',
    ],
  },
  {
    slug: 'brown-sugar',
    name: 'Brown Sugar',
    shortName: 'BROWN SU...',
    emoji: '🧁',
    iconBg: 'bg-orange-50 border-orange-200',
    category: 'refined',
    gi: 64,
    caloriesPerTsp: '15 per tsp',
    summary: 'Sweet Monk — brown sugar is just sugar with a tan',
    verdictHeadline: 'Brown sugar has almost the exact same GI (64) and calories as white sugar.',
    verdictDetail:
      'Brown sugar is simply refined white sugar with a tiny amount of molasses added back for colour and moisture. It spikes blood sugar almost identically to white sugar (GI 64 vs 65). Sweet Monk is genuinely zero-calorie and diabetic-safe.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '64 (High)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '15 kcal / tsp', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Refined white sugar + molasses', competitorStatus: 'warn' },
      { feature: 'Taste', sweetMonk: 'Clean, pure sweetness', competitor: 'Mild caramel/molasses note' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Molasses finish', sweetMonkGood: true, competitorStatus: 'neutral' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '1:1' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'No', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Don’t be fooled by the brown colour — GI 64 still spikes blood sugar rapidly.',
      'Sweet Monk saves ~15–20 kcal per cup of tea or coffee.',
      'Ideal for weight loss, diabetes management, and clean eating.',
    ],
  },
  {
    slug: 'coconut-sugar',
    name: 'Coconut Sugar',
    shortName: 'COCONUT S...',
    emoji: '🥥',
    iconBg: 'bg-stone-50 border-stone-200',
    category: 'natural',
    gi: 54,
    caloriesPerTsp: '15 per tsp',
    summary: 'Sweet Monk for health; coconut sugar as a marginally better sugar',
    verdictHeadline: 'Coconut sugar still has 15 kcal/tsp and 54 GI; Sweet Monk stays at 0.',
    verdictDetail:
      'Coconut palm sugar is less processed than white sugar and sits at GI 54, but it is still ~75–80% sucrose with the same calories per teaspoon. For true blood-sugar stability and zero calories, Sweet Monk is in a completely different league.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '54 (Medium)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '15 kcal / tsp', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Dehydrated coconut palm sap' },
      { feature: 'Taste', sweetMonk: 'Clean sugar-like sweetness', competitor: 'Toasted caramel taste' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Mild roasted palm note', sweetMonkGood: true, competitorStatus: 'neutral' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '1:1 (slightly less sweet)' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Caution — still raises glucose', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      '0 GI & 0 calories vs GI 54 & 15 kcal/tsp in coconut sugar.',
      'Keto and strict low-carb compatible.',
      'Does not darken light-coloured drinks or desserts.',
    ],
  },
  {
    slug: 'erythritol',
    name: 'Erythritol',
    shortName: 'ERYTHRITOL',
    emoji: '💎',
    iconBg: 'bg-blue-50 border-blue-200',
    category: 'sugar-alcohol',
    gi: 0,
    caloriesPerTsp: '0',
    summary: 'Sweet Monk wins — better taste, no cardiovascular concerns',
    verdictHeadline: '100% Erythritol-Free: No cooling aftertaste, bloating, or heart concerns.',
    verdictDetail:
      'Many monk fruit brands dilute their product with 95%+ Erythritol, a sugar alcohol linked in recent studies to digestive bloating and cardiovascular concerns, plus a distinct minty cooling mouthfeel. Kosmico Sweet Monk is guaranteed 100% Erythritol-Free.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '0', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '0 (~0.2 kcal/g)', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Fermented corn/glucose sugar alcohol' },
      { feature: 'Taste', sweetMonk: 'Warm, clean sugar sweetness', competitor: '70% as sweet; minty cooling effect', competitorStatus: 'warn' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Cold/menthol-like cooling finish', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Erythritol-Free', sweetMonk: 'Yes (100% Erythritol-Free)', competitor: 'Is 100% Erythritol', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Digestive Comfort', sweetMonk: 'Gentle — zero bloating', competitor: 'Can cause gas/bloating in excess', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Yes (recent cardiovascular caution)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      '100% Erythritol-Free formula — no digestive discomfort or bloating.',
      'No weird cooling/menthol sensation in hot chai or desserts.',
      'Pure monk fruit potency: just 1 drop equals 1 full teaspoon of sugar.',
    ],
  },
  {
    slug: 'xylitol',
    name: 'Xylitol',
    shortName: 'XYLITOL',
    emoji: '🦷',
    iconBg: 'bg-teal-50 border-teal-200',
    category: 'sugar-alcohol',
    gi: 7,
    caloriesPerTsp: '10 per tsp',
    summary: 'Sweet Monk — zero calories, no digestive issues, pet-safe',
    verdictHeadline: 'Sweet Monk has 0 calories, zero GI, no stomach upset, and is 100% pet-safe.',
    verdictDetail:
      'Xylitol has 40% fewer calories than sugar (still ~10 kcal/tsp) and a low GI of 7, but sugar alcohols commonly cause bloating/laxative effects and Xylitol is famously toxic to dogs. Sweet Monk is zero-calorie, gentle on digestion, and safe around pets.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '7 (Low)', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '~10 kcal / tsp', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Birch/corn sugar alcohol' },
      { feature: 'Taste', sweetMonk: 'Clean sugar-like sweetness', competitor: 'Sweet with mild cooling feel' },
      { feature: 'Aftertaste', sweetMonk: 'None', competitor: 'Slight cooling finish', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Digestive Comfort', sweetMonk: 'Gentle — no laxative effect', competitor: 'Known for gas/bloating if overused', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Pet Safety', sweetMonk: '100% Pet-Safe', competitor: 'Toxic to dogs', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Yes (in moderation)', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'Partial (has net carbs)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Zero calories & zero net carbs vs ~10 kcal/tsp in xylitol.',
      'Gentle on the stomach with zero sugar-alcohol laxative effects.',
      'Safe to keep in households with pets.',
    ],
  },
  {
    slug: 'dates',
    name: 'Dates (Khajoor)',
    shortName: 'DATES (KHA...',
    emoji: '🌴',
    iconBg: 'bg-pink-50 border-pink-200',
    category: 'natural',
    gi: 42,
    caloriesPerTsp: '20 per date (about 1 tsp equivalent)',
    summary: 'Different use cases — Sweet Monk for daily sweetening, dates for occasional...',
    verdictHeadline: 'Dates are nutritious whole fruit, but still carry sugar & calories; Sweet Monk is 0 cal.',
    verdictDetail:
      'Dates (Khajoor) offer fibre and minerals as an occasional snack, yet 1 date still packs ~20 calories and natural fruit sugars (GI ~42). For daily tea, coffee, or strict blood-sugar control, Sweet Monk delivers pure sweetness with 0 calories.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '42 (Low-Medium)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '~20 kcal per date', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Whole dried date fruit' },
      { feature: 'Taste', sweetMonk: 'Clean sugar-like sweetness', competitor: 'Rich caramel fruit flavour' },
      { feature: 'Tea / Coffee Use', sweetMonk: 'Dissolves instantly (1 drop)', competitor: 'Does not dissolve in chai/coffee', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '1 date ≈ 1 tsp sweetness' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes (for shakes & laddoos)', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Limited — watch portion size', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No (high carb)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Sweetens chai, coffee, and clear drinks effortlessly without blending.',
      '0 calories and 0g sugar vs ~5g sugar per date.',
      'Ideal for diabetics and keto diets where dates must be restricted.',
    ],
  },
  {
    slug: 'agave-nectar',
    name: 'Agave Nectar',
    shortName: 'AGAVE NEC...',
    emoji: '🌵',
    iconBg: 'bg-lime-50 border-lime-200',
    category: 'sugar-alcohol',
    gi: 15,
    caloriesPerTsp: '21 per tsp',
    summary: "Sweet Monk — agave's low GI hides a fructose problem",
    verdictHeadline: 'Agave is up to 85% fructose with 21 kcal/tsp; Sweet Monk has 0 fructose & 0 cal.',
    verdictDetail:
      'Agave Nectar is marketed for its low GI (15), but that low GI comes from being ~80–85% concentrated fructose—higher than high-fructose corn syrup—which stresses the liver and adds 21 kcal per teaspoon. Sweet Monk has 0 fructose and 0 calories.',
    rows: [
      { feature: 'Glycemic Index', sweetMonk: '0', competitor: '15 (Low, due to high fructose)', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Calories / tsp', sweetMonk: '0', competitor: '21 kcal / tsp', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Origin', sweetMonk: '100% Natural Monk Fruit', competitor: 'Processed agave plant syrup' },
      { feature: 'Taste', sweetMonk: 'Clean sugar-like sweetness', competitor: 'Neutral syrupy sweetness' },
      { feature: 'Fructose Content', sweetMonk: '0g Fructose', competitor: '75–85% concentrated fructose', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'Sugar Ratio', sweetMonk: '1 drop = 1 tsp sugar', competitor: '~3/4 tsp = 1 tsp sugar' },
      { feature: 'Cooking Safe', sweetMonk: 'Yes (up to 200°C+)', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
      { feature: 'Diabetic Safe', sweetMonk: 'Yes', competitor: 'Caution — high fructose load', sweetMonkGood: true, competitorStatus: 'warn' },
      { feature: 'Keto Friendly', sweetMonk: 'Yes', competitor: 'No (pure sugar syrup)', sweetMonkGood: true, competitorStatus: 'bad' },
      { feature: 'FSSAI Approved', sweetMonk: 'Yes', competitor: 'Yes', sweetMonkGood: true, competitorStatus: 'good' },
    ],
    keyTakeaways: [
      'Zero fructose — protects metabolic and liver health.',
      '0 calories per serving vs 21 kcal/tsp in agave syrup.',
      'True keto & diabetic compatibility without hidden liquid sugars.',
    ],
  },
];

export const COMPARISON_CATEGORIES: {
  key: ComparisonCategory;
  title: string;
  subtitle: string;
  emoji: string;
}[] = [
  {
    key: 'natural',
    title: 'vs Natural Sweeteners',
    subtitle: "Natural doesn't always mean safe for diabetics. Jaggery, honey, dates, and coconut sugar all raise blood sugar.",
    emoji: '🌾',
  },
  {
    key: 'artificial',
    title: 'vs Artificial Sweeteners',
    subtitle: 'Artificial sweeteners are zero-calorie but come with chemical concerns. See how Sweet Monk compares as a natural alternative.',
    emoji: '🧪',
  },
  {
    key: 'refined',
    title: 'vs Refined & Brown Sugars',
    subtitle: 'White and brown sugar deliver empty calories and sharp insulin spikes. Sweet Monk gives identical sweetness with zero damage.',
    emoji: '🍬',
  },
  {
    key: 'sugar-alcohol',
    title: 'vs Stevia, Sugar Alcohols & Syrups',
    subtitle: 'Compare aftertaste, digestive comfort, erythritol-free purity, and cooking stability.',
    emoji: '🌿',
  },
];

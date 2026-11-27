import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { SEO } from '../components/SEO';
import { 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Maximize2, 
  X, 
  Clock, 
  Share2, 
  Smartphone,
  Coffee,
  Cookie,
  Utensils,
  Leaf,
  Heart,
  ShieldCheck,
  Sun,
  Droplets,
  Mountain
} from 'lucide-react';
import toast from 'react-hot-toast';
import { PLAY_STORE_URL } from '../utils/constants';

interface FullscreenImage {
  src: string;
  title: string;
  caption: string;
}

export function MonkFruitHistoryPage() {
  const [fullscreenImage, setFullscreenImage] = useState<FullscreenImage | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setFullscreenImage(null);
    };
    if (fullscreenImage) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [fullscreenImage]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Where Does Monk Fruit Come From? The Story Behind Nature's Sweetness",
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    }
  };

  return (
    <div className="flex flex-col w-full bg-[#fbfcf9] pt-24 pb-20 font-sans text-neutral-800 selection:bg-emerald-800 selection:text-white">
      <SEO
        title="Where Does Monk Fruit Come From? The Story Behind Nature's Sweetness | Kosmico Wellness"
        description="Learn the authentic origin story of Monk Fruit (Luo Han Guo), native to the misty mountains of southern China. Discover how it is cultivated, why mogrosides make it uniquely sweet with zero calories, and how Kosmico Sweet Monk drops bring nature's sweetness into daily wellness."
        keywords="where does monk fruit come from, monk fruit history, luo han guo story, how monk fruit is grown, mogrosides sweetness, sweet monk drops, zero calorie sweetener, natural sugar alternative, kosmico wellness monk fruit"
        canonicalUrl="https://www.kosmicowellness.com/monk-fruit-history"
      />

      {/* HEADER / META BAR */}
      <header className="bg-white border-b border-emerald-900/10 py-10 md:py-14">
        <Container className="max-w-3xl mx-auto px-4">
          
          <div className="flex items-center justify-between gap-4 mb-6">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 text-xs font-bold text-neutral-500 hover:text-[#0a7a40] transition-colors"
            >
              <span>&larr; Back to Shop</span>
            </Link>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-bold transition-colors"
              title="Share this article"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share Article</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full bg-emerald-800 text-amber-300 text-xs font-extrabold tracking-wider uppercase">
              Nature&apos;s Sweetness
            </span>
            <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-xs font-bold">
              ★ Kosmico Wellness Story
            </span>
            <span className="px-3 py-1 rounded-full bg-neutral-100 text-neutral-600 text-xs font-semibold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> 5 Min Read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-neutral-900 leading-[1.2] mb-5">
            Where Does Monk Fruit Come From? The Story Behind Nature&apos;s Sweetness
          </h1>

          <div className="flex items-center gap-3 pt-4 border-t border-neutral-100">
            <div className="w-10 h-10 rounded-full bg-emerald-900 text-amber-400 font-serif font-black flex items-center justify-center text-sm shadow-xs">
              KW
            </div>
            <div>
              <div className="text-xs font-bold text-neutral-900">Kosmico Wellness Editorial</div>
              <div className="text-[11px] text-neutral-500">Ancient Botanical Wisdom &bull; Modern Living</div>
            </div>
          </div>

        </Container>
      </header>

      {/* ARTICLE CONTENT */}
      <article className="py-12 md:py-16">
        <Container className="max-w-3xl mx-auto px-4 space-y-12 text-neutral-800 leading-relaxed text-base sm:text-lg">

          {/* INTRO PARAGRAPHS */}
          <div className="space-y-5">
            <p className="text-lg sm:text-xl text-neutral-700 leading-relaxed font-light">
              Monk Fruit, botanically classified as <em>Siraitia grosvenorii</em> and traditionally known as <strong>Luo Han Guo</strong>, is a small, round green fruit native to the secluded mountain valleys of southern China, particularly within the lush <strong>Guangxi region</strong>. For generations, this remarkable fruit has been an essential cornerstone of regional herbal traditions and natural culinary culture.
            </p>

            <p className="text-neutral-700">
              The fruit takes its name from the legendary 13th-century Buddhist monks—the <em>Luohan</em>—who lived secluded in the remote, mist-shrouded limestone peaks of Guilin. These monks carefully tended the wild vines and brewed cooling infusions from the fruit to soothe dry throats, ease respiratory discomfort, and sustain their well-being.
            </p>

            <p className="text-neutral-700">
              Today, Monk Fruit has captured global admiration for its distinctively sweet compounds known as <strong>mogrosides</strong>. Its evolution from an ancient sacred fruit cherished in mountain monasteries to a celebrated modern super-sweetener reflects a profound shift in how we approach natural, guilt-free sweetness in everyday life.
            </p>
          </div>

          {/* SECTION 1: What Does Monk Fruit Look Like? */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              What Does Monk Fruit Look Like?
            </h2>

            <p className="text-neutral-700">
              Monk Fruit is a round or slightly oblong green fruit that typically measures between 5 to 7 centimeters in diameter. It grows on vigorous perennial climbing vines that weave across high trellises. Botanically, Monk Fruit belongs to the <strong>Cucurbitaceae family</strong>—the very same botanical family that includes gourds, melons, and cucumbers.
            </p>

            <p className="text-neutral-700">
              When fresh on the vine, the fruit displays a smooth, vibrant olive-green outer rind covered with fine, soft downy hairs. Beneath its firm shell lies a juicy, fibrous light-brown pulp studded with numerous flat seeds.
            </p>

            {/* IMAGE 1: FULL-WIDTH PHOTO */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-emerald-900/10 cursor-pointer my-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/monk-fruit-vine.jpg',
                title: 'Fresh Monk Fruit on Misty Mountain Vines',
                caption: 'Round, green monk fruits thriving on climbing vines across misty Guangxi mountain slopes.'
              })}
            >
              <img
                src="/assets/monk-fruit/monk-fruit-vine.jpg"
                alt="Fresh round green monk fruit growing on climbing vines in Guangxi"
                className="w-full h-72 sm:h-96 md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white group-hover:bg-emerald-700 transition-colors shadow-md">
                <Maximize2 className="w-4 h-4 text-amber-300" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 text-white">
                <div className="text-xs sm:text-sm font-serif font-bold text-amber-300">
                  Fresh Monk Fruit on Climbing Vines in Guangxi
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-300">
                  Round green gourds flourishing under sub-tropical misty mountain canopies.
                </div>
              </div>
            </div>

            <p className="text-neutral-700">
              Inside the fruit are natural compounds called <strong>mogrosides</strong>, which give it its extraordinary, pure sweetness. What makes this botanically extraordinary is that while most fruits produce sweetness through simple sugars like fructose and glucose, Monk Fruit channels its sweetness almost entirely into these complex antioxidant molecules.
            </p>

            <div className="bg-amber-50/90 p-5 rounded-2xl border-l-4 border-amber-500 text-neutral-800 space-y-2">
              <div className="font-bold text-amber-900 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Distinctive Botanical Profile</span>
              </div>
              <p className="text-sm sm:text-base leading-relaxed">
                Unlike ordinary table sugar or high-fructose corn syrup, Monk Fruit&apos;s characteristic sweetness comes exclusively from these naturally occurring mogrosides. They provide an intensely pleasant sweet taste without triggering insulin spikes or caloric burden.
              </p>
            </div>
          </section>

          {/* SECTION 2: How Is Monk Fruit Grown? */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              How Is Monk Fruit Grown?
            </h2>

            <p className="text-neutral-700">
              Monk Fruit is extraordinarily particular about its growing conditions. It thrives only in high-altitude subtropical mountainous terrain—specifically between 300 and 500 meters above sea level—where steep slopes provide rapid drainage, frequent cloud mist shields the vines from harsh midday sun, and pure mountain springs nourish the soil.
            </p>

            <p className="text-neutral-700">
              Because of this delicate microclimate requirement, virtually all of the world&apos;s authentic Monk Fruit continues to be grown in its native home of Guangxi, where generations of farming families have preserved traditional, sustainable cultivation methods.
            </p>

            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-emerald-900/10 shadow-xs space-y-5">
              <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-800 flex items-center gap-2">
                <Mountain className="w-4 h-4 text-[#0a7a40]" />
                <span>The Four Critical Stages of Cultivation</span>
              </div>
              
              <div className="grid grid-cols-1 gap-4 text-neutral-700">
                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-emerald-50/50 transition-colors">
                  <div className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800 shrink-0 mt-0.5">
                    <Sun className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-neutral-900 block text-base mb-1">1. Growing &amp; Trellising</strong>
                    <span className="text-sm sm:text-base text-neutral-600">
                      The climbing vines are trained along hand-crafted bamboo pergolas and overhead trellises. This allows each individual vine to bask in filtered mountain sunlight while hanging free from the damp ground, preventing mould and ensuring pristine air circulation.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-emerald-50/50 transition-colors">
                  <div className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800 shrink-0 mt-0.5">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-neutral-900 block text-base mb-1">2. Hand-Pollination</strong>
                    <span className="text-sm sm:text-base text-neutral-600">
                      Because wild insect pollinators cannot easily reach the steep, enclosed mountain terraces, local farmers meticulously hand-pollinate each delicate yellow blossom during early morning hours in late spring. This careful artisan touch guarantees successful fruiting.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-emerald-50/50 transition-colors">
                  <div className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800 shrink-0 mt-0.5">
                    <Leaf className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-neutral-900 block text-base mb-1">3. Selective Hand-Harvesting</strong>
                    <span className="text-sm sm:text-base text-neutral-600">
                      Between September and November, each fruit reaches optimal ripeness and peak mogroside density. Farmers inspect every vine individually, hand-clipping mature fruits with small shears into traditional woven baskets to avoid bruising the tender skin.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 p-3 rounded-2xl hover:bg-emerald-50/50 transition-colors">
                  <div className="p-2 rounded-xl bg-emerald-100/80 text-emerald-800 shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <strong className="text-neutral-900 block text-base mb-1">4. Traditional Slow-Curing &amp; Gentle Extraction</strong>
                    <span className="text-sm sm:text-base text-neutral-600">
                      Harvested fruits are slowly dehydrated in low-temperature ovens over several days to remove moisture and lock in aroma. The dried fruit is then gently infused in pure hot water to draw out the precious mogroside nectar without any synthetic chemical solvents.
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* IMAGE 2: FULL-WIDTH PHOTO */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-emerald-900/10 cursor-pointer my-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/monk-fruit-harvest.jpg',
                title: 'Hand-Harvesting of Ripe Monk Fruit',
                caption: 'Artisan mountain farmer hand-harvesting ripe monk fruits from high bamboo vines in the Guangxi valleys.'
              })}
            >
              <img
                src="/assets/monk-fruit/monk-fruit-harvest.jpg"
                alt="Farmer hand-harvesting ripe monk fruits from high bamboo trellis"
                className="w-full h-72 sm:h-96 md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white group-hover:bg-emerald-700 transition-colors shadow-md">
                <Maximize2 className="w-4 h-4 text-amber-300" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 text-white">
                <div className="text-xs sm:text-sm font-serif font-bold text-amber-300">
                  Careful Hand-Harvesting in Mountain Orchards
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-300">
                  Mature fruits are hand-picked at peak vitality to preserve delicate skins and rich sweetness.
                </div>
              </div>
            </div>

            <p className="text-neutral-700">
              Each step in this rigorous, time-tested process ensures that the finished extract preserves the fruit&apos;s pure botanical essence, yielding a concentrated sweetener that is clean, potent, and delightfully refreshing.
            </p>
          </section>

          {/* SECTION 3: Traditional and Modern Uses of Monk Fruit */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Traditional and Modern Uses of Monk Fruit
            </h2>

            <p className="text-neutral-700">
              Historically, Monk Fruit was rarely eaten raw due to its rapid fermentation once picked and its intense concentration of mogrosides. Instead, traditional cultures dried the whole fruit and broke it into boiling water to prepare <em>Luo Han Guo Cha</em>—a restorative, soothing herbal tea served across southern households to nourish lungs, refresh the throat, and restore vitality during hot summers.
            </p>

            <p className="text-neutral-700">
              Over time, its unique capacity to provide powerful sweetness without calories or blood sugar fluctuation attracted the interest of forward-thinking nutritionists and chefs across the world.
            </p>

            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-800">
                Today, Monk Fruit is Celebrated Across Multiple Everyday Applications:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Beverages &amp; Daily Brews</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Dissolves instantly in hot tea, artisan coffee, herbal infusions, fresh juices, and chilled lemonades without altering authentic taste profiles.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Desserts &amp; Treats</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Perfect for traditional puddings, chia seed bowls, fruit salads, yogurts, and raw confectionery where clean sweetness is desired.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                    <Cookie className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Baking &amp; Cooking</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Heat-stable at high temperatures, allowing you to prepare cookies, cakes, and marinades without losing sweet intensity or burning.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Everyday Health &amp; Keto</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      The premier choice for ketogenic lifestyles, diabetic management, intermittent fasting, and anyone cutting refined sugar effortlessly.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-neutral-700">
              Its extraordinary adaptability and clean finish have placed Monk Fruit at the very forefront of modern wellness food innovation.
            </p>
          </section>

          {/* SECTION 4: What Makes Monk Fruit Special? */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              What Makes Monk Fruit Special?
            </h2>

            <p className="text-neutral-700">
              The secret behind Monk Fruit&apos;s extraordinary status lies in the biochemistry of its sweet components. Unlike sucrose or table sugar, which relies on simple carbohydrates, Monk Fruit derives its sweetness from <strong>Mogroside V</strong>—a unique triterpene glycoside that is <strong>150 to 250 times sweeter than regular sugar</strong>.
            </p>

            {/* IMAGE 3: FULL-WIDTH PHOTO */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-amber-900/10 cursor-pointer my-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/monk-fruit-dried.jpg',
                title: 'Dried Monk Fruit with Mogroside Rich Pulp',
                caption: 'Golden-brown dried monk fruits revealing fibrous pulp naturally saturated with pure mogrosides.'
              })}
            >
              <img
                src="/assets/monk-fruit/monk-fruit-dried.jpg"
                alt="Golden dried monk fruits with rich mogroside interior on a rustic tray"
                className="w-full h-72 sm:h-96 md:h-[450px] object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white group-hover:bg-amber-600 transition-colors shadow-md">
                <Maximize2 className="w-4 h-4 text-amber-300" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-4 text-white">
                <div className="text-xs sm:text-sm font-serif font-bold text-amber-300">
                  Dried Monk Fruit with Golden Mogroside Pulp
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-300">
                  Slow-cured to concentrate pure antioxidant sweetness without ordinary sugars.
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-4">
              <div className="p-4 rounded-2xl bg-white border border-neutral-200 text-center space-y-1.5">
                <div className="text-2xl font-serif font-black text-emerald-800">0</div>
                <div className="text-xs font-bold text-neutral-900 uppercase">Calories</div>
                <div className="text-[11px] text-neutral-500">Zero caloric contribution to your daily meals</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-neutral-200 text-center space-y-1.5">
                <div className="text-2xl font-serif font-black text-emerald-800">0</div>
                <div className="text-xs font-bold text-neutral-900 uppercase">Glycemic Index</div>
                <div className="text-[11px] text-neutral-500">Will not spike blood sugar or trigger insulin</div>
              </div>

              <div className="p-4 rounded-2xl bg-white border border-neutral-200 text-center space-y-1.5">
                <div className="text-2xl font-serif font-black text-emerald-800">100%</div>
                <div className="text-xs font-bold text-neutral-900 uppercase">Natural Origin</div>
                <div className="text-[11px] text-neutral-500">Pure plant-derived with no synthetic chemicals</div>
              </div>
            </div>

            <p className="text-neutral-700">
              Because the human body does not absorb mogrosides the way it metabolizes standard carbohydrates, they pass through the digestive tract virtually intact without converting into glucose. This provides a genuine, guilt-free sweetness with:
            </p>

            <ul className="space-y-2.5 pl-2 text-neutral-700 text-sm sm:text-base">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0a7a40] shrink-0 mt-0.5" />
                <span><strong>No Blood Sugar Rollercoasters:</strong> Safe and suitable for diabetics, pre-diabetics, and ketogenic dieters.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0a7a40] shrink-0 mt-0.5" />
                <span><strong>No Harsh Chemical Aftertaste:</strong> Avoids the metallic or bitter aftertaste commonly reported with artificial sweeteners like aspartame, sucralose, or saccharin.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0a7a40] shrink-0 mt-0.5" />
                <span><strong>Natural Antioxidant Properties:</strong> Mogrosides have demonstrated notable antioxidant characteristics in scientific research, defending cells against oxidative stress.</span>
              </li>
            </ul>
          </section>

          {/* SECTION 5: Meet Sweet Monk by Kosmico Wellness */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Meet Sweet Monk by Kosmico Wellness
            </h2>

            <p className="text-neutral-700">
              At Kosmico Wellness, we believe true well-being should never demand that you sacrifice life&apos;s simple pleasures. That is why we brought the inspiring heritage of Monk Fruit directly into your modern kitchen through our flagship product: <strong>Sweet Monk Monk Fruit Sweetener Drops</strong>.
            </p>

            <p className="text-neutral-700">
              Crafted from high-grade natural Monk Fruit extract, Sweet Monk is formulated as a crystal-clear liquid drop designed for effortless convenience. With just a single drop, you achieve the full, rich sweet satisfaction of a teaspoon of sugar—free from sugar alcohols, artificial preservatives, or chemical fillers.
            </p>

            {/* IMAGE 4: FULL-WIDTH PRODUCT PHOTO */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-white shadow-lg border border-emerald-900/10 cursor-pointer my-6 p-4 sm:p-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/sweet-monk-product.jpg',
                title: 'Sweet Monk by Kosmico Wellness',
                caption: '100% natural monk fruit sweetener drops with zero calories, zero sugar, and pure plant-based sweetness.'
              })}
            >
              <img
                src="/assets/monk-fruit/sweet-monk-product.jpg"
                alt="Kosmico Sweet Monk Monk Fruit Sweetener Drops bottle and packaging"
                className="w-full h-72 sm:h-96 md:h-[450px] object-contain transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white group-hover:bg-emerald-700 transition-colors shadow-md">
                <Maximize2 className="w-4 h-4 text-amber-300" />
              </div>
            </div>

            <div className="bg-emerald-50/70 p-6 rounded-2xl border border-emerald-200 space-y-4">
              <h4 className="font-serif font-bold text-emerald-950 text-base sm:text-lg flex items-center gap-2">
                <Heart className="w-5 h-5 text-emerald-700" />
                <span>Why Thousands Love Sweet Monk Drops</span>
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-700">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>1 Drop = 1 Teaspoon:</strong> High concentration</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>Zero Aftertaste:</strong> Clean &amp; crisp finish</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>Pocket Friendly:</strong> Take it anywhere with ease</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span><strong>Diabetic &amp; Keto Friendly:</strong> Zero insulin spike</span>
                </div>
              </div>
            </div>

            <p className="text-neutral-700">
              Whether you are stirring your morning masala chai, savoring an espresso, blending a post-workout protein smoothie, or crafting guilt-free sweet delights for your family, Sweet Monk offers a smarter, kinder way to experience daily sweetness.
            </p>

            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-900 to-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div className="space-y-1 text-center sm:text-left">
                <div className="font-serif font-black text-lg text-amber-300">
                  Discover Sweetness Differently with Sweet Monk.
                </div>
                <div className="text-xs text-emerald-200">
                  1 Drop = 1 Teaspoon Sugar &bull; 0 Calories &bull; 100% Natural Plant Based
                </div>
              </div>
              <Link
                to="/shop"
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-900 font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-md"
              >
                Shop Sweet Monk Drops
              </Link>
            </div>
          </section>

          {/* SECTION 6: Monk Fruit and the Future of Sweetness */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Monk Fruit and the Future of Sweetness
            </h2>

            <p className="text-neutral-700">
              As modern health awareness deepens, communities worldwide are re-evaluating the role refined sugar plays in long-term vitality, metabolic balance, and wellness. The global search is no longer merely for sugar substitutes—it is for authentic, clean, whole-food alternatives that honor both our palate and our health.
            </p>

            <p className="text-neutral-700">
              Monk Fruit represents the pinnacle of this revolution. Its fascinating centuries-old history, unspoiled mountainous origin, and extraordinary biochemical profile make it far more than a passing trend—it is a sustainable, timeless ingredient that bridges ancient botanical traditions with contemporary nutritional science.
            </p>

            <p className="text-neutral-700">
              At Kosmico Wellness, our guiding philosophy is rooted in the belief that conscious, mindful daily habits create meaningful transformations. Bringing pure, nature-inspired solutions like Sweet Monk into your home is our humble commitment to your healthier tomorrow.
            </p>

            {/* BRAND SIGN-OFF CARD */}
            <div className="bg-[#f0f5ee] border border-emerald-900/15 rounded-3xl p-8 text-center space-y-4 my-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a7a40]">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Kosmico Wellness Philosophy</span>
              </div>

              <div className="text-xl sm:text-2xl font-serif font-black text-neutral-900">
                &ldquo;Kosmico Wellness – A Sweeter Change Begins with Nature.&rdquo;
              </div>

              <p className="text-xs sm:text-sm text-neutral-600 max-w-xl mx-auto">
                Explore our full spectrum of natural wellness innovations and join thousands who have embraced clean, pure sweetness without compromise.
              </p>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0a7a40] hover:bg-emerald-800 text-white font-bold rounded-2xl text-sm transition-all shadow-md"
                >
                  <span>Explore Sweet Monk Drops</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-neutral-900 hover:bg-black text-white font-bold rounded-2xl text-sm transition-all shadow-md"
                >
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  <span>Get App on Google Play</span>
                </a>
              </div>
            </div>
          </section>

        </Container>
      </article>

      {/* FULLSCREEN MODAL VIEWER (No "Full HD" text anywhere) */}
      {fullscreenImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
          onClick={() => setFullscreenImage(null)}
        >
          <div className="flex items-center justify-between px-4 py-3 bg-neutral-950/80 rounded-2xl border border-neutral-800 text-white z-20">
            <span className="text-xs sm:text-sm font-bold text-amber-300">
              {fullscreenImage.title}
            </span>
            <button
              type="button"
              onClick={() => setFullscreenImage(null)}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Close image view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div 
            className="flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={fullscreenImage.src}
              alt={fullscreenImage.title}
              className="max-h-[78vh] md:max-h-[84vh] max-w-full w-auto object-contain rounded-2xl shadow-2xl select-none"
            />
          </div>

          <div 
            className="bg-neutral-950/90 rounded-2xl p-4 border border-neutral-800 text-white max-w-2xl mx-auto w-full text-center z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-serif font-bold text-base text-white mb-0.5">
              {fullscreenImage.title}
            </h4>
            <p className="text-xs text-neutral-300">
              {fullscreenImage.caption}
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
export default MonkFruitHistoryPage;

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { SEO } from '../components/SEO';
import { 
  Sparkles, 
  ArrowRight, 
  Maximize2, 
  X, 
  Clock, 
  Share2, 
  Smartphone,
  Coffee,
  Cookie,
  Utensils,
  Leaf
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
        title: "Monk Fruit - The Story Behind Nature's Sweetness",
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
        title="Monk Fruit - The Story Behind Nature's Sweetness | Kosmico Wellness"
        description="Learn the authentic story of Monk Fruit (Luo Han Guo), native to southern China. Discover its history, uses, mogroside sweetness, and Sweet Monk by Kosmico Wellness."
        keywords="monk fruit story, what is monk fruit, luo han guo history, mogrosides sweetness, uses of monk fruit, sweet monk drops, kosmico wellness"
        canonicalUrl="https://www.kosmicowellness.com/what-is-monk-fruit"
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
              <Clock className="w-3.5 h-3.5" /> 4 Min Read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-black text-neutral-900 leading-[1.2] mb-5">
            Monk Fruit - The Story Behind Nature&apos;s Sweetness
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
              Monk Fruit, also known as <strong>Luo Han Guo</strong>, is a small green fruit native to southern China, particularly the <strong>Guangxi region</strong>. For generations, this unique fruit has been part of traditional Chinese food culture.
            </p>

            <p className="text-neutral-700">
              Today, Monk Fruit has gained attention around the world for its naturally sweet compounds called <strong>mogrosides</strong>. Its journey from a traditional fruit to a modern sweetener reflects the growing interest in alternative ways to enjoy sweetness.
            </p>
          </div>

          {/* IMAGE 1: FRESH MONK FRUIT ON VINE */}
          <div 
            className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-emerald-900/10 cursor-pointer my-6"
            onClick={() => setFullscreenImage({
              src: '/assets/monk-fruit/monk-fruit-vine.webp',
              title: 'Fresh Monk Fruit on Misty Mountain Vines',
              caption: 'Round, green monk fruits thriving on climbing vines across misty Guangxi mountain slopes.'
            })}
          >
            <img
              src="/assets/monk-fruit/monk-fruit-vine.webp"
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
                Round green fruits flourishing under sub-tropical misty mountain canopies.
              </div>
            </div>
          </div>

          {/* SECTION 1: Uses of Monk Fruit */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Uses of Monk Fruit
            </h2>

            <p className="text-neutral-700">
              Traditionally, Monk Fruit has been used in Chinese teas and other preparations.
            </p>

            <p className="text-neutral-700">
              Over time, its distinctive sweetness attracted attention beyond its traditional origins.
            </p>

            <div className="space-y-4 pt-2">
              <div className="text-xs font-extrabold uppercase tracking-widest text-emerald-800">
                Today, Monk Fruit is used in different applications, including:
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                    <Coffee className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Beverages</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Tea, coffee and refreshing drinks.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <Utensils className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Desserts</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Sweet recipes and homemade treats.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-amber-50 text-amber-700 shrink-0">
                    <Cookie className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Baking</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      Selected baked goods and dessert preparations.
                    </p>
                  </div>
                </div>

                <div className="p-5 rounded-2xl bg-white border border-neutral-200 hover:border-emerald-500/50 hover:shadow-xs transition-all flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
                    <Leaf className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-900 text-base">Everyday Sweetening</h4>
                    <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-normal">
                      An alternative ingredient for people exploring different sweetening options.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* IMAGE 2: HARVESTING IN MOUNTAINS */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-emerald-900/10 cursor-pointer my-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/monk-fruit-harvest.webp',
                title: 'Hand-Harvesting of Ripe Monk Fruit',
                caption: 'Artisan mountain farmer hand-harvesting ripe monk fruits from high bamboo vines in the Guangxi valleys.'
              })}
            >
              <img
                src="/assets/monk-fruit/monk-fruit-harvest.webp"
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
              Its versatility has helped make Monk Fruit an interesting ingredient in modern food innovation.
            </p>
          </section>

          {/* SECTION 2: What Makes Monk Fruit Special? */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              What Makes Monk Fruit Special?
            </h2>

            <p className="text-neutral-700">
              The most interesting feature of Monk Fruit is its natural sweetness.
            </p>

            <p className="text-neutral-700">
              Its sweetness comes from <strong>mogrosides</strong> rather than the sugars commonly found in fruits.
            </p>

            {/* IMAGE 3: DRIED MONK FRUIT */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-neutral-950 shadow-lg border border-amber-900/10 cursor-pointer my-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/monk-fruit-dried.webp',
                title: 'Dried Monk Fruit with Mogroside Rich Pulp',
                caption: 'Golden-brown dried monk fruits revealing fibrous pulp naturally saturated with pure mogrosides.'
              })}
            >
              <img
                src="/assets/monk-fruit/monk-fruit-dried.webp"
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

            <p className="text-neutral-700">
              This makes Monk Fruit an important ingredient in the development of alternative sweeteners.
            </p>

            <p className="text-neutral-700">
              It is increasingly explored by food innovators looking for different ways to create sweet-tasting products.
            </p>
          </section>

          {/* SECTION 3: Meet Sweet Monk by Kosmico Wellness */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Meet Sweet Monk by Kosmico Wellness
            </h2>

            <p className="text-neutral-700">
              At Kosmico Wellness, we bring the story of Monk Fruit into everyday life through our <strong>Sweet Monk Monk Fruit Sweetener Drops</strong>.
            </p>

            <p className="text-neutral-700">
              Inspired by the naturally sweet Monk Fruit, Sweet Monk is designed to make everyday sweetening simple and convenient.
            </p>

            <p className="text-neutral-700">
              Whether you enjoy tea, coffee or other beverages, Sweet Monk offers another way to experience sweetness in your daily routine.
            </p>

            {/* IMAGE 4: FULL-WIDTH PRODUCT PHOTO */}
            <div 
              className="relative group rounded-3xl overflow-hidden bg-white shadow-lg border border-emerald-900/10 cursor-pointer my-6 p-4 sm:p-6"
              onClick={() => setFullscreenImage({
                src: '/assets/monk-fruit/sweet-monk-product.webp',
                title: 'Sweet Monk by Kosmico Wellness',
                caption: '100% natural monk fruit sweetener drops with zero calories, zero sugar, and pure plant-based sweetness.'
              })}
            >
              <img
                src="/assets/monk-fruit/sweet-monk-product.webp"
                alt="Kosmico Sweet Monk Monk Fruit Sweetener Drops bottle and packaging"
                className="w-full h-72 sm:h-96 md:h-[450px] object-contain transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-black/60 backdrop-blur-md text-white group-hover:bg-emerald-700 transition-colors shadow-md">
                <Maximize2 className="w-4 h-4 text-amber-300" />
              </div>
            </div>

            {/* CALLOUT BANNER */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-900 to-emerald-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 shadow-md">
              <div className="space-y-1 text-center sm:text-left">
                <div className="font-serif font-black text-lg text-amber-300">
                  Discover Sweetness Differently with Sweet Monk.
                </div>
                <div className="text-xs text-emerald-200">
                  100% Natural Monk Fruit Drops &bull; Simple &amp; Convenient Everyday Sweetening
                </div>
              </div>
              <Link
                to="/shop"
                className="px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-900 font-bold text-xs uppercase tracking-wider shrink-0 transition-all shadow-md"
              >
                Shop Sweet Monk
              </Link>
            </div>
          </section>

          {/* SECTION 4: Monk Fruit and the Future of Sweetness */}
          <section className="space-y-6 pt-6 border-t border-neutral-200">
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-neutral-900">
              Monk Fruit and the Future of Sweetness
            </h2>

            <p className="text-neutral-700">
              As people explore different food ingredients and sweetening choices, Monk Fruit continues to attract interest across the modern food industry.
            </p>

            <p className="text-neutral-700">
              Its fascinating history, natural origin and distinctive sweetness make it an ingredient worth discovering.
            </p>

            <p className="text-neutral-700">
              At Kosmico Wellness, we believe that thoughtful everyday choices can make a difference.
            </p>

            <p className="text-neutral-700">
              Our journey with Sweet Monk is part of our commitment to bringing nature-inspired products closer to modern lifestyles.
            </p>

            {/* BRAND SIGN-OFF CARD */}
            <div className="bg-[#f0f5ee] border border-emerald-900/15 rounded-3xl p-8 text-center space-y-4 my-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0a7a40]">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Kosmico Wellness</span>
              </div>

              <div className="text-xl sm:text-2xl font-serif font-black text-neutral-900">
                &ldquo;Kosmico Wellness – A Sweeter Change Begins with Nature.&rdquo;
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#0a7a40] hover:bg-emerald-800 text-white font-bold rounded-2xl text-sm transition-all shadow-md"
                >
                  <span>Explore Sweet Monk</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href={PLAY_STORE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-neutral-900 hover:bg-black text-white font-bold rounded-2xl text-sm transition-all shadow-md"
                >
                  <Smartphone className="w-4 h-4 text-amber-400" />
                  <span>Get Mobile App</span>
                </a>
              </div>
            </div>
          </section>

        </Container>
      </article>

      {/* FULLSCREEN MODAL VIEWER */}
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
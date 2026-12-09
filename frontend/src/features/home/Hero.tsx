import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../../components/ui/Container';
import { Sparkles, ArrowRight, ShieldCheck, Star, Zap, Leaf, Smartphone, HeartPulse, ChevronLeft, ChevronRight } from 'lucide-react';
import { PlayStoreModal } from '../../components/ui/PlayStoreModal';

export function Hero() {
  const [isPlayStoreModalOpen, setIsPlayStoreModalOpen] = useState(false);
  const [heroImages, setHeroImages] = useState<string[]>([
    '/assets/products/product-box.jpg',
    '/assets/products/product-front-back.jpg',
    '/assets/products/lifestyle-tea.jpg',
    '/assets/products/sweetmonk-lifestyle-drop.png'
  ]);
  const [activeHeroImgIdx, setActiveHeroImgIdx] = useState(0);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('kosmico_gallery_sweet-monk');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setHeroImages(parsed);
        }
      }
    } catch (_) { }
  }, []);

  const handlePrevHeroImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveHeroImgIdx((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const handleNextHeroImage = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveHeroImgIdx((prev) => (prev + 1) % heroImages.length);
  };

  return (
    <section className="relative bg-gradient-to-b from-emerald-50/80 via-stone-50/50 to-background py-14 sm:py-20 lg:py-24 overflow-hidden">
      {/* Subtle Luxury Ambient Glow Orbs */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-0 w-[550px] h-[550px] bg-amber-400/15 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      <Container>
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-14">

          {/* Left Side: Headline & Copy */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10">

            {/* Top Pill Tag */}
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-emerald-800/10 border border-emerald-800/20 text-emerald-900 text-[10px] sm:text-xs font-bold uppercase tracking-wider mb-6 shadow-xs backdrop-blur-md max-w-[calc(100%-65px)] sm:max-w-full">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500 animate-pulse shrink-0" />
              <span className="truncate sm:whitespace-normal">India's #1 Sweet Monk Sweetener &amp; Care App</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-neutral-900 leading-[1.15] mb-6 tracking-tight">
              The sweet taste of sugar, <br />
              <span className="bg-gradient-to-r from-emerald-800 via-emerald-600 to-amber-600 bg-clip-text text-transparent italic">
                without the sugar.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-neutral-600 mb-8 max-w-xl leading-relaxed">
              100% natural zero-calorie Sweet Monk liquid sweetener paired with clinical AI biometrics. Replace sugar cup-for-cup with zero blood glucose spikes.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 w-full sm:w-auto mb-10">
              <Link to="/shop" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto px-8 py-4 bg-emerald-800 hover:bg-emerald-900 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-emerald-900/20 hover:shadow-2xl hover:shadow-emerald-900/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2.5 active:scale-95 cursor-pointer">
                  <span>Shop Sweet Monk</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Link>

              <Link to="/how-it-works" className="w-full sm:w-auto">
                <button
                  type="button"
                  className="w-full sm:w-auto px-7 py-4 bg-white/95 hover:bg-emerald-50/80 border-2 border-emerald-800/30 hover:border-emerald-800 text-emerald-950 font-bold text-sm rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 cursor-pointer group/howbtn"
                >
                  <span>How It Works</span>
                  <ArrowRight className="w-4 h-4 text-emerald-700 group-hover/howbtn:translate-x-0.5 transition-transform" />
                </button>
              </Link>
            </div>

            {/* Key Trust Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-semibold text-neutral-700 w-full pt-4 border-t border-emerald-900/10">
              <div className="flex items-center justify-center lg:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Keto Certified</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-1.5">
                <Zap className="w-4 h-4 text-amber-500 shrink-0 fill-amber-500" />
                <span>0 Glucose Spike</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>100% Plant-Based</span>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                <span>Zero Erythritol</span>
              </div>
            </div>

          </div>

          {/* Right Side: Smartphone Frame with Animated Hero Screen */}
          <div className="w-full lg:w-1/2 relative flex flex-col justify-center items-center z-10 py-6">

            {/* Outer Ambient Glow Backdrop Circle */}
            <div className="absolute w-[85%] h-[85%] rounded-full bg-gradient-to-tr from-emerald-300/40 via-emerald-100/30 to-amber-200/40 blur-2xl animate-pulse-glow" />

            {/* Smartphone Chassis Container with Floating Motion */}
            <div className="relative animate-float-slow cursor-pointer group" onClick={() => setIsPlayStoreModalOpen(true)}>

              {/* Phone Physical Buttons */}
              <div className="absolute -left-[10px] sm:-left-[12px] top-24 w-[4px] sm:w-[5px] h-8 bg-neutral-700 rounded-l-md" />
              <div className="absolute -left-[10px] sm:-left-[12px] top-36 w-[4px] sm:w-[5px] h-12 bg-neutral-700 rounded-l-md" />
              <div className="absolute -right-[10px] sm:-right-[12px] top-28 w-[4px] sm:w-[5px] h-14 bg-neutral-700 rounded-r-md" />

              {/* Phone Main Outer Frame */}
              <div className="w-[280px] sm:w-[320px] md:w-[340px] bg-neutral-950 border-[10px] sm:border-[12px] border-neutral-900 rounded-[44px] sm:rounded-[52px] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)] relative overflow-hidden ring-1 ring-white/20 transition-transform duration-500 group-hover:scale-[1.02]">

                {/* Dynamic Island / Top Notch */}
                <div className="absolute top-2 left-1/2 transform -translate-x-1/2 w-28 sm:w-32 h-4 sm:h-5 bg-black rounded-full z-40 flex items-center justify-end px-3 gap-1.5 shadow-inner">
                  <div className="w-2 sm:w-2.5 h-2 sm:h-2.5 rounded-full bg-neutral-900 ring-1 ring-neutral-800" />
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/80 animate-pulse" />
                </div>

                {/* Glass Glare Reflection Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none z-30 opacity-70" />

                {/* Phone Screen Display Content: Single Uniform Pure White Background */}
                <div className="bg-white h-[480px] sm:h-[530px] w-full pt-8 pb-4 px-3 flex flex-col justify-between items-center select-none relative z-10 overflow-hidden rounded-[34px] sm:rounded-[40px]">

                  {/* Status Bar inside Screen */}
                  <div className="w-full flex justify-between items-center text-[10px] font-bold text-neutral-600 px-2.5 pb-1">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] font-black text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">5G</span>
                    </div>
                  </div>

                  {/* Perfectly Adjusted Product Image with Both Side Buttons (Manual Scrolling) */}
                  <div className="relative w-full flex-1 flex items-center justify-center p-1 my-auto group/heroimg">
                    {/* Left Side Button */}
                    {heroImages.length > 1 && (
                      <button
                        type="button"
                        aria-label="Previous Image"
                        onClick={handlePrevHeroImage}
                        className="absolute left-1 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-emerald-800 text-neutral-800 hover:text-white border border-neutral-200/90 shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer opacity-85 hover:opacity-100"
                      >
                        <ChevronLeft className="w-4 h-4 -translate-x-0.5" />
                      </button>
                    )}

                    <img
                      src={heroImages[activeHeroImgIdx] || '/assets/products/product-box.jpg'}
                      alt="Kosmico Sweet Monk Fruit Sweetener"
                      width={340}
                      height={380}
                      fetchPriority="high"
                      decoding="async"
                      className="max-h-[340px] sm:max-h-[380px] w-auto object-contain mix-blend-multiply drop-shadow-xl transition-all duration-500 transform group-hover:scale-105 relative z-10"
                    />

                    {/* Right Side Button */}
                    {heroImages.length > 1 && (
                      <button
                        type="button"
                        aria-label="Next Image"
                        onClick={handleNextHeroImage}
                        className="absolute right-1 z-30 w-8 h-8 rounded-full bg-white/95 hover:bg-emerald-800 text-neutral-800 hover:text-white border border-neutral-200/90 shadow-md flex items-center justify-center transition-all active:scale-95 cursor-pointer opacity-85 hover:opacity-100"
                      >
                        <ChevronRight className="w-4 h-4 translate-x-0.5" />
                      </button>
                    )}

                    {/* Image indicator dots */}
                    {heroImages.length > 1 && (
                      <div className="absolute bottom-1 z-20 flex items-center gap-0.5 bg-white/80 backdrop-blur-xs px-1.5 py-0.5 rounded-full border border-neutral-200/60 shadow-2xs">
                        {heroImages.map((_, i) => (
                          <button
                            key={i}
                            type="button"
                            aria-label={`View product image ${i + 1}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setActiveHeroImgIdx(i);
                            }}
                            className="min-w-[24px] min-h-[24px] flex items-center justify-center cursor-pointer"
                          >
                            <span
                              className={`h-1.5 rounded-full transition-all duration-300 ${activeHeroImgIdx === i ? 'w-4 bg-emerald-800' : 'w-1.5 bg-neutral-400 hover:bg-neutral-500'}`}
                            />
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Bottom App Product Tag inside Screen */}
                  <div className="w-full bg-stone-50 border border-stone-200/80 rounded-2xl p-2.5 shadow-sm flex items-center justify-between z-10">
                    <div className="text-left">
                      <div className="font-serif font-bold text-neutral-900 text-xs leading-snug">Kosmico Sweet Monk</div>
                      <div className="text-[10px] text-emerald-800 font-extrabold mt-0.5">₹389 • 100% Zero Calorie</div>
                    </div>
                    <span className="bg-emerald-800 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl shadow-xs flex items-center gap-1">
                      Order &rarr;
                    </span>
                  </div>

                </div>
              </div>
            </div>

            {/* Direct Mobile App Button under the Smartphone Mockup */}
            <div className="mt-6 sm:mt-7 z-30">
              <button
                type="button"
                onClick={() => setIsPlayStoreModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-white/95 hover:bg-emerald-900 text-emerald-950 hover:text-white border-2 border-emerald-800/25 hover:border-emerald-900 font-extrabold text-xs sm:text-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 active:scale-95 cursor-pointer group/appbtn backdrop-blur-md"
              >
                <div className="w-6 h-6 rounded-lg bg-emerald-100 group-hover/appbtn:bg-emerald-800 flex items-center justify-center transition-colors">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-800 group-hover/appbtn:text-white transition-colors" />
                </div>
                <span>Get Mobile App</span>
                <span className="text-[10px] bg-amber-400 text-neutral-950 px-2 py-0.5 rounded-full font-black">
                  Play Store 📱
                </span>
              </button>
            </div>

            {/* Floating Badge 1: Top-Left ⭐ Rating */}
            <div className="absolute top-8 -left-2 sm:left-2 lg:-left-6 z-20 bg-white/95 backdrop-blur-md border border-neutral-200/90 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 transform -rotate-3 hover:rotate-0 transition-transform duration-300 animate-float-reverse">
              <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-neutral-900 leading-none">4.9 / 5.0 Rating</div>
                <div className="text-[10px] text-neutral-500 font-semibold mt-0.5">50+ Verified Reviews</div>
              </div>
            </div>

            {/* Floating Badge 2: Top-Right 🩺 Care Hub */}
            <div className="absolute top-16 -right-2 sm:right-2 lg:-right-6 z-20 bg-white/95 backdrop-blur-md border border-emerald-900/20 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 transform rotate-3 hover:rotate-0 transition-transform duration-300 animate-float-slow">
              <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <HeartPulse className="w-4 h-4 text-emerald-700 animate-pulse" />
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-neutral-900 leading-none">Care Hub Connected</div>
                <div className="text-[10px] text-emerald-700 font-bold mt-0.5">Live Smartwatch Sync</div>
              </div>
            </div>

            {/* Floating Badge 3: Bottom-Left ⚡ 0 Spike */}
            <div className="absolute bottom-28 -left-3 sm:left-2 lg:-left-8 z-20 bg-white/95 backdrop-blur-md border border-amber-500/30 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 transform rotate-2 hover:rotate-0 transition-transform duration-300 animate-float-slow">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-neutral-950 flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                0
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-neutral-900 leading-none">0 Blood Sugar Spike</div>
                <div className="text-[10px] text-emerald-700 font-bold mt-0.5">Keto &amp; Diabetic Safe</div>
              </div>
            </div>

            {/* Floating Badge 4: Bottom-Right 🌿 Monk Fruit */}
            <div className="absolute bottom-20 -right-3 sm:right-2 lg:-right-4 z-20 bg-white/95 backdrop-blur-md border border-emerald-800/20 px-3.5 py-2 rounded-2xl shadow-xl flex items-center gap-2.5 transform -rotate-2 hover:rotate-0 transition-transform duration-300 animate-float-reverse">
              <div className="w-8 h-8 rounded-xl bg-emerald-800 text-amber-300 flex items-center justify-center shrink-0">
                <Leaf className="w-4 h-4 text-amber-300" />
              </div>
              <div className="text-left">
                <div className="text-xs font-black text-neutral-900 leading-none">100% Sweet Monk</div>
                <div className="text-[10px] text-neutral-500 font-bold mt-0.5">Zero Calories • Zero Aftertaste</div>
              </div>
            </div>

          </div>

        </div>
      </Container>

      {/* Direct Play Store Modal Trigger */}
      <PlayStoreModal
        isOpen={isPlayStoreModalOpen}
        onClose={() => setIsPlayStoreModalOpen(false)}
        featureTitle="Kosmico Wellness Mobile App"
        featureDescription="Experience live GlucoRhythm biometrics, AI food scanning, and order pure Sweet Monk sweeteners directly inside the Kosmico App."
      />
    </section>
  );
}


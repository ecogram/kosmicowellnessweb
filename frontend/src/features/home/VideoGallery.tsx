import { useState, useRef, useEffect, useMemo } from 'react';
import { Container } from '../../components/ui/Container';
import { 
  Play, 
  X, 
  Volume2, 
  VolumeX, 
  ExternalLink, 
  ChevronLeft, 
  ChevronRight, 
  ShoppingBag, 
  Check 
} from 'lucide-react';
import { INSTAGRAM_URL } from '../../utils/constants';
import { useAddToCart } from '../../hooks/useCart';
import { useCartDrawerStore } from '../../store/useCartDrawerStore';
import { useProducts } from '../../hooks/useProducts';

// Instagram SVG Icon component
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export type CategoryFilter = 'All' | 'Chai & Coffee' | 'Mithai & Desserts' | 'Breakfast & Bakery' | 'Fitness & Snacks';

interface ProductInfo {
  name: string;
  price: number;
  originalPrice?: number;
  discount?: string;
  image: string;
}

interface VideoItem {
  id: string;
  title: string;
  caption: string;
  videoUrl?: string;
  thumbnail: string;
  instagramPostUrl: string;
  duration?: string;
  category: CategoryFilter;
  tag: string;
  product: ProductInfo;
}

// 7 Featured Reels with Categories & Linked Shoppable Products
const INITIAL_REELS: VideoItem[] = [
  {
    id: 'reel-1',
    title: 'Guilt-Free Morning Jam',
    caption: 'Ever heard of 0-sugar healthy jam? Sweetened naturally with Sweet Monk drops! 🍓🍞',
    thumbnail: 'https://images.unsplash.com/photo-1584776296944-ab6fb57b0bdd?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-spreading-strawberry-jam-on-a-slice-of-bread-42918-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:15',
    category: 'Breakfast & Bakery',
    tag: 'Breakfast',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-2',
    title: '1:1 Sugar Replacement',
    caption: '1 drop = 1 teaspoon of sugar. 0 calories, 0 sugar spikes, pure sweetness. ☕✨',
    thumbnail: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-milk-into-a-cup-of-black-coffee-42938-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:22',
    category: 'Chai & Coffee',
    tag: 'Coffee',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-3',
    title: 'Healthy Dessert Recipe',
    caption: 'Making sugar-free traditional sweets with 100% natural Monk Fruit extract! 🥣🍨',
    thumbnail: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-baker-sifting-flour-in-a-bowl-43405-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:18',
    category: 'Mithai & Desserts',
    tag: 'Dessert',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-4',
    title: 'Morning Chai Ritual',
    caption: 'Your daily cup of tea, now 100% diabetic friendly & keto approved! 🍵🌿',
    thumbnail: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-holding-a-cup-of-hot-tea-43389-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:25',
    category: 'Chai & Coffee',
    tag: 'Daily Chai',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-5',
    title: 'Zero Sugar Snacks & Dips',
    caption: 'Enjoy your favorite snacks without guilt. Sweetened cleanly with Kosmico Wellness! 🍟🍅',
    thumbnail: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-dipping-a-french-fry-into-ketchup-42921-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:14',
    category: 'Fitness & Snacks',
    tag: 'Snacks',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-6',
    title: 'Fitness Smoothie Bowl',
    caption: 'Zero carbs, zero artificial sweeteners. The cleanest pre/post workout shake boost! 🥤💪',
    thumbnail: 'https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-pouring-orange-juice-into-a-glass-42935-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:20',
    category: 'Fitness & Snacks',
    tag: 'Fitness',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
  {
    id: 'reel-7',
    title: 'Guilt-Free Bakery & Cakes',
    caption: 'Heat stable up to 200°C! Bake your favorite cakes, cookies and pies without calories. 🍰🧁',
    thumbnail: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-decorating-a-chocolate-cake-with-strawberries-43407-large.mp4',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:19',
    category: 'Breakfast & Bakery',
    tag: 'Baking',
    product: {
      name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
      price: 389,
      originalPrice: 499,
      discount: '22% OFF',
      image: '/assets/products/sweetmonk-bottle-box.png',
    },
  },
];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Chai & Coffee',
  'Mithai & Desserts',
  'Breakfast & Bakery',
  'Fitness & Snacks',
];

export function VideoGallery() {
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [addedItemSuccess, setAddedItemSuccess] = useState<string | null>(null);

  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Cart integration
  const addToCartMutation = useAddToCart();
  const { openDrawer } = useCartDrawerStore();
  const { data: productsData } = useProducts({});

  // Resolve actual live product ID if available from database
  const liveProduct = useMemo(() => {
    if (Array.isArray(productsData) && productsData.length > 0) {
      return productsData[0];
    }
    return null;
  }, [productsData]);

  // Filtered Reels based on active category
  const filteredReels = useMemo(() => {
    if (activeCategory === 'All') return INITIAL_REELS;
    return INITIAL_REELS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  const toggleMute = () => {
    if (modalVideoRef.current) {
      modalVideoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const cardWidth = 270;
      const scrollDistance = direction === 'left' ? -cardWidth * 2 : cardWidth * 2;
      scrollContainerRef.current.scrollBy({
        left: scrollDistance,
        behavior: 'smooth',
      });
    }
  };

  // ⏱️ Auto-Slide Carousel: Slides every 4.5 seconds when not hovered or open
  useEffect(() => {
    if (isHovered || selectedVideo !== null) return;

    const timer = setInterval(() => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const maxScroll = container.scrollWidth - container.clientWidth;
        // If reached end, smooth scroll back to start
        if (container.scrollLeft >= maxScroll - 20) {
          container.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          container.scrollBy({ left: 260, behavior: 'smooth' });
        }
      }
    }, 4500);

    return () => clearInterval(timer);
  }, [isHovered, selectedVideo, filteredReels]);

  // 🛒 Handle Direct Add to Cart from Shoppable Reel
  const handleAddToCart = (e: React.MouseEvent, item: VideoItem) => {
    e.stopPropagation();
    const prodId = liveProduct?.id || liveProduct?._id || 'sweet-monk-drops';
    
    addToCartMutation.mutate(
      {
        productId: prodId,
        quantity: 1,
        name: liveProduct?.name || item.product.name,
        price: liveProduct?.price || item.product.price,
        image: liveProduct?.image || item.product.image,
        stock: liveProduct?.stock ?? 100,
      },
      {
        onSuccess: () => {
          setAddedItemSuccess(item.id);
          openDrawer();
          setTimeout(() => setAddedItemSuccess(null), 2500);
        },
      }
    );
  };

  return (
    <section 
      className="py-14 md:py-20 bg-gradient-to-b from-background via-emerald-50/25 to-background overflow-hidden relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Container>
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-6 md:mb-8">
          <div className="inline-flex items-center justify-center gap-2 mb-2">
            <span className="text-2xl md:text-3xl" role="img" aria-label="leaf">
              🍃
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-bold text-emerald-950 tracking-tight">
              Our Video Gallery
            </h2>
          </div>
          <p className="text-xs md:text-sm text-neutral-600 flex items-center justify-center gap-2 font-medium">
            <span>Watch how Sweet Monk transforms daily food & drinks</span>
            <span className="inline-block w-1 h-1 rounded-full bg-emerald-500"></span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0a7a40] hover:text-emerald-800 font-semibold inline-flex items-center gap-1 hover:underline"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#0a7a40]" />
              <span>@kosmico_wellness</span>
            </a>
          </p>
        </div>

        {/* 🏷️ Category Filter Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-2 overflow-x-auto pb-4 mb-6 md:mb-8 scrollbar-none px-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-emerald-700 text-white shadow-md shadow-emerald-900/20 scale-105'
                  : 'bg-white hover:bg-emerald-50 text-neutral-700 hover:text-emerald-800 border border-emerald-100/80 shadow-xs'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Carousel Container with Left/Right Arrow Navigation Buttons */}
        <div className="relative group/carousel px-1">
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => scroll('left')}
            aria-label="Previous videos"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 md:-translate-x-4 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 hover:bg-emerald-600 border border-emerald-200 hover:border-emerald-600 text-emerald-900 hover:text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => scroll('right')}
            aria-label="Next videos"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 md:translate-x-4 z-20 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/95 hover:bg-emerald-600 border border-emerald-200 hover:border-emerald-600 text-emerald-900 hover:text-white shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
          </button>

          {/* Horizontal Scrollable Reel Track */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 md:gap-5 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredReels.map((item) => (
              <div
                key={item.id}
                onClick={() => setSelectedVideo(item)}
                className="group relative flex-none w-[70vw] sm:w-[260px] md:w-[240px] lg:w-[230px] aspect-[9/16] rounded-2xl md:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer snap-start bg-neutral-900 border-2 border-emerald-100 hover:border-emerald-500 hover:-translate-y-1 flex flex-col justify-between"
              >
                {/* Background Video Preview */}
                {item.videoUrl ? (
                  <video
                    src={item.videoUrl}
                    poster={item.thumbnail}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                {/* Subtle Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/40 group-hover:from-black/95 transition-opacity" />

                {/* Top Reel Tag & Duration Badge */}
                <div className="relative top-0 left-0 right-0 p-3 flex items-center justify-between text-white/90 z-10">
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-medium">
                    <InstagramIcon className="w-3 h-3 text-emerald-400" />
                    <span>{item.tag}</span>
                  </div>
                  {item.duration && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-black/50 backdrop-blur-md text-white/80">
                      {item.duration}
                    </span>
                  )}
                </div>

                {/* Center Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-600/90 text-white border-2 border-emerald-400 flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-115 group-hover:bg-emerald-500 group-hover:border-white">
                    <Play className="w-5 h-5 md:w-6 md:h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Content: Info + 🛒 Shoppable Product Tag */}
                <div className="relative bottom-0 inset-x-0 p-3 md:p-3.5 z-10 text-white space-y-2">
                  <div>
                    <h3 className="font-semibold text-sm leading-snug line-clamp-1 mb-0.5 text-white group-hover:text-amber-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[10px] md:text-[11px] text-white/70 line-clamp-1 leading-relaxed">
                      {item.caption}
                    </p>
                  </div>

                  {/* 🛒 1-Click Shoppable Product Badge */}
                  <div 
                    onClick={(e) => handleAddToCart(e, item)}
                    className="flex items-center justify-between gap-2 p-1.5 md:p-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer group/buy shadow-xs"
                    title="Add Sweet Monk to Cart"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img 
                        src={item.product.image} 
                        alt="Sweet Monk" 
                        className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 shrink-0 border border-emerald-300 shadow-xs"
                      />
                      <div className="min-w-0 leading-tight">
                        <div className="text-[10px] font-semibold text-white truncate max-w-[105px]">
                          Sweet Monk (10ml)
                        </div>
                        <div className="text-[10px] text-amber-300 font-bold flex items-center gap-1">
                          <span>₹{item.product.price}</span>
                          <span className="line-through text-white/50 text-[9px] font-normal">
                            ₹{item.product.originalPrice}
                          </span>
                          <span className="text-[8px] bg-emerald-500/90 text-white px-1 rounded font-semibold">
                            {item.product.discount || '22% OFF'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                        addedItemSuccess === item.id
                          ? 'bg-emerald-500 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-xs group-hover/buy:scale-110'
                      }`}
                      aria-label="Add to cart"
                    >
                      {addedItemSuccess === item.id ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <ShoppingBag className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA Button: Follow on Instagram */}
        <div className="text-center mt-8 md:mt-12">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-[#0a7a40] to-emerald-800 hover:from-emerald-700 hover:via-emerald-800 hover:to-emerald-900 text-white font-bold text-xs md:text-sm shadow-lg hover:shadow-xl hover:shadow-emerald-900/20 border border-emerald-500/40 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <InstagramIcon className="w-4 h-4 text-emerald-200" />
            <span>Follow @kosmico_wellness on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-200" />
          </a>
        </div>
      </Container>

      {/* Fullscreen Reel Popup Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedVideo(null)}
        >
          <div
            className="relative w-full max-w-sm sm:max-w-md aspect-[9/16] max-h-[85vh] rounded-3xl overflow-hidden bg-black shadow-2xl border border-white/10 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Video Player */}
            {selectedVideo.videoUrl ? (
              <video
                ref={modalVideoRef}
                src={selectedVideo.videoUrl}
                poster={selectedVideo.thumbnail}
                autoPlay
                loop
                playsInline
                muted={isMuted}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <img
                src={selectedVideo.thumbnail}
                alt={selectedVideo.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}

            {/* Top Modal Controls */}
            <div className="relative z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
              <div className="flex items-center gap-2.5 text-white">
                <img
                  src="/logo.png"
                  alt="Kosmico Wellness"
                  className="w-8 h-8 object-contain rounded-full bg-white p-0.5 shadow-md border border-emerald-400"
                />
                <div className="flex flex-col">
                  <span className="text-xs font-bold tracking-wide flex items-center gap-1 leading-tight">
                    <span>Kosmico</span>
                    <span className="text-emerald-400 font-extrabold">Wellness</span>
                  </span>
                  <span className="text-[10px] text-white/70">@kosmico_wellness</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                  aria-label={isMuted ? 'Unmute' : 'Mute'}
                >
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md text-white flex items-center justify-center hover:bg-black/70 transition-colors cursor-pointer"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Bottom Modal Info + Shoppable Box + Instagram Link */}
            <div className="relative z-10 p-5 bg-gradient-to-t from-black/95 via-black/70 to-transparent text-white space-y-3">
              <div>
                <h4 className="font-serif font-bold text-base md:text-lg text-amber-300">
                  {selectedVideo.title}
                </h4>
                <p className="text-xs text-white/80 leading-relaxed mt-1 line-clamp-2">
                  {selectedVideo.caption}
                </p>
              </div>

              {/* 🛒 Shoppable Product Card inside Modal */}
              <div className="flex items-center justify-between p-2.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={selectedVideo.product.image}
                    alt={selectedVideo.product.name}
                    className="w-11 h-11 rounded-xl object-contain bg-white p-1 border border-emerald-300 shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-tight truncate">
                      {selectedVideo.product.name}
                    </div>
                    <div className="text-xs text-amber-300 font-extrabold mt-0.5 flex items-center gap-1.5">
                      <span>₹{selectedVideo.product.price}</span>
                      <span className="line-through text-white/50 text-[10px] font-normal">
                        ₹{selectedVideo.product.originalPrice}
                      </span>
                      <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.5 rounded font-bold">
                        {selectedVideo.product.discount || '22% OFF'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleAddToCart(e, selectedVideo)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{addedItemSuccess === selectedVideo.id ? 'Added!' : 'Buy Now'}</span>
                </button>
              </div>

              {/* Green Action Button matching Kosmico brand */}
              <a
                href={selectedVideo.instagramPostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 via-[#0a7a40] to-emerald-800 hover:from-emerald-700 hover:via-emerald-800 hover:to-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg border border-emerald-500/30 transition-all hover:scale-[1.02] active:scale-98"
              >
                <InstagramIcon className="w-4 h-4 text-emerald-200" />
                <span>Watch Reel on Instagram</span>
                <ExternalLink className="w-3.5 h-3.5 text-emerald-200" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

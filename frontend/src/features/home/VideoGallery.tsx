import { useState, useRef, useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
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
  Check,
  Link2
} from 'lucide-react';
import { INSTAGRAM_URL } from '../../utils/constants';
import { useAddToCart } from '../../hooks/useCart';
import { useCartDrawerStore } from '../../store/useCartDrawerStore';
import { useProducts } from '../../hooks/useProducts';
import toast from 'react-hot-toast';

// Instagram SVG Icon component
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

// Auto-plays muted preview only while the card is visible in the viewport
function ViewportAutoPlayVideo({
  src,
  poster,
  className,
}: {
  src: string;
  poster?: string;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.play().catch(() => {});
          } else {
            el.pause();
          }
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      className={className}
      preload="none"
      playsInline
      loop
      muted
    />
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
  slug: string;
  reelId: string;
  title: string;
  caption: string;
  videoUrl: string;
  thumbnail: string;
  instagramPostUrl: string;
  duration?: string;
  category: CategoryFilter;
  tag: string;
  product: ProductInfo;
}

export const DEFAULT_PRODUCT: ProductInfo = {
  name: 'Sweet Monk (Monk Fruit Sweetener 10ml)',
  price: 389,
  originalPrice: 499,
  discount: '22% OFF',
  image: '/assets/products/sweetmonk-bottle-box.png',
};

// 9 Real Instagram Reels from @kosmico_wellness with Dynamic Videos
const INITIAL_REELS: VideoItem[] = [
  {
    id: 'reel-1',
    slug: 'sugar-free-coffee-review',
    reelId: 'DgSJj1vzxh8',
    title: '1:1 Sugar Replacement Coffee',
    caption: '1 drop = 1 teaspoon of sugar. 0 calories, 0 sugar spikes, pure clean sweetness. ☕✨',
    videoUrl: '/assets/videos/reel-1.mp4',
    thumbnail: '/assets/sweetmonk-community-coffee.jpg',
    instagramPostUrl: 'https://www.instagram.com/reel/DgSJj1vzxh8/',
    duration: '0:22',
    category: 'Chai & Coffee',
    tag: 'Coffee',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-2',
    slug: 'sweet-monk-unexpected-find',
    reelId: 'DgP9kj3Jz_d',
    title: 'Zero Sugar Traditional Halwa',
    caption: 'Making sugar-free traditional sweets with 100% natural Monk Fruit extract! 🥣🍨',
    videoUrl: '/assets/videos/reel-3.mp4',
    thumbnail: '/assets/dishes/gajar-halwa.jpg',
    instagramPostUrl: 'https://www.instagram.com/reel/DgP9kj3Jz_d/',
    duration: '0:18',
    category: 'Mithai & Desserts',
    tag: 'Halwa',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-3',
    slug: 'daily-morning-chai-ritual',
    reelId: 'Df9shwUSPgS',
    title: 'Daily Morning Chai Ritual',
    caption: 'Your daily cup of tea, now 100% diabetic friendly & keto approved! 🍵🌿',
    videoUrl: '/assets/videos/reel-4.mp4',
    thumbnail: '/assets/sweetmonk-community-chai.jpg',
    instagramPostUrl: 'https://www.instagram.com/reel/Df9shwUSPgS/',
    duration: '0:25',
    category: 'Chai & Coffee',
    tag: 'Daily Chai',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-4',
    slug: 'healthy-morning-tea-switch',
    reelId: 'Df7Ggw9y7Qw',
    title: 'Guilt-Free Morning Breakfast',
    caption: 'Ever heard of 0-sugar healthy breakfast? Sweetened naturally with Sweet Monk drops! 🍓🍞',
    videoUrl: '/assets/videos/reel-6.mp4',
    thumbnail: '/assets/blogs/Sweet Monk Wellness Smoothie Ritual-1.png',
    instagramPostUrl: 'https://www.instagram.com/reel/Df7Ggw9y7Qw/',
    duration: '0:15',
    category: 'Breakfast & Bakery',
    tag: 'Breakfast',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-5',
    slug: 'guilt-free-chai-and-coffee',
    reelId: 'Df2G0yQIaZ1',
    title: 'Zero Sugar Fitness Snacks & Dips',
    caption: 'Enjoy your favorite snacks without guilt. Sweetened cleanly with Kosmico Wellness! 🍟🍅',
    videoUrl: '/assets/videos/reel-7.mp4',
    thumbnail: '/assets/blogs/Sweet Monk Fitness Lifestyle Promotion-4.png',
    instagramPostUrl: 'https://www.instagram.com/reel/Df2G0yQIaZ1/',
    duration: '0:14',
    category: 'Fitness & Snacks',
    tag: 'Snacks',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-6',
    slug: 'sweetness-without-the-sugar',
    reelId: 'DfKK_MsJhbE',
    title: 'Guilt-Free Healthy Baking',
    caption: 'Heat stable up to 200°C! Bake your favorite cakes, cookies and pies without calories. 🍰🧁',
    videoUrl: '/assets/videos/reel-8.mp4',
    thumbnail: '/assets/blogs/blog-sugar-free-baking-cake.jpg',
    instagramPostUrl: 'https://www.instagram.com/reel/DfKK_MsJhbE/',
    duration: '0:19',
    category: 'Breakfast & Bakery',
    tag: 'Baking',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-7',
    slug: 'sweet-monk-kheer-ritual',
    reelId: 'kosmico-reel-9',
    title: 'Zero Sugar Festive Kheer & Sweets',
    caption: 'Enjoy traditional Indian desserts with 100% natural Monk Fruit sweetness and zero sugar spike! 🍮✨',
    videoUrl: '/assets/videos/reel-9.mp4',
    thumbnail: '/assets/dishes/kheer.jpg',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:20',
    category: 'Mithai & Desserts',
    tag: 'Desserts',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-8',
    slug: 'sweet-monk-everyday-wellness',
    reelId: 'kosmico-reel-10',
    title: 'Everyday Zero Calorie Sweetness',
    caption: '1 drop = 1 tsp sugar. Clean, natural, and diabetic-friendly sweetness for your daily routine! 🌿💧',
    videoUrl: '/assets/videos/reel-10.mp4',
    thumbnail: '/assets/products/lifestyle-tea.jpg',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:22',
    category: 'Chai & Coffee',
    tag: 'Daily Wellness',
    product: DEFAULT_PRODUCT,
  },
  {
    id: 'reel-9',
    slug: 'sweet-monk-fitness-lifestyle',
    reelId: 'kosmico-reel-11',
    title: 'Keto & Fitness Friendly Sweetener',
    caption: 'Stay on track with your fitness goals — 0 calories, 0g carbs, 0 glycemic index! 💪🔥',
    videoUrl: '/assets/videos/reel-11.mp4',
    thumbnail: '/assets/products/lifestyle-gym.jpg',
    instagramPostUrl: INSTAGRAM_URL,
    duration: '0:24',
    category: 'Fitness & Snacks',
    tag: 'Fitness',
    product: DEFAULT_PRODUCT,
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
  const { slug } = useParams<{ slug?: string }>();
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [addedItemSuccess, setAddedItemSuccess] = useState<string | null>(null);
  const [copiedVideoId, setCopiedVideoId] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const previousPathRef = useRef<string | null>(null);

  const getShareableVideoUrl = (item: VideoItem) => {
    return `${window.location.origin}/videos/${item.slug}`;
  };

  const openVideoModal = (item: VideoItem) => {
    setSelectedVideo(item);
    const currentPath = window.location.pathname + window.location.search;
    if (!currentPath.startsWith('/videos/')) {
      previousPathRef.current = currentPath;
    }
    window.history.replaceState({}, '', `/videos/${item.slug}`);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
    if (previousPathRef.current) {
      window.history.replaceState({}, '', previousPathRef.current);
      previousPathRef.current = null;
    } else if (window.location.pathname.startsWith('/videos/')) {
      window.history.replaceState({}, '', '/videos');
    } else {
      const url = new URL(window.location.href);
      if (url.searchParams.has('video')) {
        url.searchParams.delete('video');
        window.history.replaceState({}, '', url.toString());
      }
    }
  };

  const handleCopyVideoLink = async (e: React.MouseEvent, item: VideoItem) => {
    e.stopPropagation();
    const shareUrl = getShareableVideoUrl(item);
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedVideoId(item.id);
      toast.success('Video link copied!');
      setTimeout(() => setCopiedVideoId(null), 2000);
    } catch {
      toast.error('Could not copy link');
    }
  };

  // Open specific video automatically from /videos/:slug or ?video=...
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const targetKey = slug || params.get('video');
    if (targetKey) {
      const matched = INITIAL_REELS.find(
        (r) => r.slug === targetKey || r.id === targetKey || r.reelId === targetKey
      );
      if (matched) {
        setSelectedVideo(matched);
        sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [slug]);

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  useEffect(() => {
    if (selectedVideo) {
      setIsPlaying(true);
      setIsMuted(true);
    }
  }, [selectedVideo]);

  // Cart integration
  const addToCartMutation = useAddToCart();
  const { openDrawer } = useCartDrawerStore();
  const { data: productsData } = useProducts({});

  // Resolve actual live product ID if available from database
  const liveProduct = useMemo(() => {
    const list = Array.isArray(productsData)
      ? productsData
      : productsData?.products;
    if (Array.isArray(list) && list.length > 0) {
      return (
        list.find((p: any) =>
          (p.name || p.title || '').toLowerCase().includes('sweet monk')
        ) || list[0]
      );
    }
    return null;
  }, [productsData]);

  // Compute live display product info matching Shop / ProductCard pricing logic
  const getDisplayProduct = (fallback: ProductInfo): ProductInfo => {
    if (!liveProduct || typeof liveProduct.price !== 'number') {
      return fallback;
    }

    const price = liveProduct.price;
    const rawCompare =
      liveProduct.compareAtPrice ||
      liveProduct.originalPrice ||
      liveProduct.mrp ||
      liveProduct.marketPrice;

    const comparePrice =
      rawCompare && rawCompare > price
        ? rawCompare
        : price === 389
          ? 499
          : Math.round(price * 1.28);

    const discountPercent =
      comparePrice > price
        ? Math.round(((comparePrice - price) / comparePrice) * 100)
        : 0;

    return {
      name: liveProduct.name || fallback.name,
      price,
      originalPrice: comparePrice > price ? comparePrice : undefined,
      discount: discountPercent > 0 ? `${discountPercent}% OFF` : undefined,
      image: liveProduct.image || fallback.image,
    };
  };

  // Filtered Reels based on active category
  const filteredReels = useMemo(() => {
    if (activeCategory === 'All') return INITIAL_REELS;
    return INITIAL_REELS.filter((r) => r.category === activeCategory);
  }, [activeCategory]);

  // Reset to first slide when category changes
  useEffect(() => {
    setActiveIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeCategory]);

  const handleCarouselScroll = () => {
    const container = scrollContainerRef.current;
    if (!container || filteredReels.length === 0) return;

    const maxScroll = container.scrollWidth - container.clientWidth;
    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    if (container.scrollLeft >= maxScroll - 8) {
      setActiveIndex(filteredReels.length - 1);
      return;
    }

    const firstCard = container.children[0] as HTMLElement | undefined;
    const step = firstCard ? firstCard.offsetWidth + 16 : 250;
    const index = Math.min(
      filteredReels.length - 1,
      Math.max(0, Math.round(container.scrollLeft / step))
    );
    setActiveIndex(index);
  };

  const scrollToIndex = (index: number) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const targetCard = container.children[index] as HTMLElement | undefined;
    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
      setActiveIndex(index);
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
    const prodId = liveProduct?._id || liveProduct?.id;
    if (!prodId) {
      toast.error('Product is still loading, please try again.');
      return;
    }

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
      ref={sectionRef}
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
              <span>@kosmicowellness</span>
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
              className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-300 cursor-pointer ${activeCategory === cat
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
            onScroll={handleCarouselScroll}
            className="flex gap-4 md:gap-5 overflow-x-auto pb-4 pt-1 px-1 scrollbar-none snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {filteredReels.map((item) => {
              const displayProduct = getDisplayProduct(item.product);
              return (
              <div
                key={item.id}
                onClick={() => openVideoModal(item)}
                className="group relative flex-none w-[70vw] sm:w-[260px] md:w-[240px] lg:w-[230px] aspect-[9/16] rounded-2xl md:rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 cursor-pointer snap-start bg-neutral-900 border-2 border-emerald-100 hover:border-emerald-500 hover:-translate-y-1 flex flex-col justify-end"
              >
                {/* Top-Right Copy Shareable Link Button */}
                <button
                  type="button"
                  onClick={(e) => handleCopyVideoLink(e, item)}
                  title="Copy shareable video link"
                  aria-label={`Copy link for ${item.title}`}
                  className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-emerald-600 backdrop-blur-md text-white border border-white/25 flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 shadow-md cursor-pointer"
                >
                  {copiedVideoId === item.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-300" />
                  ) : (
                    <Link2 className="w-3.5 h-3.5" />
                  )}
                </button>
                {/* Dynamic Auto-Playing Looping Video Preview when visible in viewport */}
                {item.videoUrl ? (
                  <ViewportAutoPlayVideo
                    src={item.videoUrl}
                    poster={item.thumbnail}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                )}

                {/* Subtle Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent group-hover:from-black/95 transition-opacity pointer-events-none" />

                {/* Center Animated Play Button */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-emerald-600/90 text-white border-2 border-emerald-400 flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-115 group-hover:bg-emerald-500 group-hover:border-white">
                    <Play className="w-5 h-5 md:w-6 md:h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom Content: Only 🛒 Shoppable Sweet Monk Product Tag pinned to bottom */}
                <div className="absolute bottom-0 inset-x-0 p-3 md:p-3.5 z-10 text-white">
                  {/* 🛒 1-Click Shoppable Product Badge */}
                  <div
                    onClick={(e) => handleAddToCart(e, item)}
                    className="flex items-center justify-between gap-2 p-1.5 md:p-2 rounded-xl bg-black/50 hover:bg-black/70 backdrop-blur-md border border-white/20 transition-all duration-200 cursor-pointer group/buy shadow-md"
                    title="Add Sweet Monk to Cart"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={displayProduct.image}
                        alt={displayProduct.name}
                        className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 shrink-0 border border-emerald-300 shadow-xs"
                      />
                      <div className="min-w-0 leading-tight">
                        <div className="text-[10px] font-semibold text-white truncate max-w-[105px]">
                          {liveProduct?.name || 'Sweet Monk (10ml)'}
                        </div>
                        <div className="text-[10px] text-amber-300 font-bold flex items-center gap-1">
                          <span>₹{displayProduct.price}</span>
                          {displayProduct.originalPrice && (
                            <span className="line-through text-white/50 text-[9px] font-normal">
                              ₹{displayProduct.originalPrice}
                            </span>
                          )}
                          {displayProduct.discount && (
                            <span className="text-[8px] bg-emerald-500/90 text-white px-1 rounded font-semibold">
                              {displayProduct.discount}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all shrink-0 ${addedItemSuccess === item.id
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
              );
            })}
          </div>
        </div>

        {/* Centered Pagination Dots */}
        {filteredReels.length > 1 && (
          <div
            className="flex items-center justify-center gap-2 mt-4"
            role="navigation"
            aria-label="Video gallery pagination"
          >
            {filteredReels.map((item, idx) => {
              const isActive = activeIndex === idx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToIndex(idx)}
                  aria-label={`Go to video ${idx + 1}: ${item.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-emerald-700 shadow-xs'
                      : 'w-2.5 bg-emerald-200 hover:bg-emerald-400'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Bottom CTA Button: Follow on Instagram */}
        <div className="text-center mt-8 md:mt-12">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-emerald-600 via-[#0a7a40] to-emerald-800 hover:from-emerald-700 hover:via-emerald-800 hover:to-emerald-900 text-white font-bold text-xs md:text-sm shadow-lg hover:shadow-xl hover:shadow-emerald-900/20 border border-emerald-500/40 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <InstagramIcon className="w-4 h-4 text-emerald-200" />
            <span>Follow @kosmicowellness on Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-200" />
          </a>
        </div>
      </Container>

      {/* Fullscreen Reel Popup Modal */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-4 animate-in fade-in duration-200"
          onClick={closeVideoModal}
        >
          <div
            className="relative w-full max-w-sm sm:max-w-md max-h-[92vh] rounded-3xl overflow-hidden bg-zinc-950 shadow-2xl border border-emerald-500/30 flex flex-col justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Video Player: Simple clean video preview (No profile header) */}
            <div 
              className="relative aspect-[9/16] max-h-[62vh] sm:max-h-[68vh] bg-black cursor-pointer overflow-hidden flex items-center justify-center group/player"
              onClick={togglePlay}
            >
              {/* Top Controls Overlay on Video: Copy Link, Mute (Silent) & Close Buttons */}
              <div className="absolute top-0 right-0 p-3.5 z-20 flex items-center gap-2 pointer-events-auto">
                {/* Copy Shareable Link Button */}
                <button
                  type="button"
                  onClick={(e) => handleCopyVideoLink(e, selectedVideo)}
                  className="w-8 h-8 rounded-full bg-black/60 hover:bg-emerald-600 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 hover:scale-105 active:scale-95 shadow-md"
                  aria-label="Copy shareable video link"
                  title="Copy video link"
                >
                  {copiedVideoId === selectedVideo.id ? (
                    <Check className="w-4 h-4 text-emerald-300" />
                  ) : (
                    <Link2 className="w-4 h-4" />
                  )}
                </button>

                {/* Silent / Unmute Button */}
                <button
                  type="button"
                  onClick={toggleMute}
                  className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 hover:scale-105 active:scale-95 shadow-md"
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  title={isMuted ? 'Click to Unmute' : 'Click to Mute'}
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-white/80" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                  )}
                </button>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={closeVideoModal}
                  className="w-8 h-8 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer border border-white/20 hover:scale-105 active:scale-95 shadow-md"
                  aria-label="Close"
                  title="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Native Video Element */}
              <video
                ref={videoRef}
                src={selectedVideo.videoUrl}
                poster={selectedVideo.thumbnail}
                className="w-full h-full object-cover"
                playsInline
                loop
                autoPlay
                muted={isMuted}
                controls={false}
              />

              {/* Play/Pause Overlay Icon when paused */}
              {!isPlaying && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
                  <div className="w-14 h-14 rounded-full bg-emerald-600/90 text-white border-2 border-white flex items-center justify-center shadow-xl">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Modal Info + Shoppable Box + Instagram Link */}
            <div className="p-3.5 bg-zinc-900/95 border-t border-white/10 text-white space-y-2.5">
              {/* 🛒 Shoppable Product Card inside Modal */}
              {(() => {
                const modalProduct = getDisplayProduct(selectedVideo.product);
                return (
              <div className="flex items-center justify-between p-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={modalProduct.image}
                    alt={modalProduct.name}
                    className="w-10 h-10 rounded-lg object-contain bg-white p-0.5 border border-emerald-300 shadow-xs shrink-0"
                  />
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-white leading-tight truncate">
                      {modalProduct.name}
                    </div>
                    <div className="text-xs text-amber-300 font-extrabold mt-0.5 flex items-center gap-1.5">
                      <span>₹{modalProduct.price}</span>
                      {modalProduct.originalPrice && (
                        <span className="line-through text-white/50 text-[10px] font-normal">
                          ₹{modalProduct.originalPrice}
                        </span>
                      )}
                      {modalProduct.discount && (
                        <span className="text-[9px] bg-emerald-500 text-white px-1.5 py-0.5 rounded font-bold">
                          {modalProduct.discount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => handleAddToCart(e, selectedVideo)}
                  className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1 shadow-md active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{addedItemSuccess === selectedVideo.id ? 'Added!' : 'Buy Now'}</span>
                </button>
              </div>
                );
              })()}

              {/* Green Action Button matching Kosmico brand */}
              <a
                href={selectedVideo.instagramPostUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-600 via-[#0a7a40] to-emerald-800 hover:from-emerald-700 hover:via-emerald-800 hover:to-emerald-900 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md border border-emerald-500/30 transition-all hover:scale-[1.01] active:scale-98"
              >
                <InstagramIcon className="w-3.5 h-3.5 text-emerald-200" />
                <span>Open Reel in Instagram App / Browser</span>
                <ExternalLink className="w-3 h-3 text-emerald-200" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

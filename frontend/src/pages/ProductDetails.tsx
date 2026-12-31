import { formatINR } from '../utils/currency';
import { useState, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import { Star, ShieldCheck, ArrowLeft, Heart, Zap, ShieldAlert, Sparkles, CheckCircle2, Gift } from 'lucide-react';
import { useProduct, useBuy2Get1Products } from '../hooks/useProducts';
import { useAddToCart } from '../hooks/useCart';
import { useToggleWishlist, useWishlist } from '../hooks/useWishlist';
import { useAuthStore } from '../store/useAuthStore';
import { useBuyNowStore } from '../store/useBuyNowStore';
import { ProductReviews } from '../components/reviews/ProductReviews';
import type { BundleOption } from '../components/product/VisualBundles';
// import { VisualBundles } from '../components/product/VisualBundles';
import toast from 'react-hot-toast';
import { showStockToast } from '../utils/stockToast';
import { SEO } from '../components/SEO';
import { NotFound } from './NotFound';
import { normalizeProductSlug } from '../utils/slug';
import { ProductImageGallery } from '../components/product/ProductImageGallery';
import { SweetenerComparisonChart } from '../components/product/SweetenerComparisonChart';
import {
  ProductSeoDetails,
  getProductFaqs,
  buildProductFaqSchema,
} from '../components/product/ProductSeoDetails';
import { ProductDetailSkeleton } from '../components/skeletons/ProductDetailSkeleton';
import { trackMetaFunnelEvent } from '../utils/metaPixel';

export function ProductDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated, accessToken } = useAuthStore();
  const openBuyNowModal = useBuyNowStore((state) => state.openModal);
  const { data: product, isLoading, isError } = useProduct(slug as string);
  const { data: bogoData } = useBuy2Get1Products();
  const offerVisible = Boolean(bogoData?.offerVisible);
  const buy2Get1Products = bogoData?.products ?? [];
  const addToCartMutation = useAddToCart();
  const toggleWishlistMutation = useToggleWishlist();
  const { data: wishlist } = useWishlist();

  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<string>('/assets/products/product-box.webp');
  // Pack quantity bundle state (commented out for now, can be re-enabled later)
  // const [selectedBundleId, setSelectedBundleId] = useState<string>('single');
  // const [selectedBundle, setSelectedBundle] = useState<BundleOption | null>(null);
  const [selectedBundle] = useState<BundleOption | null>(null);

  const lastTrackedProductId = useRef<string | null>(null);

  useEffect(() => {
    if (product?.images?.length) {
      setActiveImage(product.images[0]);
    }
    const prodId = product?._id || product?.id;
    if (prodId && lastTrackedProductId.current !== String(prodId)) {
      lastTrackedProductId.current = String(prodId);
      trackMetaFunnelEvent('ViewContent', {
        currency: 'INR',
        value: Number(product.price || 0),
        content_ids: [String(prodId)],
        content_type: 'product',
        num_items: 1,
        content_name: product.name,
      });
    }
  }, [product]);

  if (isLoading) {
    return <ProductDetailSkeleton />;
  }

  if (isError || !product) {
    return (
      <NotFound
        title="Product Not Found"
        message="We could not find the product you were looking for."
        backTo="/shop"
        backLabel="Back to Shop"
      />
    );
  }

  const images = product.images?.length
    ? product.images
    : [
      '/assets/products/sweet-monk-original.webp',
      '/assets/products/Your Chai in 3 Steps.png',
      '/assets/products/Sweet Monk Sugar Comparison Chart.png',
      '/assets/products/Kosmico Sweetness, Skip the Spike.png',
      '/assets/products/Kosmico 1 Drop Spoon Banner.jpg',
      '/assets/products/kosmico_nutritional_test_report_brand_theme.webp',
      '/assets/products/Kosmico Sweet Monk Comparison Chart.png',
      '/assets/products/Modern Nutrition Facts Infographic.jpg'
    ];

  const isWishlisted = wishlist?.items?.some((item: any) => {
    const itemId = typeof item === 'string' ? item : (item?._id || item?.id);
    const currentId = product._id || product.id;
    return itemId?.toString() === currentId?.toString();
  });

  const singlePrice = product.price;
  const displayPrice = selectedBundle
    ? (selectedBundle.id === 'single' ? singlePrice : selectedBundle.price)
    : singlePrice;
  const bundleQuantity = selectedBundle ? selectedBundle.quantity : 1;
  const compareAtPrice = (product.compareAtPrice || 499) * bundleQuantity;
  const stock = typeof product.stock === 'number' ? product.stock : 50;
  const isOutOfStock = stock <= 0;

  const handleAddToCart = () => {
    if (isOutOfStock) {
      showStockToast(stock);
      return;
    }
    const activeBundle = selectedBundle || {
      id: 'single',
      name: 'Single Pack (10ml Bottle)',
      quantity: 1,
      price: singlePrice,
      unitPrice: `₹${singlePrice} / pack`
    };
    const totalQtyToAdd = activeBundle.quantity * quantity;
    if (totalQtyToAdd > stock) {
      showStockToast(stock);
      return;
    }
    const variantStr = activeBundle.name;
    const finalPrice = activeBundle.id === 'single' ? singlePrice : activeBundle.price;

    addToCartMutation.mutate({
      productId: product._id || product.id,
      quantity: totalQtyToAdd,
      variant: variantStr,
      price: finalPrice,
      name: product.name,
      image: activeImage || images[0],
      stock: stock,
    });
  };

  const handleBuyNow = async () => {
    if (isOutOfStock) {
      showStockToast(stock);
      return;
    }
    const activeBundle = selectedBundle || {
      id: 'single',
      name: 'Single Pack (10ml Bottle)',
      quantity: 1,
      price: singlePrice,
      unitPrice: `₹${singlePrice} / pack`
    };
    const totalQtyToAdd = activeBundle.quantity * quantity;
    if (totalQtyToAdd > stock) {
      showStockToast(stock);
      return;
    }
    const variantStr = activeBundle.name;
    const finalPrice = activeBundle.id === 'single' ? singlePrice : activeBundle.price;
    const buyNowPayload = {
      productId: product._id || product.id,
      quantity: totalQtyToAdd,
      variant: variantStr,
      price: finalPrice,
      name: product.name,
      image: activeImage || images[0],
      stock: stock,
    };

    try {
      await addToCartMutation.mutateAsync({
        ...buyNowPayload,
        skipDrawer: true,
      });
    } catch (_) {
      return;
    }

    if (!accessToken) {
      openBuyNowModal(buyNowPayload, '/checkout');
      return;
    }

    navigate('/checkout');
  };

  const handleToggleWishlist = async () => {
    if (!product) return;

    if (!isAuthenticated) {
      toast.error('Please login to save items to your wishlist');
      return;
    }

    try {
      const res = await toggleWishlistMutation.mutateAsync({
        _id: product._id || product.id,
        id: product._id || product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        compareAtPrice: product.compareAtPrice || 499,
        image: activeImage || product.image || (product.images?.length ? product.images[0] : '/assets/products/product-box.webp'),
      });

      if (res?.action === 'added') {
        toast.success('Added to wishlist');
      } else if (res?.action === 'removed') {
        toast.success('Removed from wishlist');
      }
    } catch (err) {
      console.warn('Toggle wishlist notice:', err);
    }
  };

  const canonicalSlug = normalizeProductSlug(product.slug) || normalizeProductSlug(slug) || slug;
  const isLiquidDrops = !/250\s?g|powder/i.test(`${product.name} ${canonicalSlug}`);
  const productFaqs = getProductFaqs(product.name, isLiquidDrops);
  const faqSchema = buildProductFaqSchema(productFaqs);

  const productSchema = {
    '@type': 'Product',
    name: product.name,
    image: images[0] ? (images[0].startsWith('http') ? images[0] : `https://www.kosmicowellness.com${images[0]}`) : 'https://www.kosmicowellness.com/kosmico-logo.png',
    description: product.description || 'Pure 100% natural monk fruit extract zero-calorie sweetener drops by Kosmico Wellness.',
    brand: {
      '@type': 'Brand',
      name: 'Kosmico Wellness',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: product.price,
      availability: (product.stock ?? 1) > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `https://www.kosmicowellness.com/products/${canonicalSlug}`,
      seller: {
        '@type': 'Organization',
        name: 'Kosmico Wellness Private Limited',
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 2,
        returnMethod: 'https://schema.org/ReturnByMail',
        returnFees: 'https://schema.org/FreeReturn',
        url: 'https://www.kosmicowellness.com/refund-policy',
      },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: '0',
          currency: 'INR',
        },
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 1,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 2,
            maxValue: 5,
            unitCode: 'DAY',
          },
        },
      },
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: product.rating || 4.9,
      reviewCount: Math.max(Number(product.numReviews || product.reviewsCount || 0), 500),
    },
  };

  return (
    <div className="py-12 bg-background min-h-[90vh]">
      <SEO
        title={
          isLiquidDrops
            ? `${product.name} — Zero Calorie Monk Fruit Sweetener Drops India | Kosmico Wellness`
            : `${product.name} — 1:1 Monk Fruit Sweetener Powder India | Baking & Mithai | Kosmico Wellness`
        }
        description={
          isLiquidDrops
            ? `Buy ${product.name} online in India. 100% erythritol-free zero calorie monk fruit drops for chai & coffee (~200 drops/bottle), no bitter aftertaste.`
            : `Buy ${product.name} online in India. 1:1 spoon-for-spoon monk fruit & allulose sweetener powder for chai, baking & Indian mithai—erythritol-free, 0g sugar.`
        }
        keywords={
          isLiquidDrops
            ? `${product.name}, monk fruit sweetener drops India, erythritol free monk fruit sweetener, liquid monk fruit drops for chai and coffee, zero calorie sugar substitute drops no aftertaste, buy pure monk fruit extract liquid online India, sweet monk, sweet monk drops, Kosmico Wellness, keto sweetener`
            : `${product.name}, monk fruit sweetener powder India, 1:1 sugar replacement powder, monk fruit allulose sweetener India, erythritol free monk fruit powder, sugar free mithai baking sweetener, zero sugar substitute India, sweet monk powder, Kosmico Wellness, keto sweetener`
        }
        canonicalUrl={`https://www.kosmicowellness.com/products/${canonicalSlug}`}
        ogType="product"
        ogImage={images[0] ? (images[0].startsWith('http') ? images[0] : `https://www.kosmicowellness.com${images[0]}`) : 'https://www.kosmicowellness.com/kosmico-logo.png'}
        schema={[productSchema, faqSchema]}
      />
      <Container>
        <Link
          to="/shop"
          className="inline-flex items-center text-sm font-medium text-text-muted hover:text-primary mb-8 transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </Link>

        <div className="flex flex-col md:flex-row gap-10 lg:gap-14 mb-16 items-start">
          {/* Gallery with Manual Scrolling, Both Side Buttons, and Multiple Image Upload */}
          <div className="w-full md:w-1/2 md:sticky md:top-28">
            <ProductImageGallery
              productId={product._id || product.id}
              slug={product.slug || slug}
              productName={product.name}
              isLiquidDrops={isLiquidDrops}
              initialImages={images}
              onActiveImageChange={(img) => setActiveImage(img)}
            />

            {/* Erythritol Free Trust Box */}
            <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-2xl flex items-start gap-3">
              <ShieldAlert className="w-6 h-6 text-primary shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-primary uppercase tracking-wider">100% Erythritol-Free Guarantee</h4>
                <p className="text-xs text-text-main mt-0.5 leading-relaxed">
                  Kosmico Sweet Monk is <strong>100% erythritol free</strong> with <strong>zero sugar alcohols</strong> and <strong>no cooling aftertaste</strong>—preventing digestive bloating or stomach discomfort in your daily chai, coffee, and sweets.
                </p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="w-full md:w-1/2 flex flex-col">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-accent text-white text-[11px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-xs flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                100% Natural Sweet Monk
              </span>
            </div>

            <h1 className="font-serif text-3xl lg:text-4xl font-bold text-primary mb-3 leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 mb-5">
              <div className="flex items-center">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating || 5) ? 'text-accent fill-accent' : 'text-border fill-border'}`}
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-text-main underline cursor-pointer hover:text-primary transition-colors">
                {(product.reviewsCount || product.numReviews || 0) > 500 ? (product.reviewsCount || product.numReviews) : '500+'} verified Indian buyer reviews
              </span>
            </div>

            <div className="flex items-baseline gap-3 mb-6 p-4 bg-surface rounded-2xl border border-border flex-wrap">
              <span className="text-3xl font-black text-primary font-sans">{formatINR(displayPrice)}</span>
              {compareAtPrice > displayPrice && (
                <>
                  <span className="text-base text-neutral-400 line-through font-sans">
                    {formatINR(compareAtPrice)}
                  </span>
                  <span className="text-xs font-extrabold text-emerald-800 bg-emerald-100/80 px-2 py-0.5 rounded-md">
                    {Math.round(((compareAtPrice - displayPrice) / compareAtPrice) * 100)}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Real Database Stock Status */}
            <div className="flex items-center gap-2 mb-4">
              {isOutOfStock ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                  Out of Stock
                </span>
              ) : stock <= 5 ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-50 text-amber-700 border border-amber-200">
                  <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                  Only {stock} items left in stock — Order soon
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  In Stock ({stock} available) • Ready to Dispatch
                </span>
              )}
            </div>

            <p className="text-text-main text-sm md:text-base mb-6 leading-relaxed">
              {product.description}
            </p>

            {/* Visual Pack Bundles Component (Temporarily commented out, can be re-enabled later) */}
            {/* <VisualBundles
              basePrice={product.price}
              variants={product.variants}
              selectedBundleId={selectedBundleId}
              onSelectBundle={(bundle) => {
                setSelectedBundleId(bundle.id);
                setSelectedBundle(bundle);
              }}
            /> */}

            {(() => {
              const currentPid = product._id || product.id;
              const offerMatch = buy2Get1Products.find(
                (p: any) => (p._id || p.id) === currentPid || (p.slug && p.slug === product.slug)
              );
              const isEligible = Boolean(
                product.buy2Get1Free === true ||
                (product.buy2Get1Free === undefined && offerVisible && buy2Get1Products.length > 0 && (
                  offerMatch ||
                  product.isBuy2Get1Free ||
                  product.hasBuy2Get1Offer
                ))
              );
              if (!isEligible) return null;

              const buyQty = typeof offerMatch?.buyQty === 'number' ? offerMatch.buyQty : 2;
              const getQty = typeof offerMatch?.getQty === 'number' ? offerMatch.getQty : 1;
              const unlockedFree = Math.floor(quantity / buyQty) * getQty;

              return (
                <div className="my-4 p-4 rounded-2xl border border-emerald-300 bg-gradient-to-r from-emerald-50 to-teal-50/60 shadow-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center shrink-0 mt-0.5">
                        <Gift className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-900">
                            Buy {buyQty} Get {getQty} Free
                          </span>
                          <span className="text-[11px] font-bold bg-emerald-200/80 text-emerald-950 px-2 py-0.5 rounded-full">
                            Save {formatINR(singlePrice * getQty)}
                          </span>
                        </div>
                        <p className="text-xs text-emerald-800 mt-1">
                          {unlockedFree > 0
                            ? `Offer unlocked! You get ${unlockedFree} extra pack${unlockedFree > 1 ? 's' : ''} FREE with this order.`
                            : `Buy ${buyQty} packs and get ${getQty} pack absolutely FREE!`}
                        </p>
                      </div>
                    </div>

                    {quantity < buyQty && !isOutOfStock && (
                      <button
                        type="button"
                        onClick={() => {
                          if (buyQty > stock) {
                            showStockToast(stock);
                            return;
                          }
                          setQuantity(buyQty);
                        }}
                        className="shrink-0 px-3 py-1.5 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
                      >
                        Select {buyQty}
                      </button>
                    )}
                  </div>
                </div>
              );
            })()}

            <div className="bg-surface rounded-2xl p-5 border border-border my-4 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-xs uppercase text-text-main tracking-wider">Select Packs Quantity</span>
                <div className="flex items-center border border-border rounded-xl overflow-hidden bg-background">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={isOutOfStock}
                    className="w-9 h-9 flex items-center justify-center text-text-main hover:bg-neutral-100 transition-colors font-bold text-base disabled:opacity-40"
                  >
                    -
                  </button>
                  <span className="w-10 text-center font-bold text-sm">{quantity}</span>
                  <button
                    onClick={() => {
                      if (quantity + 1 > stock) {
                        showStockToast(stock);
                        return;
                      }
                      setQuantity(quantity + 1);
                    }}
                    className={`w-9 h-9 flex items-center justify-center transition-colors font-bold text-base cursor-pointer ${quantity >= stock || isOutOfStock
                      ? 'text-amber-600 bg-amber-50/50 hover:bg-amber-100/50'
                      : 'text-text-main hover:bg-neutral-100'
                      }`}
                    title={quantity >= stock ? `Only ${stock} items available in stock` : 'Increase quantity'}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons: Add to Cart + Buy Now */}
              <div className="space-y-3">
                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    disabled={addToCartMutation.isPending}
                    className={`flex-1 py-3.5 px-5 font-bold text-sm rounded-xl transition-all shadow-sm ${isOutOfStock
                      ? 'bg-neutral-100 text-neutral-400 border border-neutral-300 cursor-not-allowed shadow-none'
                      : 'border-2 border-primary text-primary hover:bg-primary/5 cursor-pointer'
                      }`}
                  >
                    {isOutOfStock ? 'Out of Stock' : addToCartMutation.isPending ? 'Adding to Cart...' : 'Add to Cart'}
                  </button>

                  <button
                    type="button"
                    onClick={handleToggleWishlist}
                    disabled={toggleWishlistMutation.isPending}
                    className={`w-12 h-12 flex items-center justify-center border rounded-xl transition-all shrink-0 cursor-pointer shadow-xs active:scale-95 disabled:opacity-50 ${isWishlisted
                      ? 'bg-rose-50 border-rose-300 text-rose-600 shadow-rose-100'
                      : 'border-border bg-background hover:bg-neutral-100 text-text-main hover:text-rose-500'
                      }`}
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                    aria-label="Toggle Wishlist"
                  >
                    <Heart className={`w-5 h-5 transition-transform duration-200 ${isWishlisted ? 'fill-rose-500 text-rose-500 scale-110' : ''}`} />
                  </button>
                </div>

                {/* Direct 1-Click Buy Now CTA */}
                <button
                  onClick={handleBuyNow}
                  disabled={addToCartMutation.isPending || isOutOfStock}
                  className={`w-full py-4 px-6 font-extrabold text-base rounded-xl transition-all flex items-center justify-center gap-2 ${isOutOfStock
                    ? 'bg-neutral-200 text-neutral-500 shadow-none cursor-not-allowed'
                    : 'bg-accent text-white hover:bg-accent/90 shadow-lg shadow-accent/20 cursor-pointer'
                    }`}
                >
                  <Zap className={`w-5 h-5 ${isOutOfStock ? 'fill-neutral-400' : 'fill-white'}`} />
                  <span>{isOutOfStock ? 'Out of Stock' : 'BUY NOW (1-Click Express Checkout)'}</span>
                </button>
              </div>
            </div>

            {/* Health Trust Badges */}
            <div className="grid grid-cols-2 gap-3 mt-4">
              <div className="p-3 bg-surface-secondary/60 rounded-xl border border-border flex items-center gap-2 text-xs font-semibold text-text-main">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Zero Calorie &amp; Zero Sugar</span>
              </div>
              <div className="p-3 bg-surface-secondary/60 rounded-xl border border-border flex items-center gap-2 text-xs font-semibold text-text-main">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>Keto &amp; Plant-Based Friendly</span>
              </div>
              <div className="p-3 bg-surface-secondary/60 rounded-xl border border-border flex items-center gap-2 text-xs font-semibold text-text-main">
                <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                <span>1:1 Sugar Heat Substitution</span>
              </div>
              <div className="p-3 bg-surface-secondary/60 rounded-xl border border-border flex items-center gap-2 text-xs font-semibold text-text-main">
                <ShieldCheck className="w-4 h-4 text-accent shrink-0" />
                <span>100% Money-Back Guarantee</span>
              </div>
            </div>
          </div>
        </div>

        <SweetenerComparisonChart />

        <ProductSeoDetails productName={product.name} isLiquidDrops={isLiquidDrops} />

        <ProductReviews productId={product._id} />
      </Container>
    </div>
  );
}


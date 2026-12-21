import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Gift, Sparkles, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';
import { useBuy2Get1Products } from '../../hooks/useProducts';
import { useAddToCart } from '../../hooks/useCart';

export function HomeOfferPopup() {
  const navigate = useNavigate();
  const { data: bogoData, isLoading: isOfferLoading } = useBuy2Get1Products();
  const addToCart = useAddToCart();

  const [isOpen, setIsOpen] = useState(false);
  const hasTriggeredRef = useRef(false);

  const offerVisible = Boolean(bogoData?.offerVisible);
  const offerProducts = bogoData?.products ?? [];
  const featuredProduct = offerVisible && offerProducts.length > 0 ? offerProducts[0] : null;
  const buyQty = featuredProduct?.buyQty ?? 2;
  const getQty = featuredProduct?.getQty ?? 1;

  useEffect(() => {
    if (isOfferLoading || hasTriggeredRef.current) return;
    if (!offerVisible || offerProducts.length === 0 || !featuredProduct) return;

    const timer = window.setTimeout(() => {
      hasTriggeredRef.current = true;
      setIsOpen(true);
    }, 800);

    return () => window.clearTimeout(timer);
  }, [isOfferLoading, offerVisible, offerProducts.length, featuredProduct]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen || !offerVisible || offerProducts.length === 0 || !featuredProduct) return null;

  const featuredPrice = Number(featuredProduct.price || 499);
  const productId = featuredProduct._id || featuredProduct.id;

  const handleClaimOffer = async () => {
    if (!productId) {
      setIsOpen(false);
      navigate('/shop');
      return;
    }

    try {
      await addToCart.mutateAsync({
        productId,
        quantity: buyQty,
        name: featuredProduct.name,
        price: featuredPrice,
        image: featuredProduct.image,
        images: featuredProduct.images,
        slug: featuredProduct.slug,
        stock: featuredProduct.stock,
        skipDrawer: true,
      });
      setIsOpen(false);
      navigate('/checkout');
    } catch {
      setIsOpen(false);
      navigate('/shop');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={() => setIsOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="home-offer-popup-title"
    >
      <div
        className="relative w-full max-w-md rounded-3xl overflow-hidden bg-white shadow-2xl border border-[#D1FAE5] animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close offer popup"
          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Top gradient hero banner */}
        <div className="relative bg-gradient-to-br from-[#0A361F] via-[#10492B] to-[#165E38] px-6 pt-7 pb-6 text-center text-white overflow-hidden">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F2D06B]/20 border border-[#F2D06B]/40 text-[#F2D06B] text-[11px] font-bold tracking-wider uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Special Wellness Deal
          </div>

          <h2
            id="home-offer-popup-title"
            className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight"
          >
            Buy {buyQty}, Get {getQty}{' '}
            <span className="text-[#F2D06B]">FREE!</span>
          </h2>

          <p className="mt-2 text-xs sm:text-sm text-emerald-100/90 max-w-xs mx-auto leading-relaxed">
            Stock up on 100% Natural Zero-Calorie Sweet Monk &amp; enjoy{' '}
            <span className="font-semibold text-white">
              {getQty} extra pack at ₹0
            </span>
            !
          </p>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {/* Featured product preview */}
          <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-[#F4FBF6] border border-[#D1FAE5]">
            <div className="w-16 h-16 rounded-xl bg-white border border-gray-100 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
              <img
                src={featuredProduct.image}
                alt={featuredProduct.name}
                className="w-full h-full object-contain"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wide mb-1">
                <Gift className="w-3 h-3" />
                Free Gift Included
              </div>
              <p className="text-sm font-bold text-[#0A361F] truncate">
                {featuredProduct.name}
              </p>
              {featuredPrice > 0 && (
                <p className="text-xs text-gray-600 mt-0.5">
                  Save <span className="font-bold text-emerald-700">₹{featuredPrice}</span> on your free pack
                </p>
              )}
            </div>
          </div>

          {/* Quick highlights */}
          <ul className="space-y-2 text-xs sm:text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Add {buyQty} packs to your cart</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Get {getQty} extra pack worth ₹{featuredPrice} FREE (₹0)</span>
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Auto-unlocked at checkout — no coupon code needed</span>
            </li>
          </ul>

          {/* Actions */}
          <div className="pt-1 space-y-2.5">
            <button
              type="button"
              disabled={addToCart.isPending}
              onClick={handleClaimOffer}
              className="w-full py-3.5 px-5 rounded-xl bg-[#0A361F] hover:bg-[#10492B] disabled:opacity-70 text-white font-bold text-sm shadow-lg shadow-emerald-950/20 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
            >
              {addToCart.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Preparing Checkout...</span>
                </>
              ) : (
                <>
                  <span>Claim Buy {buyQty} Get {getQty} Free</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-full py-1.5 text-xs font-medium text-gray-500 hover:text-gray-700 transition-colors"
            >
              Maybe later, continue browsing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

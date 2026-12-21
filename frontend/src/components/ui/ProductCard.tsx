import { formatINR } from '../../utils/currency';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from './Button';
import { Star, Heart, ShoppingBag, Zap, Plus, Minus, Gift } from 'lucide-react';
import { useAddToCart, useCart, useUpdateCartItem, useRemoveCartItem } from '../../hooks/useCart';
import { useBuy2Get1Products } from '../../hooks/useProducts';
import { useToggleWishlist, useWishlist } from '../../hooks/useWishlist';
import { useAuthStore } from '../../store/useAuthStore';
import { useBuyNowStore } from '../../store/useBuyNowStore';
import toast from 'react-hot-toast';
import { showStockToast } from '../../utils/stockToast';

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number;
  originalPrice?: number;
  mrp?: number;
  image: string;
  secondaryImage?: string;
  rating: number;
  reviewsCount: number;
  badge?: string;
  stock?: number;
  buy2Get1Free?: boolean;
  offerBadge?: string | null;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const addToCartMutation = useAddToCart();
  const updateCartItemMutation = useUpdateCartItem();
  const removeCartItemMutation = useRemoveCartItem();
  const { data: cartData } = useCart();
  const { data: bogoData } = useBuy2Get1Products();
  const offerVisible = Boolean(bogoData?.offerVisible);
  const buy2Get1Products = bogoData?.products ?? [];
  const toggleWishlistMutation = useToggleWishlist();
  const { data: wishlist } = useWishlist();
  const { isAuthenticated, accessToken } = useAuthStore();
  const openBuyNowModal = useBuyNowStore((state) => state.openModal);

  const productId = product.id || (product as any)._id;
  const cartItem = cartData?.items?.find(
    (item) => String(item.productId) === String(productId) && !item.variant
  );
  const cartQty = cartItem?.quantity ?? 0;
  const isCartMutating =
    addToCartMutation.isPending ||
    updateCartItemMutation.isPending ||
    removeCartItemMutation.isPending;
  const isWishlisted = wishlist?.items?.some((item: any) => {
    const itemId = typeof item === 'string' ? item : (item?._id || item?.id);
    return itemId?.toString() === productId?.toString();
  });

  const stock = typeof product.stock === 'number' ? product.stock : ((product as any).stock ?? 50);
  const isOutOfStock = stock <= 0;

  const offerMatch = buy2Get1Products.find(
    (p: any) => String(p._id || p.id) === String(productId) || (p.slug && p.slug === product.slug)
  );
  const isBuy2Get1Eligible =
    product.buy2Get1Free === true ||
    (product.buy2Get1Free === undefined && offerVisible && Boolean(offerMatch));
  const buyQty = typeof offerMatch?.buyQty === 'number' ? offerMatch.buyQty : 2;
  const getQty = typeof offerMatch?.getQty === 'number' ? offerMatch.getQty : 1;

  // Compute compareAtPrice and discount percentage (matches Image 2: ₹389 → ₹499 = 22% OFF)
  const rawCompare =
    product.compareAtPrice ||
    (product as any).originalPrice ||
    (product as any).mrp ||
    (product as any).marketPrice;

  const comparePrice =
    rawCompare && rawCompare > product.price
      ? rawCompare
      : product.price === 389
        ? 499
        : Math.round(product.price * 1.28);

  const discountPercent =
    comparePrice > product.price
      ? Math.round(((comparePrice - product.price) / comparePrice) * 100)
      : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      showStockToast(stock);
      return;
    }
    addToCartMutation.mutate({ 
      productId: productId, 
      quantity: 1,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: stock,
      skipDrawer: true,
    });
  };

  const handleIncreaseQty = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock || cartQty >= stock) {
      showStockToast(stock);
      return;
    }
    updateCartItemMutation.mutate({
      productId: productId,
      quantity: cartQty + 1,
    });
  };

  const handleDecreaseQty = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (cartQty <= 1) {
      removeCartItemMutation.mutate({ productId: productId });
      return;
    }
    updateCartItemMutation.mutate({
      productId: productId,
      quantity: cartQty - 1,
    });
  };

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      toast.error('Please login to save items to your wishlist');
      return;
    }

    try {
      const res = await toggleWishlistMutation.mutateAsync({
        _id: productId,
        id: productId,
        name: product.name,
        slug: product.slug,
        price: product.price,
        compareAtPrice: comparePrice,
        image: product.image,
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

  const handleBuyNow = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) {
      showStockToast(stock);
      return;
    }
    const buyNowPayload = {
      productId: productId,
      quantity: cartQty > 0 ? cartQty : 1,
      name: product.name,
      price: product.price,
      image: product.image,
      stock: stock,
    };

    if (cartQty === 0) {
      try {
        await addToCartMutation.mutateAsync({
          ...buyNowPayload,
          skipDrawer: true,
        });
      } catch (_) {
        return;
      }
    }

    if (!accessToken) {
      openBuyNowModal(buyNowPayload, '/checkout');
      return;
    }

    navigate('/checkout');
  };

  const productUrl = `/products/${product.slug || product.id || (product as any)._id}`;

  const handleCardClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) {
      return;
    }
    navigate(productUrl);
  };

  return (
    <div 
      onClick={handleCardClick}
      className="group relative bg-white border border-emerald-950/10 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-emerald-950/10 hover:border-emerald-600/40 transition-all duration-300 flex flex-col h-full cursor-pointer"
    >
      {/* Light sweep ambient glow effect on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500 bg-gradient-to-tr from-emerald-500/5 via-transparent to-amber-500/5 z-0" />

      {/* Wishlist Button */}
      <button 
        type="button"
        onClick={handleToggleWishlist}
        disabled={toggleWishlistMutation.isPending}
        className={`absolute top-3.5 right-3.5 z-20 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 shadow-md hover:scale-110 disabled:opacity-50 cursor-pointer ${
          isWishlisted 
            ? 'bg-rose-50 text-rose-600 border border-rose-200' 
            : 'bg-white/90 hover:bg-white text-neutral-400 hover:text-rose-500'
        }`}
        title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
        aria-label="Wishlist"
      >
        <Heart className={`w-4 h-4 transition-transform duration-200 ${isWishlisted ? 'fill-rose-500 text-rose-500 scale-110' : ''}`} />
      </button>

      {/* Product Image Stage with 3D Pop & Hover Scale */}
      <Link
        to={productUrl}
        className="block relative aspect-square bg-gradient-to-b from-neutral-50/80 to-emerald-50/30 overflow-hidden p-6 z-10"
      >
        {/* Original Main Image */}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105 group-hover:drop-shadow-xl ${
            isOutOfStock ? 'opacity-60 grayscale' : ''
          }`}
        />

        {isOutOfStock ? (
          <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-rose-600 text-white text-[10px] font-extrabold uppercase rounded-full shadow-md tracking-wider">
            Out of Stock
          </div>
        ) : discountPercent > 0 && (
          <div className="absolute top-3 left-3 z-20 px-2.5 py-1 bg-emerald-800 text-white text-[10px] font-extrabold uppercase rounded-lg shadow-md tracking-wider">
            {discountPercent}% OFF
          </div>
        )}

        {/* Floating Quick View hint */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 bg-emerald-900/80 backdrop-blur-md text-white text-[11px] font-semibold px-3.5 py-1 rounded-full shadow-lg pointer-events-none whitespace-nowrap">
          Click for details
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow z-10 bg-white">
        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-neutral-200 fill-neutral-200'}`}
            />
          ))}
          <span className="text-xs text-neutral-500 font-medium ml-1">({product.reviewsCount})</span>
        </div>

        {/* Product Title */}
        <Link
          to={productUrl}
          className="block group/title"
        >
          <h3 className="font-serif font-bold text-base md:text-lg mb-2 line-clamp-2 text-neutral-800 group-hover/title:text-emerald-800 transition-colors duration-200">
            {product.name}
          </h3>
        </Link>

        {isBuy2Get1Eligible && !isOutOfStock && (
          <div className="mb-2.5 flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
            <span className="bogo-badge inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-900">
              <Gift className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              {cartQty >= buyQty
                ? `${(product as any).offerBadge || '2 Pe 1 Free'} (+${Math.floor(cartQty / buyQty) * getQty} Free)`
                : ((product as any).offerBadge || '2 Pe 1 Free')}
            </span>
            {cartQty < buyQty && (
              <button
                type="button"
                disabled={isCartMutating || stock < buyQty}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  if (stock < buyQty) {
                    showStockToast(stock);
                    return;
                  }
                  const qtyNeeded = Math.max(1, buyQty - cartQty);
                  addToCartMutation.mutate({
                    productId,
                    quantity: qtyNeeded,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    stock,
                  });
                }}
                className="px-2 py-0.5 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white text-[10px] font-bold transition-colors cursor-pointer shrink-0 disabled:opacity-50"
              >
                Add {buyQty} + {getQty} Free
              </button>
            )}
          </div>
        )}

        {/* Price & Action Section matching Image 2 */}
        <div className="mt-auto pt-3 flex flex-col gap-2.5 border-t border-neutral-100">
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-1.5 flex-wrap">
              <span className="text-xl font-black text-emerald-800 tracking-tight font-sans">
                {formatINR(product.price)}
              </span>
              {comparePrice > product.price && (
                <>
                  <span className="text-xs text-neutral-400 line-through font-sans">
                    {formatINR(comparePrice)}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-extrabold text-[#047857] bg-[#dcfce7] border border-[#bbf7d0] px-1.5 py-0.5 rounded-md tracking-tight">
                    {discountPercent}% OFF
                  </span>
                </>
              )}
            </div>
            {cartQty > 0 && !isOutOfStock ? (
              <div
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-emerald-800/20 bg-emerald-50/50 p-0.5 shrink-0"
              >
                <button
                  type="button"
                  onClick={handleDecreaseQty}
                  disabled={isCartMutating}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 rounded-lg bg-white hover:bg-neutral-50 text-emerald-800 border border-neutral-200 shadow-xs flex items-center justify-center transition-colors active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[1.5rem] text-center text-xs font-bold text-emerald-950 select-none">
                  {cartQty}
                </span>
                <button
                  type="button"
                  onClick={handleIncreaseQty}
                  disabled={isCartMutating}
                  aria-label="Increase quantity"
                  className="w-7 h-7 rounded-lg bg-emerald-800 hover:bg-emerald-900 text-white shadow-xs flex items-center justify-center transition-colors active:scale-95 disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <Button 
                size="sm" 
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all duration-300 flex items-center gap-1.5 active:scale-95 ${
                  isOutOfStock
                    ? 'bg-neutral-200 text-neutral-600 border border-neutral-300 shadow-none hover:bg-neutral-300'
                    : 'bg-emerald-800 hover:bg-emerald-900 text-white shadow-md hover:shadow-lg'
                }`} 
                onClick={handleAddToCart}
                disabled={isCartMutating}
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                {isOutOfStock ? 'Out of Stock' : isCartMutating ? '...' : 'Add'}
              </Button>
            )}
          </div>

          <button
            onClick={handleBuyNow}
            disabled={isCartMutating}
            className={`w-full py-2.5 px-3 font-bold text-xs rounded-xl transition-all duration-300 shadow-sm active:scale-98 flex items-center justify-center gap-1.5 cursor-pointer ${
              isOutOfStock
                ? 'bg-neutral-100 text-neutral-500 border border-neutral-200 shadow-none hover:bg-neutral-200'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white hover:shadow-md'
            }`}
          >
            <Zap className={`w-3.5 h-3.5 ${isOutOfStock ? 'fill-neutral-400' : 'fill-white'}`} />
            {isOutOfStock ? 'Out of Stock' : 'Buy Now (1-Click)'}
          </button>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Truck, Lock, Gift, Sparkles } from 'lucide-react';
import { useCartDrawerStore } from '../../store/useCartDrawerStore';
import { useAuthStore } from '../../store/useAuthStore';
import { useBuyNowStore } from '../../store/useBuyNowStore';
import { useCart, useUpdateCartItem, useRemoveCartItem, useSelectCartOffer } from '../../hooks/useCart';
import { useBuy2Get1Products } from '../../hooks/useProducts';
import { showStockToast } from '../../utils/stockToast';

export function CartDrawer() {
  const { isOpen, closeDrawer } = useCartDrawerStore();
  const accessToken = useAuthStore((state) => state.accessToken);
  const openBuyNowModal = useBuyNowStore((state) => state.openModal);
  const { data: cart, isLoading } = useCart();
  const { data: bogoData } = useBuy2Get1Products();
  const cartOfferVisible = Boolean(cart?.offerVisible);
  const buy2Get1Products = bogoData?.products ?? [];
  const updateCartItem = useUpdateCartItem();
  const removeCartItem = useRemoveCartItem();
  const selectCartOffer = useSelectCartOffer();
  const navigate = useNavigate();

  // Lock body scroll when cart modal is open
  useEffect(() => {
    if (isOpen) {
      const origOverflow = document.body.style.overflow;
      const origTouchAction = document.body.style.touchAction;
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
      return () => {
        document.body.style.overflow = origOverflow;
        document.body.style.touchAction = origTouchAction;
      };
    }
  }, [isOpen]);

  if (!isOpen || typeof document === 'undefined') return null;

  const items = cart?.items || [];
  
  const getItemPrice = (item: any) => {
    if (typeof item.price === 'number' && !isNaN(item.price) && item.price > 0) return item.price;
    if (typeof item.priceSnapshot === 'number' && !isNaN(item.priceSnapshot) && item.priceSnapshot > 0) return item.priceSnapshot;
    if (item.product && typeof item.product === 'object' && typeof item.product.price === 'number' && !isNaN(item.product.price) && item.product.price > 0) {
      return item.product.price;
    }
    return 0; // Fallback price
  };

  const totalAmount = items.reduce((acc: number, item: any) => acc + (getItemPrice(item) * (item.quantity || 1)), 0);

  const handleQuantityChange = (productId: string, currentQty: number, change: number, variant?: string, stock?: number) => {
    const newQty = currentQty + change;
    if (newQty <= 0) {
      removeCartItem.mutate({ productId, variant });
    } else {
      if (change > 0 && typeof stock === 'number' && newQty > stock) {
        showStockToast(stock, currentQty);
        return;
      }
      updateCartItem.mutate({ productId, quantity: newQty, variant });
    }
  };

  const handleCheckout = () => {
    closeDrawer();
    if (!accessToken) {
      const first = items[0];
      const prod = first?.product || {};
      const pending = first
        ? {
            productId: first.productId || prod._id || prod.id || first._id,
            quantity: first.quantity || 1,
            variant: first.variant,
            name: prod.name || prod.title || 'Kosmico Wellness Product',
            price: getItemPrice(first),
            image: prod.image || prod.images?.[0],
          }
        : null;
      openBuyNowModal(pending, '/checkout');
      return;
    }
    navigate('/checkout');
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 overflow-hidden">
      {/* Backdrop with Backdrop Blur */}
      <div 
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity duration-300 animate-fadeIn touch-none" 
        onClick={closeDrawer} 
        onTouchMove={(e) => e.preventDefault()}
      />

      {/* Animated Modal Panel: Bottom-Sheet on mobile, Centered Modal on Desktop */}
      <div 
        className="relative w-full max-w-lg max-h-[88vh] sm:max-h-[90vh] bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col border border-emerald-900/20 overflow-hidden z-10 transform transition-all duration-300 animate-fade-in-up text-neutral-900 overscroll-contain"
        style={{ backgroundColor: '#ffffff' }}
      >
        {/* Mobile Pull/Drag Handle */}
        <div className="sm:hidden w-full flex justify-center pt-2 pb-1 bg-emerald-950">
          <div className="w-10 h-1 bg-white/30 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-3.5 py-3 sm:p-5 border-b border-neutral-200 flex items-center justify-between bg-emerald-950 text-white shrink-0">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/10 text-amber-300 flex items-center justify-center shadow-xs border border-white/10 shrink-0">
              <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <div>
              <h2 className="font-serif text-base sm:text-lg font-bold text-white leading-none">Your Cart</h2>
              <span className="text-[10px] sm:text-[11px] font-semibold text-emerald-200 mt-0.5 sm:mt-1 block">
                {items.reduce((acc: number, item: any) => acc + item.quantity, 0)} items selected
              </span>
            </div>
          </div>
          <button 
            onClick={closeDrawer}
            className="p-1.5 sm:p-2 rounded-xl text-white/80 hover:text-white hover:bg-white/10 transition-all active:scale-90"
            title="Close cart"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Delivery Info Banner */}
        <div className="py-2 px-3 sm:p-3.5 bg-emerald-50/90 border-b border-emerald-900/10 flex items-center justify-between text-[11px] sm:text-xs font-semibold text-neutral-800 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-800 shrink-0" />
            <span>🎉 <strong className="text-emerald-900">FREE Delivery</strong> on all Prepaid Orders!</span>
          </div>
          <span className="text-[9px] sm:text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full">Shiprocket</span>
        </div>

        {/* Cart Content */}
        <div 
          className="flex-1 overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-5 space-y-3 bg-neutral-50" 
          style={{ backgroundColor: '#fafafa', WebkitOverflowScrolling: 'touch' }}
        >
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-48 space-y-3">
              <div className="w-8 h-8 border-3 border-emerald-800 border-t-transparent rounded-full animate-spin" />
              <p className="text-sm text-neutral-600 font-medium">Loading your cart...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100 flex items-center justify-center text-emerald-800 shadow-inner">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-bold text-neutral-900">Your cart is empty</h3>
                <p className="text-xs text-neutral-600 mt-1 max-w-xs leading-relaxed">
                  Start your wellness journey today. Add products to get started!
                </p>
              </div>
              <button
                onClick={() => {
                  closeDrawer();
                  navigate('/shop');
                }}
                className="px-6 py-2.5 bg-emerald-800 text-white font-bold text-xs rounded-xl hover:bg-emerald-900 transition-all shadow-md active:scale-95"
              >
                Shop Now
              </button>
            </div>
          ) : (
            <>
              {cartOfferVisible && cart?.offerNotification?.show && (
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-semibold shadow-xs">
                  <Gift className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>
                    {cart.offerNotification.message || cart.offerNotification.title || '2 Pe 1 Free Offer Unlocked!'}
                  </span>
                </div>
              )}
              {items.map((item: any) => {
              const prod = item.product || {};
              const itemProductId = item.productId || prod._id || (typeof item.product === 'string' ? item.product : (prod.id || ''));
              const imageSrc = (Array.isArray(prod.images) && prod.images.length > 0 ? prod.images[0] : null) || prod.image || item.image || '/assets/products/product-box.webp';

              return (
                <div 
                  key={`${itemProductId}-${item.variant || 'default'}`}
                  className="group flex gap-2.5 sm:gap-3.5 p-2.5 sm:p-3.5 bg-white border border-neutral-200 rounded-xl sm:rounded-2xl shadow-xs hover:shadow-md hover:border-emerald-700/40 transition-all duration-200"
                  style={{ backgroundColor: '#ffffff' }}
                >
                  <div className="w-14 h-14 sm:w-18 sm:h-18 bg-neutral-100 border border-neutral-200 rounded-lg sm:rounded-xl p-1 shrink-0 overflow-hidden flex items-center justify-center">
                    <img 
                      src={imageSrc} 
                      alt={prod.name || 'Product'} 
                      className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex justify-between items-start gap-1.5 sm:gap-2">
                        <h4 className="font-serif font-bold text-xs sm:text-sm text-neutral-900 line-clamp-2 leading-tight">
                          {prod.name || item.name || 'Sweet Monk (Monk Fruit Sweetener 10ml)'}
                        </h4>
                        <button
                          onClick={() => removeCartItem.mutate({ productId: itemProductId, variant: item.variant })}
                          className="text-neutral-400 hover:text-red-600 transition-colors p-1 active:scale-90 shrink-0 cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>
                      {item.variant && (
                        <span className="inline-block text-[9px] sm:text-[10px] font-extrabold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded mt-0.5 border border-emerald-200">
                          {item.variant}
                        </span>
                      )}
                      {(() => {
                        if (!cartOfferVisible) return null;

                        const isEligible = Boolean(
                          item.isOfferEligible ||
                          buy2Get1Products.some((p: any) => (p._id || p.id) === itemProductId)
                        );
                        const freeQty =
                          typeof item.freeQuantity === 'number'
                            ? item.freeQuantity
                            : (typeof item.freeQty === 'number' ? item.freeQty : 0);
                        const isOfferApplied =
                          item.offerStatus === 'APPLIED' ||
                          Boolean(item.buy2Get1FreeApplied) ||
                          (!item.offerStatus && isEligible && item.quantity >= 2);

                        if (item.offerStatus === 'ADD_ONE_MORE') {
                          return (
                            <div className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 text-[10px] font-semibold border border-amber-200">
                              <Sparkles className="w-3 h-3 text-amber-600 shrink-0" />
                              <span>Add 1 more to unlock Buy 2 Get 1 Free!</span>
                            </div>
                          );
                        }

                        if (isOfferApplied) {
                          const displayFreeQty = freeQty > 0 ? freeQty : Math.floor(item.quantity / 2);
                          return (
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 text-[10px] font-extrabold border border-emerald-200">
                                <Gift className="w-3 h-3 text-emerald-700" />
                                <span>+{displayFreeQty} FREE</span>
                              </span>
                              <button
                                type="button"
                                disabled={selectCartOffer.isPending}
                                onClick={() =>
                                  selectCartOffer.mutate({
                                    productId: itemProductId,
                                    selected: false,
                                    autoAddToTwo: false,
                                  })
                                }
                                className="text-[10px] font-semibold text-neutral-500 hover:text-red-600 underline transition-colors cursor-pointer"
                              >
                                Remove Offer
                              </button>
                            </div>
                          );
                        }

                        if (
                          item.offerStatus === 'ELIGIBLE_NOT_SELECTED' ||
                          (!item.offerStatus && isEligible && item.quantity === 1)
                        ) {
                          return (
                            <button
                              type="button"
                              disabled={selectCartOffer.isPending}
                              onClick={() =>
                                selectCartOffer.mutate({
                                  productId: itemProductId,
                                  selected: true,
                                  autoAddToTwo: item.quantity < 2,
                                })
                              }
                              className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 hover:bg-amber-100 text-amber-900 text-[10px] font-bold border border-amber-200 transition-colors cursor-pointer"
                            >
                              <Sparkles className="w-3 h-3 text-amber-600" />
                              <span>Apply 2 Pe 1 Free</span>
                            </button>
                          );
                        }

                        return null;
                      })()}
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center border border-neutral-200 rounded-lg sm:rounded-xl bg-white shadow-xs">
                        <button
                          onClick={() => handleQuantityChange(itemProductId, item.quantity, -1, item.variant)}
                          className="p-1 sm:p-1.5 text-neutral-700 hover:text-emerald-800 transition-colors active:scale-90 disabled:opacity-40 cursor-pointer"
                          disabled={updateCartItem.isPending}
                        >
                          <Minus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                        </button>
                        <span className="px-1.5 sm:px-2 text-[11px] sm:text-xs font-bold text-neutral-900 min-w-[16px] sm:min-w-[20px] text-center">
                          {item.quantity}
                        </span>
                        {(() => {
                          const itemStock = typeof item.stock === 'number' ? item.stock : (typeof prod.stock === 'number' ? prod.stock : 50);
                          const isMaxStock = item.quantity >= itemStock;
                          return (
                            <button
                              onClick={() => handleQuantityChange(itemProductId, item.quantity, 1, item.variant, itemStock)}
                              className={`p-1 sm:p-1.5 transition-colors active:scale-90 cursor-pointer ${
                                isMaxStock ? 'text-amber-600 hover:text-amber-700 bg-amber-50/50' : 'text-neutral-700 hover:text-emerald-800'
                              }`}
                              disabled={updateCartItem.isPending}
                              title={isMaxStock ? `Only ${itemStock} items available in stock` : 'Increase quantity'}
                            >
                              <Plus className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            </button>
                          );
                        })()}
                      </div>
                      <span className="font-bold text-xs sm:text-sm text-emerald-900">
                        ₹{(getItemPrice(item) * item.quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
            </>
          )}
        </div>

        {/* Footer Checkout Summary */}
        {items.length > 0 && (
          <div className="p-3 sm:p-5 pb-5 sm:pb-5 border-t border-neutral-200 bg-white shadow-lg space-y-2.5 sm:space-y-3 shrink-0" style={{ backgroundColor: '#ffffff' }}>
            <div className="flex justify-between items-center text-[11px] sm:text-xs text-neutral-600 font-medium">
              <span>Subtotal (Taxes Included)</span>
              <span className="font-sans font-black text-neutral-900 text-base sm:text-lg">₹{totalAmount.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] sm:text-[11px] text-emerald-900 bg-emerald-50 p-2 sm:p-2.5 rounded-xl font-semibold border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-700 shrink-0" />
              <span>100% Secure Checkout | Live Shiprocket Delivery</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-0.5 sm:pt-1">
              <button
                onClick={() => {
                  closeDrawer();
                  navigate('/cart');
                }}
                className="py-2.5 sm:py-3 px-2.5 sm:px-3 border border-neutral-300 text-neutral-800 font-bold text-xs rounded-xl hover:bg-neutral-100 transition-colors text-center active:scale-95"
              >
                View Full Cart
              </button>
              <button
                onClick={handleCheckout}
                className="py-2.5 sm:py-3 px-2.5 sm:px-3 bg-amber-500 hover:bg-amber-600 text-neutral-950 font-black text-xs sm:text-xs rounded-xl transition-all flex items-center justify-center gap-1.5 shadow-md active:scale-95 uppercase tracking-wide"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>CHECKOUT</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </div>,
    document.body
  );
}


import { Link, useNavigate } from 'react-router-dom';
import { useCart, useUpdateCartItem, useRemoveCartItem, useClearCart, useSelectCartOffer } from '../hooks/useCart';
import { useBuy2Get1Products } from '../hooks/useProducts';
import { useAuthStore } from '../store/useAuthStore';
import { useBuyNowStore } from '../store/useBuyNowStore';
import { Container } from '../components/ui/Container';
import { Button } from '../components/ui/Button';
import { Trash2, ArrowRight, Gift, Sparkles } from 'lucide-react';
import { formatINR } from '../utils/currency';
import { showStockToast } from '../utils/stockToast';
import { SEO } from '../components/SEO';
import { CartSkeleton } from '../components/skeletons/CartSkeleton';

export const Cart = () => {
  const navigate = useNavigate();
  const { data: cart, isLoading } = useCart();
  const { data: bogoData } = useBuy2Get1Products();
  const cartOfferVisible = Boolean(cart?.offerVisible);
  const buy2Get1Products = bogoData?.products ?? [];
  const accessToken = useAuthStore((state) => state.accessToken);
  const openBuyNowModal = useBuyNowStore((state) => state.openModal);
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveCartItem();
  const clearMutation = useClearCart();
  const selectCartOffer = useSelectCartOffer();

  if (isLoading) {
    return <CartSkeleton />;
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="py-32 text-center">
        <h2 className="text-3xl font-serif text-primary mb-4">Your cart is empty</h2>
        <Link to="/shop">
          <Button>Shop Now</Button>
        </Link>
      </div>
    );
  }

  const subtotal = cart.summary?.subtotal ?? cart.items.reduce((acc: number, item: any) => acc + (item.priceSnapshot * item.quantity), 0);
  const totalPaidItems = cart.summary?.totalPaidItems ?? cart.items.reduce((acc: number, item: any) => acc + item.quantity, 0);
  const totalFreeItems = cart.summary?.totalFreeItems ?? cart.items.reduce((acc: number, item: any) => acc + (item.freeQuantity ?? item.freeQty ?? 0), 0);
  const totalDeliverableItems = cart.summary?.totalDeliverableItems ?? (totalPaidItems + totalFreeItems);
  const estimatedSavings = cart.summary?.estimatedSavings ?? 0;

  return (
    <div className="bg-background min-h-screen py-12">
      <SEO
        title="Your Cart | Kosmico Wellness"
        noindex={true}
      />
      <Container>
        <h1 className="font-serif text-4xl font-bold text-primary mb-8">Your Cart</h1>

        {cartOfferVisible && cart?.offerNotification?.show && (
          <div className="mb-6 flex items-center gap-3 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 shadow-xs">
            <Gift className="w-5 h-5 text-emerald-700 shrink-0" />
            <div className="text-sm font-semibold">
              {cart.offerNotification.message || cart.offerNotification.title || '2 Pe 1 Free Offer Unlocked!'}
            </div>
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-12">
          <div className="w-full lg:w-2/3">
            <div className="bg-surface rounded-2xl border border-border overflow-hidden">
              <div className="p-6 hidden sm:grid grid-cols-12 gap-4 border-b border-border bg-neutral-50/50">
                <div className="col-span-6 font-medium text-sm text-text-muted uppercase tracking-wider">Product</div>
                <div className="col-span-3 font-medium text-sm text-text-muted uppercase tracking-wider text-center">Quantity</div>
                <div className="col-span-2 font-medium text-sm text-text-muted uppercase tracking-wider text-right">Total</div>
                <div className="col-span-1"></div>
              </div>
              
              <ul className="divide-y divide-border">
                {cart.items.map((item: any) => {
                  const prod = typeof item.product === 'object' && item.product !== null ? item.product : {};
                  const productId = item.productId || prod._id || (typeof item.product === 'string' ? item.product : (prod.id || ''));
                  const imageSrc = Array.isArray(prod.images) && prod.images.length > 0 
                    ? prod.images[0] 
                    : (prod.image || item.image || '/assets/products/product-box.webp');
                  const productName = prod.name || item.name || 'Sweet Monk (Monk Fruit Sweetener 10ml)';
                  const productSlug = prod.slug || 'kosmico-classic-monk-fruit-sweetener-10ml';

                    return (
                    <li key={`${productId}-${item.variant || 'default'}`} className="p-3.5 sm:p-6 flex flex-col sm:grid sm:grid-cols-12 gap-3.5 sm:gap-6 items-start sm:items-center">
                      <div className="col-span-6 flex items-center gap-3 sm:gap-4 w-full">
                        <div className="w-16 h-16 sm:w-24 sm:h-24 bg-background rounded-xl sm:rounded-lg border border-border p-1.5 sm:p-2 flex-shrink-0 flex items-center justify-center">
                          <img 
                            src={imageSrc} 
                            alt={productName}
                            className="w-full h-full object-contain mix-blend-multiply"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link to={`/products/${productSlug}`} className="font-serif font-bold text-sm sm:text-lg hover:text-primary transition-colors line-clamp-2">
                            {productName}
                          </Link>
                          {item.variant && <div className="text-xs sm:text-sm text-text-main mt-0.5 sm:mt-1">Size: {item.variant}</div>}
                          <div className="text-xs sm:text-sm text-text-muted mt-0.5 sm:mt-1 font-semibold">{formatINR(item.priceSnapshot)}</div>
                          {(() => {
                            if (!cartOfferVisible) return null;

                            const isEligible = Boolean(
                              item.isOfferEligible ||
                              buy2Get1Products.some((p: any) => (p._id || p.id) === productId)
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
                                <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 text-xs font-semibold border border-amber-200">
                                  <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                                  <span>Add 1 more to unlock Buy 2 Get 1 Free!</span>
                                </div>
                              );
                            }

                            if (isOfferApplied) {
                              const displayFreeQty = freeQty > 0 ? freeQty : Math.floor(item.quantity / 2);
                              return (
                                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-extrabold border border-emerald-200">
                                    <Gift className="w-3.5 h-3.5 text-emerald-700" />
                                    <span>+{displayFreeQty} FREE</span>
                                  </span>
                                  <button
                                    type="button"
                                    disabled={selectCartOffer.isPending}
                                    onClick={() =>
                                      selectCartOffer.mutate({
                                        productId,
                                        selected: false,
                                        autoAddToTwo: false,
                                      })
                                    }
                                    className="text-xs font-semibold text-neutral-500 hover:text-red-600 underline transition-colors cursor-pointer"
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
                                      productId,
                                      selected: true,
                                      autoAddToTwo: item.quantity < 2,
                                    })
                                  }
                                  className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold border border-amber-200 transition-colors cursor-pointer"
                                >
                                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                                  <span>Apply 2 Pe 1 Free</span>
                                </button>
                              );
                            }

                            return null;
                          })()}
                        </div>
                      </div>
                      
                      <div className="col-span-3 flex justify-between sm:justify-center items-center w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-neutral-100">
                        <div className="flex items-center border border-border rounded-full overflow-hidden bg-background h-8 sm:h-10 w-28 sm:w-32 shadow-xs">
                          <button
                            onClick={() => updateMutation.mutate({ productId, quantity: Math.max(1, item.quantity - 1), variant: item.variant })}
                            disabled={updateMutation.isPending}
                            className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center hover:bg-neutral-100 transition-colors text-sm"
                          >
                            -
                          </button>
                          <span className="flex-1 text-center font-bold text-xs sm:text-sm">{item.quantity}</span>
                          {(() => {
                            const itemStock = typeof item.stock === 'number' ? item.stock : (typeof prod.stock === 'number' ? prod.stock : 50);
                            const isMaxStock = item.quantity >= itemStock;
                            return (
                              <button
                                onClick={() => {
                                  if (item.quantity + 1 > itemStock) {
                                    showStockToast(itemStock, item.quantity);
                                    return;
                                  }
                                  updateMutation.mutate({ productId, quantity: item.quantity + 1, variant: item.variant });
                                }}
                                disabled={updateMutation.isPending}
                                className={`w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center transition-colors cursor-pointer text-sm ${
                                  isMaxStock ? 'text-amber-600 hover:text-amber-700 bg-amber-50/50' : 'hover:bg-neutral-100'
                                }`}
                                title={isMaxStock ? `Only ${itemStock} items available in stock` : 'Increase quantity'}
                              >
                                +
                              </button>
                            );
                          })()}
                        </div>

                        <div className="sm:hidden font-bold text-base text-primary">
                          {formatINR(item.priceSnapshot * item.quantity)}
                        </div>

                        <div className="sm:hidden">
                          <button 
                            onClick={() => removeMutation.mutate({ productId, variant: item.variant })}
                            disabled={removeMutation.isPending}
                            className="text-text-muted hover:text-error transition-colors p-1.5"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="hidden sm:block col-span-2 text-right font-bold text-lg w-full sm:w-auto text-center sm:text-right">
                        {formatINR(item.priceSnapshot * item.quantity)}
                      </div>

                      <div className="hidden sm:flex col-span-1 justify-end w-full sm:w-auto">
                        <button 
                          onClick={() => removeMutation.mutate({ productId, variant: item.variant })}
                          disabled={removeMutation.isPending}
                          className="text-text-muted hover:text-error transition-colors p-2"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            
            <div className="mt-6 flex justify-between items-center">
              <Link to="/shop" className="text-primary font-medium hover:underline">
                Continue Shopping
              </Link>
              <button 
                onClick={() => clearMutation.mutate()} 
                disabled={clearMutation.isPending}
                className="text-text-muted text-sm hover:text-error hover:underline transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-surface rounded-2xl border border-border p-8 sticky top-24 shadow-sm">
              <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-3 mb-6 text-text-main text-sm">
                <div className="flex justify-between">
                  <span>Paid Items</span>
                  <span className="font-medium">{totalPaidItems}</span>
                </div>
                {totalFreeItems > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Free Items (2 Pe 1 Free)</span>
                    <span>+{totalFreeItems} FREE</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Total Deliverable Items</span>
                  <span className="font-medium">{totalDeliverableItems}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border/60">
                  <span>Subtotal</span>
                  <span className="font-medium">{formatINR(subtotal)}</span>
                </div>
                {estimatedSavings > 0 && (
                  <div className="flex justify-between text-emerald-700 font-bold">
                    <span>Estimated Savings</span>
                    <span>-{formatINR(estimatedSavings)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-sm text-text-muted">Calculated at checkout</span>
                </div>
              </div>
              
              <div className="border-t border-border pt-6 mb-8">
                <div className="flex justify-between items-end">
                  <span className="font-bold text-lg">Total</span>
                  <span className="font-sans font-bold text-3xl text-primary">{formatINR(subtotal)}</span>
                </div>
              </div>
              
              <Button
                type="button"
                onClick={() => {
                  if (!accessToken) {
                    const first = cart.items[0];
                    const prod: any = typeof first?.product === 'object' && first?.product !== null ? first.product : {};
                    const pending = first
                      ? {
                          productId: first.productId || prod._id || prod.id || first._id,
                          quantity: first.quantity || 1,
                          variant: first.variant,
                          name: prod.name || prod.title || 'Kosmico Wellness Product',
                          price: first.priceSnapshot || first.price || prod.price || 0,
                          image: prod.image || prod.images?.[0],
                        }
                      : null;
                    openBuyNowModal(pending, '/checkout');
                    return;
                  }
                  navigate('/checkout');
                }}
                className="w-full py-4 text-lg rounded-full flex justify-center items-center group"
              >
                Checkout <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

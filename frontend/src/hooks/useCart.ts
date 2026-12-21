import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useCartDrawerStore } from '../store/useCartDrawerStore';
import { useAuthStore } from '../store/useAuthStore';
import { api } from '../services/api';
import toast from 'react-hot-toast';
import { showStockToast } from '../utils/stockToast';
import { showOfferNotificationPopup } from '../utils/offerNotificationToast';

export interface CartItem {
  _id: string;
  productId: string;
  product: {
    _id: string;
    id?: string;
    name: string;
    title?: string;
    price: number;
    image?: string;
    images?: string[];
    slug?: string;
    stock?: number;
  };
  quantity: number;
  price: number;
  priceSnapshot?: number;
  variant?: string;
  stock?: number;
  buy2Get1FreeApplied?: boolean;
  offerSelected?: boolean;
  freeQty?: number;
  freeQuantity?: number;
  isOfferEligible?: boolean;
  offerStatus?: string;
}

export interface OfferNotification {
  show?: boolean;
  title?: string;
  message?: string;
  badge?: string;
  productId?: string;
  [key: string]: any;
}

export interface CartSummary {
  totalPaidItems: number;
  totalFreeItems: number;
  totalDeliverableItems: number;
  subtotal: number;
  estimatedSavings: number;
}

export interface CartData {
  items: CartItem[];
  subtotal: number;
  total: number;
  offerMessage?: string;
  offerVisible?: boolean;
  offerNotification?: OfferNotification | null;
  summary?: CartSummary;
}

const LOCAL_CART_KEY = 'kosmico_cart_v1';

export const getLocalCart = (): CartData => {
  try {
    const raw = localStorage.getItem(LOCAL_CART_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.items)) {
        return parsed;
      }
    }
  } catch (_) {}
  return { items: [], subtotal: 0, total: 0 };
};

export const saveLocalCart = (cart: CartData) => {
  try {
    localStorage.setItem(LOCAL_CART_KEY, JSON.stringify(cart));
  } catch (_) {}
};

export const calculateTotals = (items: CartItem[]): CartData => {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalPaidItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalFreeItems = items.reduce((sum, item) => sum + (item.freeQuantity ?? item.freeQty ?? 0), 0);
  const estimatedSavings = items.reduce(
    (sum, item) => sum + item.price * (item.freeQuantity ?? item.freeQty ?? 0),
    0
  );
  return {
    items,
    subtotal,
    total: subtotal,
    summary: {
      totalPaidItems,
      totalFreeItems,
      totalDeliverableItems: totalPaidItems + totalFreeItems,
      subtotal,
      estimatedSavings,
    },
  };
};

// Normalize raw server cart payload into standard CartData structure
export const extractCartData = (payload: any): CartData => {
  if (!payload) return { items: [], subtotal: 0, total: 0 };

  const rawCart = payload.cart || payload.data?.cart || payload.data || payload;
  const rawItems = Array.isArray(rawCart)
    ? rawCart
    : (Array.isArray(rawCart.items) ? rawCart.items : []);

  const items: CartItem[] = rawItems
    .map((it: any) => {
      if (!it) return null;
      const p = it.product || {};
      const productId = String(p._id || p.id || (typeof it.product === 'string' ? it.product : '') || it.productId || '').trim();
      if (!productId) return null;

      const name = p.name || p.title || it.name || 'Kosmico Wellness Product';
      const price = typeof it.priceSnapshot === 'number'
        ? it.priceSnapshot
        : (typeof it.price === 'number'
            ? it.price
            : (typeof p.price === 'number' ? p.price : (Number(p.price) || 0)));

      const images = Array.isArray(p.images) && p.images.length > 0
        ? p.images
        : (p.image ? [p.image] : (it.image ? [it.image] : ['/assets/products/product-box.jpg']));

      return {
        _id: String(it._id || `cart-item-${productId}-${it.variant || ''}`),
        productId,
        product: {
          _id: productId,
          id: productId,
          name,
          title: name,
          price: typeof p.price === 'number' ? p.price : price,
          image: images[0] || p.image || '/assets/products/product-box.jpg',
          images,
          slug: p.slug || productId,
          stock: typeof p.stock === 'number' ? p.stock : it.stock,
        },
        quantity: Math.max(1, Number(it.quantity) || 1),
        price,
        priceSnapshot: price,
        variant: it.variant,
        stock: typeof p.stock === 'number' ? p.stock : it.stock,
        buy2Get1FreeApplied: Boolean(it.buy2Get1FreeApplied || it.offerApplied || it.offerStatus === 'APPLIED'),
        offerSelected: Boolean(it.offerSelected ?? it.selected ?? it.buy2Get1FreeApplied),
        freeQty: typeof it.freeQuantity === 'number'
          ? it.freeQuantity
          : (typeof it.freeQty === 'number' ? it.freeQty : (it.buy2Get1FreeApplied || it.offerStatus === 'APPLIED' ? 1 : 0)),
        freeQuantity: typeof it.freeQuantity === 'number'
          ? it.freeQuantity
          : (typeof it.freeQty === 'number' ? it.freeQty : (it.buy2Get1FreeApplied || it.offerStatus === 'APPLIED' ? 1 : 0)),
        isOfferEligible: Boolean(it.isOfferEligible ?? p.isBuy2Get1Free ?? p.buy2Get1Free ?? p.hasBuy2Get1Offer),
        offerStatus: it.offerStatus,
      } as CartItem;
    })
    .filter((item: CartItem | null): item is CartItem => item !== null);

  const offerVisible = Boolean(rawCart?.offerVisible ?? payload?.offerVisible ?? payload?.data?.offerVisible);
  const offerNotification = rawCart?.offerNotification ?? payload?.offerNotification ?? payload?.data?.offerNotification ?? null;
  const rawSummary = rawCart?.summary ?? payload?.summary ?? payload?.data?.summary;
  const computed = calculateTotals(items);
  const summary: CartSummary = rawSummary
    ? {
        totalPaidItems: typeof rawSummary.totalPaidItems === 'number' ? rawSummary.totalPaidItems : (computed.summary?.totalPaidItems ?? 0),
        totalFreeItems: typeof rawSummary.totalFreeItems === 'number' ? rawSummary.totalFreeItems : (computed.summary?.totalFreeItems ?? 0),
        totalDeliverableItems: typeof rawSummary.totalDeliverableItems === 'number' ? rawSummary.totalDeliverableItems : (computed.summary?.totalDeliverableItems ?? 0),
        subtotal: typeof rawSummary.subtotal === 'number' ? rawSummary.subtotal : computed.subtotal,
        estimatedSavings: typeof rawSummary.estimatedSavings === 'number' ? rawSummary.estimatedSavings : (computed.summary?.estimatedSavings ?? 0),
      }
    : computed.summary!;

  return {
    ...computed,
    subtotal: summary.subtotal,
    total: summary.subtotal,
    summary,
    offerVisible,
    offerNotification,
  };
};

// GET /api/cart
export const useCart = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery<CartData>({
    queryKey: ['cart'],
    queryFn: async () => {
      if (!isAuthenticated) {
        return getLocalCart();
      }

      try {
        const res = await api.get('/cart');
        const cartData = extractCartData(res.data);
        saveLocalCart(cartData);
        return cartData;
      } catch (err) {
        console.warn('Backend cart fetch failed, using local cart:', err);
        return getLocalCart();
      }
    },
    initialData: getLocalCart,
    staleTime: 3000,
    refetchOnMount: 'always',
    refetchOnWindowFocus: true,
  });
};

// POST /api/cart/add
export const useAddToCart = () => {
  const queryClient = useQueryClient();
  const openDrawer = useCartDrawerStore((state) => state.openDrawer);
  const { isAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async ({
      productId,
      quantity = 1,
      variant,
      name,
      price,
      image,
      images,
      slug,
      stock,
      skipDrawer: _skipDrawer,
    }: {
      productId: string;
      quantity: number;
      variant?: string;
      name: string;
      price: number;
      image?: string;
      images?: string[];
      slug?: string;
      stock?: number;
      skipDrawer?: boolean;
    }) => {
      // 1. Fetch real stock from database / cache if not provided
      let availableStock = stock;
      if (availableStock === undefined) {
        try {
          const cachedProducts: any = queryClient.getQueryData(['products']);
          const prodList = cachedProducts?.products || (Array.isArray(cachedProducts) ? cachedProducts : []);
          const match = prodList.find((p: any) => (p._id || p.id) === productId || (slug && p.slug === slug));
          if (match && typeof match.stock === 'number') {
            availableStock = match.stock;
          } else {
            const res = await api.get(`/products/${productId}`);
            const pData = res.data?.data?.product ?? res.data?.data ?? res.data;
            if (pData && typeof pData.stock === 'number') {
              availableStock = pData.stock;
            }
          }
        } catch (_) {}
      }

      const currentCart = getLocalCart();
      const existingIdx = currentCart.items.findIndex(
        (it) => it.productId === productId && (it.variant ?? '') === (variant ?? '')
      );

      const existingQty = existingIdx > -1 ? currentCart.items[existingIdx].quantity : 0;
      const requestedTotalQty = existingQty + quantity;

      // Real Database Stock Validation
      if (typeof availableStock === 'number') {
        if (availableStock <= 0) {
          throw new Error('This product is currently out of stock.');
        }
        if (requestedTotalQty > availableStock) {
          if (existingQty > 0) {
            throw new Error(`Only ${availableStock} items in stock. You already have ${existingQty} in your cart.`);
          } else {
            throw new Error(`Only ${availableStock} items available in stock.`);
          }
        }
      }

      // If user is authenticated, sync with backend API (supports both POST /api/cart/add and POST /api/cart)
      if (isAuthenticated) {
        try {
          const res = await api.post('/cart/add', {
            productId,
            quantity,
            variant,
          });
          const serverCart = extractCartData(res.data);
          const notifMsg = res.data?.notification?.message || res.data?.notification || res.data?.offerMessage || res.data?.message;
          if (typeof notifMsg === 'string' && notifMsg.trim()) {
            serverCart.offerMessage = notifMsg;
          }
          saveLocalCart(serverCart);
          return serverCart;
        } catch (apiErr: any) {
          // Fallback to /cart if /cart/add returns 404
          if (apiErr?.response?.status === 404) {
            const res = await api.post('/cart', { productId, quantity, variant });
            const serverCart = extractCartData(res.data);
            saveLocalCart(serverCart);
            return serverCart;
          }
          throw apiErr;
        }
      }

      // Guest LocalStorage fallback
      let updatedItems = [...currentCart.items];
      if (existingIdx > -1) {
        updatedItems[existingIdx] = {
          ...updatedItems[existingIdx],
          quantity: requestedTotalQty,
          stock: availableStock ?? updatedItems[existingIdx].stock,
        };
      } else {
        const newItem: CartItem = {
          _id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
          productId,
          product: {
            _id: productId,
            id: productId,
            name,
            title: name,
            price,
            image: image ?? images?.[0],
            images: images ?? (image ? [image] : []),
            slug,
            stock: availableStock,
          },
          quantity,
          price,
          priceSnapshot: price,
          variant,
          stock: availableStock,
        };
        updatedItems = [newItem, ...updatedItems];
      }

      const updatedCart = calculateTotals(updatedItems);
      saveLocalCart(updatedCart);
      return updatedCart;
    },
    onSuccess: (updatedCart, variables) => {
      queryClient.setQueryData(['cart'], updatedCart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      if (updatedCart?.offerVisible && updatedCart?.offerNotification?.show) {
        const targetProductId = updatedCart.offerNotification.productId || variables.productId;
        showOfferNotificationPopup(updatedCart.offerNotification, async () => {
          try {
            const res = await api.post('/cart/select-offer', {
              productId: targetProductId,
              selected: true,
            });
            const nextCart = extractCartData(res.data);
            saveLocalCart(nextCart);
            queryClient.setQueryData(['cart'], nextCart);
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('2 Pe 1 Free applied!');
          } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to apply offer');
          }
        });
      } else if (!variables?.skipDrawer) {
        toast.success('Added to cart');
      }
      if (!variables?.skipDrawer) {
        openDrawer();
      }
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || err?.message || 'Failed to add to cart';
      if (msg.includes('available in stock') || msg.includes('items in stock') || msg.includes('out of stock')) {
        const match = msg.match(/\d+/);
        const stockNum = match ? parseInt(match[0], 10) : 0;
        showStockToast(stockNum);
      } else {
        toast.error(msg);
      }
    },
  });
};

// PUT /api/cart/:productId
export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async ({
      productId,
      quantity,
      variant,
    }: {
      productId: string;
      quantity: number;
      variant?: string;
    }) => {
      if (isAuthenticated) {
        // Calculate difference from current cart state
        const currentCart = queryClient.getQueryData<CartData>(['cart']) || getLocalCart();
        const existingItem = currentCart.items.find(
          (it) => String(it.productId) === String(productId) && (it.variant ?? '') === (variant ?? '')
        );
        const currentQty = existingItem ? existingItem.quantity : 0;

        if (quantity <= 0) {
          const res = await api.delete(`/cart/remove/${productId}`, { data: { variant } });
          const serverCart = extractCartData(res.data);
          saveLocalCart(serverCart);
          return serverCart;
        }

        const diff = quantity - currentQty;
        if (diff !== 0) {
          try {
            // Live production API synchronizes cart quantity via POST /cart/add delta
            const res = await api.post('/cart/add', {
              productId,
              quantity: diff,
              variant,
            });
            const serverCart = extractCartData(res.data);
            saveLocalCart(serverCart);
            return serverCart;
          } catch (apiErr: any) {
            // Fallback to PUT in case backend has PUT router configured
            if (apiErr?.response?.status === 404) {
              const res = await api.put(`/cart/${productId}`, { quantity, variant });
              const serverCart = extractCartData(res.data);
              saveLocalCart(serverCart);
              return serverCart;
            }
            throw apiErr;
          }
        } else {
          return currentCart;
        }
      }

      // Guest fallback
      const currentCart = getLocalCart();
      const updatedItems = currentCart.items
        .map((it) => {
          if (it.productId === productId && (it.variant ?? '') === (variant ?? '')) {
            return { ...it, quantity: Math.max(1, quantity) };
          }
          return it;
        })
        .filter((it) => it.quantity > 0);

      const updatedCart = calculateTotals(updatedItems);
      saveLocalCart(updatedCart);
      return updatedCart;
    },
    onSuccess: (updatedCart, variables) => {
      queryClient.setQueryData(['cart'], updatedCart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      if (updatedCart?.offerVisible && updatedCart?.offerNotification?.show) {
        const targetProductId = updatedCart.offerNotification.productId || variables.productId;
        showOfferNotificationPopup(updatedCart.offerNotification, async () => {
          try {
            const res = await api.post('/cart/select-offer', {
              productId: targetProductId,
              selected: true,
            });
            const nextCart = extractCartData(res.data);
            saveLocalCart(nextCart);
            queryClient.setQueryData(['cart'], nextCart);
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('2 Pe 1 Free applied!');
          } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to apply offer');
          }
        });
      }
    },
    onError: (err: any) => {
      const msg = err?.response?.data?.message || err?.message || 'Could not update quantity';
      if (msg.includes('available in stock') || msg.includes('items in stock') || msg.includes('out of stock')) {
        const match = msg.match(/\d+/);
        const stockNum = match ? parseInt(match[0], 10) : 0;
        showStockToast(stockNum);
      } else {
        toast.error(msg);
      }
    },
  });
};

// DELETE /api/cart/remove/:productId
export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async ({ productId, variant }: { productId: string; variant?: string }) => {
      if (isAuthenticated) {
        try {
          const res = await api.delete(`/cart/remove/${productId}`, { data: { variant } });
          const serverCart = extractCartData(res.data);
          saveLocalCart(serverCart);
          return serverCart;
        } catch (apiErr: any) {
          if (apiErr?.response?.status === 404) {
            const res = await api.delete(`/cart/${productId}`, { data: { variant } });
            const serverCart = extractCartData(res.data);
            saveLocalCart(serverCart);
            return serverCart;
          }
          throw apiErr;
        }
      }

      // Guest fallback
      const currentCart = getLocalCart();
      const updatedItems = currentCart.items.filter(
        (it) => !(it.productId === productId && (it.variant ?? '') === (variant ?? ''))
      );

      const updatedCart = calculateTotals(updatedItems);
      saveLocalCart(updatedCart);
      return updatedCart;
    },
    onSuccess: (updatedCart, variables) => {
      queryClient.setQueryData(['cart'], updatedCart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      if (updatedCart?.offerVisible && updatedCart?.offerNotification?.show) {
        const targetProductId = updatedCart.offerNotification.productId || variables.productId;
        showOfferNotificationPopup(updatedCart.offerNotification, async () => {
          try {
            const res = await api.post('/cart/select-offer', {
              productId: targetProductId,
              selected: true,
            });
            const nextCart = extractCartData(res.data);
            saveLocalCart(nextCart);
            queryClient.setQueryData(['cart'], nextCart);
            queryClient.invalidateQueries({ queryKey: ['cart'] });
            toast.success('2 Pe 1 Free applied!');
          } catch (err: any) {
            toast.error(err?.response?.data?.message || 'Failed to apply offer');
          }
        });
      }
    },
  });
};

// DELETE /api/cart/clear
export const useClearCart = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async () => {
      if (isAuthenticated) {
        try {
          await api.delete('/cart/clear');
        } catch (_) {
          try {
            await api.delete('/cart');
          } catch (_) {}
        }
      }

      const emptyCart: CartData = { items: [], subtotal: 0, total: 0 };
      saveLocalCart(emptyCart);
      return emptyCart;
    },
    onSuccess: (emptyCart) => {
      queryClient.setQueryData(['cart'], emptyCart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
    },
  });
};

// POST /api/cart/select-offer
export const useSelectCartOffer = () => {
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuthStore();

  return useMutation({
    mutationFn: async ({
      productId,
      selected = true,
      autoAddToTwo = false,
      productMeta,
    }: {
      productId: string;
      selected?: boolean;
      autoAddToTwo?: boolean;
      productMeta?: {
        name?: string;
        price?: number;
        image?: string;
        images?: string[];
        slug?: string;
        stock?: number;
      };
    }) => {
      if (isAuthenticated) {
        const res = await api.post('/cart/select-offer', {
          productId,
          selected,
          ...(autoAddToTwo ? { autoAddToTwo: true } : {}),
        });
        const serverCart = extractCartData(res.data);
        const msg = res.data?.notification?.message || res.data?.message;
        if (typeof msg === 'string' && msg.trim()) {
          serverCart.offerMessage = msg;
        }
        saveLocalCart(serverCart);
        return serverCart;
      }

      // Guest LocalStorage fallback
      const currentCart = getLocalCart();
      const exists = currentCart.items.some((item) => item.productId === productId);
      let updatedItems = currentCart.items.map((item) => {
        if (item.productId !== productId) return item;
        const nextQty = selected && autoAddToTwo ? Math.max(2, item.quantity) : item.quantity;
        const isApplied = selected && nextQty >= 2;
        return {
          ...item,
          quantity: nextQty,
          offerSelected: selected,
          buy2Get1FreeApplied: isApplied,
          freeQty: isApplied ? 1 : 0,
          freeQuantity: isApplied ? 1 : 0,
          offerStatus: isApplied ? 'APPLIED' : (nextQty >= 2 ? 'ELIGIBLE_NOT_SELECTED' : 'ADD_ONE_MORE'),
        };
      });

      if (!exists && selected && autoAddToTwo && productMeta) {
        const price = productMeta.price ?? 0;
        updatedItems = [
          {
            _id: `cart-item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
            productId,
            product: {
              _id: productId,
              id: productId,
              name: productMeta.name || 'Kosmico Wellness Product',
              title: productMeta.name || 'Kosmico Wellness Product',
              price,
              image: productMeta.image ?? productMeta.images?.[0],
              images: productMeta.images ?? (productMeta.image ? [productMeta.image] : []),
              slug: productMeta.slug || productId,
              stock: productMeta.stock,
            },
            quantity: 2,
            price,
            priceSnapshot: price,
            stock: productMeta.stock,
            offerSelected: true,
            buy2Get1FreeApplied: true,
            freeQty: 1,
            freeQuantity: 1,
            isOfferEligible: true,
            offerStatus: 'APPLIED',
          },
          ...updatedItems,
        ];
      }

      const updatedCart = calculateTotals(updatedItems);
      updatedCart.offerMessage = selected
        ? 'Buy 2 Get 1 Free offer applied!'
        : 'Offer removed from item.';
      saveLocalCart(updatedCart);
      return updatedCart;
    },
    onSuccess: (updatedCart) => {
      queryClient.setQueryData(['cart'], updatedCart);
      queryClient.invalidateQueries({ queryKey: ['cart'] });
      if (updatedCart?.offerMessage) {
        toast.success(updatedCart.offerMessage);
      }
    },
    onError: (err: any) => {
      toast.error(err?.response?.data?.message || err?.message || 'Failed to update offer');
    },
  });
};

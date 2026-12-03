import { create } from 'zustand';

export interface BuyNowItem {
  productId: string;
  quantity: number;
  variant?: string;
  name: string;
  price: number;
  image?: string;
  images?: string[];
  slug?: string;
  stock?: number;
}

interface BuyNowStore {
  isOpen: boolean;
  pendingItem: BuyNowItem | null;
  redirectTo: string;
  openModal: (item?: BuyNowItem | null, redirectTo?: string) => void;
  closeModal: () => void;
  clearPendingItem: () => void;
}

export const useBuyNowStore = create<BuyNowStore>((set) => ({
  isOpen: false,
  pendingItem: null,
  redirectTo: '/checkout',
  openModal: (item = null, redirectTo = '/checkout') =>
    set({
      isOpen: true,
      pendingItem: item,
      redirectTo,
    }),
  closeModal: () => set({ isOpen: false }),
  clearPendingItem: () => set({ pendingItem: null }),
}));

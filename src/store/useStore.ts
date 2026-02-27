import { createContext, useContext } from "react";

export interface CartItem {
  productId: string;
  quantity: number;
  size: string;
  color: string;
}

export interface StoreState {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string) => void;
  updateCartQty: (productId: string, qty: number) => void;
  toggleWishlist: (productId: string) => void;
  addRecentlyViewed: (productId: string) => void;
  clearCart: () => void;
}

export const StoreContext = createContext<StoreState | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be within StoreProvider");
  return ctx;
};

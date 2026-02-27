import React, { useState, useCallback } from "react";
import { StoreContext, CartItem } from "./useStore";

const load = <T,>(key: string, fallback: T): T => {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch { return fallback; }
};

const save = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value));

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => load("spirithowk_cart", []));
  const [wishlist, setWishlist] = useState<string[]>(() => load("spirithowk_wishlist", []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => load("spirithowk_recent", []));

  const addToCart = useCallback((item: CartItem) => {
    setCart(prev => {
      const exists = prev.find(c => c.productId === item.productId && c.size === item.size && c.color === item.color);
      const next = exists
        ? prev.map(c => c === exists ? { ...c, quantity: c.quantity + item.quantity } : c)
        : [...prev, item];
      save("spirithowk_cart", next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => { const next = prev.filter(c => c.productId !== productId); save("spirithowk_cart", next); return next; });
  }, []);

  const updateCartQty = useCallback((productId: string, qty: number) => {
    setCart(prev => { const next = prev.map(c => c.productId === productId ? { ...c, quantity: Math.max(1, qty) } : c); save("spirithowk_cart", next); return next; });
  }, []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist(prev => {
      const next = prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId];
      save("spirithowk_wishlist", next);
      return next;
    });
  }, []);

  const addRecentlyViewed = useCallback((productId: string) => {
    setRecentlyViewed(prev => {
      const next = [productId, ...prev.filter(id => id !== productId)].slice(0, 10);
      save("spirithowk_recent", next);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => { setCart([]); save("spirithowk_cart", []); }, []);

  return (
    <StoreContext.Provider value={{ cart, wishlist, recentlyViewed, addToCart, removeFromCart, updateCartQty, toggleWishlist, addRecentlyViewed, clearCart }}>
      {children}
    </StoreContext.Provider>
  );
};

import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Menu, Heart, ShoppingBag, X, Truck, CreditCard, RotateCcw } from "lucide-react";
import { useStore } from "@/store/useStore";
import { categories } from "@/data/products";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const { cart, wishlist } = useStore();
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-card shadow-sm">
      {/* Main header */}
      <div className="flex items-center justify-between px-4 py-3">
        {/* Left: Menu + Search */}
        <div className="flex items-center gap-3">
          <Sheet>
            <SheetTrigger asChild>
              <button aria-label="Menu"><Menu className="w-5 h-5 text-foreground" /></button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 bg-card p-0">
              <SheetHeader className="p-4 border-b border-border">
                <SheetTitle className="font-street text-xl text-primary">Spirithowk</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col">
                <Link to="/" className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-b border-border">Home</Link>
                {categories.map((cat) => (
                  <Link key={cat.id} to={`/category/${cat.id}`} className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-b border-border">
                    {cat.icon} {cat.name}
                  </Link>
                ))}
                <Link to="/wishlist" className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-b border-border">❤️ Wishlist</Link>
                <Link to="/cart" className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted border-b border-border">🛒 Cart</Link>
                <Link to="/account" className="px-4 py-3 text-sm font-medium text-foreground hover:bg-muted">👤 Account</Link>
              </nav>
            </SheetContent>
          </Sheet>
          <Link to="/search" aria-label="Search"><Search className="w-5 h-5 text-foreground" /></Link>
        </div>

        {/* Center: Logo */}
        <Link to="/" className="font-street text-xl tracking-wide text-primary">
          Spirithowk
        </Link>

        {/* Right: Wishlist + Cart */}
        <div className="flex items-center gap-3">
          <Link to="/wishlist" className="relative" aria-label="Wishlist">
            <Heart className="w-5 h-5 text-foreground" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>
          <Link to="/cart" className="relative" aria-label="Cart">
            <ShoppingBag className="w-5 h-5 text-foreground" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* USP bar */}
      <div className="flex items-center justify-center gap-4 py-1.5 bg-primary text-primary-foreground text-[10px] tracking-wide">
        <span className="flex items-center gap-1"><Truck className="w-3 h-3" /> Free Shipping</span>
        <span className="flex items-center gap-1"><CreditCard className="w-3 h-3" /> COD Available</span>
        <span className="flex items-center gap-1"><RotateCcw className="w-3 h-3" /> Easy Returns</span>
      </div>
    </header>
  );
};

export default Header;

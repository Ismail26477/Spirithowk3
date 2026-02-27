import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";
import { Product } from "@/data/products";
import { useStore } from "@/store/useStore";

interface ProductCardProps {
  product: Product;
  className?: string;
}

const ProductCard = ({ product, className = "" }: ProductCardProps) => {
  const { wishlist, toggleWishlist } = useStore();
  const [loaded, setLoaded] = useState(false);
  const isWished = wishlist.includes(product.id);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  return (
    <div className={`relative group ${className}`}>
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative overflow-hidden rounded-lg bg-muted aspect-[3/4]">
          {!loaded && <div className="absolute inset-0 animate-pulse bg-secondary" />}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onLoad={() => setLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${loaded ? "opacity-100" : "opacity-0"}`}
          />
          {discount > 0 && (
            <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-[10px] px-1.5 py-0.5 rounded">
              -{discount}%
            </span>
          )}
          {product.isNew && (
            <span className="absolute top-2 right-8 bg-accent text-accent-foreground text-[10px] px-1.5 py-0.5 rounded">
              NEW
            </span>
          )}
        </div>
        <div className="mt-2">
          <p className="text-xs text-muted-foreground">{product.category}</p>
          <p className="text-sm font-medium text-foreground leading-tight truncate">{product.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="text-sm font-semibold text-primary">₹{product.price.toLocaleString()}</span>
            <span className="text-xs text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 mt-0.5">
            <span className="text-yellow-500 text-xs">★</span>
            <span className="text-xs text-muted-foreground">{product.rating} ({product.reviewCount})</span>
          </div>
        </div>
      </Link>
      <button
        onClick={(e) => { e.preventDefault(); toggleWishlist(product.id); }}
        className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full bg-card/80 backdrop-blur flex items-center justify-center"
        aria-label="Toggle wishlist"
      >
        <Heart className={`w-4 h-4 ${isWished ? "fill-primary text-primary" : "text-foreground"}`} />
      </button>
    </div>
  );
};

export default ProductCard;

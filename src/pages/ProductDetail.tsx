import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById, getProductsByCategory, Product } from "@/data/products";
import { useStore } from "@/store/useStore";
import MobileLayout from "@/components/layout/MobileLayout";
import ProductCard from "@/components/ProductCard";
import { Heart, MessageCircle, Star, Minus, Plus } from "lucide-react";
import { toast } from "sonner";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");
  const { addToCart, toggleWishlist, wishlist, addRecentlyViewed } = useStore();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [qty, setQty] = useState(1);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    if (product) {
      addRecentlyViewed(product.id);
      if (product.sizes.length) setSelectedSize(product.sizes[0]);
      if (product.colors.length) setSelectedColor(product.colors[0]);
    }
  }, [product?.id]);

  if (!product) return <MobileLayout><div className="p-4 text-center text-muted-foreground">Product not found</div></MobileLayout>;

  const isWished = wishlist.includes(product.id);
  const related = getProductsByCategory(product.categoryId).filter((p) => p.id !== product.id).slice(0, 4);
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);

  const handleAddToCart = () => {
    if (!selectedSize) { toast.error("Please select a size"); return; }
    addToCart({ productId: product.id, quantity: qty, size: selectedSize, color: selectedColor });
    toast.success("Added to cart!");
  };

  return (
    <MobileLayout>
      {/* Product Image */}
      <div className="relative aspect-[3/4]">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        {discount > 0 && <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-2 py-1 rounded">-{discount}%</span>}
        <button onClick={() => toggleWishlist(product.id)} className="absolute top-3 right-3 w-9 h-9 bg-card/80 backdrop-blur rounded-full flex items-center justify-center">
          <Heart className={`w-5 h-5 ${isWished ? "fill-primary text-primary" : "text-foreground"}`} />
        </button>
      </div>

      <div className="px-4 py-4">
        <p className="text-xs text-muted-foreground">{product.category}</p>
        <h1 className="font-street text-xl text-foreground mt-1">{product.name}</h1>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-xl font-bold text-primary">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-muted-foreground line-through">₹{product.originalPrice.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
          <span className="text-sm font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount} reviews)</span>
        </div>

        <p className="text-sm text-muted-foreground mt-3">{product.description}</p>

        {/* Size selector */}
        <div className="mt-4">
          <p className="text-sm font-medium text-foreground mb-2">Size</p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((s) => (
              <button key={s} onClick={() => setSelectedSize(s)}
                className={`px-3 py-1.5 rounded border text-xs ${selectedSize === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Color selector */}
        <div className="mt-4">
          <p className="text-sm font-medium text-foreground mb-2">Color</p>
          <div className="flex gap-2 flex-wrap">
            {product.colors.map((c) => (
              <button key={c} onClick={() => setSelectedColor(c)}
                className={`px-3 py-1.5 rounded border text-xs ${selectedColor === c ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        {/* Quantity */}
        <div className="mt-4">
          <p className="text-sm font-medium text-foreground mb-2">Quantity</p>
          <div className="flex items-center gap-3">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-8 h-8 rounded border border-border flex items-center justify-center"><Minus className="w-4 h-4" /></button>
            <span className="text-sm font-medium w-6 text-center">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="w-8 h-8 rounded border border-border flex items-center justify-center"><Plus className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-5">
          <button onClick={handleAddToCart} className="flex-1 bg-primary text-primary-foreground py-3 rounded-lg text-sm font-medium">
            Add to Cart
          </button>
          <a href={`https://wa.me/919999999999?text=Hi! I'm interested in ${product.name} (₹${product.price})`} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-1.5 bg-green-500 text-white px-4 py-3 rounded-lg text-sm font-medium">
            <MessageCircle className="w-4 h-4" /> Enquire
          </a>
        </div>

        {/* Reviews Section */}
        <div className="mt-8">
          <h2 className="font-street text-lg text-foreground mb-3">Customer Reviews</h2>
          <div className="flex items-center gap-3 mb-4 p-3 bg-muted rounded-lg">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{product.rating}</p>
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-3 h-3 ${s <= Math.round(product.rating) ? "fill-yellow-500 text-yellow-500" : "text-border"}`} />
                ))}
              </div>
              <p className="text-[10px] text-muted-foreground mt-0.5">{product.reviewCount} reviews</p>
            </div>
            <div className="flex-1 space-y-1">
              {[5, 4, 3, 2, 1].map((star) => {
                const pct = star === 5 ? 60 : star === 4 ? 25 : star === 3 ? 10 : star === 2 ? 3 : 2;
                return (
                  <div key={star} className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground w-3">{star}</span>
                    <div className="flex-1 h-1.5 bg-border rounded-full overflow-hidden">
                      <div className="h-full bg-yellow-500 rounded-full" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Sample reviews */}
          {["Great quality! Fits perfectly.", "Amazing product for the price. Highly recommend!", "Comfortable and stylish. Will buy again."].map((text, i) => (
            <div key={i} className="border-b border-border pb-3 mb-3">
              <div className="flex items-center gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className={`w-3 h-3 ${s <= (5 - i * 0.5) ? "fill-yellow-500 text-yellow-500" : "text-border"}`} />
                ))}
              </div>
              <p className="text-xs text-foreground">{text}</p>
              <p className="text-[10px] text-muted-foreground mt-1">Verified Buyer • {i + 1} day{i > 0 ? "s" : ""} ago</p>
            </div>
          ))}

          {/* Review form */}
          <div className="mt-4 p-3 bg-muted rounded-lg">
            <p className="text-sm font-medium text-foreground mb-2">Write a Review</p>
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => setReviewRating(s)}>
                  <Star className={`w-5 h-5 ${s <= reviewRating ? "fill-yellow-500 text-yellow-500" : "text-border"}`} />
                </button>
              ))}
            </div>
            <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Share your experience..."
              className="w-full p-2 rounded border border-border bg-card text-foreground text-xs resize-none h-16" />
            <button onClick={() => { setReviewText(""); toast.success("Review submitted!"); }}
              className="mt-2 bg-primary text-primary-foreground px-4 py-1.5 rounded text-xs font-medium">Submit</button>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-8">
            <h2 className="font-street text-lg text-foreground mb-3">You Might Also Like</h2>
            <div className="grid grid-cols-2 gap-3">
              {related.map((p, i) => (
                <div key={p.id} className={i % 2 === 0 ? "" : "mt-6"}>
                  <ProductCard product={p} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default ProductDetail;

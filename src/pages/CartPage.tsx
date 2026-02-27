import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import MobileLayout from "@/components/layout/MobileLayout";
import { Minus, Plus, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";

const CartPage = () => {
  const { cart, removeFromCart, updateCartQty } = useStore();

  const items = cart.map((c) => ({ ...c, product: getProductById(c.productId) })).filter((c) => c.product);
  const total = items.reduce((sum, c) => sum + (c.product!.price * c.quantity), 0);

  return (
    <MobileLayout>
      <div className="px-4 py-4">
        <h1 className="font-street text-xl text-foreground mb-4">🛒 Cart</h1>
        {items.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-2">🛒</p>
            <p className="text-muted-foreground text-sm">Your cart is empty</p>
            <Link to="/" className="inline-block mt-3 bg-primary text-primary-foreground px-5 py-2 rounded text-sm">Shop Now</Link>
          </div>
        ) : (
          <>
            {items.map(({ productId, quantity, size, color, product }) => (
              <div key={productId} className="flex gap-3 py-3 border-b border-border">
                <Link to={`/product/${productId}`}>
                  <img src={product!.image} alt={product!.name} className="w-20 h-24 object-cover rounded" />
                </Link>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground leading-tight">{product!.name}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5">Size: {size} • Color: {color}</p>
                  <p className="text-sm font-semibold text-primary mt-1">₹{product!.price.toLocaleString()}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateCartQty(productId, quantity - 1)} className="w-6 h-6 rounded border border-border flex items-center justify-center"><Minus className="w-3 h-3" /></button>
                      <span className="text-xs font-medium w-4 text-center">{quantity}</span>
                      <button onClick={() => updateCartQty(productId, quantity + 1)} className="w-6 h-6 rounded border border-border flex items-center justify-center"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => removeFromCart(productId)} className="text-destructive"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            ))}
            <div className="mt-4 p-4 bg-muted rounded-lg">
              <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span className="font-medium">₹{total.toLocaleString()}</span></div>
              <div className="flex justify-between text-sm mt-1"><span className="text-muted-foreground">Shipping</span><span className="text-green-600 text-xs font-medium">FREE</span></div>
              <div className="flex justify-between text-base font-bold mt-2 pt-2 border-t border-border"><span>Total</span><span className="text-primary">₹{total.toLocaleString()}</span></div>
            </div>
            <a href={`https://wa.me/919999999999?text=Hi! I'd like to order: ${items.map(i => `${i.product!.name} (${i.size}, ${i.color}) x${i.quantity}`).join(", ")}. Total: ₹${total}`}
              target="_blank" rel="noopener noreferrer"
              className="block mt-4 w-full bg-primary text-primary-foreground py-3 rounded-lg text-center text-sm font-medium">
              Enquire on WhatsApp
            </a>
          </>
        )}
      </div>
    </MobileLayout>
  );
};

export default CartPage;

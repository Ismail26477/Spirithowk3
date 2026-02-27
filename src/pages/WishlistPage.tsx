import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import MobileLayout from "@/components/layout/MobileLayout";
import ProductCard from "@/components/ProductCard";

const WishlistPage = () => {
  const { wishlist } = useStore();
  const products = wishlist.map(getProductById).filter(Boolean);

  return (
    <MobileLayout>
      <div className="px-4 py-4">
        <h1 className="font-street text-xl text-foreground mb-4">❤️ Wishlist</h1>
        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-4xl mb-2">💔</p>
            <p className="text-muted-foreground text-sm">Your wishlist is empty</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((p, i) => (
              <div key={p!.id} className={i % 2 === 0 ? "" : "mt-6"}>
                <ProductCard product={p!} />
              </div>
            ))}
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default WishlistPage;

import { useStore } from "@/store/useStore";
import { getProductById } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const RecentlyViewed = () => {
  const { recentlyViewed } = useStore();
  const products = recentlyViewed.map(getProductById).filter(Boolean);

  if (products.length === 0) return null;

  return (
    <section className="px-4 py-5">
      <h2 className="font-street text-lg text-foreground mb-3">Recently Viewed</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {products.map((p) => (
          <div key={p!.id} className="min-w-[140px] max-w-[140px]">
            <ProductCard product={p!} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;

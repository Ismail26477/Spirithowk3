import { getTrendingProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const TrendingProducts = () => {
  const products = getTrendingProducts();

  return (
    <section className="px-4 py-5">
      <h2 className="font-street text-lg text-foreground mb-3">Trending Now 🔥</h2>
      <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
        {products.map((p) => (
          <div key={p.id} className="min-w-[140px] max-w-[140px]">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrendingProducts;

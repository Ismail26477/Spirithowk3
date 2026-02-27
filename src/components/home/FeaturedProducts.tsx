import { getFeaturedProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const FeaturedProducts = () => {
  const products = getFeaturedProducts();

  return (
    <section className="px-4 py-5">
      <h2 className="font-street text-lg text-foreground mb-3">Featured Collection</h2>
      <div className="grid grid-cols-2 gap-3">
        {products.map((p, i) => (
          <div key={p.id} className={i % 2 === 0 ? "" : "mt-6"}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProducts;

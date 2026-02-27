import { useState } from "react";
import { useParams } from "react-router-dom";
import { getProductsByCategory, categories } from "@/data/products";
import MobileLayout from "@/components/layout/MobileLayout";
import ProductCard from "@/components/ProductCard";

const CategoryPage = () => {
  const { id } = useParams<{ id: string }>();
  const category = categories.find((c) => c.id === id);
  const allProducts = getProductsByCategory(id || "");
  const [sort, setSort] = useState("default");
  const [sizeFilter, setSizeFilter] = useState<string | null>(null);

  let products = [...allProducts];
  if (sizeFilter) products = products.filter((p) => p.sizes.includes(sizeFilter));
  if (sort === "low") products.sort((a, b) => a.price - b.price);
  if (sort === "high") products.sort((a, b) => b.price - a.price);
  if (sort === "rating") products.sort((a, b) => b.rating - a.rating);
  if (sort === "newest") products = products.filter((p) => p.isNew).concat(products.filter((p) => !p.isNew));

  const allSizes = [...new Set(allProducts.flatMap((p) => p.sizes))];

  return (
    <MobileLayout>
      <div className="px-4 py-4">
        <h1 className="font-street text-xl text-foreground mb-1">{category?.icon} {category?.name || "Products"}</h1>
        <p className="text-xs text-muted-foreground mb-3">{products.length} products</p>

        {/* Sort */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mb-3">
          {[
            { key: "default", label: "All" },
            { key: "low", label: "Price: Low" },
            { key: "high", label: "Price: High" },
            { key: "rating", label: "Top Rated" },
            { key: "newest", label: "Newest" },
          ].map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setSort(key)}
              className={`px-3 py-1.5 rounded-full text-xs whitespace-nowrap border ${sort === key ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border"}`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Size filter */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar mb-4">
          <button
            onClick={() => setSizeFilter(null)}
            className={`px-2.5 py-1 rounded text-[11px] border ${!sizeFilter ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border"}`}
          >
            All Sizes
          </button>
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => setSizeFilter(s === sizeFilter ? null : s)}
              className={`px-2.5 py-1 rounded text-[11px] border ${sizeFilter === s ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border"}`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Products staggered grid */}
        <div className="grid grid-cols-2 gap-3">
          {products.map((p, i) => (
            <div key={p.id} className={i % 2 === 0 ? "" : "mt-6"}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </MobileLayout>
  );
};

export default CategoryPage;

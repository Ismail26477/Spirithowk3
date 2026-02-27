import { useState } from "react";
import { Search as SearchIcon } from "lucide-react";
import { searchProducts, categories } from "@/data/products";
import MobileLayout from "@/components/layout/MobileLayout";
import ProductCard from "@/components/ProductCard";

const SearchPage = () => {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>();

  const results = searchProducts(query, selectedCategory);

  return (
    <MobileLayout>
      <div className="px-4 py-4">
        {/* Search bar */}
        <div className="relative mb-4">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground"
            autoFocus
          />
        </div>

        <div className="flex gap-3">
          {/* Category sidebar */}
          <div className="w-20 shrink-0 space-y-1">
            <button
              onClick={() => setSelectedCategory(undefined)}
              className={`w-full text-left px-2 py-2 rounded text-[11px] ${!selectedCategory ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id === selectedCategory ? undefined : cat.id)}
                className={`w-full text-left px-2 py-2 rounded text-[11px] ${selectedCategory === cat.id ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`}
              >
                {cat.icon} {cat.name}
              </button>
            ))}
          </div>

          {/* Results */}
          <div className="flex-1">
            <p className="text-xs text-muted-foreground mb-2">{results.length} results</p>
            <div className="grid grid-cols-2 gap-2">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {results.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-sm">No products found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </MobileLayout>
  );
};

export default SearchPage;

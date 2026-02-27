import { useState, useEffect } from "react";
import { getFlashSaleProducts } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const FlashSale = () => {
  const products = getFlashSaleProducts();
  const [time, setTime] = useState({ h: 5, m: 42, s: 18 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const pad = (n: number) => n.toString().padStart(2, "0");

  return (
    <section className="px-4 py-5">
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-street text-lg text-foreground">Flash Sale 🔥</h2>
        <div className="flex items-center gap-1">
          {[pad(time.h), pad(time.m), pad(time.s)].map((v, i) => (
            <span key={i} className="bg-primary text-primary-foreground text-xs font-bold px-1.5 py-0.5 rounded">
              {v}
            </span>
          ))}
        </div>
      </div>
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

export default FlashSale;

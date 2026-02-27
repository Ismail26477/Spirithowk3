import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getFeaturedProducts } from "@/data/products";

const HeroSlider = () => {
  const slides = getFeaturedProducts().slice(0, 5);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div className="relative overflow-hidden">
      <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides.map((p) => (
          <Link key={p.id} to={`/product/${p.id}`} className="min-w-full">
            <div className="relative aspect-[4/5]">
              <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 left-4 right-4 text-white">
                <p className="text-xs uppercase tracking-wider opacity-80">{p.category}</p>
                <h2 className="font-street text-2xl leading-tight">{p.name}</h2>
                <p className="mt-1 text-lg font-semibold">₹{p.price.toLocaleString()}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-colors ${i === current ? "bg-white" : "bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;

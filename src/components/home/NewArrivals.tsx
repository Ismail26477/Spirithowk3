const NewArrivals = () => {
  return (
    <div className="bg-primary py-2 overflow-hidden">
      <div className="animate-marquee flex whitespace-nowrap">
        {Array(4).fill(null).map((_, i) => (
          <span key={i} className="mx-8 text-primary-foreground text-sm font-medium tracking-widest uppercase">
            ✦ New Arrivals ✦ Fresh Drops ✦ Just In ✦ Shop Now
          </span>
        ))}
      </div>
    </div>
  );
};

export default NewArrivals;

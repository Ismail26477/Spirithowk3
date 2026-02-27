import { Link } from "react-router-dom";
import { categories } from "@/data/products";

const CategoryCircles = () => {
  return (
    <section className="px-4 py-5">
      <h2 className="font-street text-lg text-foreground mb-3">Shop by Category</h2>
      <div className="flex justify-between gap-2">
        {categories.map((cat) => (
          <Link key={cat.id} to={`/category/${cat.id}`} className="flex flex-col items-center gap-1.5 flex-1">
            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary">
              <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
            </div>
            <span className="text-[11px] text-foreground font-medium">{cat.name}</span>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryCircles;

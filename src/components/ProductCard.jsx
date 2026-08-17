import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="card-hover group overflow-hidden rounded-3xl border border-orange-100 bg-white p-3 orange-shadow"
    >
      <div className="relative overflow-hidden rounded-2xl bg-orange-50">
        <img
          src={product.image}
          alt={product.name}
          className="img-pop h-56 w-full object-contain p-4"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-orange-700 shadow-sm">
          {product.badge}
        </span>
      </div>

      <div className="px-2 pb-2 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-500">{product.category}</p>
            <h3 className="mt-1 text-lg font-black text-stone-900">{product.name}</h3>
          </div>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
            ★ {product.rating}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-black text-orange-600">PKR {product.price.toLocaleString()}</p>
          <span className="grid h-10 w-10 place-items-center rounded-full bg-stone-900 text-white transition group-hover:bg-orange-500">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

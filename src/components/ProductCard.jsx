import { Link } from "react-router-dom";
import { ArrowUpRight, Star } from "lucide-react";

export default function ProductCard({ product }) {
  return (
    <Link
      to={`/products/${product.id}`}
      className="card-hover group flex h-full flex-col overflow-hidden rounded-3xl border border-orange-100 bg-white p-3 orange-shadow"
    >
      <div className="relative aspect-4/3 overflow-hidden rounded-2xl bg-orange-50">
        <img
          src={product.image}
          alt={product.name}
          className="img-pop h-full w-full object-contain p-3"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold text-orange-700 shadow-sm">
          {product.badge}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-2 pb-1 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-500">{product.category}</p>
            <h3 className="mt-1 line-clamp-2 text-lg font-black leading-tight text-stone-900">{product.name}</h3>
          </div>
          <span className="rounded-full bg-amber-50 px-2 py-1 text-xs font-bold text-amber-700">
            ★ {product.rating}
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <p className="text-lg font-black text-orange-600">PKR {product.price.toLocaleString()}</p>
          <span title="View product details" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-stone-900 text-white transition group-hover:bg-orange-500">
            <ArrowUpRight size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import PageReveal from "../components/PageReveal";

export default function Products() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", ...new Set(products.map((item) => item.category))];

  const filtered = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.category === category;
      const matchesQuery = product.name.toLowerCase().includes(query.toLowerCase());
      return matchesCategory && matchesQuery;
    });
  }, [query, category]);

  return (
    <PageReveal>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="reveal-item hidden rounded-[2rem] bg-gradient-to-r from-orange-500 to-amber-400 p-7 text-white sm:block sm:p-10">
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-orange-100">BurgerBite menu</p>
        <h1 className="mt-2 text-4xl font-black sm:text-5xl">Choose your craving.</h1>
        <p className="mt-3 max-w-2xl text-orange-50">Click any product card to open its full product detail page.</p>
      </div>

      <div className="mt-0 flex flex-col gap-4 lg:mt-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={19} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search burgers..."
            className="w-full rounded-2xl border border-orange-100 bg-white py-3.5 pl-11 pr-4 outline-none transition focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 flex items-center gap-2 text-sm font-bold text-stone-500">
            <SlidersHorizontal size={16} /> Filter
          </span>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-bold transition ${
                category === item
                  ? "bg-stone-900 text-white"
                  : "border border-orange-100 bg-white text-stone-700 hover:border-orange-300 hover:text-orange-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => <div className="reveal-item" key={product.id}><ProductCard product={product} /></div>)}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-3xl border border-dashed border-orange-200 bg-white py-20 text-center">
          <p className="text-lg font-black text-stone-800">No products found.</p>
          <p className="mt-1 text-sm text-stone-500">Try another search or category.</p>
        </div>
      )}
      </section>
    </PageReveal>
  );
}

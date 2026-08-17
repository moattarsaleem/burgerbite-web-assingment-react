import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Minus, Plus, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";
import { products } from "../data/products";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((item) => item.id === id);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="text-3xl font-black">Product not found</h1>
        <Link to="/products" className="mt-5 inline-block font-bold text-orange-600">Back to Products</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8 lg:py-16">
      <Link to="/products" className="inline-flex items-center gap-2 text-sm font-bold text-stone-500 hover:text-orange-600">
        <ArrowLeft size={17} /> Back to Products
      </Link>

      <div className="mt-7 grid overflow-hidden rounded-[2rem] border border-orange-100 bg-white shadow-xl shadow-orange-100/60 lg:grid-cols-2">
        <div className="flex min-h-[420px] items-center justify-center bg-gradient-to-br from-orange-50 via-amber-50 to-white p-8 lg:min-h-[600px]">
          <img src={product.image} alt={product.name} className="max-h-[520px] w-full object-contain" />
        </div>

        <div className="p-7 sm:p-10 lg:p-14">
          <span className="rounded-full bg-orange-50 px-3 py-1.5 text-xs font-black uppercase tracking-wider text-orange-700">
            {product.badge}
          </span>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-orange-500">{product.category}</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-stone-950 sm:text-5xl">{product.name}</h1>

          <div className="mt-5 flex items-center gap-3">
            <span className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-black text-amber-700">
              <Star size={15} fill="currentColor" /> {product.rating}
            </span>
            <span className="text-sm text-stone-500">120+ happy customers</span>
          </div>

          <p className="mt-7 text-lg leading-8 text-stone-600">{product.description}</p>

          <div className="mt-7">
            <h2 className="font-black text-stone-900">What's inside?</h2>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {product.ingredients.map((ingredient) => (
                <div key={ingredient} className="flex items-center gap-2 text-sm text-stone-600">
                  <Check size={16} className="text-orange-500" /> {ingredient}
                </div>
              ))}
            </div>
          </div>

          <div className="my-8 h-px bg-orange-100" />

          <div className="flex flex-wrap items-center gap-4">
            <p className="text-3xl font-black text-orange-600">PKR {product.price.toLocaleString()}</p>
            <div className="flex items-center rounded-full border border-orange-100 bg-orange-50">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 text-stone-700"><Minus size={17} /></button>
              <span className="w-8 text-center font-black">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="p-3 text-stone-700"><Plus size={17} /></button>
            </div>
          </div>

          <button
            onClick={() => alert(`${qty} x ${product.name} added to cart!`)}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-stone-900 px-6 py-4 font-black text-white transition hover:bg-orange-500"
          >
            <ShoppingBag size={19} /> Add {qty} to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

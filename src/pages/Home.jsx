import { Link } from "react-router-dom";
import { ArrowRight, Check, Clock3, Heart, ShieldCheck, Truck } from "lucide-react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import PageReveal from "../components/PageReveal";

const features = [
  { icon: Truck, title: "Fast Delivery", text: "Hot & fresh food at your door." },
  { icon: ShieldCheck, title: "Best Quality", text: "Fresh ingredients, every day." },
  { icon: Clock3, title: "Open Till Late", text: "Serving you until midnight." },
];

export default function Home() {
  return (
    <PageReveal>
      <section className="reveal-item hero-pattern overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-14 pt-12 lg:grid-cols-2 lg:px-8 lg:pb-20 lg:pt-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-700 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Fresh • Hot • Delicious
            </span>
            <h1 className="mt-6 max-w-2xl text-5xl font-black leading-[1.02] tracking-tight text-stone-950 sm:text-6xl">
              Big flavor.
              <span className="block text-orange-500">Bigger bites.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-600 sm:text-lg">
              Handcrafted burgers crispy sides and creamy shakes made fresh when you order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">
                Explore Menu <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="rounded-full border border-stone-300 bg-white px-6 py-3.5 font-bold text-stone-800 transition hover:border-orange-300 hover:text-orange-600">
                Contact Us
              </Link>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm font-semibold text-stone-600">
              <span className="flex items-center gap-2"><Check className="text-orange-500" size={17} /> Fresh ingredients</span>
              <span className="flex items-center gap-2"><Check className="text-orange-500" size={17} /> No boring bites</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-orange-200/40 blur-3xl" />
            <div className="relative mx-auto max-w-xl rounded-[2.5rem] border border-white/80 bg-gradient-to-br from-amber-100 via-orange-50 to-white p-4 shadow-2xl shadow-orange-200/40">
              <img src="/images/pic 2.jpg" alt="BurgerBite signature burger" className="w-full rounded-[2rem]" />
              <div className="absolute bottom-8 left-8 rounded-2xl bg-white px-4 py-3 shadow-xl">
                <p className="text-xs font-bold text-stone-500">CUSTOMER RATING</p>
                <p className="mt-1 font-black text-stone-900">★★★★★ <span className="text-orange-500">4.9/5</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reveal-item mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-orange-100 bg-white p-6 orange-shadow">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-orange-50 text-orange-600">
                <Icon size={21} />
              </div>
              <h3 className="mt-4 font-black text-stone-900">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-stone-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-bold uppercase tracking-[0.18em] text-orange-500">Customer favorites</p>
            <h2 className="mt-2 text-3xl font-black text-stone-950 sm:text-4xl">Our best bites</h2>
          </div>
          <Link to="/menu" className="inline-flex items-center gap-2 font-bold text-orange-600 hover:text-orange-700">
            View all products <ArrowRight size={17} />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((product) => <div className="reveal-item" key={product.id}><ProductCard product={product} /></div>)}
        </div>
      </section>

      <section className="reveal-item mx-auto max-w-7xl px-5 pt-16 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-stone-950 px-6 py-10 text-white sm:px-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="flex items-center gap-2 text-orange-400"><Heart size={18} fill="currentColor" /> Made with love</div>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">Your next favorite burger is one click away.</h2>
            </div>
            <Link to="/products" className="rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition hover:bg-orange-400">
              Order Now
            </Link>
          </div>
        </div>
      </section>
    </PageReveal>
  );
}

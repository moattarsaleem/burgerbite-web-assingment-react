import { Link } from "react-router-dom";
import { ArrowRight, Flame, Heart, Leaf, Users } from "lucide-react";
import PageReveal from "../components/PageReveal";

const values = [
  { icon: Flame, title: "Flame, never shortcuts", text: "Every patty is cooked to order so the outside is smoky and the inside stays juicy." },
  { icon: Leaf, title: "Fresh by default", text: "Crisp produce, toasted buns and sauces made for the day keep every bite bright." },
  { icon: Users, title: "Made for your table", text: "From solo late-night meals to full family orders, we make comfort food feel personal." }
];

export default function Story() {
  return <PageReveal><section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
    <div className="reveal-item grid items-center gap-8 rounded-[2rem] bg-stone-950 p-7 text-white sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:p-14">
      <div><p className="font-bold uppercase tracking-[0.18em] text-orange-400">Our story</p><h1 className="mt-3 text-4xl font-black leading-tight sm:text-6xl">Good food has a way of bringing people closer.</h1><p className="mt-5 max-w-xl text-lg leading-8 text-stone-400">BurgerBite started with one simple idea: make the kind of burger you crave before you even smell it. Big flavor, honest ingredients and a warm welcome in every order.</p><Link to="/menu" className="mt-7 inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3.5 font-black transition hover:bg-orange-400">Explore our menu <ArrowRight size={18} /></Link></div>
      <div className="relative overflow-hidden rounded-3xl bg-orange-500 p-8"><div className="absolute -right-10 -top-10 h-40 w-40 rounded-full border-[20px] border-white/20" /><Heart className="relative text-white" size={42} fill="currentColor" /><p className="relative mt-12 text-3xl font-black">Since day one, every bite is made with heart.</p></div>
    </div>
    <div className="mt-8 grid gap-5 md:grid-cols-3">{values.map(({ icon: Icon, title, text }) => <article key={title} className="reveal-item rounded-3xl border border-orange-100 bg-white p-6 orange-shadow"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange-600"><Icon size={22} /></div><h2 className="mt-5 text-lg font-black text-stone-900">{title}</h2><p className="mt-2 leading-7 text-stone-500">{text}</p></article>)}</div>
  </section></PageReveal>;
}
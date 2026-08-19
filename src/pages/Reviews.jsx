import { useState } from "react";
import { MessageSquareQuote, Star } from "lucide-react";
import PageReveal from "../components/PageReveal";
import { reviews } from "../data/reviews";

export default function Reviews() {
  const [selectedRating, setSelectedRating] = useState(0);
  return (
    <PageReveal>
      <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
        <div className="reveal-item rounded-[2rem] bg-stone-950 px-7 py-10 text-white sm:px-10">
          <p className="flex items-center gap-2 font-bold uppercase tracking-[0.18em] text-orange-400"><MessageSquareQuote size={18} /> Real words. Real cravings.</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black sm:text-5xl">The BurgerBite guestbook.</h1>
          <p className="mt-4 max-w-xl leading-7 text-stone-400">Our regulars know the order. Read what Karachi is saying, then leave your own bite-sized review.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {reviews.map((review) => <article key={review.name} className="reveal-item rounded-3xl border border-orange-100 bg-white p-6 orange-shadow"><div className="flex items-center justify-between"><div><h2 className="font-black text-stone-900">{review.name}</h2><p className="text-sm text-stone-500">{review.city}</p></div><div className="flex gap-0.5 text-orange-500">{Array.from({ length: review.rating }, (_, index) => <Star key={index} size={16} fill="currentColor" />)}</div></div><p className="mt-5 leading-7 text-stone-600">“{review.text}”</p></article>)}
        </div>
        <form onSubmit={(event) => { event.preventDefault(); setSelectedRating(0); event.currentTarget.reset(); }} className="reveal-item mt-8 rounded-3xl border border-orange-100 bg-orange-50 p-6 sm:p-8">
          <h2 className="text-2xl font-black text-stone-950">Share your experience</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2"><input required placeholder="Your name" className="rounded-xl border-0 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300" /><input required placeholder="Your neighborhood" className="rounded-xl border-0 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300" /></div>
          <div className="mt-4 flex items-center gap-2"><span className="text-sm font-bold text-stone-700">Your rating</span>{[1, 2, 3, 4, 5].map((rating) => <button type="button" key={rating} onClick={() => setSelectedRating(rating)} className={rating <= selectedRating ? "text-orange-500" : "text-stone-300"} aria-label={`${rating} stars`}><Star size={20} fill="currentColor" /></button>)}</div>
          <textarea required rows="4" placeholder="Tell us about your order..." className="mt-4 w-full resize-none rounded-xl border-0 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300" />
          <button className="mt-4 rounded-xl bg-stone-900 px-5 py-3 font-black text-white transition hover:bg-orange-500">Publish review</button>
        </form>
      </section>
    </PageReveal>
  );
}
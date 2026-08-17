import { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[2rem] bg-stone-950 p-8 text-white sm:p-10">
          <p className="font-bold uppercase tracking-[0.18em] text-orange-400">Let's talk</p>
          <h1 className="mt-3 text-4xl font-black sm:text-5xl">Have a question?</h1>
          <p className="mt-5 leading-7 text-stone-400">
            Send us a message about orders, delivery or anything BurgerBite.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-400"><Phone size={19} /></span>
              <div><p className="font-bold">Phone</p><p className="mt-1 text-sm text-stone-400">+92 300 1234567</p></div>
            </div>
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-400"><Mail size={19} /></span>
              <div><p className="font-bold">Email</p><p className="mt-1 text-sm text-stone-400">burgerbite009@gmail.com</p></div>
            </div>
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/10 text-orange-400"><MapPin size={19} /></span>
              <div><p className="font-bold">Location</p><p className="mt-1 text-sm text-stone-400">Main Food Street, Karachi</p></div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="rounded-[2rem] border border-orange-100 bg-white p-7 shadow-xl shadow-orange-100/50 sm:p-10">
          <h2 className="text-2xl font-black text-stone-950">Contact Us</h2>
          <p className="mt-2 text-sm text-stone-500">Fill the form below.</p>

          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-bold text-stone-700">
              Your Name
              <input required className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Enter your name" />
            </label>
            <label className="text-sm font-bold text-stone-700">
              Email
              <input type="email" required className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Enter your email" />
            </label>
          </div>

          <label className="mt-5 block text-sm font-bold text-stone-700">
            Phone
            <input className="mt-2 w-full rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Enter your phone number" />
          </label>

          <label className="mt-5 block text-sm font-bold text-stone-700">
            Message
            <textarea required rows="6" className="mt-2 w-full resize-none rounded-xl border border-stone-200 px-4 py-3 outline-none focus:border-orange-400 focus:ring-4 focus:ring-orange-100" placeholder="Write your message..." />
          </label>

          <button className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 font-black text-white transition hover:bg-orange-600">
            <Send size={18} /> Send Message
          </button>

          {sent && (
            <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-3 text-sm font-bold text-green-700">
              <CheckCircle2 size={18} /> Message submitted successfully .
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

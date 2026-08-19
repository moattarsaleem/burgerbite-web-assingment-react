import { Link } from "react-router-dom";
import { Flame, Instagram, Facebook, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 bg-stone-950 text-stone-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange-500">
              <Flame size={20} fill="currentColor" />
            </span>
            <span className="text-xl font-black">BurgerBite</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-stone-400">
            Fresh burgers, crispy sides and good vibes made fresh for every bite.
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white">Quick Links</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <Link to="/" className="hover:text-orange-400">Home</Link>
            <Link to="/menu" className="hover:text-orange-400">Menu</Link>
            <Link to="/story" className="hover:text-orange-400">Our Story</Link>
            <Link to="/reviews" className="hover:text-orange-400">Reviews</Link>
            <Link to="/contact" className="hover:text-orange-400">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-white">Opening Hours</h3>
          <p className="mt-4 text-sm leading-7 text-stone-400">
            Monday - Sunday<br />
            11:00 AM - 12:00 AM
          </p>
        </div>

        <div>
          <h3 className="font-bold text-white">Follow Us</h3>
          <div className="mt-4 flex gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><Instagram size={18} /></span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><Facebook size={18} /></span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10"><Phone size={18} /></span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-stone-500">
        © 2026 BurgerBite.
      </div>
    </footer>
  );
}

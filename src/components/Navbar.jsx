import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

const navClass = ({ isActive }) =>
  `text-sm font-semibold transition ${
    isActive ? "text-orange-600" : "text-stone-700 hover:text-orange-600"
  }`;

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-orange-100/80 bg-[#fffaf2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>

          <span className="text-xl font-black tracking-tight text-stone-900">
        <span className="mr-1">🍔</span> Burger<span className="text-orange-500">Bite</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/menu" className={navClass}>Menu</NavLink>
          <NavLink to="/story" className={navClass}>Our Story</NavLink>
          <NavLink to="/reviews" className={navClass}>Reviews</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/products"
            className="flex items-center gap-2 rounded-full bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <ShoppingBag size={17} />
            Order Now
          </Link>
        </div>

        <button
          className="rounded-xl p-2 text-stone-900 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-orange-100 bg-white px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            <NavLink to="/" className={navClass} onClick={() => setOpen(false)}>Home</NavLink>
            <NavLink to="/menu" className={navClass} onClick={() => setOpen(false)}>Menu</NavLink>
            <NavLink to="/story" className={navClass} onClick={() => setOpen(false)}>Our Story</NavLink>
            <NavLink to="/reviews" className={navClass} onClick={() => setOpen(false)}>Reviews</NavLink>
            <NavLink to="/contact" className={navClass} onClick={() => setOpen(false)}>Contact</NavLink>
          </div>
        </div>
      )}
    </header>
  );
}

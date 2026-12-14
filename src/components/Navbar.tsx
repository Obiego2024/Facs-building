import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import logo from '../assets/FACS Buildings Corporate Logo.png';

const links = [
  ['/', 'Home'],
  ['/products', 'Products'],
  ['/ourservices', 'Our Services'],
  ['/contact', 'Contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const cls = ({ isActive }: { isActive: boolean }) =>
    `py-2 text-sm font-semibold border-b-2 transition-colors ${
      isActive
        ? 'border-[#E63946] text-[#0B192C]'
        : 'border-transparent text-slate-600 hover:text-[#0B192C]'
    }`;

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-sm">
      <nav className="max-w-7xl mx-auto px-5 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="flex items-center shrink-0"
        >
          <img
            src={logo}
            alt="FACS Buildings Corporate Logo"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation Links & Action */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={cls}>
              {label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            className=" px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-[#d62828] transition-colors rounded-md shadow-sm"
          >
           Login
          </Link>
          <Link
            to="/getAQuote"
            className="px-5 py-2.5 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow transition-colors"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="md:hidden text-[#0B192C] focus:outline-none p-1.5 rounded-md hover:bg-slate-100 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="md:hidden px-6 pt-2 pb-6 flex flex-col gap-3 bg-white border-b border-slate-200 shadow-lg">
          {links.map(([to, label]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={cls}
              onClick={() => setOpen(false)}
            >
              {label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            onClick={() => setOpen(false)}
            className="py-2 text-sm text-center font-semibold bg-blue-600 hover:bg-[#d62828] text-white rounded-md shadow transition-colors"
          >
           Login
          </Link>
          <Link
            to="/getAQuote"
            onClick={() => setOpen(false)}
            className="w-full text-center px-5 py-3 mt-2 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow transition-colors"
          >
            Order Now
          </Link>
        </div>
      )}
    </header>
  );
}
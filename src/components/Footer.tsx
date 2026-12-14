import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/categories';
import { waLink, generalMsg } from '../utils/whatsapp';
import logo from '../assets/FACS Buildings Corporate Logo.png';


export default function Footer() {
  return (
    <footer className="bg-[#0B192C] text-slate-300 mt-24 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-4">
        {/* Brand & Tagline */}
        <div className="space-y-3">
          <Link
          to="/"
          className="flex items-center shrink-0"
        >
          <img
            src={logo}
            alt="FACS Buildings Corporate Logo"
            className="h-11 sm:h-12 w-auto object-contain"
          />
        </Link>
          <p className="text-sm text-slate-400 leading-relaxed">
            Building Quality. Delivering Excellence. Dealers in tiles of all sizes, doors, POP cement, sponge, screeding points, tiling adhesives, and PVC ceilings.
          </p>
        </div>

        {/* Quick Pages */}
        <div>
          <p className="text-white font-semibold mb-4 tracking-wider uppercase text-xs">Pages</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white transition-colors">Products</Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <p className="text-white font-semibold mb-4 tracking-wider uppercase text-xs">Categories</p>
          <ul className="space-y-2.5 text-sm max-h-48 overflow-y-auto pr-2">
            {CATEGORIES?.map((c) => (
              <li key={c.name}>
                <Link 
                  to={`/products?category=${encodeURIComponent(c.name)}`}
                  className="hover:text-white transition-colors block truncate"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact & Business Offices */}
        <div className="text-sm space-y-3">
          <p className="text-white font-semibold tracking-wider uppercase text-xs">Contact & Offices</p>
          <div>
            <p className="font-medium text-slate-200 text-xs uppercase tracking-wide">Head Office:</p>
            <p className="text-xs text-slate-400">Shop R25 Timber Building Materials Market, Umuokpu Awka (Entrance 2nd Gate)</p>
          </div>
          <div>
            <p className="font-medium text-slate-200 text-xs uppercase tracking-wide">Branch Office:</p>
            <p className="text-xs text-slate-400">55 Murtala Muhammad Way, Lokoja, Kogi State</p>
          </div>
          <div>
            <p className="font-medium text-slate-200 text-xs uppercase tracking-wide">Phone:</p>
            <a href="tel:+2349076332269" className="block text-xs text-slate-400 hover:text-white">09076332269</a>
            <a href="tel:+2348164040273" className="block text-xs text-slate-400 hover:text-white">08164040273 WhatsApp</a>
          </div>
          <a 
            className="inline-flex items-center justify-center w-full px-4 py-2 mt-2 bg-[#E63946] hover:bg-[#d62828] text-white text-xs font-semibold rounded shadow transition-colors text-center" 
            href={waLink(generalMsg)} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            WhatsApp Us
          </a>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-800 py-5 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} FACS BUILDINGS ENTERPRISES. All rights reserved.</p>
      </div>
    </footer>
  );
}
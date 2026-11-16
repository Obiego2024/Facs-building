import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { waLink, generalMsg } from '../utils/whatsapp';
import heroBg1 from '../assets/door1.webp';
import heroBg2 from '../assets/tiles2.jpg';
import heroBg3 from '../assets/door2.jpg';
import heroBg4 from '../assets/tiles3.jpg';

const HERO_BACKGROUNDS = [heroBg1, heroBg2, heroBg3, heroBg4];

const WHY_CHOOSE_US = [
  'Quality Products',
  'Competitive Pricing',
  'Wide Product Selection',
  'Customer-Focused Service',
  'Reliable Supply',
  'Convenient Enquiries',
];

export default function Home() {
  const { products } = useProducts();
  const [currentBg, setCurrentBg] = useState(0);

  useEffect(() => {
    document.title = 'FACS BUILDINGS | Tiles, Doors, POP & Building Materials';
  }, []);

  // Auto-advance background carousel every 5 seconds (resets on manual click)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [currentBg]);

  const prevSlide = () => {
    setCurrentBg((prev) => (prev - 1 + HERO_BACKGROUNDS.length) % HERO_BACKGROUNDS.length);
  };

  const nextSlide = () => {
    setCurrentBg((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
  };

  const featuredProducts = products?.filter((p) => p.featured).slice(0, 6) ?? [];

  return (
    <main className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="bg-[#0B192C] text-white relative overflow-hidden">
        {/* Background Image Carousel + Dark Overlay */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentBg}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${HERO_BACKGROUNDS[currentBg]})` }}
            aria-hidden="true"
          />
        </AnimatePresence>

        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#0B192C]/90 to-[#0B192C]/75"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-5 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-[#E63946]/15 text-[#E63946] text-xs font-bold tracking-wider uppercase mb-4">
              Unmatched Quality & Unbeatable Prices
            </span>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-white">
              Make Your House a Home.
            </h1>
            <p className="mt-6 text-slate-300 text-base md:text-lg max-w-lg leading-relaxed">
              Dealers in tiles of all sizes and designs, stylish doors, POP cement, sponge, screeding points, tiling adhesives, waterseal, white cement, and PVC ceilings.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="px-6 py-3.5 bg-[#E63946] hover:bg-[#d62828] text-white font-semibold rounded-md shadow-lg transition-colors inline-flex items-center gap-2"
              >
                Explore Our Products <ArrowRight size={18} />
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3.5 border border-white/30 hover:bg-white hover:text-[#0B192C] text-white font-semibold rounded-md transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>

          {/* Right-Side Featured Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="relative max-w-lg mx-auto w-full"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-white/15 aspect-[4/3]">
              <img
                src={heroBg2}
                alt="FACS Buildings tiles, doors, and finishing materials showcase"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/60 via-transparent to-transparent" />
            </div>
          </motion.div>
        </div>

        {/* Carousel Controls & Slide Dots */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {HERO_BACKGROUNDS.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setCurrentBg(index)}
                aria-label={`Go to background slide ${index + 1}`}
                className={`h-2 rounded-full transition-all ${
                  currentBg === index
                    ? 'w-8 bg-[#E63946]'
                    : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous background image"
              className="p-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next background image"
              className="p-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-white transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Value Proposition Intro */}
      <section className="max-w-3xl mx-auto px-5 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0B192C]">
          Quality Materials. Exceptional Value.
        </h2>
        <p className="mt-4 text-slate-600 leading-relaxed text-base md:text-lg">
          At FACS BUILDINGS ENTERPRISES, we understand that every building project deserves top-tier finishing. We provide a comprehensive range of durable building materials designed to meet all residential and commercial construction needs.
        </p>
      </section>

      {/* Product Categories */}
      <section className="bg-slate-50 py-20 border-y border-slate-200/60">
        <div className="max-w-7xl mx-auto px-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-bold text-[#0B192C]">Product Categories</h2>
              <p className="text-slate-600 mt-1 text-sm">
                Browse our specialized inventory of building and finishing supplies
              </p>
            </div>
            <Link
              to="/products"
              className="text-sm font-semibold text-[#E63946] hover:underline inline-flex items-center gap-1"
            >
              View All Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {CATEGORIES?.map((c) => (
              <div
                key={c.name}
                className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80 border-t-4 border-t-[#E63946] flex flex-col hover:-translate-y-1 hover:shadow-md transition-all"
              >
                <h3 className="text-lg font-bold text-[#0B192C]">{c.name}</h3>
                <p className="text-sm text-slate-600 mt-2 flex-1 leading-relaxed">
                  {c.blurb}
                </p>
                <Link
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B192C] hover:text-[#E63946] transition-colors"
                  to={`/products?category=${encodeURIComponent(c.name)}`}
                >
                  Explore Category <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-5 py-20">
          <h2 className="text-3xl font-bold text-[#0B192C]">Featured Products</h2>
          <p className="text-slate-600 mt-1 text-sm mb-8">
            Top-requested materials for modern construction and interior finishing
          </p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* Why Choose Us */}
      <section className="bg-slate-50 py-20 border-t border-slate-200/60">
        <div className="max-w-7xl mx-auto px-5">
          <h2 className="text-3xl font-bold text-[#0B192C] text-center">
            Why Choose FACS BUILDINGS?
          </h2>
          <p className="text-slate-600 text-center mt-2 max-w-xl mx-auto text-sm">
            A trial will convince you — backed by reliable stock across our Awka and Lokoja offices.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <li
                key={item}
                className="bg-white p-6 rounded-lg shadow-sm border border-slate-200/80 font-semibold text-[#0B192C] flex items-center gap-3"
              >
                <CheckCircle2 className="text-[#E63946] shrink-0" size={20} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Bottom Call to Action */}
      <section className="bg-[#0B192C] text-center text-white py-20 px-5">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Bring Your Building Project to Life?
          </h2>
          <p className="mt-4 text-slate-300 text-base md:text-lg">
            Let FACS BUILDINGS help you find the right materials at unbeatable prices for your next construction or renovation project.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <a
              className="px-6 py-3.5 bg-[#E63946] hover:bg-[#d62828] text-white font-semibold rounded-md shadow-lg transition-colors"
              href={waLink(generalMsg)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact Us on WhatsApp
            </a>
            <Link
              className="px-6 py-3.5 border border-white/30 hover:bg-white hover:text-[#0B192C] text-white font-semibold rounded-md transition-colors"
              to="/products"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
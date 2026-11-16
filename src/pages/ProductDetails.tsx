import { useParams, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { ArrowLeft, CheckCircle2, MessageCircle, PackageCheck } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import { waLink, productMsg } from '../utils/whatsapp';
import { getProductImages } from '../data/products';

export default function ProductDetails() {
  const { id } = useParams();
  const { products } = useProducts();
  const p = products?.find((x) => x.id === id);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  useEffect(() => {
    setSelectedImageIndex(0);
    if (p) {
      document.title = `${p.name} | FACS BUILDINGS`;
    }
  }, [id, p]);

  if (!p) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-32 text-center">
        <h1 className="text-2xl font-bold text-[#0B192C]">Product Not Found</h1>
        <p className="mt-2 text-slate-600 text-sm">
          The product you are looking for might have been removed or is temporarily unavailable.
        </p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-[#0B192C] hover:bg-[#132d4e] text-white text-sm font-semibold rounded-md shadow transition-colors"
        >
          <ArrowLeft size={16} /> Back to Products
        </Link>
      </div>
    );
  }

  const related = products?.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3) || [];
  const images = getProductImages(p);
  const selectedImage = images[Math.min(selectedImageIndex, images.length - 1)];
  const isPriceHidden = p.contactForPrice || p.price == null;

  return (
    <main className="max-w-7xl mx-auto px-5 py-12 md:py-16">
      {/* Breadcrumb Navigation */}
      <nav className="mb-8 text-sm text-slate-500 flex items-center gap-2">
        <Link to="/products" className="hover:text-[#0B192C] transition-colors">
          Products
        </Link>
        <span>/</span>
        <span className="text-[#0B192C] font-semibold">{p.name}</span>
      </nav>

      {/* Product Details Grid */}
      <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-start">
        {/* Product Image */}
        <div>
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm aspect-[4/3] relative">
            <img
              src={selectedImage}
              alt={`${p.name} image ${selectedImageIndex + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-6">
              {images.map((image, index) => (
                <button
                  key={`${image}-${index}`}
                  type="button"
                  onClick={() => setSelectedImageIndex(index)}
                  aria-label={`View image ${index + 1} of ${p.name}`}
                  aria-pressed={selectedImageIndex === index}
                  className={`overflow-hidden rounded-md border-2 aspect-square ${
                    selectedImageIndex === index
                      ? 'border-[#E63946]'
                      : 'border-slate-200 hover:border-slate-400'
                  }`}
                >
                  <img src={image} alt="" className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <span className="inline-block py-1 px-3 rounded-full bg-[#E63946]/10 text-[#E63946] text-xs font-bold tracking-wider uppercase mb-3">
            {p.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-[#0B192C]">{p.name}</h1>
          <p className="mt-4 text-slate-600 leading-relaxed text-base">{p.description}</p>

          {/* Available Sizes */}
          {p.sizes && p.sizes.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-sm font-semibold text-[#0B192C] uppercase tracking-wide">Available Sizes / Specs:</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.sizes.map((size) => (
                  <span
                    key={size}
                    className="px-3 py-1 bg-slate-100 border border-slate-200 rounded text-xs font-semibold text-[#0B192C]"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Pricing & Availability */}
          <div className="mt-6 pt-6 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Price</p>
              <p className="text-2xl font-bold text-[#0B192C] mt-0.5">
                {p.contactForPrice || p.price == null ? 'Contact for Price' : `₦${p.price.toLocaleString()}`}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400 font-semibold">Availability</p>
              <p className="mt-0.5 text-sm font-semibold text-emerald-600 flex items-center gap-1.5">
                <PackageCheck size={16} /> {p.availability || 'In Stock'}
              </p>
            </div>
          </div>

          {/* WhatsApp Enquiry Button */}
          <div className="mt-8">
            <a
              href={waLink(productMsg(p.name))}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow-md transition-colors"
            >
              <MessageCircle size={18} />
              Enquire on WhatsApp
            </a>
          </div>

          {/* Reassurance note */}
          <p className="mt-4 text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 size={14} className="text-[#E63946]" /> Available for pickup or delivery from our Awka and Lokoja locations[cite: 1].
          </p>
        </div>
      </div>

      {/* Related Products Section */}
      {related.length > 0 && (
        <section className="mt-20 pt-16 border-t border-slate-200">
          <h2 className="text-2xl font-bold text-[#0B192C]">Related Products</h2>
          <p className="text-sm text-slate-600 mt-1">Explore other matching items in {p.category}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
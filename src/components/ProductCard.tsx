import { MessageCircle, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getProductImages, type Product } from "../data/products";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

const ProductCard = ({ product, priority = false }: ProductCardProps) => {
  const image = getProductImages(product)[0];
  // Replace this with your actual WhatsApp business number.
  const whatsappNumber = "234XXXXXXXXXX";

  const handleEnquiry = () => {
    const message = `Hello FACS BUILDINGS, I am interested in ${product.name}. Please provide more information and your current price.`;

    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const availabilityStyles = {
    "In Stock": "bg-green-100 text-green-700",
    Limited: "bg-yellow-100 text-yellow-700",
    "Out of Stock": "bg-red-100 text-red-700",
  };

  return (
    <article className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <Link to={`/products/${product.id}`} aria-label={`View ${product.name}`}>
          <img
            src={image}
            alt={product.name}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </Link>

        {product.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-[#E63946] px-3 py-2 text-xs font-bold text-white">
            Featured
          </span>
        )}

        <span
          className={`absolute right-4 top-4 rounded-full px-3 py-2 text-xs font-semibold ${availabilityStyles[product.availability]}`}
        >
          {product.availability}
        </span>

        <span className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-2 text-xs font-semibold text-[#0B192C] backdrop-blur-sm">
          {product.category}
        </span>
      </div>

      <div className="p-5">
        <h3 className="mb-2 text-lg font-bold text-[#0B192C] transition-colors group-hover:text-[#E63946]">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-gray-500">
          {product.description}
        </p>

        {product.sizes.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <span
                key={size}
                className="rounded-md bg-gray-100 px-2 py-1 text-xs text-gray-600"
              >
                {size}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between border-t border-gray-100 pt-4">
          <div>
            {product.contactForPrice || product.price === null ? (
              <span className="text-sm font-bold text-[#E63946]">
                Contact for Price
              </span>
            ) : (
              <span className="text-lg font-bold text-[#0B192C]">
                ₦{product.price.toLocaleString("en-NG")}
              </span>
            )}
          </div>

          <button
            onClick={handleEnquiry}
            disabled={product.availability === "Out of Stock"}
            className="flex items-center gap-2 rounded-xl bg-[#0B192C] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#E63946] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <MessageCircle size={16} />
            Enquire
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, PackageSearch } from "lucide-react";

import { CATEGORIES } from "../data/products";
import { useProducts } from "../context/ProductContext";
import ProductGrid from "../components/ProductGrid";

const Products = () => {
  const { products } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState(
    categoryParam && CATEGORIES.includes(categoryParam) ? categoryParam : "All Products"
  );
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    document.title = "Products | FACS BUILDINGS";
  }, []);

  useEffect(() => {
    setActiveCategory(
      categoryParam && CATEGORIES.includes(categoryParam) ? categoryParam : "All Products"
    );
  }, [categoryParam]);

  const selectCategory = (category: string) => {
    setActiveCategory(category);
    if (category === "All Products") {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All Products" ||
        product.category === activeCategory;

      const search = searchTerm.toLowerCase().trim();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.description.toLowerCase().includes(search) ||
        product.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchTerm]);

  return (
    <main className="min-h-screen bg-[#F1F5F9]">

      {/* Hero Section */}
      <section className="bg-[#0B192C] px-5 py-20 text-center text-white">
        <div className="mx-auto max-w-4xl">

          <span className="mb-4 inline-block rounded-full bg-[#E63946]/20 px-4 py-2 text-sm font-semibold text-red-300">
            FACS BUILDINGS ENTERPRISES
          </span>

          <h1 className="mb-5 text-4xl text-blue-800 font-extrabold md:text-6xl">
            Our <span className="text-[#E63946]">Products</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Discover quality building materials and finishing products for
            residential and commercial projects.
          </p>

        </div>
      </section>

      {/* Products Section */}
      <section className="mx-auto max-w-7xl px-5 py-16">

        {/* Search and Heading */}
        <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="text-2xl font-bold text-[#0B192C]">
              Explore Our Collection
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Find the right products for your building project.
            </p>
          </div>

          <div className="relative w-full md:max-w-sm">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search products..."
              className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-[#E63946]"
            />

          </div>

        </div>

        {/* Category Filters */}
        <div className="mb-10 flex gap-3 overflow-x-auto pb-3">

          {CATEGORIES.map((category) => (

            <motion.button
              whileTap={{ scale: 0.96 }}
              key={category}
              onClick={() => selectCategory(category)}
              className={`whitespace-nowrap rounded-full px-5 py-3 text-sm font-semibold transition-all ${
                activeCategory === category
                  ? "bg-[#E63946] text-white shadow-lg shadow-red-500/20"
                  : "border border-gray-200 bg-white text-[#0B192C] hover:border-[#E63946] hover:text-[#E63946]"
              }`}
            >
              {category}
            </motion.button>

          ))}

        </div>

        {/* Product Count */}
        <div className="mb-6 flex items-center gap-2 text-sm text-gray-500">

          <PackageSearch size={18} />

          Showing {filteredProducts.length} of {products.length} products

        </div>

        {/* Product Grid */}
        <ProductGrid products={filteredProducts} />

      </section>

    </main>
  );
};

export default Products;
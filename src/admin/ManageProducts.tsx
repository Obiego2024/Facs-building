// Demo admin: NOT secure. Anyone can open /admin. Use real authentication with a backend in production.
import { useState, ChangeEvent, FormEvent } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  X,
  Star,
  ExternalLink,
  Upload,
  Link as LinkIcon,
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { CATEGORIES } from '../data/categories';
import { getProductImages, placeholder, type Product } from '../data/products';

const MAX_PRODUCT_IMAGES = 20;
const MAX_IMAGE_SIZE = 500_000;

const readImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read this image.'));
      }
    };
    reader.onerror = () => reject(new Error('Could not read this image.'));
    reader.readAsDataURL(file);
  });

const getEditableImages = (product: Product): string[] =>
  getProductImages(product).filter(
    (image) =>
      image !== placeholder('New Product') &&
      image !== placeholder(product.name || 'New Product')
  );

const createBlankProduct = (): Product => ({
  id: crypto.randomUUID(),
  name: '',
  category: CATEGORIES[0]?.name || 'Tiles',
  description: '',
  image: placeholder('New Product'),
  images: [],
  sizes: [],
  price: null,
  contactForPrice: true,
  featured: false,
  availability: 'In Stock',
  createdAt: Date.now(),
});

export default function ManageProducts() {
  const { products, upsert, remove } = useProducts();
  const [ed, setEd] = useState<Product | null>(null);
  const [sizesInput, setSizesInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [q, setQ] = useState('');

  const openEditor = (product: Product) => {
    setEd({ ...product });
    setSizesInput(product.sizes.join(', '));
    setUrlInput('');
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.currentTarget.files ?? []);
    e.currentTarget.value = '';
    if (files.length === 0 || !ed) return;

    if (files.some((file) => !file.type.startsWith('image/'))) {
      toast.error('Choose a valid image file.');
      return;
    }

    if (files.some((file) => file.size > MAX_IMAGE_SIZE)) {
      toast.error('Each image must be under 500 KB.');
      return;
    }

    const currentImages = getEditableImages(ed);
    if (currentImages.length + files.length > MAX_PRODUCT_IMAGES) {
      toast.error(`A product can have up to ${MAX_PRODUCT_IMAGES} images.`);
      return;
    }

    const productId = ed.id;
    try {
      const newImages = await Promise.all(files.map(readImageFile));
      setEd((prev) => {
        if (!prev || prev.id !== productId) return prev;
        const images = [...getEditableImages(prev), ...newImages].slice(
          0,
          MAX_PRODUCT_IMAGES
        );
        return { ...prev, image: images[0], images };
      });
      toast.success(`${files.length} image(s) uploaded!`);
    } catch {
      toast.error('Could not read these images. Please try again.');
    }
  };

  const handleAddImageUrl = () => {
    if (!urlInput.trim() || !ed) return;

    const currentImages = getEditableImages(ed);
    if (currentImages.length >= MAX_PRODUCT_IMAGES) {
      toast.error(`A product can have up to ${MAX_PRODUCT_IMAGES} images.`);
      return;
    }

    const images = [...currentImages, urlInput.trim()].slice(0, MAX_PRODUCT_IMAGES);
    setEd({ ...ed, image: images[0], images });
    setUrlInput('');
    toast.success('Image URL added!');
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!ed) return;

    if (!ed.name.trim()) {
      toast.error('Enter a product name.');
      return;
    }

    const parsedSizes = sizesInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const images = getEditableImages(ed).slice(0, MAX_PRODUCT_IMAGES);
    const productImages = images.length
      ? images
      : [placeholder(ed.name.trim() || 'New Product')];

    upsert({
      ...ed,
      name: ed.name.trim(),
      description: ed.description.trim(),
      image: productImages[0],
      images: productImages,
      sizes: parsedSizes,
      price: ed.contactForPrice ? null : ed.price,
    });

    toast.success('Product saved.');
    setEd(null);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(q.trim().toLowerCase())
  );

  const stats = [
    { label: 'Total Products', value: products.length },
    { label: 'Categories', value: CATEGORIES.length },
    { label: 'Featured Items', value: products.filter((p) => p.featured).length },
  ];
  const editorImages = ed ? getEditableImages(ed) : [];

  const statusBadge = (status: Product['availability']) => {
    switch (status) {
      case 'In Stock':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'Limited':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'Out of Stock':
        return 'bg-red-50 text-[#E63946] border-red-200';
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-[#0B192C]">
      {/* Admin Top Bar */}
      <header className="bg-[#0B192C] text-white px-5 h-16 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-3">
          <span className="font-display font-bold tracking-wide text-lg">
            FACS <span className="text-[#E63946]">ADMIN</span>
          </span>
          <span className="text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/10 text-slate-300">
            Demo
          </span>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
        >
          View Live Site <ExternalLink size={14} />
        </Link>
      </header>

      <main className="max-w-6xl mx-auto p-5 md:py-8">
        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white p-5 rounded-lg border border-slate-200/80 border-t-4 border-t-[#E63946] shadow-sm"
            >
              <p className="text-3xl font-bold text-[#0B192C]">{s.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* Search & Add Action Bar */}
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-md text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B192C] focus:ring-2 focus:ring-[#0B192C]/15 transition-colors"
              placeholder="Search inventory by product name..."
              aria-label="Search products"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={() => openEditor(createBlankProduct())}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow-sm transition-colors shrink-0"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Products Inventory Table */}
        <div className="mt-5 bg-white rounded-lg border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-100/80 border-b border-slate-200 text-xs uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="py-3.5 px-4 font-bold">Product</th>
                  <th className="py-3.5 px-4 font-bold">Category</th>
                  <th className="py-3.5 px-4 font-bold">Price</th>
                  <th className="py-3.5 px-4 font-bold">Status</th>
                  <th className="py-3.5 px-4 font-bold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-10 h-10 rounded object-cover border border-slate-200 bg-slate-100 shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-[#0B192C] flex items-center gap-1.5">
                              <span>{p.name}</span>
                              {p.featured && (
                                <Star
                                  size={14}
                                  className="text-amber-500 fill-amber-500 shrink-0"
                                  aria-label="Featured product"
                                />
                              )}
                            </div>
                            {p.sizes.length > 0 && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {p.sizes.join(', ')}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-medium">
                        {p.category}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#0B192C]">
                        {p.contactForPrice || p.price == null
                          ? 'Contact for Price'
                          : `₦${p.price.toLocaleString()}`}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusBadge(
                            p.availability
                          )}`}
                        >
                          {p.availability}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditor(p)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#E63946] px-2.5 py-1.5 rounded hover:bg-slate-100 transition-colors mr-1"
                        >
                          <Edit2 size={14} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Delete "${p.name}"?`)) {
                              remove(p.id);
                              toast.success('Product deleted.');
                            }
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#E63946] hover:bg-red-50 px-2.5 py-1.5 rounded transition-colors"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      No products match "{q}".
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Add / Edit Product Modal */}
      {ed && (
        <div
          className="fixed inset-0 bg-[#0B192C]/60 backdrop-blur-xs grid place-items-center p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <form
            onSubmit={handleSave}
            className="bg-white rounded-xl shadow-xl border border-slate-200 w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between">
              <h2 id="modal-title" className="text-lg font-bold">
                {products.some((p) => p.id === ed.id) ? 'Edit Product' : 'Add New Product'}
              </h2>
              <button
                type="button"
                onClick={() => setEd(null)}
                aria-label="Close modal"
                className="text-slate-300 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 60x60 Royal Marble Floor Tile"
                  className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                  value={ed.name}
                  onChange={(e) => setEd({ ...ed, name: e.target.value })}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                    Category
                  </label>
                  <select
                    className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                    value={ed.category}
                    onChange={(e) => setEd({ ...ed, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                    Availability
                  </label>
                  <select
                    className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                    value={ed.availability}
                    onChange={(e) =>
                      setEd({
                        ...ed,
                        availability: e.target.value as Product['availability'],
                      })
                    }
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Limited">Limited</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Brief product details, finish, or usage..."
                  className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                  value={ed.description}
                  onChange={(e) => setEd({ ...ed, description: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                  Available Sizes (comma separated)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 60x60cm, 80x80cm, 25kg bag"
                  className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                  value={sizesInput}
                  onChange={(e) => setSizesInput(e.target.value)}
                />
              </div>

              {/* Pricing & Featured Toggles */}
              <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded text-[#E63946] focus:ring-[#E63946]"
                      checked={ed.contactForPrice}
                      onChange={(e) =>
                        setEd({ ...ed, contactForPrice: e.target.checked })
                      }
                    />
                    Contact for Price
                  </label>

                  <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded text-[#E63946] focus:ring-[#E63946]"
                      checked={ed.featured}
                      onChange={(e) => setEd({ ...ed, featured: e.target.checked })}
                    />
                    Feature on Home Page
                  </label>
                </div>

                {!ed.contactForPrice && (
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
                      Unit Price (₦)
                    </label>
                    <input
                      type="number"
                      min={0}
                      placeholder="e.g. 12500"
                      className="mt-1 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
                      value={ed.price ?? ''}
                      onChange={(e) =>
                        setEd({
                          ...ed,
                          price: e.target.value === '' ? null : Number(e.target.value),
                        })
                      }
                    />
                  </div>
                )}
              </div>

              {/* Image Upload, Direct URL & Previews */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C] mb-1.5">
                  Product Images (Up to {MAX_PRODUCT_IMAGES}, max 500 KB each)
                </label>

                {editorImages.length > 0 && (
                  <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mb-3">
                    {editorImages.map((image, index) => (
                      <div key={`${image}-${index}`} className="relative aspect-square">
                        <img
                          src={image}
                          alt={`Product image ${index + 1}`}
                          className="w-full h-full rounded-md object-cover border border-slate-200 bg-slate-100"
                        />
                        {index === 0 && (
                          <span className="absolute left-1 bottom-1 rounded bg-[#0B192C]/85 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                            Main
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setEd((prev) => {
                              if (!prev) return null;
                              const images = getEditableImages(prev).filter(
                                (_, imageIndex) => imageIndex !== index
                              );
                              return {
                                ...prev,
                                image: images[0] ?? '',
                                images,
                              };
                            })
                          }
                          aria-label={`Remove image ${index + 1}`}
                          className="absolute right-1 top-1 rounded-full bg-white/90 p-1 text-slate-700 hover:text-red-600 shadow"
                        >
                          <X size={12} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <div className="space-y-3">
                  {/* File Upload Option */}
                  <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-slate-300 hover:border-[#0B192C] rounded-md text-xs font-semibold text-slate-600 hover:text-[#0B192C] cursor-pointer transition-colors">
                    <Upload size={16} />
                    <span>
                      Upload Image Files ({editorImages.length}/{MAX_PRODUCT_IMAGES})
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>

                  {/* Direct Image URL Option */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <LinkIcon
                        size={14}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                      />
                      <input
                        type="url"
                        placeholder="Or paste image URL here..."
                        className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-xs focus:outline-none focus:border-[#0B192C]"
                        value={urlInput}
                        onChange={(e) => setUrlInput(e.target.value)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={handleAddImageUrl}
                      className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-md transition"
                    >
                      Add URL
                    </button>
                  </div>
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Customers can browse these images on the product details page.
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setEd(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#132d4e] rounded-md shadow-sm transition-colors"
              >
                Save Product
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
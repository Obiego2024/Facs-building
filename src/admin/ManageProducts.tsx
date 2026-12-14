// Client-side demo gate only; production access control must be enforced by a backend.
import { useState, type ChangeEvent, type FormEvent } from 'react';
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
  PackagePlus,
  PencilLine,
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { CATEGORIES } from '../data/categories';
import { getProductImages, placeholder, type Product } from '../data/products';

const MAX_PRODUCT_IMAGES = 20;
const MAX_IMAGE_SIZE = 500_000;

const STATUS_STYLES: Record<Product['availability'], string> = {
  'In Stock': 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Limited: 'bg-amber-50 text-amber-700 border-amber-200',
  'Out of Stock': 'bg-red-50 text-[#E63946] border-red-200',
};

const readImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () =>
      typeof reader.result === 'string'
        ? resolve(reader.result)
        : reject(new Error('Could not read this image.'));
    reader.onerror = () => reject(new Error('Could not read this image.'));
    reader.readAsDataURL(file);
  });

const getEditableImages = (product: Product): string[] => {
  const defaultPlaceholder = placeholder('New Product');
  const namedPlaceholder = placeholder(product.name || 'New Product');
  return getProductImages(product).filter(
    (img) => img !== defaultPlaceholder && img !== namedPlaceholder
  );
};

interface ManageProductsProps {
  onLogout: () => void;
}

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

interface ProductFieldsProps {
  draft: Product;
  setDraft: React.Dispatch<React.SetStateAction<Product | null>>;
  sizesText: string;
  setSizesText: (val: string) => void;
  imageUrl: string;
  setImageUrl: (val: string) => void;
  onFileUpload: (e: ChangeEvent<HTMLInputElement>) => void;
  onAddUrl: () => void;
  onRemoveImage: (index: number) => void;
}

/** Shared form inputs used inside the Add and Edit modals */
function ProductFormFields({
  draft,
  setDraft,
  sizesText,
  setSizesText,
  imageUrl,
  setImageUrl,
  onFileUpload,
  onAddUrl,
  onRemoveImage,
}: ProductFieldsProps) {
  const draftImages = getEditableImages(draft);

  return (
    <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
          Product Name *
        </label>
        <input
          type="text"
          required
          placeholder="e.g. 60x60 Royal Marble Floor Tile"
          className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
          value={draft.name}
          onChange={(e) => setDraft({ ...draft, name: e.target.value })}
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
            Category
          </label>
          <select
            className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
            value={draft.category}
            onChange={(e) => setDraft({ ...draft, category: e.target.value })}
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
            value={draft.availability}
            onChange={(e) =>
              setDraft({
                ...draft,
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
          value={draft.description}
          onChange={(e) => setDraft({ ...draft, description: e.target.value })}
        />
      </div>

      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
          Available Sizes (separate with commas)
        </label>
        <input
          type="text"
          placeholder="e.g. 60x60cm, 80x80cm, 25kg bag"
          className="mt-1.5 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
          value={sizesText}
          onChange={(e) => setSizesText(e.target.value)}
        />
      </div>

      {/* Price & Home Page Options */}
      <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] cursor-pointer">
            <input
              type="checkbox"
              className="rounded text-[#E63946] focus:ring-[#E63946]"
              checked={draft.contactForPrice}
              onChange={(e) =>
                setDraft({ ...draft, contactForPrice: e.target.checked })
              }
            />
            Contact for Price
          </label>

          <label className="inline-flex items-center gap-2 text-sm font-medium text-[#0B192C] cursor-pointer">
            <input
              type="checkbox"
              className="rounded text-[#E63946] focus:ring-[#E63946]"
              checked={draft.featured}
              onChange={(e) => setDraft({ ...draft, featured: e.target.checked })}
            />
            Feature on Home Page
          </label>
        </div>

        {!draft.contactForPrice && (
          <div>
            <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C]">
              Unit Price (₦)
            </label>
            <input
              type="number"
              min={0}
              placeholder="e.g. 12500"
              className="mt-1 w-full px-3.5 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:border-[#0B192C]"
              value={draft.price ?? ''}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  price: e.target.value === '' ? null : Number(e.target.value),
                })
              }
            />
          </div>
        )}
      </div>

      {/* Product Images */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wide text-[#0B192C] mb-1.5">
          Product Images (Up to {MAX_PRODUCT_IMAGES}, max 500 KB each)
        </label>

        {draftImages.length > 0 && (
          <div className="grid grid-cols-4 sm:grid-cols-5 gap-2 mb-3">
            {draftImages.map((img, index) => (
              <div key={`${img}-${index}`} className="relative aspect-square">
                <img
                  src={img}
                  alt={`Preview ${index + 1}`}
                  className="w-full h-full rounded-md object-cover border border-slate-200 bg-slate-100"
                />
                {index === 0 && (
                  <span className="absolute left-1 bottom-1 rounded bg-[#0B192C]/85 px-1.5 py-0.5 text-[10px] font-semibold text-white">
                    Main
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveImage(index)}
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
          <label className="flex items-center justify-center gap-2 px-4 py-3 border border-dashed border-slate-300 hover:border-[#0B192C] rounded-md text-xs font-semibold text-slate-600 hover:text-[#0B192C] cursor-pointer transition-colors">
            <Upload size={16} />
            <span>
              Upload Photos ({draftImages.length}/{MAX_PRODUCT_IMAGES})
            </span>
            <input
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={onFileUpload}
            />
          </label>

          <div className="flex gap-2">
            <div className="relative flex-1">
              <LinkIcon
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                type="url"
                placeholder="Or paste an image link..."
                className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-xs focus:outline-none focus:border-[#0B192C]"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
              />
            </div>
            <button
              type="button"
              onClick={onAddUrl}
              className="px-3 py-2 bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold rounded-md transition"
            >
              Add Link
            </button>
          </div>
        </div>

        <p className="mt-2 text-xs text-slate-500">
          The first photo becomes the main image, and shoppers can view all of them on the product page.
        </p>
      </div>
    </div>
  );
}

export default function ManageProducts({ onLogout }: ManageProductsProps) {
  const { products, upsert, remove } = useProducts();

  // Separate states for Add vs Edit modals
  const [newProduct, setNewProduct] = useState<Product | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [sizesText, setSizesText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  // Active draft helper (points to whichever modal is currently open)
  const activeDraft = newProduct ?? editingProduct;
  const setActiveDraft: React.Dispatch<React.SetStateAction<Product | null>> = (
    updater
  ) => {
    if (newProduct) setNewProduct(updater);
    else if (editingProduct) setEditingProduct(updater);
  };

  const openAddModal = () => {
    setEditingProduct(null);
    setNewProduct(createBlankProduct());
    setSizesText('');
    setImageUrl('');
  };

  const openEditModal = (product: Product) => {
    setNewProduct(null);
    setEditingProduct({ ...product });
    setSizesText(product.sizes.join(', '));
    setImageUrl('');
  };

  const closeModals = () => {
    setNewProduct(null);
    setEditingProduct(null);
    setImageUrl('');
  };

  const appendImages = (incoming: string[]) => {
    setActiveDraft((prev) => {
      if (!prev) return null;
      const merged = [...getEditableImages(prev), ...incoming].slice(
        0,
        MAX_PRODUCT_IMAGES
      );
      return { ...prev, image: merged[0] ?? '', images: merged };
    });
  };

  const onFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.currentTarget.files ?? []);
    e.currentTarget.value = '';
    if (!files.length || !activeDraft) return;

    if (files.some((f) => !f.type.startsWith('image/'))) {
      toast.error('Please pick image files only.');
      return;
    }
    if (files.some((f) => f.size > MAX_IMAGE_SIZE)) {
      toast.error('Each image must be 500 KB or smaller.');
      return;
    }

    const currentCount = getEditableImages(activeDraft).length;
    if (currentCount + files.length > MAX_PRODUCT_IMAGES) {
      toast.error(`You can add up to ${MAX_PRODUCT_IMAGES} images per product.`);
      return;
    }

    try {
      const dataUrls = await Promise.all(files.map(readImageFile));
      appendImages(dataUrls);
      toast.success(
        files.length === 1 ? 'Image added!' : `${files.length} images added!`
      );
    } catch {
      toast.error('Could not load those images. Try again.');
    }
  };

  const onAddUrl = () => {
    const trimmed = imageUrl.trim();
    if (!trimmed || !activeDraft) return;

    if (getEditableImages(activeDraft).length >= MAX_PRODUCT_IMAGES) {
      toast.error(`You can add up to ${MAX_PRODUCT_IMAGES} images per product.`);
      return;
    }

    appendImages([trimmed]);
    setImageUrl('');
    toast.success('Image link added!');
  };

  const onRemoveImage = (indexToRemove: number) => {
    setActiveDraft((prev) => {
      if (!prev) return null;
      const remaining = getEditableImages(prev).filter(
        (_, idx) => idx !== indexToRemove
      );
      return { ...prev, image: remaining[0] ?? '', images: remaining };
    });
  };

  const buildSanitizedProduct = (draft: Product): Product | null => {
    const cleanName = draft.name.trim();
    if (!cleanName) {
      toast.error('Please enter a product name.');
      return null;
    }

    const sizes = sizesText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const images = getEditableImages(draft).slice(0, MAX_PRODUCT_IMAGES);
    const finalImages = images.length ? images : [placeholder(cleanName)];

    return {
      ...draft,
      name: cleanName,
      description: draft.description.trim(),
      image: finalImages[0],
      images: finalImages,
      sizes,
      price: draft.contactForPrice ? null : draft.price,
    };
  };

  // 1. Dedicated handler for Creating a New Product
  const handleCreateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!newProduct) return;

    const created = buildSanitizedProduct(newProduct);
    if (!created) return;

    upsert({ ...created, createdAt: Date.now() });
    toast.success(`"${created.name}" added to inventory!`);
    closeModals();
  };

  // 2. Dedicated handler for Updating an Existing Product
  const handleUpdateProduct = (e: FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    const updated = buildSanitizedProduct(editingProduct);
    if (!updated) return;

    upsert(updated);
    toast.success(`Changes to "${updated.name}" saved!`);
    closeModals();
  };

  const onDelete = (product: Product) => {
    if (!window.confirm(`Remove "${product.name}" from inventory?`)) return;
    remove(product.id);
    toast.success('Product removed.');
  };

  const visibleProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  const summaryCards = [
    { label: 'Total Products', value: products.length },
    { label: 'Categories', value: CATEGORIES.length },
    { label: 'Featured Items', value: products.filter((p) => p.featured).length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-[#0B192C]">
      {/* Top Bar */}
      <header className="bg-[#0B192C] text-white px-4 sm:px-5 py-3 min-h-16 flex flex-wrap items-center justify-between gap-3 shadow-sm">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <span className="font-display font-bold tracking-wide text-base sm:text-lg">
            FACS <span className="text-[#E63946]">ADMIN</span>
          </span>
          <span className="text-[11px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded bg-white/10 text-slate-300">
            welcome back
          </span>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
        >
          View Live Site <ExternalLink size={14} />
        </Link>
        <button
          type="button"
          onClick={onLogout}
          className="text-xs sm:text-sm font-semibold text-slate-200 hover:text-white transition-colors"
        >
          Log Out
        </button>
      </header>

      <main className="max-w-6xl mx-auto px-3 py-5 sm:p-5 md:py-8">
        {/* Quick Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {summaryCards.map((card) => (
            <div
              key={card.label}
              className="bg-white p-4 sm:p-5 rounded-lg border border-slate-200/80 border-t-4 border-t-[#E63946] shadow-sm"
            >
              <p className="text-3xl font-bold text-[#0B192C]">{card.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mt-1">
                {card.label}
              </p>
            </div>
          ))}
        </div>

        {/* Search & Add Button */}
        <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              size={16}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
            />
            <input
              type="text"
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-md text-sm text-[#0B192C] placeholder:text-slate-400 focus:outline-none focus:border-[#0B192C] focus:ring-2 focus:ring-[#0B192C]/15 transition-colors"
              placeholder="Search products by name..."
              aria-label="Search products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button
            type="button"
            onClick={openAddModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#E63946] hover:bg-[#d62828] text-white text-sm font-semibold rounded-md shadow-sm transition-colors shrink-0"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>

        {/* Mobile product cards */}
        <div className="md:hidden mt-5 space-y-3">
          {visibleProducts.length > 0 ? (
            visibleProducts.map((product) => (
              <article
                key={product.id}
                className="bg-white rounded-lg border border-slate-200 shadow-sm p-3"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 rounded-md object-cover border border-slate-200 bg-slate-100 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start gap-1.5">
                      <h3 className="font-semibold text-sm text-[#0B192C] break-words">
                        {product.name}
                      </h3>
                      {product.featured && (
                        <Star size={14} className="text-amber-500 fill-amber-500 shrink-0 mt-0.5" aria-label="Featured product" />
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{product.category}</p>
                    <p className="text-sm font-semibold text-[#0B192C] mt-2">
                      {product.contactForPrice || product.price == null
                        ? 'Contact for Price'
                        : `₦${product.price.toLocaleString()}`}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 mt-3 pt-3 border-t border-slate-100">
                  <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[product.availability]}`}>
                    {product.availability}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditModal(product)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] px-3 py-2 rounded hover:bg-slate-100"
                    >
                      <Edit2 size={14} /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#E63946] px-3 py-2 rounded hover:bg-red-50"
                    >
                      <Trash2 size={14} /> Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="bg-white rounded-lg border border-slate-200 py-10 px-4 text-center text-sm text-slate-500">
              No products match &ldquo;{searchQuery}&rdquo;.
            </div>
          )}
        </div>

        {/* Products Table */}
        <div className="mt-5 bg-white rounded-lg border border-slate-200/80 shadow-sm overflow-hidden">
          <div className="hidden md:block overflow-x-auto">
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
                {visibleProducts.length > 0 ? (
                  visibleProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="hover:bg-slate-50/80 transition-colors"
                    >
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-10 h-10 rounded object-cover border border-slate-200 bg-slate-100 shrink-0"
                          />
                          <div>
                            <div className="font-semibold text-[#0B192C] flex items-center gap-1.5">
                              <span>{product.name}</span>
                              {product.featured && (
                                <Star
                                  size={14}
                                  className="text-amber-500 fill-amber-500 shrink-0"
                                  aria-label="Featured product"
                                />
                              )}
                            </div>
                            {product.sizes.length > 0 && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                {product.sizes.join(', ')}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600 font-medium">
                        {product.category}
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-[#0B192C]">
                        {product.contactForPrice || product.price == null
                          ? 'Contact for Price'
                          : `₦${product.price.toLocaleString()}`}
                      </td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                            STATUS_STYLES[product.availability]
                          }`}
                        >
                          {product.availability}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openEditModal(product)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B192C] hover:text-[#E63946] px-2.5 py-1.5 rounded hover:bg-slate-100 transition-colors mr-1"
                        >
                          <Edit2 size={14} /> Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(product)}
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
                      No products match &ldquo;{searchQuery}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* =========================================================
          FORM 1: ADD NEW PRODUCT MODAL
         ========================================================= */}
      {newProduct && (
        <div
          className="fixed inset-0 bg-[#0B192C]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-product-modal-title"
        >
          <form
            onSubmit={handleCreateProduct}
            className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-slate-200 w-full max-w-lg max-h-[94dvh] sm:max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Add Header */}
            <div className="px-4 sm:px-6 py-4 bg-[#E63946] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <PackagePlus size={20} />
                <div>
                  <h2 id="add-product-modal-title" className="text-lg font-bold leading-tight">
                    Add New Product
                  </h2>
                  <p className="text-xs text-red-100">
                    Create a new listing in your store catalog
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close add product modal"
                className="text-red-100 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <ProductFormFields
              draft={newProduct}
              setDraft={setNewProduct}
              sizesText={sizesText}
              setSizesText={setSizesText}
              imageUrl={imageUrl}
              setImageUrl={setImageUrl}
              onFileUpload={onFileUpload}
              onAddUrl={onAddUrl}
              onRemoveImage={onRemoveImage}
            />

            {/* Add Footer */}
            <div className="px-4 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
              <button
                type="button"
                onClick={closeModals}
                className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 sm:py-2 text-xs font-semibold text-white bg-[#E63946] hover:bg-[#d62828] rounded-md shadow-sm transition-colors"
              >
                <Plus size={15} /> Create Product
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =========================================================
          FORM 2: EDIT EXISTING PRODUCT MODAL
         ========================================================= */}
      {editingProduct && (
        <div
          className="fixed inset-0 bg-[#0B192C]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 z-50"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-product-modal-title"
        >
          <form
            onSubmit={handleUpdateProduct}
            className="bg-white rounded-t-2xl sm:rounded-xl shadow-xl border border-slate-200 w-full max-w-lg max-h-[94dvh] sm:max-h-[90vh] flex flex-col overflow-hidden"
          >
            {/* Edit Header */}
            <div className="px-4 sm:px-6 py-4 bg-[#0B192C] text-white flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <PencilLine size={20} className="text-[#E63946]" />
                <div>
                  <h2 id="edit-product-modal-title" className="text-lg font-bold leading-tight">
                    Edit Product
                  </h2>
                  <p className="text-xs text-slate-300">
                    Updating ID: {editingProduct.id.slice(0, 8)}...
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModals}
                aria-label="Close edit product modal"
                className="text-slate-300 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <ProductFormFields
              draft={editingProduct}
              setDraft={setEditingProduct}
              sizesText={sizesText}
              setSizesText={setSizesText}
              imageUrl={imageUrl}
              setImageUrl={setImageUrl}
              onFileUpload={onFileUpload}
              onAddUrl={onAddUrl}
              onRemoveImage={onRemoveImage}
            />

            {/* Edit Footer */}
            <div className="px-4 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onDelete(editingProduct);
                  closeModals();
                }}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold text-[#E63946] hover:bg-red-50 rounded-md transition-colors"
              >
                <Trash2 size={14} /> Delete Product
              </button>
              <div className="flex flex-col-reverse sm:flex-row gap-2 sm:gap-3">
                <button
                  type="button"
                  onClick={closeModals}
                  className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 rounded-md transition-colors"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="w-full sm:w-auto px-5 py-2.5 sm:py-2 text-xs font-semibold text-white bg-[#0B192C] hover:bg-[#132d4e] rounded-md shadow-sm transition-colors"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
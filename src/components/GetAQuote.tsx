import React, { useEffect, useState } from "react";
import { CATEGORIES, type Product } from "../data/products";
import { useProducts } from "../context/ProductContext";
import { waLink } from "../utils/whatsapp";

interface QuoteItem {
  id: string;
  productId: string;
  productName: string;
  size: string;
  quantity: number;
}

export const GetAQuote: React.FC = () => {
  const { products } = useProducts();
  // Filter out "All Products" for the product dropdown
  const productCategories = CATEGORIES.filter((cat) => cat !== "All Products");

  // Selection state
  const [selectedCategory, setSelectedCategory] = useState<string>(productCategories[0]);
  const filteredProducts = products.filter((p) => p.category === selectedCategory);

  const [selectedProductId, setSelectedProductId] = useState<string>(
    filteredProducts[0]?.id || ""
  );
  const currentProduct: Product | undefined = products.find(
    (p) => p.id === selectedProductId
  );

  const [selectedSize, setSelectedSize] = useState<string>(
    currentProduct?.sizes[0] || "Standard"
  );
  const [quantity, setQuantity] = useState<number>(1);

  // Custom / Other building material input state
  const [customItemName, setCustomItemName] = useState("");
  const [customItemSpec, setCustomItemSpec] = useState("");
  const [customItemQty, setCustomItemQty] = useState<number>(1);

  // Quote Cart & Customer Details
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.title = "Request an Order | FACS BUILDINGS";
  }, []);

  useEffect(() => {
    const firstInCategory = products.find((product) => product.category === selectedCategory);
    if (!firstInCategory) {
      setSelectedProductId("");
      setSelectedSize("Standard");
      return;
    }
    if (!products.some((product) => product.id === selectedProductId)) {
      setSelectedProductId(firstInCategory.id);
      setSelectedSize(firstInCategory.sizes[0] || "Standard");
    }
  }, [products, selectedCategory, selectedProductId]);

  // Update product & default size when category changes
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    const firstInCat = products.find((p) => p.category === category);
    if (firstInCat) {
      setSelectedProductId(firstInCat.id);
      setSelectedSize(firstInCat.sizes[0] || "Standard");
    }
  };

  // Update default size when product changes
  const handleProductChange = (productId: string) => {
    setSelectedProductId(productId);
    const prod = products.find((p) => p.id === productId);
    setSelectedSize(prod?.sizes[0] || "Standard");
  };

  // Add catalog item to quote list
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProduct || quantity < 1) return;

    const existingIndex = quoteItems.findIndex(
      (item) =>
        item.productId === currentProduct.id && item.size === selectedSize
    );

    if (existingIndex > -1) {
      const updated = [...quoteItems];
      updated[existingIndex].quantity += quantity;
      setQuoteItems(updated);
    } else {
      setQuoteItems([
        ...quoteItems,
        {
          id: `${currentProduct.id}-${selectedSize}-${Date.now()}`,
          productId: currentProduct.id,
          productName: currentProduct.name,
          size: selectedSize,
          quantity,
        },
      ]);
    }
    setQuantity(1);
  };

  // Add custom / other building material to quote list
  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customItemName.trim() || customItemQty < 1) return;

    const customId = `custom-${Date.now()}`;
    setQuoteItems([
      ...quoteItems,
      {
        id: customId,
        productId: customId,
        productName: customItemName.trim(),
        size: customItemSpec.trim() || "Standard",
        quantity: customItemQty,
      },
    ]);

    // Reset custom inputs
    setCustomItemName("");
    setCustomItemSpec("");
    setCustomItemQty(1);
  };

  const handleRemoveItem = (id: string) => {
    setQuoteItems(quoteItems.filter((item) => item.id !== id));
  };

  // Format message for WhatsApp / Email submission
  const buildQuoteSummary = () => {
    const itemsText = quoteItems
      .map(
        (item, index) =>
          `${index + 1}. ${item.productName} (${item.size}) — Qty: ${item.quantity}`
      )
      .join("\n");

    return (
      `Hello, I would like to request an order/quote for the following building materials:\n\n` +
      `*Name:* ${customerName}\n` +
      `*Phone:* ${phone}\n` +
      (email ? `*Email:* ${email}\n` : "") +
      `*Delivery Location:* ${deliveryLocation || "Not specified"}\n\n` +
      `*Items Requested:*\n${itemsText}\n\n` +
      (notes ? `*Additional Notes:* ${notes}` : "")
    );
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (quoteItems.length === 0) return;

    window.open(waLink(buildQuoteSummary()), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-gray-100">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Request an Order</h2>
        <p className="text-gray-600 text-sm mt-1">
          Select catalog products or add any other building materials you need, and our sales team will send you current pricing and availability.
        </p>
      </div>

      {/* Step 1: Product Selector (Main Inventory) */}
      <form onSubmit={handleAddItem} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-4">
        <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide mb-3">
          1A. Select From Our Catalog
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value)}
              className="w-full rounded-md border border-[#d62828] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            >
              {productCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Product */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Product
            </label>
            <select
              value={selectedProductId}
              onChange={(e) => handleProductChange(e.target.value)}
              className="w-full rounded-md border border-[#d62828] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            >
              {filteredProducts.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          {/* Size / Packaging */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Size / Packaging
            </label>
            {currentProduct && currentProduct.sizes.length > 0 ? (
              <select
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full rounded-md border border-[#d62828] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
              >
                {currentProduct.sizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                disabled
                value="Standard"
                className="w-full rounded-md border border-[#d62828] bg-gray-100 px-3 py-2 text-sm text-gray-500"
              />
            )}
          </div>

          {/* Quantity & Add Button */}
          <div className="flex items-end gap-2">
            <div className="w-24">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Qty
              </label>
              <input
                type="number"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-md border border-[#d62828] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
              />
            </div>
            <button
              type="submit"
              className="flex-1 bg-[#E63946] hover:bg-[#d62828] text-white font-medium text-sm py-2 px-4 rounded-md transition"
            >
              + Add
            </button>
          </div>
        </div>
      </form>

      {/* Step 1B: Add Any Other Building Material */}
      <form onSubmit={handleAddCustomItem} className="bg-gray-50 p-4 rounded-lg border border-gray-200 mb-6">
        <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide mb-1">
          1B. Need Other Building Materials? (Custom Request)
        </h3>
        <p className="text-xs text-gray-500 mb-3">
          Type in any other building material, hardware, or supplies you need that are not listed above.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Material Name */}
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Material Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Iron Rods, Cement, Roofing sheets..."
              value={customItemName}
              onChange={(e) => setCustomItemName(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>

          {/* Size / Spec */}
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Size / Specification
            </label>
            <input
              type="text"
              placeholder="e.g. 12mm, Dangote, Longspan..."
              value={customItemSpec}
              onChange={(e) => setCustomItemSpec(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>

          {/* Quantity & Add Button */}
          <div className="flex items-end gap-2">
            <div className="w-24">
              <label className="block text-xs font-medium text-gray-700 mb-1">
                Qty
              </label>
              <input
                type="number"
                min={1}
                value={customItemQty}
                onChange={(e) => setCustomItemQty(Math.max(1, Number(e.target.value)))}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
              />
            </div>
            <button
              type="submit"
              disabled={!customItemName.trim()}
              className="flex-1 bg-gray-800 hover:bg-gray-900 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium text-sm py-2 px-4 rounded-md transition"
            >
              + Add Custom
            </button>
          </div>
        </div>
      </form>

      {/* Step 2: Selected Items List */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide mb-3">
          2. Your Order List ({quoteItems.length})
        </h3>

        {quoteItems.length === 0 ? (
          <div className="text-center py-6 border-2 border-dashed border-gray-200 rounded-lg text-gray-500 text-sm">
            No items added yet. Choose from our catalog or add custom building materials above.
          </div>
        ) : (
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 border-b border-gray-200 text-gray-700">
                <tr>
                  <th className="py-2.5 px-4 font-medium">Material</th>
                  <th className="py-2.5 px-4 font-medium">Size / Spec</th>
                  <th className="py-2.5 px-4 font-medium">Quantity</th>
                  <th className="py-2.5 px-4 text-right font-medium">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {quoteItems.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 px-4 font-medium text-gray-900">
                      {item.productName}
                    </td>
                    <td className="py-3 px-4 text-gray-600">{item.size}</td>
                    <td className="py-3 px-4 text-gray-900">{item.quantity}</td>
                    <td className="py-3 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-red-600 hover:text-red-800 text-xs font-medium"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Step 3: Contact & Delivery Information */}
      <form onSubmit={handleWhatsAppSubmit} className="space-y-4">
        <h3 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
          3. Contact & Delivery Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Full Name / Company Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Chinedu Okafor / BuildRight Ltd"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              required
              placeholder="e.g. 0803 123 4567"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Email Address (Optional)
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">
              Site / Delivery Location *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Onitsha, Awka, Asaba..."
              value={deliveryLocation}
              onChange={(e) => setDeliveryLocation(e.target.value)}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-700 mb-1">
            Additional Notes (Preferred tile colours, door finishes, urgency, etc.)
          </label>
          <textarea
            rows={3}
            placeholder="Let us know if you need specific tile designs, wholesale rates, or site delivery..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[rgb(224,29,29)]"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#d62828]">
            Prices are confirmed based on current stock and delivery distance.
          </p>

          <button
            type="submit"
            disabled={quoteItems.length === 0}
            className="w-full sm:w-auto bg-[#E63946] hover:bg-[#d62828] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold py-2.5 px-6 rounded-md transition"
          >
            Send Order Request via WhatsApp
          </button>
        </div>

        {submitted && (
          <p className="text-sm text-green-700 bg-green-50 border border-green-200 rounded-md p-3">
            Your Order summary has been prepared! If WhatsApp didn't open automatically, please ensure pop-ups are allowed.
          </p>
        )}
      </form>
    </section>
  );
};
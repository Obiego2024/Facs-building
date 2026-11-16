export const WHATSAPP_NUMBER = "2348108206999";

// Generate WhatsApp enquiry link
export const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

// Product enquiry message
export const productMsg = (name: string) =>
  `Hello FACS BUILDINGS,

I visited your website and I am interested in your ${name}.

I would appreciate it if you could provide me with more information about this product, including available sizes, designs, specifications, and your latest prices.

Please also let me know if this product is currently available.

Thank you. I look forward to your response.

FACS BUILDINGS – Building Quality, Delivering Excellence.`;

// General business enquiry message
export const generalMsg = `Hello FACS BUILDINGS,

I visited your website and would like to make an enquiry about your building materials and available products.

Kindly provide me with more information about your products, current prices, availability, and how I can place an order.

I look forward to doing business with you.

Thank you.

FACS BUILDINGS – Building Quality, Delivering Excellence.`;

// Bulk purchase enquiry message
export const bulkOrderMsg = (name: string) =>
  `Hello FACS BUILDINGS,

I am interested in purchasing ${name} in bulk.

Kindly provide your wholesale prices, available quantities, delivery options, and any discounts available for bulk purchases.

Thank you. I look forward to your response.`;

// Customer quotation request
export const quotationMsg = () =>
  `Hello FACS BUILDINGS,

I would like to request a quotation for some building materials.

Please let me know how I can share my required products, quantities, and specifications to receive a detailed quotation.

Thank you.`;
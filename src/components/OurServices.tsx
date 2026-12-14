import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  features: string[];
  icon: string;
}

const SERVICES_DATA: ServiceItem[] = [
  {
    id: "s0",
    title: "All Kinds of Building Materials",
    category: "General Supply",
    description:
      "Beyond our specialized finishing lines, we are a one-stop shop dealing in all kinds of general building and construction materials for residential, commercial, and industrial projects.",
    features: [
      "Complete sourcing for structural, finishing, and hardware supplies",
      "Wholesale and retail supply tailored to contractors and homeowners",
      "Reliable stock availability for full-scale construction projects",
    ],
    icon: "🏗️",
  },
  {
    id: "s1",
    title: "Porcelain & Ceramic Tiles Supply",
    category: "Tiles",
    description:
      "We supply high-grade porcelain floor tiles and ceramic wall tiles in modern designs, sizes, and finishes for residential and commercial spaces.",
    features: [
      "Assorted sizes (60x60cm, 80x80cm, 120x60cm, 30x60cm)",
      "High-gloss and matte options for kitchens, bathrooms, and living areas",
      "Durable, scratch-resistant, and premium aesthetic quality",
    ],
    icon: "🏠",
  },
  {
    id: "s2",
    title: "Interior & Security Doors",
    category: "Doors",
    description:
      "Secure your property and enhance your interior décor with our heavy-duty security doors and stylish interior flush & panel doors.",
    features: [
      "Reinforced heavy-duty security doors for main entrances",
      "Assorted wood finishes and modern interior panel designs",
      "Built for durability, high security, and elegance",
    ],
    icon: "🚪",
  },
  {
    id: "s3",
    title: "POP & Ceiling Materials",
    category: "POP & Ceilings",
    description:
      "Complete ceiling solutions including quality POP cement, finishing sponges (filas), and lightweight PVC ceiling panels for professional architectural finishes.",
    features: [
      "Quality POP cement for seamless ceilings, cornices, and mouldings",
      "POP sponges and smooth finishing materials",
      "Water-resistant and lightweight PVC ceiling panels in varied patterns",
    ],
    icon: "✨",
  },
  {
    id: "s4",
    title: "Tiling Adhesives & Waterproofing",
    category: "Tiling Adhesives",
    description:
      "Ensure long-lasting installations with high-bond tiling gum, specialized adhesives, waterproofing waterseal compounds, and white cement.",
    features: [
      "High-bond tile adhesives for secure indoor and outdoor placement",
      "Waterseal waterproofing compounds for moisture protection",
      "Clean white cement for professional grout and finishing work",
    ],
    icon: "🛡️",
  },
  {
    id: "s5",
    title: "Industrial & Domestic Cleaning Chemicals",
    category: "Cleaning Chemicals",
    description:
      "Keep surfaces spotless and maintain your tiles post-installation with our raw and diluted industrial-grade and domestic cleaning chemicals.",
    features: [
      "Specialized tile-washing and stain-removal solutions",
      "Surface maintenance chemicals for long-lasting shine",
      "Available for both heavy-duty industrial and domestic use",
    ],
    icon: "🧪",
  },
  {
    id: "s6",
    title: "Site Delivery & Consultation",
    category: "Value Added",
    description:
      "Get expert material estimation, professional advice on product selection, and reliable logistics to deliver your building materials straight to your project site.",
    features: [
      "Accurate quantity estimation based on your architectural measurements",
      "Prompt delivery support to your building site",
      "Expert guidance on material matching, durability, and maintenance",
    ],
    icon: "🚚",
  },
];

export const OurServices: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-12 bg-white">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-amber-600 font-semibold text-xs tracking-widest uppercase bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
          What We Offer
        </span>
        <h2 className="text-3xl font-bold text-gray-900 mt-3">
          Our Products & Professional Services
        </h2>
        <p className="text-gray-600 text-sm mt-2">
          We deal in all kinds of building materials—from structural supplies, premium tiles, and security doors to POP materials, adhesives, and direct site delivery.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES_DATA.map((service) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="bg-gray-50 rounded-xl p-6 border border-gray-200 hover:border-amber-500 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="text-3xl p-2 bg-white rounded-lg shadow-sm border border-gray-100">
                  {service.icon}
                </span>
                <span className="text-xs font-medium text-amber-700 bg-amber-100/70 px-2.5 py-1 rounded-full">
                  {service.category}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {service.title}
              </h3>

              <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                {service.description}
              </p>

              <ul className="space-y-2 mb-6">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-xs text-gray-700">
                    <span className="text-amber-600 font-bold mr-2">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Available In-Store
              </span>
              <Link
                to="/getAQuote"
                className="text-xs font-medium text-amber-600 hover:text-amber-700 hover:underline"
              >
                Request Order →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom CTA Banner */}
      <div className="mt-16 bg-gray-900 text-white rounded-2xl p-8 md:p-12 text-center relative overflow-hidden shadow-xl">
        <div className="relative z-10 max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold mb-3">
            Ready to Start Your Building Project?
          </h3>
          <p className="text-gray-300 text-sm mb-6">
            Whether you need specific finishing items or bulk general building materials, contact our sales team today for current price quotes and availability.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/getAQuote"
              className="w-full sm:w-auto bg-[#E63946] hover:bg-[#d62828] text-white font-semibold py-3 px-8 rounded-lg text-sm transition shadow-md"
            >
              Make an Order 
            </Link>
            <a
              href="tel:+2349076332269"
              className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-8 rounded-lg text-sm transition border border-white/20"
            >
              Call Our Office
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
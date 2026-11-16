import porcelainFloorTiles from "../assets/porcelainFloorTiles1.jpg";
import porcelainFloorTiles2 from "../assets/porcelainFloorTiles2.jpg";
import porcelainFloorTiles3 from "../assets/porcelainFloorTiles3.jpg";
import ceramicWallTiles from "../assets/ceramicWallTiles2.jpg";
import ceramicWallTiles1 from "../assets/ceramicWallTiles1.webp";
import ceramicWallTiles3 from "../assets/ceramicWallTiles3.jpg";
import interiorDoors from "../assets/interiorDoors1.jpg";
import interiorDoors2 from "../assets/interiorDoors2.jpg";
import interiorDoors3 from "../assets/interiorDoors3.jpg";
import securityDoors from "../assets/securityDoors1.jpg";
import securityDoors2 from "../assets/securityDoors2.jpg";
import securityDoors3 from "../assets/securityDoors3.jpg";
import door1 from "../assets/door1.webp";
import door2 from "../assets/door2.jpg";
import popCement from "../assets/popCement1.jpg";
import popCement2 from "../assets/popCement2.jpg";
import popCement3 from "../assets/popCement3.jpg";
import popSponge from "../assets/popSponge1.jpg";
import popSponge2 from "../assets/popSponge2.jpg";
import popSponge3 from "../assets/popSponge3.jpg";
import pvcCeiling from "../assets/pvcCeiling1.jpg";
import pvcCeiling2 from "../assets/pvcCeiling2.jpg";
import pvcCeiling3 from "../assets/pvcCeiling3.jpg";
import tilingAdhesive from "../assets/tilingAdhesive1.jpg";
import tilingAdhesive2 from "../assets/tilingAdhesive2.jpg";
import tilingAdhesive3 from "../assets/tilingAdhesive3b.jpg";
import waterseal from "../assets/waterseal1.jpg";
import waterseal2 from "../assets/waterseal2.webp";
import waterseal3 from "../assets/waterseal3.webp";
import cleaningChemicals from "../assets/cleaningChemicals1.jpg";
import cleaningChemicals2 from "../assets/cleaningChemicals2.jpg";
import cleaningChemicals3 from "../assets/cleaningChemicals3.jpg";
import tiles2 from "../assets/tiles2.jpg";
import tiles3 from "../assets/tiles3.jpg";

export type Availability = "In Stock" | "Limited" | "Out of Stock";

export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  images?: string[];
  sizes: string[];
  price: number | null;
  contactForPrice: boolean;
  featured: boolean;
  availability: Availability;
  createdAt: number;
}

export const placeholder = (label: string): string => {
  const safeLabel = label.replace(/[<>&'"]/g, (character) => {
    const entities: Record<string, string> = {
      "<": "&lt;",
      ">": "&gt;",
      "&": "&amp;",
      "'": "&apos;",
      '"': "&quot;",
    };
    return entities[character];
  });
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480"><rect width="640" height="480" fill="#f1f5f9"/><text x="320" y="250" fill="#64748b" font-family="Arial,sans-serif" font-size="24" text-anchor="middle">${safeLabel}</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

const CATEGORY_FALLBACK_IMAGES: Record<string, string> = {
  Tiles: porcelainFloorTiles,
  Doors: interiorDoors,
  "POP & Ceilings": popCement,
  "Tiling Adhesives": tilingAdhesive,
  "Cleaning Chemicals": cleaningChemicals,
};

export const getProductImages = (product: Product): string[] => {
  const images = [
    ...new Set(
      [product.image, ...(product.images ?? [])].filter(
        (image): image is string => typeof image === "string" && image.trim().length > 0
      )
    ),
  ].slice(0, 6);

  return images.length > 0
    ? images
    : [CATEGORY_FALLBACK_IMAGES[product.category] ?? porcelainFloorTiles];
};

export const CATEGORIES = [
  "All Products",
  "Tiles",
  "Doors",
  "POP & Ceilings",
  "Tiling Adhesives",
  "Cleaning Chemicals",
];

export const SEED: Product[] = [
  {
    id: "t1",
    name: "Porcelain Floor Tiles",
    category: "Tiles",
    description:
      "Durable porcelain floor tiles available in assorted colours, sizes, and modern designs. Perfect for residential and commercial spaces.",
    image: porcelainFloorTiles,
    images: [porcelainFloorTiles, porcelainFloorTiles2, porcelainFloorTiles3, tiles2, tiles3],
    sizes: ["60x60cm", "80x80cm", "120x60cm"],
    price: null,
    contactForPrice: true,
    featured: true,
    availability: "In Stock",
    createdAt: Date.now(),
  },
  {
    id: "t2",
    name: "Ceramic Wall Tiles",
    category: "Tiles",
    description:
      "High-gloss and matte ceramic wall tiles for kitchens, bathrooms, and beautiful interior spaces.",
    image: ceramicWallTiles,
    images: [ceramicWallTiles, ceramicWallTiles1, ceramicWallTiles3],
    sizes: ["30x60cm", "40x40cm"],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 1000,
  },
  {
    id: "d1",
    name: "Interior Flush & Panel Doors",
    category: "Doors",
    description:
      "Stylish interior doors available in a wide range of wood finishes and modern designs.",
    image: interiorDoors,
    images: [interiorDoors, interiorDoors2, interiorDoors3, door1, door2],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: true,
    availability: "In Stock",
    createdAt: Date.now() - 2000,
  },
  {
    id: "d2",
    name: "Heavy-Duty Security Doors",
    category: "Doors",
    description:
      "Strong reinforced security doors suitable for residential and commercial entrances.",
    image: securityDoors,
    images: [securityDoors, securityDoors2, securityDoors3],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 3000,
  },
  {
    id: "p1",
    name: "POP Cement",
    category: "POP & Ceilings",
    description:
      "Quality POP cement for seamless ceilings, cornices, mouldings, and professional wall finishing.",
    image: popCement,
    images: [popCement, popCement2, popCement3],
    sizes: ["25kg bag", "40kg bag"],
    price: null,
    contactForPrice: true,
    featured: true,
    availability: "In Stock",
    createdAt: Date.now() - 4000,
  },
  {
    id: "p2",
    name: "POP Sponge (Filas)",
    category: "POP & Ceilings",
    description:
      "Quality POP sponge and finishing materials for smooth and durable ceiling installations.",
    image: popSponge,
    images: [popSponge, popSponge2, popSponge3],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 5000,
  },
  {
    id: "p3",
    name: "PVC Ceiling Panels",
    category: "POP & Ceilings",
    description:
      "Lightweight PVC ceiling panels available in different patterns and designs.",
    image: pvcCeiling,
    images: [pvcCeiling, pvcCeiling2, pvcCeiling3],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 6000,
  },
  {
    id: "a1",
    name: "Tiling Adhesive & Gum",
    category: "Tiling Adhesives",
    description:
      "High-bond tiling adhesive and gum for secure indoor and outdoor tile installation.",
    image: tilingAdhesive,
    images: [tilingAdhesive, tilingAdhesive2, tilingAdhesive3],
    sizes: ["20kg bag", "25kg bag"],
    price: null,
    contactForPrice: true,
    featured: true,
    availability: "In Stock",
    createdAt: Date.now() - 7000,
  },
  {
    id: "a2",
    name: "Waterseal & White Cement",
    category: "Tiling Adhesives",
    description:
      "Waterproofing compound and white cement for moisture protection and clean finishing.",
    image: waterseal,
    images: [waterseal, waterseal2, waterseal3],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 8000,
  },
  {
    id: "c1",
    name: "Industrial & Domestic Cleaning Chemicals",
    category: "Cleaning Chemicals",
    description:
      "Raw and diluted cleaning chemicals for tile washing, surface maintenance, and general cleaning.",
    image: cleaningChemicals,
    images: [cleaningChemicals, cleaningChemicals2, cleaningChemicals3],
    sizes: [],
    price: null,
    contactForPrice: true,
    featured: false,
    availability: "In Stock",
    createdAt: Date.now() - 9000,
  },
];
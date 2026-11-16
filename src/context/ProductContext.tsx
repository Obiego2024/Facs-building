import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";

import type { ReactNode } from "react";
import { getProductImages, type Product } from "../data/products";

import { SEED } from "../data/products";
import { load, save } from "../utils/storage";

const STORAGE_KEY = "facs_products";

interface ProductContextType {
  products: Product[];
  upsert: (product: Product) => void;
  remove: (id: string) => void;
  reset: () => void;
}

const ProductContext = createContext<ProductContextType | null>(null);

export const useProducts = (): ProductContextType => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error("useProducts must be used within a ProductProvider");
  }

  return context;
};

interface ProductProviderProps {
  children: ReactNode;
}

export function ProductProvider({ children }: ProductProviderProps) {
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = load<Product[]>(STORAGE_KEY, SEED);

    if (!Array.isArray(saved) || saved.length === 0) {
      return SEED;
    }

    return saved.map((product) => {
      const seedProduct = SEED.find((seed) => seed.id === product.id);
      const savedImages = product.images?.length
        ? product.images
        : seedProduct?.images ?? [];
      const normalized = {
        ...product,
        images: [product.image, ...savedImages].filter(Boolean).slice(0, 6),
      };
      const images = getProductImages(normalized);

      return { ...normalized, image: images[0], images };
    });
  });

  useEffect(() => {
    save(STORAGE_KEY, products);
  }, [products]);

  const upsert = useCallback((product: Product) => {
    setProducts((previousProducts) => {
      const exists = previousProducts.some(
        (item) => item.id === product.id
      );

      return exists
        ? previousProducts.map((item) =>
            item.id === product.id ? product : item
          )
        : [product, ...previousProducts];
    });
  }, []);

  const remove = useCallback((id: string) => {
    setProducts((previousProducts) =>
      previousProducts.filter((item) => item.id !== id)
    );
  }, []);

  const reset = useCallback(() => {
    setProducts(SEED);
  }, []);

  const value = useMemo(
    () => ({
      products,
      upsert,
      remove,
      reset,
    }),
    [products, upsert, remove, reset]
  );

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}
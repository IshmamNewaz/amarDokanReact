"use client";
import React, { createContext, useContext, useEffect, useState, useMemo } from "react";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  badge?: string;
}

interface ProductsContextType {
  products: Product[];
  categories: string[];
  loading: boolean;
  totalCount: number;
  refreshProducts: (start?: number, count?: number) => Promise<void>;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

export const ProductsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  // 🔹 Load paginated products
  const refreshProducts = async (start: number = 0, count: number = 10) => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/products/get?start=${start}&count=${count}`);
      const data = await res.json();
      setProducts(data || []);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Load all products ONCE to extract categories
  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/products/read`);
        const data = await res.json();
        setAllProducts(data || []);
        setTotalCount(data.length);
      } catch (error) {
        console.error("Error fetching all products:", error);
      }
    };

    fetchAllProducts();
    refreshProducts(); // load first 10 on page load
  }, []);

  // 🔹 Categories (memoized, computed once when allProducts changes)
  const categories = useMemo(() => {
    const cats = Array.from(new Set(allProducts.map((p) => p.category)));
    return ["All", ...cats];
  }, [allProducts]);

  return (
    <ProductsContext.Provider value={{ products, categories, loading, totalCount, refreshProducts }}>
      {children}
    </ProductsContext.Provider>
  );
};

// 🔹 Custom hook for easy usage
export const useProducts = () => {
  const context = useContext(ProductsContext);
  if (!context) {
    throw new Error("useProducts must be used within a ProductsProvider");
  }
  return context;
};

import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Premium Golden Perfume",
    price: 1200,
    image: product1,
    category: "Fragrance",
    description: "Luxurious fragrance with golden accents and botanical notes",
    badge: "Best Seller"
  },
  {
    id: "2",
    name: "Natural Skincare Cream",
    price: 850,
    image: product2,
    category: "Skincare",
    description: "Organic skincare cream with natural ingredients for glowing skin"
  },
  {
    id: "3",
    name: "Essential Oil Blend",
    price: 650,
    image: product3,
    category: "Essential Oils",
    description: "Pure essential oil blend for aromatherapy and wellness",
    badge: "New"
  },
  {
    id: "4",
    name: "Herbal Tea Collection",
    price: 450,
    image: product4,
    category: "Wellness",
    description: "Premium herbal tea blend for relaxation and health"
  },
  {
    id: "5",
    name: "Natural Soap Bar",
    price: 320,
    image: product5,
    category: "Bath & Body",
    description: "Handcrafted natural soap with mint and lavender"
  },
  {
    id: "6",
    name: "Organic Honey",
    price: 580,
    image: product6,
    category: "Food & Wellness",
    description: "Pure organic honey sourced from natural beehives",
    badge: "Organic"
  }
];

export const categories = [
  "All",
  "Fragrance",
  "Skincare", 
  "Essential Oils",
  "Wellness",
  "Bath & Body",
  "Food & Wellness"
];

export const getBestSellers = () => {
  return products.filter(product => product.badge === "Best Seller" || Math.random() > 0.7).slice(0, 4);
};

export const getNewArrivals = () => {
  return products.filter(product => product.badge === "New" || Math.random() > 0.6).slice(0, 4);
};

export const getProductsByCategory = (category: string) => {
  if (category === "All") return products;
  return products.filter(product => product.category === category);
};
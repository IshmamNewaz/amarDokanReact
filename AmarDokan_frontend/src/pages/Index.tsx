import { useState } from "react";
import { Header } from "@/components/Header";
import { HeroCarousel } from "@/components/HeroCarousel";
import { CategorySection } from "@/components/CategorySection";
import { ProductSection } from "@/components/ProductSection";
import { CartSidebar } from "@/components/CartSidebar";
import { LovedSidebar } from "@/components/LovedSidebar";
import { useProducts } from "@/context/ProductContext";
import Footer from "@/components/Footer";

const Index = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLovedOpen, setIsLovedOpen] = useState(false);
  const { products, categories, loading, refreshProducts } = useProducts();
  console.log(products);


  const bestSellers = products.filter((product) => product.badge?.toLowerCase() == 'best');
  const newArrivals = products.filter((product) => product.badge?.toLowerCase() == 'new');

  return (
    <div className="min-h-screen bg-background">
      <Header
        onCartOpen={() => setIsCartOpen(true)}
        onLovedOpen={() => setIsLovedOpen(true)}
      />

      <main>
        {/* Hero Carousel */}
        <HeroCarousel />


        {/* Best Sellers */}
        <ProductSection
          title="Best Sellers"
          subtitle="Shop smart. Eat well. Live pure—with AmarDukaan"
          products={bestSellers}
          className="bg-background"
        />

        {/* New Arrivals */}
        <ProductSection
          title="New Arrivals"
          subtitle="🌿 Rantas Super Food- Bringing Nature's Goodness to Your Home🌿"
          products={newArrivals}
          className="bg-muted/30"
        />


      </main>

      {/* Footer */}
      <Footer />

      {/* Sidebars */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />
      <LovedSidebar
        isOpen={isLovedOpen}
        onClose={() => setIsLovedOpen(false)}
      />
    </div>
  );
};

export default Index;

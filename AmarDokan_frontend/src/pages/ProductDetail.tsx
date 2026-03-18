import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Heart, ShoppingCart, Minus, Plus } from "lucide-react";
import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CartSidebar } from "@/components/CartSidebar";
import { LovedSidebar } from "@/components/LovedSidebar";
import { ProductCard } from "@/components/ProductCard";
import { useToast } from "@/hooks/use-toast";
import { useProducts } from "@/context/ProductContext";
import { useCart } from "@/context/CartContext";
import { useLoved } from "@/context/LovedContext";
import Footer from "@/components/Footer";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLovedOpen, setIsLovedOpen] = useState(false);
  const { addItem } = useCart();
  const { toggleItem, isLoved } = useLoved();
  const { toast } = useToast();
    const {
      products,
      categories,
      loading,
      totalCount,
      refreshProducts,
    } = useProducts();

  const product = products.find((p) => p.id === id);
  
  // Get related products (same category first, then others, excluding current product)
  const sameCategory = products.filter((p) => p.category === product?.category && p.id !== id);
  const otherProducts = products.filter((p) => p.category !== product?.category && p.id !== id);
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 4);

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          onCartOpen={() => setIsCartOpen(true)}
          onLovedOpen={() => setIsLovedOpen(true)}
        />
        <div className="container mx-auto px-4 py-16 text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Button onClick={() => navigate("/products")}>
            Back to Products
          </Button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category
      });
    }
    
    toast({
      title: "Added to cart",
      description: `${quantity} × ${product.name} added to your cart.`,
    });
  };

  const handleToggleLoved = () => {
    toggleItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category
    });

    toast({
      title: isLoved(product.id) ? "Removed from wishlist" : "Added to wishlist",
      description: `${product.name} ${isLoved(product.id) ? 'removed from' : 'added to'} your wishlist.`,
    });
  };

  const incrementQuantity = () => setQuantity((prev) => prev + 1);
  const decrementQuantity = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen bg-background">
      <Header 
        onCartOpen={() => setIsCartOpen(true)}
        onLovedOpen={() => setIsLovedOpen(true)}
      />
      
      <main className="container mx-auto px-4 py-8">
        {/* Product Detail Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Product Image */}
          <div className="relative">
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-[500px] object-cover"
                />
              </CardContent>
            </Card>
            {product.badge && (
              <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                {product.badge}
              </Badge>
            )}
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-sm text-muted-foreground uppercase tracking-wide mb-2">
                {product.category}
              </p>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                {product.name}
              </h1>
              <div className="flex items-baseline gap-2 mb-6">
                <span className="text-3xl font-bold text-primary">
                  BDT {Number(product.price).toFixed(0)}
                </span>
                <span className="text-lg text-muted-foreground">TK</span>
              </div>
            </div>

            {/* Description */}
            {product.description && (
              <div>
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {/* Quantity Selector */}
            <div>
              <h3 className="font-semibold text-lg mb-3">Quantity</h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={decrementQuantity}
                  className="h-10 w-10"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-lg font-semibold w-12 text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={incrementQuantity}
                  className="h-10 w-10"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <Button
                onClick={handleAddToCart}
                className="w-full h-12 text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                onClick={handleToggleLoved}
                variant="outline"
                className="w-full h-12 text-lg"
              >
                <Heart
                  className={`h-5 w-5 mr-2 ${
                    isLoved(product.id) 
                      ? 'fill-red-500 text-red-500' 
                      : ''
                  }`}
                />
                {isLoved(product.id) ? 'Remove from Wishlist' : 'Add to Wishlist'}
              </Button>
            </div>
          </div>
        </div>

        {/* You Might Also Like Section */}
        {relatedProducts.length > 0 && (
          <section className="py-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                You Might Also Like
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <div 
                  key={relatedProduct.id}
                  onClick={() => navigate(`/products/${relatedProduct.id}`)}
                  className="cursor-pointer"
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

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

export default ProductDetail;
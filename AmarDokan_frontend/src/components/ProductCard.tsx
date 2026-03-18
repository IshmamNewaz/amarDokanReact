import { Heart, ShoppingCart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { useLoved } from "@/context/LovedContext";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  badge?: string;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toggleItem, isLoved } = useLoved();
  const { toast } = useToast();
  const navigate = useNavigate()

  const handleAddToCart = () => {
    console.log('ProductCard: handleAddToCart called for product', product);
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category
    });
    
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  const handleToggleLoved = () => {
    console.log('ProductCard: handleToggleLoved called for product', product);
    console.log('ProductCard: isLoved before toggle', isLoved(product.id));
    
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

    return (
    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50 hover:border-primary/20"
          
    >
      <div className="relative overflow-hidden cursor-pointer" onClick={() => navigate(`/products/${product.id}`)}>
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Badge */}
        {product.badge && (
          <Badge 
            className="absolute top-3 left-3 bg-primary text-primary-foreground"
          >
            {product.badge}
          </Badge>
        )}

        {/* Action Buttons */}
        <div className="absolute top-3 right-3 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 bg-white/90 hover:bg-white shadow-md"
            onClick={handleToggleLoved}
          >
            <Heart 
              className={`h-4 w-4 ${
                isLoved(product.id) 
                  ? 'fill-red-500 text-red-500' 
                  : 'text-gray-600'
              }`} 
            />
          </Button>
          
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 bg-white/90 hover:bg-white shadow-md"
            onClick={handleAddToCart}
          >
            <Plus className="h-4 w-4 text-gray-600" />
          </Button>
        </div>

      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            {product.category}
          </p>
          <h3 className="font-semibold text-foreground line-clamp-1">
            {product.name}
          </h3>
          {product.description && (
            <p className="text-sm text-gray-500 line-clamp-2">
              {product.description}
            </p>
          )}
          <div className="flex items-center justify-between pt-2 mb-2">
            <div className="flex items-center space-x-1">
              <span className="text-lg font-bold text-foreground">
                BDT {Number(product.price).toFixed(0)}
              </span>
              <span className="text-sm text-foreground">TK</span>
            </div>
          </div>
          <Button
            onClick={handleAddToCart}
            className="w-full mt-2"
            variant="outline"
          >
            <ShoppingCart className="h-4 w-4 mr-2" />
            Add to Cart
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
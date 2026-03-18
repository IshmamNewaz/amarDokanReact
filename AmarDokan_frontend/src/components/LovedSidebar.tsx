import { X, Heart, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLoved } from "@/context/LovedContext";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

interface LovedSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LovedSidebar({ isOpen, onClose }: LovedSidebarProps) {
  const { items, removeItem } = useLoved();
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (item: any) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      category: item.category
    });
    toast({
      title: "Added to cart",
      description: `${item.name} has been added to your cart.`,
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-80 bg-background border-r border-border z-50 animate-slide-in-right shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border">
            <h2 className="text-lg font-semibold text-foreground">Loved Products</h2>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="text-muted-foreground mb-4">
                  <Heart className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">No loved products</p>
                  <p className="text-sm">Start adding products to your wishlist</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex items-start space-x-3 p-3 rounded-lg border border-border hover:shadow-sm transition-shadow">
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="font-medium text-sm text-foreground truncate">{item.name}</h3>
                      <p className="text-xs text-muted-foreground mb-2">{item.category}</p>
                      <p className="text-sm font-semibold text-primary mb-3">
                        BDT {Number(item.price).toFixed(0)} TK
                      </p>
                      
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1 text-xs"
                          onClick={() => handleAddToCart(item)}
                        >
                          <ShoppingCart className="h-3 w-3 mr-1" />
                          Add to Cart
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeItem(item.id)}
                        >
                          <Heart className="h-3 w-3 fill-current" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-4 border-t border-border bg-muted/30">
              <div className="text-center text-sm text-muted-foreground">
                {items.length} product{items.length !== 1 ? 's' : ''} in your wishlist
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
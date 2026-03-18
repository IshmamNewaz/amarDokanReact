import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Heart, ShoppingCart, Menu, X, Search, User, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import amarDukaanLogo from "@/assets/amardokan.png";
import { useCart } from "@/context/CartContext";
import { useLoved } from "@/context/LovedContext";
import SearchSection from "./SearchSection";



interface HeaderProps {
  onCartOpen: () => void;
  onLovedOpen: () => void;
}

export function Header({ onCartOpen, onLovedOpen }: HeaderProps) {

  const [closeSearchBar, setCloseSearchBar] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items: cartItems } = useCart();
  const { items: lovedItems } = useLoved();

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const lovedCount = lovedItems.length;

  const categories = [
    "OFFER ZONE", "Best Seller", "Mustard Oil", "Ghee (ঘি)", "Dates (খেজুর)",
    "খেজুর গুড়", "Honey", "Masala", "Nuts & Seeds", "Tea/Coffee",
    "Honeycomb", "Organic Zone"
  ];

  return (
    <header className="bg-background border-b border-border" id="navbar">
      <div className="contact_nav text-center py-2 bg-primary text-primary-foreground w-full text-xs md:text-base">
        <span>আমাদের যে কোন পণ্য অর্ডার করতে কল বা WhatsApp করুন: <Phone className="inline w-5 h-5" />  +8801770733677</span>
      </div>
      <SearchSection closeSearchBar={closeSearchBar} setCloseSearchBar={setCloseSearchBar} onLovedOpen={onLovedOpen} lovedCount={lovedCount} onCartOpen={onCartOpen} cartCount={cartCount} />
      {/* Main Header */}
      <div className="container mx-auto px-4 xl:px-14 md:px:8">
        <div className="flex items-center justify-between h-16">
          {/* Left spacer */}
          <div className="flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCloseSearchBar(false)}
              className="relative hover:bg-primary/60 hover:text-white"
            >
              <Search className="h-5 w-5" />

            </Button>
          </div>

          {/* Center - Logo */}
          <NavLink to="/" className="flex items-center hover:opacity-80 transition-opacity">
            <img
              src={amarDukaanLogo}
              alt="Amar Dukaan"
              className="h-12 w-auto"
            />
          </NavLink>

          {/* Right - Action Buttons */}
          <div className="flex items-center space-x-2 flex-1 justify-end">

            <Button
              variant="ghost"
              size="icon"
              onClick={onLovedOpen}
              className="relative hover:bg-primary/60 hover:text-white"
            >
              <Heart className="h-5 w-5" />
              {lovedCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary hover:bg-primary"
                >
                  {lovedCount}
                </Badge>
              )}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              onClick={onCartOpen}
              className="relative hover:bg-primary/60 hover:text-white"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary hover:bg-primary"
                >
                  {cartCount}
                </Badge>
              )}
            </Button>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Category Navigation */}
      <div className="border-t border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <nav className="hidden lg:flex items-center justify-center space-x-8 py-5">
            {categories.map((category, index) => (
              <NavLink
                key={index}
                to={category === "OFFER ZONE" ? "/" : category === "Best Seller" ? `/products?category=best` : `/products?category=${encodeURIComponent(category)}`}
                className="text-sm font-medium text-black hover:text-primary transition-colors whitespace-nowrap story-link"
              >
                {category}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-border py-4 animate-fade-in bg-muted/30">
          <div className="container mx-auto px-4">
            <nav className="flex flex-col space-y-4">
              <NavLink
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-foreground hover:text-primary transition-colors font-medium px-2 py-1 rounded"
              >
                Home
              </NavLink>
              <div className="grid grid-cols-2 gap-2 mt-4">
                {categories.map((category, index) => (
                  <NavLink
                    key={index}
                    to={category === "OFFER ZONE" ? "/" : category === "Best Seller" ? `/products?category=best` : `/products?category=${encodeURIComponent(category)}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors px-2 py-1 rounded"
                  >
                    {category}
                  </NavLink>
                ))}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

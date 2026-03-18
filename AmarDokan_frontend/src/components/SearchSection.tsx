import React, { useState, useRef, useEffect } from "react";
import { Heart, Search, ShoppingCart, X } from "lucide-react";
import amarDukaanLogo from "@/assets/amardokan.png";
import { Button } from "./ui/button";
import { NavLink, useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";

function SearchSection({
  closeSearchBar,
  setCloseSearchBar,
  onLovedOpen,
  lovedCount,
  onCartOpen,
  cartCount,
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef(null);
  const navigate = useNavigate()

  // Close search bar when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Only apply on md size and above
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target) &&
        window.innerWidth >= 768
      ) {
        setCloseSearchBar(true);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [setCloseSearchBar]);

  const handleSearchAction = () =>{
    navigate(`/products?search=${searchQuery}`);
  }

  return (
    <div
      ref={searchRef}
      className={`fixed w-full md:h-40 h-full ${
        closeSearchBar ? "top-[-100%]" : "top-0"
      } left-0 bg-white z-20 flex justify-between transition-all duration-300 md:items-center md:px-[5rem] lg:px-[15rem]`}
    >
      {/* Left side: logo */}
      <div className="logo_section hidden md:block flex-shrink-0">
        <NavLink
          to="/"
          className="flex items-center hover:opacity-80 transition-opacity"
        >
          <img src={amarDukaanLogo} alt="Amar Dukaan" className="h-12 w-auto" />
        </NavLink>
      </div>

      {/* Center: search input */}
      <div className="input_section flex-1 mx-5 w-full px-10 py-10 md:py-0 md:px-0">
        <div className="flex items-center justify-between">
          <p className="font-semibold block md:hidden">Search our store</p>
          <Button
            variant="secondary"
            size="icon"
            className="h-8 w-8 md:hidden bg-white hover:bg-primary/90 hover:text-white rounded-full"
            onClick={() => setCloseSearchBar(true)}
          >
            <X className="h-6 w-6 font-bold" />
          </Button>
        </div>
        <div className="w-full flex justify-center">
            <div className="border-2 border-gray-400 mt-2 px-4 py-2 w-full md:w-[70%] rounded flex justify-between  items-center">

            <input
                type="text"
                className="border-none outline-none focus:ring-0 w-full"
                name="search"
                id="search"
                placeholder="Search Products"
                onChange={(e) => setSearchQuery(e.target.value)}
                value={searchQuery}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                    handleSearchAction();
                    }
                }}
                />
            <Search className="cursor-pointer" onClick={handleSearchAction}/>
            </div>
        </div>
      </div>

      {/* Right: icons */}
      <div className="icon_section hidden md:flex justify-end ">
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
      </div>
    </div>
  );
}

export default SearchSection;

import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../contexts/CartContext";
import AccountDropdown from "./AccountDropdown";
import { useAuth } from "../../contexts/AuthContext";

import {
    Search,
    User,
    Heart,
    ShoppingCart,
    Menu,
    ChevronDown,
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user, logout } = useAuth();
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const totalCartItems = cart.totalItems;
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {/* Desktop / Tablet Navbar */}
      <div className="hidden md:block w-full bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-4 md:px-6 py-4 flex items-center justify-between gap-4">
          
          {/* Logo */}
          <div className="flex items-center min-w-fit cursor-pointer">
            <img
              src="/logo3.png"
              alt="logo"
              className="w-16 h-16 md:w-20 md:h-20 object-contain rounded-3xl"
            />

            <div className="hidden sm:flex flex-col">
              <h1 className="text-lg md:text-2xl lg:text-3xl font-bold leading-tight">
                <span className="text-[#0D1B2A]">Suresh</span>{" "}
                <span className="text-[#FF6B00]">Garments</span>
              </h1>

              <p className="text-[10px] md:text-[10px] lg:text-sm tracking-[2px] md:tracking-[3px] text-[#1A1A1A] mt-1 font-semibold">
                & SAREES CENTER
              </p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl mx-6">
            <div className="w-full h-[42px] flex items-center bg-white border border-gray-300 rounded-md overflow-hidden">
              <div className="px-3">
                <Search size={18} className="text-gray-500" />
              </div>

              <input
                type="text" value={searchQuery}  onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {if (e.key === "Enter" && searchQuery.trim()) {
                                       navigate(`/products?search=${searchQuery}`);
                                    }
                                  }}
                placeholder="Search for products, brands and more..."
                className="flex-1 h-full text-sm outline-none"
              />

              <button 
                onClick={() => {
                  if (searchQuery.trim()) {
                      navigate(`/products?search=${searchQuery}`);
                    }
                  }}
                className="h-full px-4 bg-[#FF6B00] hover:bg-orange-600 transition">
                <Search size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-4 md:gap-8">
              <div
                  className="relative hidden lg:flex flex-col items-center cursor-pointer"
                  onMouseEnter={() => setShowAccountMenu(true)}
                  onMouseLeave={() => setShowAccountMenu(false)}
              >
                <User size={22} />
                <span className="text-sm font-medium">
                    {user ? user.fullName.split(" ")[0] : "Account"}
                </span>
                {showAccountMenu && (
                    <div className="absolute top-full right-0 pt-2 z-50">
                        <AccountDropdown />
                    </div>
                )}
            </div>

            <div className="hidden lg:flex flex-col items-center cursor-pointer">
              <Heart size={22} />
              <span className="text-sm font-medium">Wishlist</span>
            </div>

            <div onClick={() => navigate("/cart")}  className="flex flex-col items-center cursor-pointer relative">
              <ShoppingCart size={22} />
              <span  className="text-sm font-medium">Cart</span>

              {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FF6B00] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {totalCartItems}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navbar */}
      <div className="md:hidden bg-[#0D1B2A] px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center gap-3">
          
          {/* Menu */}
          <button onClick={() => setMenuOpen(!menuOpen)}>
            <Menu size={26} className="text-white" />
          </button>

          {/* Search Bar */}
          <div className="flex-1 h-[38px] bg-white rounded-md overflow-hidden flex items-center">
            <input
              type="text"
              placeholder="Search products..."
              className="flex-1 px-3 text-sm outline-none"
            />

            <button className="bg-[#FF6B00] h-full px-3 flex items-center justify-center">
              <Search size={18} className="text-white" />
            </button>
          </div>

          {/* Cart */}
          <div onClick={() => navigate("/cart")} className="relative cursor-pointer">
            <ShoppingCart size={24} className="text-white" />

            {totalCartItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-[#FF6B00] text-white rounded-full w-5 h-5 flex items-center justify-center text-xs">
                  {totalCartItems}
                </span>
              )}
          </div>
        </div>
      </div>

      {/* Category Navbar Desktop */}
      <div className="hidden lg:block bg-[#0D1B2A] text-white">
        <div className="max-w-[1400px] mx-auto px-6 py-4 flex items-center justify-between font-medium">
          <div className="flex items-center gap-2 cursor-pointer">
            <Menu size={20} />
            <span>Categories</span>
            <ChevronDown size={18} />
          </div>

          <span onClick={() => navigate("/products?category=Men")} className="cursor-pointer hover:text-[#FF6B00]">Men</span>
          <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Women</span>
          <span onClick={() => navigate("/products?category=Kids")} className="cursor-pointer hover:text-[#FF6B00]">Kids</span>
          <span  onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">
            Ethnic Wear
          </span>
          <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Sarees</span>
          <span onClick={() => navigate("/products")} className="cursor-pointer hover:text-[#FF6B00]">
            New Arrivals
          </span>
          <span className="cursor-pointer text-[#FF6B00] font-semibold">
            Offers
          </span>
        </div>
      </div>
       {/* Category Navbar Tablet (768px - 1023px) */}
        <div className="hidden md:block lg:hidden bg-[#0D1B2A] text-white">
          <div className="px-6 py-3 flex items-center justify-center gap-16 font-medium text-sm">
            <span onClick={() => navigate("/products?category=Men")} className="cursor-pointer hover:text-[#FF6B00]">Men</span>
            <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Women</span>
            <span onClick={() => navigate("/products?category=Kids")} className="cursor-pointer hover:text-[#FF6B00]">Kids</span>
            <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Ethnic Wear</span>
            <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Sarees</span>
            <span className="cursor-pointer text-[#FF6B00] font-semibold">
              Offers
            </span>
          </div>
        </div>

      {/* Mobile Menu Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-[#0D1B2A] text-white border-t">
          <div className="px-4 py-3 flex items-center gap-6 overflow-x-auto whitespace-nowrap scrollbar-hide font-medium">
            <span onClick={() => navigate("/products?category=Men")} className="cursor-pointer hover:text-[#FF6B00]">Men</span>
            <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Women</span>
            <span onClick={() => navigate("/products?category=Kids")} className="cursor-pointer hover:text-[#FF6B00]">Kids</span>
            <span onClick={() => navigate("/products?category=Women")} className="hidden min-[435px]:inline cursor-pointer hover:text-[#FF6B00]">Ethnic Wear</span>
            <span onClick={() => navigate("/products?category=Women")} className="cursor-pointer hover:text-[#FF6B00]">Sarees</span>
            <span onClick={() => navigate("/products")} className="hidden min-[550px]:inline cursor-pointer hover:text-[#FF6B00]">New Arrivals</span>
            <span className="cursor-pointer text-[#FF6B00] font-semibold">
              Offers
            </span>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
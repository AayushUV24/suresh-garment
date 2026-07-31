import {
  House,
  Grid2x2,
  Sparkles,
  ShoppingBag,
  User
} from "lucide-react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";
import AccountDropdown from "./AccountDropdown";

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const { cart } = useCart();
  const { user } = useAuth();
  
  const cartCount = cart.totalItems;
  const location = useLocation();
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md md:hidden z-50">
      <div className="grid grid-cols-5 py-2">

        <button onClick={() => navigate("/")} 
                className={`flex flex-col items-center transition ${
                    location.pathname === "/"
                        ? "text-[#FF6B00]"
                        : "text-gray-600"
            }`}
         >
          <House size={20} />
          <span className="text-xs mt-1">Home</span>
        </button>

        <button onClick={() => navigate("/products")} 
                className={`flex flex-col items-center transition ${
                    location.pathname === "/products"
                        ? "text-[#FF6B00]"
                        : "text-gray-600"
                }`}
        >
          <Grid2x2 size={20} />
          <span className="text-xs mt-1">Category</span>
        </button>

        <button onClick={() => navigate("/products")} 
                className={`flex flex-col items-center transition ${
                    location.search.includes("new-arrivals")
                        ? "text-[#FF6B00]"
                        : "text-gray-600"
                }`}
            >
          <Sparkles size={20} />
          <span className="text-xs mt-1">New</span>
        </button>

        <button
              onClick={() => navigate("/cart")}
              className={`relative flex flex-col items-center transition ${
                    location.pathname === "/cart"
                        ? "text-[#FF6B00]"
                        : "text-gray-600"
              }`}
          >
          <ShoppingBag  size={20} />
          <span  className="text-xs mt-1">Cart</span>

          {cartCount > 0 && (
            <span className="absolute top-0 right-6 bg-red-500 text-white text-[10px] px-1 rounded-full">
                {cartCount}
            </span>
            )}
        </button>

        <div className="relative flex flex-col items-center">

            <button
                onClick={() => {
                    if (!user) {
                        navigate("/login");
                        return;
                    }

                    setShowAccountMenu((prev) => !prev);
                }}
                className="flex flex-col items-center text-gray-600"
            >
                <User size={20} />
                <span className="text-xs mt-1">Profile</span>
            </button>

            {user && showAccountMenu && (
                <div className="absolute bottom-14 right-0 z-50">
                   <AccountDropdown
                        onClose={() => setShowAccountMenu(false)}
                    />
                </div>
            )}

        </div>

      </div>
    </div>
  );
};

export default MobileBottomNav;
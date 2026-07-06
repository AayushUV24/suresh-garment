import {
  House,
  Grid2x2,
  Sparkles,
  ShoppingBag,
  User
} from "lucide-react";
import { useCart } from "../../contexts/CartContext";
import { useNavigate } from "react-router-dom";

const MobileBottomNav = () => {
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const {cartCount} = cartItems.reduce((total, item) => total + item.quantity,0);
  return (
    <div className="fixed bottom-0 left-0 w-full bg-white border-t shadow-md md:hidden z-50">
      <div className="grid grid-cols-5 py-2">

        <button className="flex flex-col items-center text-orange-500">
          <House size={20} />
          <span className="text-xs mt-1">Home</span>
        </button>

        <button className="flex flex-col items-center text-gray-600">
          <Grid2x2 size={20} />
          <span className="text-xs mt-1">Category</span>
        </button>

        <button className="flex flex-col items-center text-gray-600">
          <Sparkles size={20} />
          <span className="text-xs mt-1">New</span>
        </button>

        <button onClick={() => navigate("/cart")}  className="relative flex flex-col items-center text-gray-600">
          <ShoppingBag  size={20} />
          <span  className="text-xs mt-1">Cart</span>

          {cartCount > 0 && (
            <span className="absolute top-0 right-6 bg-red-500 text-white text-[10px] px-1 rounded-full">
                {cartCount}
            </span>
            )}
        </button>

        <button className="flex flex-col items-center text-gray-600">
          <User size={20} />
          <span className="text-xs mt-1">Profile</span>
        </button>

      </div>
    </div>
  );
};

export default MobileBottomNav;
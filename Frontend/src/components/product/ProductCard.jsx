import { Heart, Star } from 'lucide-react'
import { useNavigate } from "react-router-dom";

export default function ProductCard({ product }) {
  if (!product) return null

  const {id, name, price, mrp, discount, rating, reviews, img } = product
  const navigate = useNavigate();

  return (
    <div className="group w-full max-w-[220px] sm:max-w-[240px] bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
      
      {/* Image Section */}
      <div onClick={() => navigate(`/products/${product.id}`)} className="relative aspect-[4/5] bg-gray-100 overflow-hidden">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Wishlist Button */}
        <button
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:text-red-500 transition"
          aria-label="Add to wishlist"
        >
          <Heart size={16} />
        </button>

        {/* Discount Badge */}
        {discount && (
          <span className="absolute top-3 left-3 bg-red-500 text-white text-[10px] sm:text-xs font-semibold px-2 py-1 rounded-md">
            {discount}
          </span>
        )}
      </div>

      {/* Content Section */}
      <div className="p-3 sm:p-4">
        {/* Product Name */}
        <p className="text-sm sm:text-base font-semibold text-gray-800 truncate">
          {name}
        </p>

        {/* Price */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-base sm:text-lg font-bold text-blue-900">
            ₹{price}
          </span>

          {mrp && (
            <span className="text-xs sm:text-sm text-gray-400 line-through">
              ₹{mrp}
            </span>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center gap-1 bg-green-200 px-2 py-1 rounded-md">
            <Star size={12} className="fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium">{rating}</span>
          </div>

          <span className="text-xs text-gray-500">
            ({reviews} reviews)
          </span>
        </div>
      </div>
    </div>
  )
}
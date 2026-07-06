import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { ShoppingCart,ArrowLeft } from "lucide-react";
import { useState } from "react";
import products from "../data/products";
import ProductCard from "../components/product/ProductCard";
import FeatureStrip from "../components/ui/FeatureStrip";

const Cart = () => {
    const navigate = useNavigate();
    const { cartItems,increaseQuantity,decreaseQuantity,removeFromCart } = useCart();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const activeProduct = selectedProduct || cartItems[0] || null;
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [showOrderSummaryModal, setShowOrderSummaryModal] = useState(false);
    const [errors, setErrors] = useState({});

    const handlePayment = () => {
        alert("Razorpay integration will be added here");
    };
    let similarProducts = [];
    if(activeProduct){ similarProducts = products.filter(
            (item) =>
                item.type === activeProduct.type &&
                item.id !== activeProduct.id
            );

        if (similarProducts.length < 5) {
        const categoryProducts = products.filter(
            (item) =>
            item.category === activeProduct.category &&
            item.type !== activeProduct.type &&
            item.id !== activeProduct.id
        );

        similarProducts = [...similarProducts, ...categoryProducts];
        }
    }
    const { name, price, mrp, discount:productDiscount, rating,reviews,category,type,stock,description,specifications} = activeProduct || {};
    
    const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
    );

    const [deliveryData, setDeliveryData] = useState({
        address1: "",
        address2: "",
        city: "",
        state: "",
        pincode: "",
        mobile: "",
    });

    const discount = cartItems.reduce(
    (total, item) =>
        total + (item.mrp - item.price) * item.quantity,
    0
    );

    const deliveryCharge = subtotal > 999 ? 0 : 40;

    const totalAmount = subtotal + deliveryCharge;


    const validateForm = () => {
            let newErrors = {};

            if (!deliveryData.address1.trim()) {
                newErrors.address1 = "Address is required";
            }

            if (!deliveryData.city.trim()) {
                newErrors.city = "City is required";
            }

            if (!deliveryData.state.trim()) {
                newErrors.state = "State is required";
            }

            if (!deliveryData.pincode.trim()) {
                newErrors.pincode = "Pincode is required";
            } else if (!/^\d{6}$/.test(deliveryData.pincode)) {
                newErrors.pincode = "Pincode must be 6 digits";
            }

            if (!deliveryData.mobile.trim()) {
                newErrors.mobile = "Mobile number is required";
            } else if (!/^\d{10}$/.test(deliveryData.mobile)) {
                newErrors.mobile = "Mobile must be 10 digits";
            }

            setErrors(newErrors);

            return Object.keys(newErrors).length === 0;
            };

        const handleContinue = () => {
            if (!validateForm()) return;

            setShowCheckoutModal(false);
            setShowOrderSummaryModal(true);
        };

  return (
    <>
      <Navbar />
        <div className="max-w-[1500px] mx-auto mb-4 px-4 md:px-8 lg:px-12 pt-6">
            <div className="text-sm text-gray-500 flex items-center gap-2">
                
                <span
                onClick={() => navigate("/")}
                className="cursor-pointer hover:text-orange-500 text-md"
                >
                Home
                </span>

                <span>/</span>

                <span className="text-[#14213D] text-md font-medium">
                Cart
                </span>

            </div>
        </div>
      <div className="bg-gray-50 min-h-screen"> 
      <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 py-8">

        {cartItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="w-28 h-28 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                <ShoppingCart size={50} className="text-orange-500" />
            </div>

            <h2 className="text-3xl font-bold text-[#14213D]">
                Your cart is empty
            </h2>

            <p className="text-gray-500 mt-3 text-lg text-center max-w-md">
                Looks like you haven’t added anything to your cart yet.
            </p>

            <button
                onClick={() => navigate("/products")}
                className="mt-8 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
                Continue Shopping
            </button>
            </div>
        ) : (
         <>
          <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8">

            {/* Left Side */}
            <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[#14213D]">
                    My Cart
                </h2>

                <span className="bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold">
                    {cartItems.length} Items
                </span>
            </div>

            <div className="space-y-6">
                {cartItems.map((item) => (
                <div
                    key={item.id}
                    onClick={() => setSelectedProduct(item)}
                    className={`bg-white rounded-2xl p-6 shadow-md cursor-pointer transition-all duration-300 ${
                        activeProduct?.id === item.id
                        ? "ring-2 ring-orange-500"
                        : "hover:shadow-xl"
                    }`}
                >
                    <div className="flex flex-col md:flex-row gap-5">
                    
                    {/* Product Image */}
                    <div className="w-full md:w-40 h-52 md:h-44 rounded-xl overflow-hidden">
                        <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover hover:scale-105 transition duration-300 "
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 flex flex-col justify-between">
                        
                        {/* Top */}
                        <div className="flex flex-col md:flex-row md:justify-between gap-4">
                        
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800">
                            {item.name}
                            </h3>

                            <p className="text-gray-500 mt-2">
                            Category: {item.category} • Type: {item.type}
                            </p>
                        </div>

                        <div className="text-left md:text-right space-y-1">
                            <p className="text-2xl font-bold text-[#14213D]">
                                ₹{item.price}
                            </p>

                            <div className="flex md:justify-end gap-2 items-center">
                                <p className="text-gray-400 line-through">
                                ₹{item.mrp}
                                </p>

                                <p className="text-green-600 font-semibold text-sm">
                                {item.discount}
                                </p>
                            </div>
                        </div>
                    </div>

                        {/* Bottom */}
                        <div className="flex flex-wrap justify-between items-center mt-6 gap-4">

                        <div className="flex gap-6">
                            <div>
                            <span className="text-gray-500 mr-2">Size:</span>
                            <span className="font-semibold">M</span>
                            </div>

                            <div className="flex items-center gap-3 bg-gray-100 px-3 py-2 rounded-lg">
                                <button onClick={(e) =>{e.stopPropagation(); decreaseQuantity(item.id)}} className="font-bold text-lg hover:text-orange-500">-</button>
                                <span>{item.quantity}</span>
                                <button  onClick={(e) =>{e.stopPropagation(); increaseQuantity(item.id)}} className="font-bold text-lg hover:text-orange-500">+</button>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <button onClick={(e) => {e.stopPropagation();removeFromCart(item.id)}} className="text-red-500 font-medium hover:text-red-700 ">
                            Delete
                            </button>

                            <button className="text-gray-600 font-medium">
                            Wishlist
                            </button>
                        </div>

                        </div>

                    </div>
                    </div>
                </div>
                ))}
            </div>
            </div>

            {/* Right Side */}
            <div className="space-y-6 lg:sticky lg:top-24 h-fit ">

            {/* Order Summary */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
                <h2 className="text-2xl font-bold text-[#14213D] mb-6">
                Order Summary
                </h2>

                <div className="space-y-6  h-fit">
                <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span>₹{subtotal}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-green-600">Discount</span>
                    <span className="text-green-600">-₹{discount}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-gray-600">Delivery Charges</span>
                    <span>{deliveryCharge === 0 ? "Free" : `₹${deliveryCharge}`}</span>
                </div>
                </div>

                <div className="border-t mt-6 pt-6">
                <div className="flex justify-between text-2xl font-bold">
                    <span>Total Amount</span>
                    <span className="text-[#14213D]">₹{totalAmount}</span>
                </div>

                <p className="text-green-600 mt-3 text-sm">
                    You will save ₹{productDiscount} on this order
                </p>
                </div>

                <button onClick={() => setShowCheckoutModal(true)}  
                        className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg transition">
                        Proceed to Checkout
                </button>

                {deliveryCharge === 0 && (
                    <div className="mt-5 bg-green-50 text-green-700 rounded-xl px-4 py-3 text-sm font-medium text-center">
                        🎉 Congratulations! You unlocked Free Delivery
                    </div>
                )}
            </div>

            {/* Coupon */}
            <div className="bg-white  rounded-2xl p-6 shadow-sm">
                <h3 className="text-xl font-bold text-[#14213D] mb-4">
                Apply Coupon
                </h3>

                <div className="flex overflow-hidden rounded-xl">
                    <input
                        type="text"
                        placeholder="Enter coupon code"
                        className="flex-1  bg-gray-50 px-4 py-3 outline-none"
                    />

                <button className="bg-gray-500 hover:bg-orange-600 px-5 text-white font-medium">
                    APPLY
                </button>
                </div>
            </div>

            </div>

         </div>

    {/* Product Details Section */}

<div className="mt-12  pt-8">
  <h2 className="text-3xl font-bold text-[#14213D] mb-6">
    Product Details
  </h2>

  <div className="bg-white rounded-2xl p-8 shadow-md">
    <h3 className="text-3xl font-bold text-[#14213D]">
      {name}
    </h3>

    <p className="text-gray-500 mt-2">
      {category} • {type}
    </p>

    <div className="flex flex-wrap items-center gap-4 mt-4">
      <span className="text-3xl font-bold text-[#14213D]">
        ₹{price}
      </span>

      <span className="text-gray-400 line-through">
        ₹{mrp}
      </span>

      <span className="text-green-600 font-semibold">
        {productDiscount}
      </span>
    </div>

    <div className="mt-4 flex items-center gap-3">
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm">
        ⭐ {rating}
      </span>

      <span className="text-gray-500">
        ({reviews} reviews)
      </span>
    </div>

    <div className="mt-10">

  <div>
    <h3 className="text-xl font-semibold mb-4">
      Description
    </h3>

    <p className="text-gray-600 leading-relaxed">
      {description}
    </p>
  </div>

  <div >
        <h3 className="text-xl font-semibold mb-6">
        Specifications
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {Object.entries(specifications).map(([key, value]) => (
            <div
            key={key}
            className="bg-gray-50 p-4 rounded-xl border border-gray-100 min-h-[100px]"
            >
            <p className="text-sm text-gray-500 capitalize">
                {key}
            </p>

            <p className="font-semibold text-gray-800 mt-1">
                {value}
            </p>
            </div>
        ))}
            </div>
        </div>

    </div>

     </div>
    </div>

    <div className="pt-12">
    <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold text-[#14213D]">
        Similar Products
        </h2>

        <button className="text-orange-500 font-medium hover:underline">
        View All
        </button>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center">
        {similarProducts.slice(0, 5).map((item) => (
        <ProductCard key={item.id} product={item} />
        ))}
    </div>
    </div>
     </>
     )}
</div>
</div>
<FeatureStrip/>
    
    {showCheckoutModal && (
        <div className="fixed inset-0 bg-black/50  z-50 flex items-center justify-center px-4">

            <div className="bg-white w-full max-w-2xl rounded-2xl p-8 relative max-h-[90vh] overflow-y-auto">

            {/* Close */}
            <button
                onClick={() => setShowCheckoutModal(false)}
                className="absolute top-4 right-5 text-3xl text-gray-500 hover:text-black"
            >
                ×
            </button>

            <h2 className="text-3xl font-bold text-[#14213D] mb-8">
                Delivery Details
            </h2>

            <div className="space-y-5">

                <input
                    type="text"
                    placeholder="Address Line 1"
                    value={deliveryData.address1}
                    onChange={(e) =>
                        setDeliveryData({
                        ...deliveryData,
                        address1: e.target.value,
                        })
                    }
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
                {errors.address1 && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.address1}
                    </p>
                )}

                <input
                    type="text"
                    placeholder="Address Line 2"
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />


                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                    type="text"
                    placeholder="City"
                    value={deliveryData.city}
                    onChange={(e) =>
                    setDeliveryData({
                        ...deliveryData,
                        city: e.target.value,
                    })
                    }
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                    />
                    {errors.city && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.city}
                    </p>
                    )}

                    <input
                    type="text"
                    placeholder="State"
                    value={deliveryData.state}
                    onChange={(e) =>
                    setDeliveryData({
                        ...deliveryData,
                        state: e.target.value,
                    })
                    }
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                    />
                    {errors.state && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.state}
                    </p>
                    )}
                </div>

                <input
                    type="text"
                    placeholder="Pincode"
                    value={deliveryData.pincode}
                    onChange={(e) =>
                    setDeliveryData({
                        ...deliveryData,
                        pincode: e.target.value,
                    })
                    }
                    className="w-full border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                />
                {errors.pincode && (
                    <p className="text-red-500 text-sm mt-1">
                    {errors.pincode}
                    </p>
                )}

                </div>

            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-4">
                    Verify Mobile Number
                </h3>

                <div className="flex gap-3">
                    <input
                    type="text"
                    placeholder="Enter mobile number"
                    value={deliveryData.mobile}
                    onChange={(e) =>
                    setDeliveryData({
                        ...deliveryData,
                        mobile: e.target.value,
                    })
                    }
                    className="flex-1 border rounded-xl px-4 py-3 outline-none focus:border-orange-500"
                    />
                    {errors.mobile && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.mobile}
                    </p>
                    )}

                    <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 rounded-xl font-semibold">
                    Send OTP
                    </button>
                </div>
                </div>    

            <button onClick={handleContinue} className="w-full mt-8 bg-[#14213D] hover:bg-[#1f3550] text-white py-4 rounded-xl font-semibold text-lg transition">
                Continue to Payment
            </button>

            </div>
        </div>
        )}

        {showOrderSummaryModal && (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center px-4">
              
                <div className="bg-white w-full max-w-2xl rounded-2xl p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto">

                 <button
                    onClick={() => {
                        setShowOrderSummaryModal(false);
                        setShowCheckoutModal(true);
                    }}
                    className="flex items-center gap-2 text-gray-500 hover:text-orange-500 mb-6 transition"
                    >
                    <ArrowLeft size={18} />
                    <span className="font-medium">Back to Delivery Details</span>
                    </button>   

                <h2 className="text-3xl font-bold text-[#14213D] mb-8">
                    Order Summary
                </h2>

                <div className="space-y-4">
                    {cartItems.map((item) => (
                        <div
                        key={item.id}
                        className="flex justify-between items-center border-b pb-4"
                        >
                        <div>
                            <h3 className="font-semibold text-gray-800">
                            {item.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                            </p>
                        </div>

                        <span className="font-bold text-[#14213D]">
                            ₹{item.price * item.quantity}
                        </span>
                        </div>
                    ))}
                </div>

                <div className="mt-8">
                    <h3 className="text-xl font-semibold mb-3">
                        Delivery Address
                    </h3>

                    <div className="bg-gray-50 rounded-xl p-4 text-gray-700">
                        <p>{deliveryData.address1}</p>
                        <p>{deliveryData.address2}</p>
                        <p>
                        {deliveryData.city}, {deliveryData.state}
                        </p>
                        <p>{deliveryData.pincode}</p>
                        <p className="mt-2 font-medium">
                        Mobile: {deliveryData.mobile}
                        </p>
                    </div>
                </div>  

                <div className="mt-8 border-t pt-6">
                    <div className="flex justify-between text-lg mb-3">
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                    </div>

                    <div className="flex justify-between text-lg mb-3 text-green-600">
                        <span>Discount</span>
                        <span>-₹{discount}</span>
                    </div>

                    <div className="flex justify-between text-2xl font-bold">
                        <span>Total</span>
                        <span className="text-[#14213D]">
                        ₹{totalAmount}
                        </span>
                    </div>
                </div>

                <div className="mt-6 bg-blue-50 rounded-xl p-4">
                    <p className="text-gray-700 font-medium">
                        Secure Payment via Razorpay
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                        UPI • Cards • Net Banking • Wallets
                    </p>
                    </div>

                <button className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg transition">
                Pay ₹{totalAmount}
                </button>

                </div>
            </div>
            )}

        <Footer />
        <MobileBottomNav />
        </>
    );
    };

export default Cart;
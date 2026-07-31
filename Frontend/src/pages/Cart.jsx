import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import { useCart } from "../contexts/CartContext";
import { useNavigate } from "react-router-dom";
import { ShoppingCart,ArrowLeft } from "lucide-react";
import { useState ,useEffect} from "react";
import productService from "../services/productService";
import ProductCard from "../components/product/ProductCard";
import FeatureStrip from "../components/ui/FeatureStrip";
import paymentService from "../services/paymentService";
import orderService from "../services/orderService";
import Swal from "sweetalert2";

const Cart = () => {
    const navigate = useNavigate();

    const { cart,fetchCart,updateQuantity,removeFromCart } = useCart();
    const cartItems = cart.items || [];
    const [selectedProduct, setSelectedProduct] = useState(null);
    const activeProduct = selectedProduct || (cartItems.length > 0 ? cartItems[0] : null);
    const [showCheckoutModal, setShowCheckoutModal] = useState(false);
    const [showOrderSummaryModal, setShowOrderSummaryModal] = useState(false);
    const [errors, setErrors] = useState({});
    const [similarProducts, setSimilarProducts] = useState([]);
    const [paymentMethod, setPaymentMethod] = useState("RAZORPAY");

   const handlePayment = async () => {
        try {
            const response =
                await paymentService.createRazorpayOrder();

            const { razorpayOrder, amount, currency } =
                response.data;

            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency,
                name: "Suresh Garments and Sarees Center",
                description: "Order Payment",
                order_id: razorpayOrder.id,

                handler: async function (paymentResponse) {
                    try {
                        const verifyResponse =
                            await paymentService.verifyRazorpayPayment({
                                razorpay_order_id:
                                    paymentResponse.razorpay_order_id,

                                razorpay_payment_id:
                                    paymentResponse.razorpay_payment_id,

                                razorpay_signature:
                                    paymentResponse.razorpay_signature,
                            });

                        await Swal.fire({
                            icon: "success",
                            title: "Order Placed!",
                            text: "Thank you for shopping with us.",
                            confirmButtonColor: "#ff6b00"
                        });

                        await fetchCart();
                        setShowOrderSummaryModal(false);
                        navigate("/orders");
   
                    } catch (error) {
                        console.error(error);
                        await Swal.fire({
                            icon: "error",
                            title: "Payment Failed",
                            text:
                                error.response?.data?.message ||
                                "Payment verification failed.",
                            confirmButtonColor: "#ff6b00",
                        });
                    }
                },

                theme: {
                    color: "#ff6b00",
                },
            };

            const razor = new window.Razorpay(options);

            razor.open();
        } catch (error) {
            console.error(error);
        }
    };

    const handleCodOrder = async () => {
        try {
            const response =
                await orderService.placeCodOrder();

            await Swal.fire({
                icon: "success",
                title: "Order Placed!",
                text: "Thank you for shopping with us.",
                confirmButtonColor: "#ff6b00"
            });

            await fetchCart();
            setShowOrderSummaryModal(false);
            navigate("/orders");

        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Order Failed",
                text:
                    error.response?.data?.message ||
                    "Unable to place your order.",
                confirmButtonColor: "#ff6b00",
            });
        }
    };

    const product = activeProduct?.product || {};

    const {
        name,
        price,
        mrp,
        category,
        subCategory,
        stock,
        description,
        specifications,
        averageRating,
        totalReviews,
    } = product;

    const productDiscount = mrp && price
                        ? Math.round(((mrp - price) / mrp) * 100)
                        : 0;
    
    const subtotal = cartItems.reduce(
        (total, item) =>
            total + item.product.price * item.quantity,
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
            total + (item.product.mrp - item.product.price) * item.quantity,
        0
        );

    const placeOrder = () => {

        if (paymentMethod === "COD" && totalAmount < 500) {
            alert(
                "Cash on Delivery is available only for orders of ₹500 or above."
            );
            return;
        }

        if (paymentMethod === "RAZORPAY") {
            handlePayment();
        } else {
            handleCodOrder();
        }
    };   


    const deliveryCharge = subtotal > 499 ? 0 : 40;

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

        const fetchSimilarProducts = async () => {
            if (!activeProduct?.product?._id) return;

            try {
                const response =
                    await productService.getSimilarProducts(
                        activeProduct.product._id
                    );

                setSimilarProducts(response.data);
            } catch (error) {
                console.error(
                    "Failed to fetch similar products:",
                    error
                );
            }
        };

        useEffect(() => {
            fetchSimilarProducts();
        }, [activeProduct]);

        useEffect(() => {
            console.log("Similar Products:", similarProducts);
        }, [similarProducts]);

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
                    key={item._id}
                    onClick={() => setSelectedProduct(item)}
                    className={`bg-white rounded-2xl p-6 shadow-md cursor-pointer transition-all duration-300 ${
                        activeProduct?._id === item._id
                        ? "ring-2 ring-orange-500"
                        : "hover:shadow-xl"
                    }`}
                >
                    <div className="flex flex-col md:flex-row gap-5">
                    
                    {/* Product Image */}
                    <div className="w-full md:w-40 h-52 md:h-44 rounded-xl overflow-hidden">
                       <img
                            src={item.product?.images?.[0]?.url || "/placeholder.png"}
                            alt={item.product?.name}
                            className="w-full h-full object-cover hover:scale-105 transition duration-300 "
                        />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 flex flex-col justify-between">
                        
                        {/* Top */}
                        <div className="flex flex-col md:flex-row md:justify-between gap-4">
                        
                        <div>
                            <h3 className="text-xl font-semibold text-gray-800">
                            {item.product?.name}
                            </h3>

                            <p className="text-gray-500 mt-2">
                            Category: {item.product?.category?.name} • Type: {item.product?.subCategory}
                            </p>
                        </div>

                        <div className="text-left md:text-right space-y-1">
                            <p className="text-2xl font-bold text-[#14213D]">
                                ₹{item.product?.price}
                            </p>

                            <div className="flex md:justify-end gap-2 items-center">
                                <p className="text-gray-400 line-through">
                                ₹{item.product?.mrp}
                                </p>

                                <p className="text-green-600 font-semibold text-sm">
                                {Math.round(
                                    ((item.product?.mrp - item.product?.price) /
                                        item.product?.mrp) *
                                        100
                                )}% OFF
                                </p>
                            </div>
                        </div>
                    </div>

                        {/* Bottom */}
                        <div className="flex flex-wrap justify-between items-center mt-6 gap-4">

                        <div className="flex gap-6">
                            <div>
                            <span className="text-gray-500 mr-2">Size:</span>
                            <span className="font-semibold">{item.size}</span>
                            </div>
                            <p>Color : {item.color}</p>

                            <div className="flex items-center gap-3 bg-gray-100 px-3 py-2 rounded-lg">
                                <button onClick={async (e) =>{
                                    e.stopPropagation(); 
                                    if (item.quantity > 1) {
                                        await updateQuantity(
                                            item._id,
                                            item.quantity - 1
                                        );
                                    }
                                    }} 
                                    className="font-bold text-lg hover:text-orange-500">-</button>
                                <span>{item.quantity}</span>
                                <button
                                    disabled={item.quantity >= item.product.stock}
                                    onClick={async (e) => {
                                        e.stopPropagation();

                                        await updateQuantity(
                                            item._id,
                                            item.quantity + 1
                                        );
                                    }}
                                    className={`font-bold text-lg ${
                                        item.quantity >= item.product.stock
                                            ? "text-gray-400 cursor-not-allowed"
                                            : "hover:text-orange-500"
                                    }`}
                                >
                                    +
                                </button>
                            </div>
                        </div>

                        <div className="flex gap-6">
                            <button onClick={async(e) => {
                                e.stopPropagation();
                                await removeFromCart(item._id)
                                }}
                                className="text-red-500 font-medium hover:text-red-700 ">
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
                    You will save ₹{discount} on this order
                </p>
                </div>

                <button
                    onClick={() => {
                        if (!cart.canCheckout) {
                            alert(
                                "Some products are unavailable."
                            );
                            return;
                        }

                        setShowCheckoutModal(true);
                    }}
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
      {category?.name} • {subCategory}
    </p>

    <div className="flex flex-wrap items-center gap-4 mt-4">
      <span className="text-3xl font-bold text-[#14213D]">
        ₹{price}
      </span>

      <span className="text-gray-400 line-through">
        ₹{mrp}
      </span>

      <span className="text-green-600 font-semibold">
        {productDiscount}% OFF
      </span>
    </div>

    <div className="mt-4 flex items-center gap-3">
      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-lg text-sm">
        ⭐ {averageRating || 0}
      </span>

      <span className="text-gray-500">
        ({totalReviews || 0} reviews)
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
        {Object.entries(specifications || {}).map(([key, value]) => (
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
        {similarProducts.length > 0 ? (
            similarProducts.map((item) => (
                <ProductCard
                    key={item._id}
                    product={item}
                />
            ))
        ) : (
            <p className="col-span-full text-center text-gray-500">
                No similar products found.
            </p>
        )}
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
                        key={item._id}
                        className="flex justify-between items-center border-b pb-4"
                        >
                        <div>
                            <h3 className="font-semibold text-gray-800">
                            {item.product?.name}
                            </h3>

                            <p className="text-sm text-gray-500">
                            Qty: {item.quantity}
                            </p>
                        </div>

                        <span className="font-bold text-[#14213D]">
                            ₹{item.product?.price * item.quantity}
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

                <div className="mt-6">

                    <h3 className="text-xl font-semibold mb-4">
                        Select Payment Method
                    </h3>

                    <div className="space-y-4">

                        <label className="flex items-center gap-3 border rounded-xl p-4 cursor-pointer hover:border-orange-500">

                            <input
                                type="radio"
                                value="RAZORPAY"
                                checked={paymentMethod === "RAZORPAY"}
                                onChange={(e) =>
                                    setPaymentMethod(e.target.value)
                                }
                            />

                            <div>
                                <p className="font-semibold">
                                    Pay Online
                                </p>

                                <p className="text-sm text-gray-500">
                                    UPI • Cards • Net Banking • Wallets
                                </p>
                            </div>

                        </label>

                        <label
                            className={`flex items-center gap-3 border rounded-xl p-4 transition ${
                                totalAmount < 500
                                    ? "opacity-50 cursor-not-allowed"
                                    : "cursor-pointer hover:border-orange-500"
                            }`}
                        >

                            <input
                                type="radio"
                                value="COD"
                                checked={paymentMethod === "COD"}
                                disabled={totalAmount < 500}
                                onChange={(e) =>
                                    setPaymentMethod(e.target.value)
                                }
                            />

                            <div>
                                <p className="font-semibold">
                                    Cash on Delivery
                                </p>

                                <p className="text-sm text-gray-500">
                                    Pay when your order arrives.
                                </p>
                            </div>

                        </label>
                        {totalAmount < 500 && (
                            <p className="text-sm text-red-500 ml-10">
                                Cash on Delivery is available only for orders above ₹499.
                            </p>
                        )}

                    </div>

                </div>

                <button
                    onClick={placeOrder}
                    className="w-full mt-8 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold text-lg transition"
                >
                    {paymentMethod === "RAZORPAY"
                    ? `Pay ₹${totalAmount}`
                    : "Place Order"}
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
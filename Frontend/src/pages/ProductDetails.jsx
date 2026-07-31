import { useParams,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import ProductCard from "../components/product/ProductCard";
import productService from "../services/productService";
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";
import requireAuth from "../utils/requireAuth";


const ProductDetails = () => {
    const navigate = useNavigate();
    const { id } = useParams();

    const { addToCart } = useCart();
    const { user, openLogin } = useAuth();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);

    const [selectedImage, setSelectedImage] = useState("");
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [sizeError, setSizeError] = useState(false);
    const [similarProducts, setSimilarProducts] = useState([]);

    const fetchProduct = async () => {
            try {
                setLoading(true);

                const response = await productService.getProductById(id);
                
                setProduct(response.data);

            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
    };

    const fetchSimilarProducts = async () => {
        try {
            const response =
                await productService.getSimilarProducts(id);

            setSimilarProducts(response.data);
        } catch (error) {
            console.error(
                "Failed to fetch similar products:",
                error
            );
            setSimilarProducts([]);
        }
    };

    useEffect(() => {
        fetchProduct();
        fetchSimilarProducts();
    }, [id]);

    useEffect(() => {
        if (product) {
            setSelectedImage(product.images?.[0]?.url || "");
            setSelectedColor(product.colors?.[0] || "");
            setSelectedSize("");
        }
    }, [product]);

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="py-20 text-center text-xl">
                    Loading...
                </div>
                <Footer />
            </>
        );
    }

    if (!product) {
        return (
            <>
                <Navbar />
                <div className="py-20 text-center text-xl">
                    Product not found
                </div>
                <Footer />
            </>
        );
    }

    const {
        _id,
        name,
        price,
        mrp,
        category,
        subCategory,
        stock,
        images,
        colors,
        sizes,
        description,
        specifications,
        averageRating,
        totalReviews,
    } = product;

    const discount = Math.round(
        ((mrp - price) / mrp) * 100
    );

        const handleAddToCart = async () => {
            requireAuth({user, openLogin,
                            callback:async() => {
                                if (sizes?.length && !selectedSize) {
                                    setSizeError(true);
                                    return;
                                }
                
                   const result = await addToCart({
                        product: product._id,
                        size: selectedSize,
                        color: selectedColor,
                    });

                if (!result.success) {
                    alert(result.message);
                    return;
                }

                setSizeError(false);
               },
            });
        };

        const handleWishlist = () => {
            requireAuth({
                user,
                openLogin,
                callback: () => {
                    // Temporary
                    console.log("Added to Wishlist");

                    // Later
                    // addToWishlist(product);
                },
            });
        };

  return (
    <>
      <Navbar />

      <div className="max-w-[1500px] mx-auto px-6 md:px-10 lg:px-16 py-8">

      <div className="text-sm text-gray-500 mb-6 flex flex-wrap items-center gap-2">
        <span onClick={() => navigate("/")} className="hover:text-orange-500 cursor-pointer">Home</span>
        <span>/</span>
        <span onClick={() => navigate(`/products?category=${category.name}`)} className="hover:text-orange-500 cursor-pointer">{category.name}</span>
        <span>/</span>
        <span onClick={() => navigate(`/products?category=${category.name}&type=${subCategory}`)} className="hover:text-orange-500 cursor-pointer">{subCategory}</span>
        <span>/</span>
        <span className="text-gray-700 font-medium">Product Details</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 lg:gap-14">

        <div className="flex flex-col md:flex-row gap-4 items-start">

            <div className="flex md:flex-col gap-3 order-2 md:order-1 overflow-x-auto">
                {images.map((image, index) => (
                    <img
                    key={index}
                    src={image.url}
                    alt={`${name}-${index}`}
                    onClick={() => setSelectedImage(image.url)}
                    className={`w-16 h-20 md:w-20 md:h-24 object-cover rounded-lg border-2 cursor-pointer transition ${
                        selectedImage === image.url
                        ? "border-orange-500"
                        : "border-gray-200"
                    }`}
                    />
                ))}
            </div>

            <div className="w-full md:flex-1 md:max-w-[650px] order-1 md:order-2">
                <img
                    src={selectedImage || null}
                    alt={name}
                    className="w-full h-[300px] sm:h-[400px] md:h-[550px] object-cover rounded-2xl"
                />
            </div>

         </div>


        <div className="pt-2 max-w-[520px]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold  text-[#14213D] leading-tight">
                Premium {name}
            </h1>

            <div className="mt-3">
                {stock ? (
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    In Stock
                    </span>
                ) : (
                    <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
                    Out of Stock
                    </span>
                )}
            </div>

            <div className="mt-3 flex items-center gap-4 flex-wrap">
                <span className="text-3xl md:text-4xl font-bold text-blue-900">₹{price}</span>
                <span className="text-xl text-gray-400 line-through">₹{mrp}</span>
                <span className="text-green-600 font-bold text-lg md:text-2xl">{discount}%OFF</span>
            </div>

            <div className="mt-3 flex items-center gap-3">
                <div className="flex items-center gap-2 bg-green-100 px-3 py-2 rounded-lg">
                    ⭐
                    <span className="font-semibold">{(averageRating ?? 0).toFixed(1)}</span>
                </div>

                <span className="text-gray-500 text-lg">
                    ({totalReviews || 0} reviews)
                </span>
            </div>

            <div className="mt-4">
                <h3 className="font-semibold mb-3">Colors</h3>

                <div className="flex gap-3">
                    {colors.map((color, index) => (
                    <button
                        key={index}
                        onClick={() => setSelectedColor(color)}
                        className={`w-12 h-12 rounded-full border-4 transition ${
                        selectedColor === color
                            ? "border-orange-500 scale-110"
                            : "border-gray-300"
                        }`}
                        style={{ backgroundColor: color }}
                    />
                    ))}
                </div>
            </div>
            <div className="mt-5">
                <h3 className="font-semibold mb-3">Select Size</h3>

                <div className="flex gap-3 flex-wrap">
                    {sizes.map((size) => (
                        <button
                            key={size}
                            onClick={() => {setSelectedSize(size); setSizeError(false);}}
                            className={`w-12 h-12 rounded-full border-2 font-medium transition ${
                            selectedSize === size
                                ? "bg-orange-500 text-white border-orange-500"
                                : sizeError
                                ? "border-red-400"
                                : "border-gray-300 hover:border-orange-500"
                            }`}
                        >
                            {size}
                        </button>
                        ))}
                </div>
                {sizeError && (
                    <p className="text-red-500 text-sm mt-2">
                        Please select a size
                    </p>
                    )}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button onClick={handleAddToCart} className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-6 py-2 rounded-xl font-semibold shadow-md transition">
                    Add to Cart
                </button>

                <button onClick={handleWishlist} className="border-2 border-gray-300 px-6 py-3 rounded-xl font-semibold hover:border-orange-500 transition">
                    Wishlist
                </button>
            </div>

            <div className="mt-5 bg-gray-50 border border-gray-200 rounded-xl p-3">
                <h3 className="font-semibold text-lg mb-2">
                    Description
                </h3>

                <p className="text-gray-600 leading-relaxed">
                    {description}
                </p>
            </div>

        </div>

      </div>
      </div>

      <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-16 mt-4 border-t pt-6">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-[#14213D]">
            Similar Products
            </h2>

            <button className="text-orange-500 font-medium hover:underline">
            View All
            </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5 justify-items-center">
            {similarProducts.length > 0 ? (
                similarProducts.map((item) => (
                    <ProductCard
                        key={item._id}
                        product={item}
                    />
                ))
            ) : (
                <p className="text-gray-500">
                    No similar products found.
                </p>
            )}
        </div>
      </div>

        <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-16 mt-20 border-t pt-8 mb-20">
        <h2 className="text-3xl font-bold text-[#14213D] mb-5">
            Product Details
        </h2>

        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 border border-gray-200">
            
            {/* Description */}
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
            Description
            </h3>

            <p className="text-gray-600 leading-relaxed mb-5">
            {description}
            </p>

            {/* Specifications */}
            <h3 className="text-xl font-semibold text-gray-800 mb-5">
              Specifications
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {Object.entries(specifications || {}).map(([key, value]) => (
                <div
                key={key}
                className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition"
                >
                <p className="text-md text-gray-500 capitalize">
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

      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default ProductDetails;
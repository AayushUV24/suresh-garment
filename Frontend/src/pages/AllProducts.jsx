import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import ProductCard from "../components/product/ProductCard";
import productService from "../services/productService";
import { useSearchParams,useNavigate } from "react-router-dom";
import { useState,useEffect } from "react";

const AllProducts = () => {
    const navigate = useNavigate();
    
    const [searchParams] = useSearchParams();
    const categoryParam = searchParams.get("category") || "All";
    const searchQuery = searchParams.get("search") || "";
    const [selectedType, setSelectedType] = useState("All");
    const [sortBy, setSortBy] = useState("");
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const types = [
        "All",
        ...new Set(
            products
                .filter((product) =>
                    categoryParam === "All"
                        ? true
                        : product.category?.name === categoryParam
                )
                .map((product) => product.subCategory)
                .filter(Boolean)
        ),
    ];

    const fetchProducts = async () => {
        try {
            setLoading(true);

            const response =
                await productService.getAllProducts();

            setProducts(response.data.products);
        } catch (error) {
            console.error("Failed to fetch products:", error);
        } finally {
            setLoading(false);
        }
    };
    
    let filteredProducts = products;

    if (categoryParam !== "All") {
        filteredProducts = filteredProducts.filter(
            (item) =>
                item.category?.name?.toLowerCase() ===
                categoryParam.toLowerCase()
        );
    }

    if (selectedType !== "All") {
        filteredProducts = filteredProducts.filter(
            (item) => item.subCategory === selectedType
        );
    }

    if (searchQuery) {
        filteredProducts = filteredProducts.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            item.category?.name
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            item.subCategory
                ?.toLowerCase()
                .includes(searchQuery.toLowerCase())
        );
    }

    useEffect(() => {
        fetchProducts();
    }, []);

    if (sortBy === "low-high") {
        filteredProducts = [...filteredProducts].sort(
            (a, b) => a.price - b.price
        );
    }

    if (sortBy === "high-low") {
        filteredProducts = [...filteredProducts].sort(
            (a, b) => b.price - a.price
        );
    }

    if (sortBy === "rating") {
        filteredProducts = [...filteredProducts].sort(
            (a, b) => (b.averageRating || 0) - (a.averageRating || 0)
        );
    }

    if (loading) {
        return (
            <>
                <Navbar />
                <div className="py-20 text-center text-xl">
                    Loading products...
                </div>
                <Footer />
            </>
        );
    }


  return (
    <>
      <Navbar />
      <div className="text-md text-gray-500 pt-4 md:pt-6 lg-pt-8 pl-6 md:pl-12 lg:pl-20 flex flex-wrap items-center gap-1.5">
        <span
            onClick={() => navigate("/")}
            className="hover:text-orange-500 cursor-pointer"
        >
            Home
        </span>

        <span>/</span>

        <span className="text-gray-700 font-medium">
            {categoryParam}
        </span>

        {selectedType !== "All" && (
            <>
            <span>/</span>

            <span className="text-gray-700 font-medium">
                {selectedType}
            </span>
            </>
        )}
    </div>

      <div className="max-w-[1500px] mx-auto px-4 md:px-8 lg:px-12 py-8 mb-12">
        <h1 className="text-3xl font-bold text-[#14213D] mb-6">
          {searchQuery ? `Search Results for "${searchQuery}"` : categoryParam === "All" ? "All Products" : `${categoryParam} Products`}
        </h1>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div className="flex flex-wrap gap-3 mb-4">
            {types.map((type) => (
                <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 py-2 rounded-lg text-sm transition ${
                    selectedType === type
                    ? "bg-blue-500 text-white"
                    : "border"
                }`}
                >
                {type}
                </button>
            ))}
        </div>

        <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border rounded-lg"
            >
            <option value="">Sort By</option>
            <option value="low-high">Price Low to High</option>
            <option value="high-low">Price High to Low</option>
            <option value="rating">Highest Rated</option>
        </select>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6 justify-items-center">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
            ))
            ) : (
            <div className="col-span-full text-center py-20">
                <h2 className="text-2xl font-semibold text-gray-700">
                No products found
                </h2>

                <p className="text-gray-500 mt-2">
                Try searching something else.
                </p>
            </div>
            )}
        </div>
      </div>

      <Footer />
      <MobileBottomNav />
    </>
  );
};

export default AllProducts;
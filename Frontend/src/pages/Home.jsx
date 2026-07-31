import { useEffect, useState } from "react";

import Hero from "../components/Hero";
import Navbar from "../components/layout/Navbar";
import ProductCard from "../components/product/ProductCard";
import FeatureStrip from "../components/ui/FeatureStrip";
import ProductSection from "../components/ui/ProductSection";
import CategorySection from "../components/ui/CategorySection";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import Footer from "../components/layout/Footer";

import productService from "../services/productService";

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [newArrivalProducts, setNewArrivalProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const cartCount = 3;

  const fetchHomeProducts = async () => {
        try {
            setLoading(true);

            const [
                featuredResponse,
                trendingResponse,
                newArrivalResponse,
            ] = await Promise.all([
                productService.getFeaturedProducts(),
                productService.getTrendingProducts(),
                productService.getNewArrivals(),
            ]);

            setFeaturedProducts(featuredResponse.data);
            setTrendingProducts(trendingResponse.data);
            setNewArrivalProducts(newArrivalResponse.data);
        } catch (error) {
            console.error("Failed to load home products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHomeProducts();
    }, []);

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

  return (
    <>
      <Navbar />
      <Hero/>
      <FeatureStrip/>
      <CategorySection/>
      <ProductSection title="Best Selling Products" products={featuredProducts}/>
      <ProductSection title="Trending Products" products={trendingProducts}/>
      <ProductSection title="New Arrivals" products={newArrivalProducts}/>
      <Footer />
      <MobileBottomNav cartCount={cartCount} />
    </>
  );
};

export default Home;
import Hero from "../components/Hero";
import Navbar from "../components/layout/Navbar";
import ProductCard from "../components/product/ProductCard";
import FeatureStrip from "../components/ui/FeatureStrip";
import products from "../data/products";
import ProductSection from "../components/ui/ProductSection";
import CategorySection from "../components/ui/CategorySection";
import MobileBottomNav from "../components/layout/MobileBottomNav";
import Footer from "../components/layout/Footer";

const Home = () => {
  const cartCount = 3;
   
  const bestSellingProducts = products.filter(
    (product) => product.section === "best-selling"
  );

  const trendingProducts = products.filter(
    (product) => product.section === "trending"
  );

  const newArrivalProducts = products.filter(
    (product) => product.section === "new-arrival"
  );

  return (
    <>
      <Navbar />
      <Hero/>
      <FeatureStrip/>
      <CategorySection/>
      <ProductSection title="Best Selling Products" products={bestSellingProducts}/>
      <ProductSection title="Trending Products" products={trendingProducts}/>
      <ProductSection title="New Arrivals" products={newArrivalProducts}/>
      <Footer />
      <MobileBottomNav cartCount={cartCount} />
    </>
  );
};

export default Home;
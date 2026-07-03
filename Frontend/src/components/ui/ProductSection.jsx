import { useEffect, useState } from "react";
import ProductCard from "../product/ProductCard";
import { useNavigate } from "react-router-dom";

const ProductSection = ({ title, products }) => {
  const [visibleCount, setVisibleCount] = useState(4);

  useEffect(() => {
    const updateVisibleCount = () => {
      if (window.innerWidth >= 1280) setVisibleCount(6);
      else if (window.innerWidth >= 1024) setVisibleCount(5);
      else if (window.innerWidth >= 768) setVisibleCount(4);
      else setVisibleCount(4);
    };

    updateVisibleCount();
    window.addEventListener("resize", updateVisibleCount);

    return () => window.removeEventListener("resize", updateVisibleCount);
  }, []);

  const visibleProducts = products.slice(0, visibleCount);
  const navigate = useNavigate();

  return (
    <section className="px-4 md:px-8 lg:px-12 py-6">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">
            {title}
          </h2>

          <button onClick={() => navigate("/products")} className="text-orange-500 font-semibold hover:underline">
            View All
          </button>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-6 justify-items-center">
          {visibleProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductSection;
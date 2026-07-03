import Navbar from "../components/layout/Navbar";
import products from "../data/products";
import ProductCard from "../components/product/ProductCard";
const Products = () => {
  return (
    <>
      <Navbar />

      <div className="px-4 md:px-8 lg:px-12 py-8">
        <div className="max-w-[1400px] mx-auto">
          <h1 className="text-3xl font-bold mb-6">All Products</h1>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-4 gap-y-6 justify-items-center">
            {products.map((item) => (
                <ProductCard key={item.id} product={item} />
            ))}
            </div>
        </div>
      </div>
    </>
  );
};

export default Products;
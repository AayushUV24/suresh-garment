import ProductCard from './ProductCard.jsx'

export default function ProductGrid({title,products}){
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-navy">{title}</h2>
          <button className="text-orange-500 text-sm font-semibold">
                    View All
          </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  )
}

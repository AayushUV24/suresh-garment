import ProductCard from './ProductCard.jsx'

const products = [
  {
    name: 'Designer Embroidered Kurta',
    price: 1299,
    mrp: 2299,
    discount: '43% OFF',
    rating: 4.5,
    reviews: 128,
    img: 'https://images.unsplash.com/photo-1610030180024-8e2bd8b8e9e4?w=400&q=80',
  },
  {
    name: 'Cotton Casual Shirt',
    price: 699,
    mrp: 1199,
    discount: '42% OFF',
    rating: 4.3,
    reviews: 96,
    img: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400&q=80',
  },
  {
    name: 'Printed Ethnic Dress',
    price: 999,
    mrp: 1999,
    discount: '50% OFF',
    rating: 4.6,
    reviews: 156,
    img: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&q=80',
  },
  {
    name: "Kids Festive Wear",
    price: 599,
    mrp: 999,
    discount: '40% OFF',
    rating: 4.2,
    reviews: 88,
    img: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&q=80',
  },
]

export default function ProductGrid() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-8 py-8">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-xl sm:text-2xl font-bold text-navy">Best Selling Products</h2>
        <a href="#" className="text-orange text-sm font-semibold">View All</a>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        {products.map((p) => (
          <ProductCard key={p.name} product={p} />
        ))}
      </div>
    </section>
  )
}

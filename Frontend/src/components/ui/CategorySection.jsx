import { useNavigate } from "react-router-dom";
const categories = [
    {
    id: 1,
    name: "Sarees",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c"
  },
  {
    id: 2,
    name: "T-Shirts",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
  },
  {
    id: 3,
    name: "Jeans",
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d"
  },
  {
    id: 1,
    name: "Shirts",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf"
  },
  {
    id: 5,
    name: "Kurtis",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03"
  },
  {
    id: 6,
    name: "Lehengas",
    image: "https://images.unsplash.com/photo-1583391733981-849c6a5f5f1e"
  },
  {
    id: 7,
    name: "Kids Wear",
    image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea"
  },
  {
    id: 8,
    name: "Undergarments",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b"
  },
  {
    id: 9,
    name: "Night Wear",
    image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c"
  },
  {
    id: 10,
    name: "Offers",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050"
  },
    {
    id: 11,
    name: "Jackets",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab"
    },
    {
    id: 12,
    name: "Blazers",
    image: "https://images.unsplash.com/photo-1593032465171-8bd3d9b7d4f8"
    }
];

const CategorySection = () => {
  const navigate = useNavigate();
 return (
    <section className="px-4 md:px-8 lg:px-12 py-8">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Shop By Category
          </h2>

          <button onClick={() => navigate("/products")} className="text-orange-500 font-medium hover:underline text-sm" >
            View All
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-6  md:gap-6 overflow-x-auto scrollbar-hide pb-2">
          {categories.map((category) => (
            <div
              key={`${category.id}-${category.name}`}
              onClick={() =>
                navigate(`/products?category=${category.name.toLowerCase().replace(/\s+/g, "-")}`)
              }
              className="flex flex-col items-center min-w-[110px] flex-shrink-0 cursor-pointer group"
            >
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-orange-400 transition-all">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>

              <p className="mt-3 text-sm font-medium text-gray-700 text-center">
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import categoryService from "../../services/categoryServices";

const CategorySection = () => {
    const navigate = useNavigate();

    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        try {
            setLoading(true);

            const response =
                await categoryService.getCategories();

            setCategories(response.data);
        } catch (error) {
            console.error(
                "Failed to fetch categories:",
                error
            );
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    if (loading) {
        return (
            <section className="px-4 md:px-8 lg:px-12 py-8">
                <div className="text-center text-lg">
                    Loading Categories...
                </div>
            </section>
        );
    }

    return (
        <section className="px-4 md:px-8 lg:px-12 py-8">
            <div className="max-w-[1400px] mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-800">
                        Shop By Category
                    </h2>

                    <button
                        onClick={() => navigate("/products")}
                        className="text-orange-500 font-medium hover:underline text-sm"
                    >
                        View All
                    </button>
                </div>

                {/* Categories */}
                <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-2">
                    {categories.map((category) => (
                        <div
                            key={category._id}
                            onClick={() =>
                                navigate(
                                    `/products?category=${category.name}`
                                )
                            }
                            className="flex flex-col items-center min-w-[110px] flex-shrink-0 cursor-pointer group"
                        >
                            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gray-200 group-hover:border-orange-400 transition-all">
                                <img
                                    src={
                                        category.image ||
                                        "https://placehold.co/200x200?text=Category"
                                    }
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
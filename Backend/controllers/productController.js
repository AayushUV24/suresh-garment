const mongoose = require("mongoose");
const cloudinary = require("../config/cloudinary");
const Product = require("../models/Product");
const Category = require("../models/Category");

const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");

const { StatusCodes } = require("http-status-codes");


const addProduct = wrapAsync(async (req, res) => {
        const {
            name,
            category,
            subCategory,
            brand,
            description,
            images,
            price,
            mrp,
            stock,
            sku,
            colors,
            sizes,
            specifications,
            isFeatured,
            isTrending,
            isNewArrival,
            status
        } = req.body;

        if (!name?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Product name is required."
            );
        }

        if (!category) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Category is required."
            );
        }

        if (!subCategory?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Sub category is required."
            );
        }

        if (!description?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Description is required."
            );
        }

        if (price === undefined) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Price is required."
            );
        }

        if (
            status &&
            ![
                "active",
                "comingSoon",
                "outOfStock",
                "discontinued",
            ].includes(status)
        ) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid product status."
            );
        }

        if (mrp === undefined) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "MRP is required."
            );
        }

        if (stock === undefined) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Stock is required."
            );
        }

        if (!sku?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "SKU is required."
            );
        }

        const trimmedName = name.trim();
        const trimmedSubCategory = subCategory.trim();
        const trimmedBrand = brand?.trim() || "";
        const trimmedDescription = description.trim();
        const trimmedSku = sku.trim().toUpperCase();

        if (price <= 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Price must be greater than zero."
            );
        }

        if (mrp <= 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "MRP must be greater than zero."
            );
        }

        if (price > mrp) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Selling price cannot be greater than MRP."
            );
        }

        if (stock < 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Stock cannot be negative."
            );
        }
        if (colors && !Array.isArray(colors)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Colors must be an array."
            );
        }

        if (sizes && !Array.isArray(sizes)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Sizes must be an array."
            );
        }

        if (
            specifications &&
            typeof specifications !== "object"
        ) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Specifications must be an object."
            );
        }

        if (!images || !Array.isArray(images)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "At least one product image is required."
            );
        }
        for (const image of images) {
            if (!image.url || !image.public_id) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Each image must contain url and public_id."
                );
            }
        }

        if (!mongoose.Types.ObjectId.isValid(category)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid category."
            );
        }

        const existingCategory = await Category.findById(category);

        if (!existingCategory || !existingCategory.isActive) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Category not found."
            );
        }

        const existingSku = await Product.findOne({ sku:trimmedSku });

        if (existingSku) {
            throw new ApiError(
                StatusCodes.CONFLICT,
                "SKU already exists."
            );
        }

        let finalStatus = status || "active";

        if (stock === 0 && finalStatus === "active") {
            finalStatus = "outOfStock";
        }

        const product = await Product.create({
            name:trimmedName,
            category,
            subCategory:trimmedSubCategory,
            brand:trimmedBrand,
            description:trimmedDescription,
            status: finalStatus,
            images,
            price,
            mrp,
            stock,
            sku:trimmedSku,

            colors:colors || [],
            sizes:sizes || [],
            specifications : specifications || {},

            isFeatured: isFeatured ?? false,
            isTrending : isTrending ?? false,
            isNewArrival: isNewArrival ?? true,
        });

        return res.status(StatusCodes.CREATED).json(
            new ApiResponse(
                StatusCodes.CREATED,
                "Product created successfully.",
                product
            )
        );


});

const getProducts = wrapAsync(async (req, res) => {
    const {
        page = 1,
        limit = 12,
        category,
        subCategory,
        brand,
        minPrice,
        maxPrice,
        sort = "newest",
    } = req.query;

    const filter = {
        status: "active",
    };

    if (category) {
        if (!mongoose.Types.ObjectId.isValid(category)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid category."
            );
        }
        const existingCategory = await Category.findById(category);

        if (!existingCategory || !existingCategory.isActive) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Category not found."
            );
        }

        filter.category = category;
    }

    if (subCategory) {
        filter.subCategory = {
            $regex: `^${subCategory.trim()}$`,
            $options: "i",
        };
    }

    if (brand) {
        filter.brand = {
            $regex: `^${brand.trim()}$`,
            $options: "i",
        };
    }

    if (minPrice || maxPrice) {

        filter.price = {};

        if (minPrice) {
            filter.price.$gte = Number(minPrice);
        }

        if (maxPrice) {
            filter.price.$lte = Number(maxPrice);
        }
    }
    if (
        minPrice &&
        maxPrice &&
        Number(minPrice) > Number(maxPrice)
    ) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Minimum price cannot be greater than maximum price."
        );
    }

    let sortOption = {};

    switch (sort) {

        case "priceLow":
            sortOption = {
                price: 1,
            };
            break;

        case "priceHigh":
            sortOption = {
                price: -1,
            };
            break;

        case "rating":
            sortOption = {
                averageRating: -1,
            };
            break;

        case "oldest":
            sortOption = {
                createdAt: 1,
            };
            break;

        default:
            sortOption = {
                createdAt: -1,
            };

    }

    const currentPage = Math.max(1, Number(page) || 1);
    const perPage = Math.max(1, Math.min(50, Number(limit) || 12));

    const skip = (currentPage - 1) * perPage;

    const products = await Product.find(filter)
        .populate({path:"category", select: "name image"})
        .sort(sortOption)
        .skip(skip)
        .limit(perPage)
        .lean();

    const totalProducts = await Product.countDocuments(filter);

    const totalPages = Math.max(1, Math.ceil(totalProducts / perPage));   
    return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                 "Products fetched successfully.",
                {
                    products,
                    pagination: {
                        totalProducts,
                        totalPages,
                        currentPage,
                        perPage,
                    },
                }
            )
        );

});


const getProduct = wrapAsync(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid product ID."
        );
    }

    const product = await Product.findById(id)
        .populate({path:"category",select: "name image"})
        .lean();

    if (!product) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Product not found."
            );
        }

    switch (product.status) {

        case "active":
             return res.status(StatusCodes.OK).json(
                new ApiResponse(
                    StatusCodes.OK,
                    "Product fetched successfully.",
                    product,
                )
            );

        case "comingSoon":
            return res.status(StatusCodes.OK).json(
                new ApiResponse(
                    StatusCodes.OK,
                    "This product is coming soon.",
                    product
                )
            );

        case "outOfStock":
            return res.status(StatusCodes.OK).json(
                new ApiResponse(
                    StatusCodes.OK,
                    "This product is currently out of stock.",
                    product
                )
            );

        case "discontinued":

            return res.status(StatusCodes.OK).json(
                new ApiResponse(
                    StatusCodes.OK,
                    "This product has been discontinued.",
                    {
                        product: {
                            _id: product._id,
                            name: product.name,
                            status: product.status,
                        },
                    }
                )
            );

            default:
                throw new ApiError(
                    StatusCodes.INTERNAL_SERVER_ERROR,
                    "Invalid product status."
                );
    }

});

const getSimilarProducts = wrapAsync(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid product id."
        );
    }

    const product = await Product.findById(id);

    if (!product) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Product not found."
        );
    }

    let similarProducts = await Product.find({
        _id: { $ne: product._id },
        category: product.category,
        subCategory: product.subCategory,
        status: "active",
    })
        .populate("category", "name")
        .select(
            "name slug price mrp images averageRating totalReviews category subCategory"
        )
        .sort({
            totalSold: -1,
            averageRating: -1,
        })
        .limit(10)
        .lean();

     if (similarProducts.length < 10) {
        const existingIds = [
            product._id,
            ...similarProducts.map((item) => item._id),
        ];

        const categoryProducts = await Product.find({
            _id: { $nin: existingIds },
            category: product.category,
            status: "active",
        })
            .populate("category", "name")
            .select(
                "name slug price mrp images averageRating totalReviews category subCategory"
            )
            .sort({
                totalSold: -1,
                averageRating: -1,
            })
            .limit(10 - similarProducts.length)
            .lean();

        similarProducts = [
            ...similarProducts,
            ...categoryProducts,
        ];
    }
    
    similarProducts = similarProducts.filter(
        (item, index, self) =>
            index ===
            self.findIndex(
                (p) => p._id.toString() === item._id.toString()
            )
    );
    
    similarProducts = similarProducts.slice(0, 10);

    return res.status(StatusCodes.OK).json(
    new ApiResponse(
        StatusCodes.OK,
        "Similar products fetched successfully.",
        similarProducts
       )
    );
});

const updateProduct = wrapAsync(async (req, res) => {
        const { id } = req.params;
        const {
            name,
            category,
            subCategory,
            brand,
            description,
            price,
            mrp,
            stock,
            colors,
            sku,
            sizes,
            specifications,
            isFeatured,
            isTrending,
            isNewArrival,
            status,
        } = req.body;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid product ID."
            );
        }

        const product = await Product.findById(id);

        if (!product) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Product not found."
            );
        }

        if (category) {
            if (!mongoose.Types.ObjectId.isValid(category)) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Invalid category."
                );
            }

            const existingCategory = await Category.findById(category);

            if (!existingCategory || !existingCategory.isActive) {
                throw new ApiError(
                    StatusCodes.NOT_FOUND,
                    "Category not found."
                );
            }
        }

        if (
            status &&
            ![
                "active",
                "comingSoon",
                "outOfStock",
                "discontinued",
            ].includes(status)
        ) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid product status."
            );
        }

        if (price !== undefined && price <= 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Price must be greater than zero."
            );
        }

        if (mrp !== undefined && mrp <= 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "MRP must be greater than zero."
            );
        }

        const finalPrice =
            price !== undefined
                ? Number(price)
                : product.price;

        const finalMrp =
            mrp !== undefined
                ? Number(mrp)
                : product.mrp;

        if (finalPrice > finalMrp) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Price cannot be greater than MRP."
            );
        }        

        if (stock !== undefined && stock < 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Stock cannot be negative."
            );
        }

        if (name !== undefined) {
            const trimmedName = name.trim();

            if (!trimmedName) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Product name cannot be empty."
                );
            }

            product.name = trimmedName;
        }

        if (category !== undefined) {
            product.category = category;
        }

        if (subCategory !== undefined) {
           const trimmedSubCategory = subCategory.trim();

            if (!trimmedSubCategory) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Sub category cannot be empty."
                );
            }

            product.subCategory = trimmedSubCategory;
        }

        if (brand !== undefined) {
            product.brand = brand.trim();
        }

        if (description !== undefined) {
            const trimmedDescription = description.trim();

            if (!trimmedDescription) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Description cannot be empty."
                );
            }

            product.description = trimmedDescription;
        }

        if (price !== undefined) {
            product.price = price;
        }

        if (mrp !== undefined) {
            product.mrp = mrp;
        }

        if (stock !== undefined) {
            product.stock = stock;
        }

        if (colors !== undefined) {
            product.colors = colors;
        }
        if (sku !== undefined) {
            const trimmedSku = sku.trim().toUpperCase();

            if (!trimmedSku) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "SKU cannot be empty."
                );
            }

            product.sku = trimmedSku;
        }

        if (sizes !== undefined) {
            product.sizes = sizes;
        }

        if (specifications !== undefined) {
            product.specifications = specifications;
        }

        if (isFeatured !== undefined) {
            product.isFeatured = isFeatured;
        }

        if (isTrending !== undefined) {
            product.isTrending = isTrending;
        }

        if (isNewArrival !== undefined) {
            product.isNewArrival = isNewArrival;
        }

        if (status !== undefined) {
            product.status = status;
        } else if (stock !== undefined) {

            if (stock === 0) {
                product.status = "outOfStock";
            }
            else if (product.status === "outOfStock") {
                product.status = "active";
            }
        }
        await product.save();
        await product.populate({
            path: "category",
            select: "name image",
        });

        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Product updated successfully.",
                product
            )
        );

});

const deleteProduct = wrapAsync(async (req, res) => {

        const { id } = req.params;
        if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid product ID."
            );
        }

        const product = await Product.findById(id);
        if (!product) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Product not found."
            );
        }

        if (product.status === "discontinued") {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Product is already discontinued."
            );
        }

        if (product.stock > 0) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Reduce stock to 0 before discontinuing the product."
            );
        }
        for (const image of product.images) {
            if (image.public_id) {
                await cloudinary.uploader.destroy(image.public_id);
            }
        }
        product.images = [];
        product.status = "discontinued";

        await product.save();
        
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Product discontinued successfully.",
                product
            )
        );

});

const getFeaturedProducts = wrapAsync(async (req, res) => {
    const products = await Product.find({
        isFeatured: true,
        status: "active",
    })
        .populate("category", "name")
        .limit(10)
        .lean();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Featured products fetched successfully.",
            products
        )
    );
});

const getTrendingProducts = wrapAsync(async (req, res) => {
    const products = await Product.find({
        isTrending: true,
        status: "active",
    })
        .populate("category", "name")
        .limit(10)
        .lean();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Trending products fetched successfully.",
            products
        )
    );
});

const getNewArrivals = wrapAsync(async (req, res) => {
    const products = await Product.find({
        isNewArrival: true,
        status: "active",
    })
        .populate("category", "name")
        .sort({ createdAt: -1 })
        .limit(10)
        .lean();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "New arrivals fetched successfully.",
            products
        )
    );
});


module.exports = {
    addProduct,
    getProducts,
    getProduct,
    getSimilarProducts,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    getTrendingProducts,
    getNewArrivals,
    
};

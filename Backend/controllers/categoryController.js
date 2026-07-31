const Category = require("../models/Category");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const { StatusCodes } = require("http-status-codes");

const addCategory = wrapAsync(async (req, res) => {

    const name = req.body.name?.trim();
    if (!name) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Category name is required."
        );
    }

    const existingCategory = await Category.findOne({
        name: {
            $regex: `^${name}$`,
            $options: "i",
        },
    });
    if (existingCategory) {
        throw new ApiError(
            StatusCodes.CONFLICT,
            "Category already exists."
        );
    }

    const category = await Category.create({
        name,
    });

    return res.status(StatusCodes.CREATED).json(
        new ApiResponse(
            StatusCodes.CREATED,
            "Category created successfully.",
            category
        )
    );

});

const getCategories = wrapAsync(async (req, res) => {

    const categories = await Category.find({
        isActive: true,
    })
    .select("-__v")
    .sort({
        createdAt: -1,
    })
    .lean();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            categories.length
                ? "Categories fetched successfully."
                : "No categories found.",
            categories
        )
    );

});

const updateCategory = wrapAsync(async (req, res) => {
       const { id } = req.params;
       const { name } = req.body;
       const trimmedName = name?.trim();

       if (!mongoose.Types.ObjectId.isValid(id)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid category ID."
            );
        }

        if (!trimmedName) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Category name is required."
            );
        }

        const category = await Category.findById(id);

        if (!category) {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Category not found."
            );
        }

        const existingCategory = await Category.findOne({
            name: {
                $regex: `^${trimmedName}$`,
                $options: "i",
            },
            _id: { $ne: id },
        });

        if (existingCategory) {
            throw new ApiError(
                StatusCodes.CONFLICT,
                "Category already exists."
            );
        }
        category.name = trimmedName;

        await category.save();
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Category updated successfully.",
                category
            )
        );
});

const deleteCategory = wrapAsync(async (req, res) => {

    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid category ID."
        );
    }

    const category = await Category.findById(id);

    if (!category) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Category not found."
        );
    }

    const productExists = await Product.exists({
        category: id,
        status: {
            $ne: "discontinued",
        },
    });

    if (productExists) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Cannot delete category because products are associated with it."
        );
    }

    category.isActive = false;

    await category.save();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Category deleted successfully."
        )
    );

});


module.exports = {addCategory,getCategories,updateCategory,deleteCategory};
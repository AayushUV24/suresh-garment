const mongoose = require("mongoose");
const { StatusCodes } = require("http-status-codes");

const Cart = require("../models/Cart");
const Product = require("../models/Product");

const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");

const addToCart = wrapAsync(async (req, res) => {
    const {product, size, color,} = req.body;
    if (!product) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Product is required."
        );
    }
    if (!mongoose.Types.ObjectId.isValid(product)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid product."
        );
    }

    const trimmedSize = size?.trim();
    const trimmedColor = color?.trim() || "";
    const requestedQuantity = 1;

    const existingProduct = await Product.findById(product);

    if (!existingProduct) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Product not found."
        );
    }

    if (existingProduct.status !== "active") {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "This product is currently unavailable."
        );
    }
    
    if (
        existingProduct.sizes.length > 0 &&
        !trimmedSize
    ) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Size is required."
        );
    }

    if (requestedQuantity > existingProduct.stock) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            `Only ${existingProduct.stock} item(s) available in stock.`
        );
    }
    if (!existingProduct.sizes.includes(trimmedSize)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Selected size is not available."
        );
    }
    if (
        trimmedColor &&
        !existingProduct.colors.includes(trimmedColor)
    ) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Selected color is not available."
        );
    }
    let cart = await Cart.findOne({user: req.user._id,});
    if (!cart) {
        cart = new Cart({
            user: req.user._id,
            items: [],
        });
    }
    let message = "";
    const existingItem = cart.items.find((item) => {
        return (
            item.product.toString() === product &&
            item.size === trimmedSize &&
            item.color === trimmedColor
        );
    });
    if (existingItem) {
        const newQuantity =
            existingItem.quantity + requestedQuantity;
        if (newQuantity > existingProduct.stock) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                `Only ${existingProduct.stock} item(s) available in stock.`
            );
        }
        existingItem.quantity = newQuantity;
        message = "Product quantity updated in cart";
    }
    else {
        cart.items.push({
            product,
            quantity:requestedQuantity,
            size: trimmedSize,
            color: trimmedColor,
        });
        message = "Product added to cart successfully.";
    }
    await cart.save();

    await cart.populate({
        path: "items.product",
        select:
            "name slug images price mrp stock averageRating totalReviews status",
    });

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            message,
            cart
        )
    );

});

const getCart = wrapAsync(async (req, res) => {
    const cart = await Cart.findOne({
        user: req.user._id,
    })
        .populate({
            path: "items.product",
            select: "name slug images price mrp stock averageRating totalReviews status",
        })
        .lean();

    if (!cart || cart.items.length === 0) {
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Cart is empty.",
                {
                    items: [],
                    totalItems: 0,
                    totalMRP: 0,
                    totalPrice: 0,
                    totalDiscount: 0,
                    canCheckout: false,
                    unavailableProducts:[],
                }
            )
        );
    }    
    let totalItems = 0;
    let totalMRP = 0;
    let totalPrice = 0;
    let totalDiscount = 0;
    let canCheckout = true;

    const unavailableProducts = [];

    for (const item of cart.items) {
        const product = item.product;
        if (!product) {
            canCheckout = false;
            unavailableProducts.push({
                itemId: item._id,
                message: "Product no longer exists.",
            });
            continue;
        }
        totalItems += item.quantity;
        totalMRP += product.mrp * item.quantity;
        totalPrice += product.price * item.quantity;

        if (product.status !== "active") {
            canCheckout = false;

            unavailableProducts.push({
                itemId: item._id,
                product: product.name,
                message: `Product is ${product.status}.`,
            });
        }

        if (item.quantity > product.stock) {
            canCheckout = false;

            unavailableProducts.push({
                itemId: item._id,
                product: product.name,
                message: `Only ${product.stock} item(s) available.`,
            });
        }
    }
    totalDiscount = totalMRP - totalPrice;
    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Cart fetched successfully.",
            {
                cart,
                totalItems,
                totalMRP,
                totalPrice,
                totalDiscount,
                canCheckout,
                unavailableProducts,
            }
        )
    );

});

const updateCartItem = wrapAsync(async (req, res) => {
    const { itemId } = req.params;
    const { quantity } = req.body;
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid cart item."
        );
    }
    if (quantity === undefined) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Quantity is required."
        );
    }
    const requestedQuantity = Number(quantity);

    if (
        !Number.isInteger(requestedQuantity) ||
        requestedQuantity < 1
    ) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Quantity must be at least 1."
        );
    }

    const cart = await Cart.findOne({
        user: req.user._id,
    });

    if (!cart) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Cart not found."
        );
    }
    const item = cart.items.id(itemId);
    if (!item) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Cart item not found."
        );
    }
    
    const product = await Product.findById(item.product);
    if (!product) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Product not found."
        );
    }
    if (product.status !== "active") {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "This product is currently unavailable."
        );
    }
    if (requestedQuantity > product.stock) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            `Only ${product.stock} item(s) available in stock.`
        );
    }
    item.quantity = requestedQuantity;
    await cart.save();
    await cart.populate({
        path: "items.product",
        select:
            "name slug images price mrp stock averageRating totalReviews status",
    });
    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Cart updated successfully.",
            cart
        )
    );


});

const removeCartItem = wrapAsync(async (req, res) => {
    const { itemId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(itemId)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid cart item."
        );
    }

    const cart = await Cart.findOne({
        user: req.user._id,
    });

    if (!cart) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Cart not found."
        );
    }

    const item = cart.items.id(itemId);
    if (!item) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Cart item not found."
        );
    }

    item.deleteOne();
    if (cart.items.length === 0) {

        await Cart.deleteOne({
            _id: cart._id,
        });

    }
    else {
        await cart.save();
    }

    await cart.populate({
        path: "items.product",
        select:
            "name slug images price mrp stock averageRating totalReviews status",
    });

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Item removed from cart.",
            cart
        )
    );

});

const clearCart = wrapAsync(async (req, res) => {
    const cart = await Cart.findOne({ user: req.user._id, });
    if (!cart) {
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Cart is already empty."
            )
        );
    }

    await Cart.deleteOne({
        _id: cart._id,
    });

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Cart cleared successfully."
        )
    );
});

module.exports = {addToCart,getCart,updateCartItem,removeCartItem,clearCart,};
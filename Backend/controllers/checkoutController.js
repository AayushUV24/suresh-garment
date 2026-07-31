const { StatusCodes } = require("http-status-codes");
const Cart = require("../models/Cart");
const Address = require("../models/Address");

const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");

const getCheckout = wrapAsync(async (req, res) => {
    const cart = await Cart.findOne({
        user: req.user._id,
    })
    .populate({
        path: "items.product",
        select:
            "name slug images price mrp stock status",
    })
    .lean();
    
    if (!cart || cart.items.length === 0) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Your cart is empty."
        );
    }
    
    let subtotal = 0;
    let totalMRP = 0;
    let totalDiscount = 0;
    let totalItems = 0;
    let canCheckout = true;

    const unavailableProducts = [];
    const checkoutIssues = [];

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

        if (product.status !== "active") {
            canCheckout = false;
            unavailableProducts.push({
                itemId: item._id,
                product: product.name,
                message: `Product is ${product.status}.`,
            });

            continue;
        }

        if (item.quantity > product.stock) {
            canCheckout = false;
            unavailableProducts.push({
                itemId: item._id,
                product: product.name,
                message: `Only ${product.stock} item(s) available.`,
            });

            continue;
        }

        totalItems += item.quantity;
        totalMRP += product.mrp * item.quantity;
        subtotal += product.price * item.quantity;
    }

    totalDiscount = totalMRP - subtotal;

    const address = await Address.findOne({
        user: req.user._id,
    }).select("-__v")
    .lean();

    if (!address) {
        canCheckout = false;

        checkoutIssues.push({
            type: "ADDRESS",
            message: "Please add a default delivery address.",
        });

    }
    else if (!address.isMobileVerified) {
        canCheckout = false;

        checkoutIssues.push({
            type: "MOBILE",
            message: "Please verify your mobile number.",
        });

    }

    // free delivary for now 
    let deliveryCharge = 0;
    const totalAmount = Number((subtotal + deliveryCharge).toFixed(2));
    const availablePaymentMethods = ["RAZORPAY"];

    if (totalAmount >= 500) {
        availablePaymentMethods.push("COD");
    }

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Checkout details fetched successfully.",
            {
                cart,
                address: address || null,
                totalItems,
                subtotal,
                totalMRP,
                totalDiscount,
                deliveryCharge,
                totalAmount,

                availablePaymentMethods,

                canCheckout,

                unavailableProducts,
                checkoutIssues,
            }
        )
    );

});

module.exports = {getCheckout};
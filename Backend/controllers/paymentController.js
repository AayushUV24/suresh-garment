const crypto = require("crypto");
const { StatusCodes } = require("http-status-codes");
const generateOrderNumber = require("../utils/generateOrderNumber");

const razorpay = require("../config/razorpay");

const Cart = require("../models/Cart");
const Address = require("../models/Address");

const mongoose = require("mongoose");

const Order = require("../models/Order");
const Product = require("../models/Product");
const User = require("../models/User");

const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");
const ORDER_STATUS = {
                PENDING: "Pending",
                CONFIRMED: "Confirmed",
                PACKED: "Packed",
                SHIPPED: "Shipped",
                OUT_FOR_DELIVERY: "OutForDelivery",
                DELIVERED: "Delivered",
            };

const createRazorpayOrder = wrapAsync(async (req, res) => {
    console.log("User:", req.user._id);

        const cart = await Cart.findOne({
        user: req.user._id,
    }).populate({
        path: "items.product",
    });
    if (!cart || cart.items.length === 0) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Your cart is empty."
        );
    }

    const address = await Address.findOne({
        user: req.user._id,
    });

    if (!address) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please add a default delivery address."
        );
    }
    let subtotal = 0;
    let deliveryCharge = 0;

    for (const item of cart.items) {
        console.log("Checking:", item.product?.name);
        const product = item.product;
        if (!product) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "One or more products no longer exist."
            );
        }

        console.log("Status:", item.product.status);
        console.log("Stock:", item.product.stock);
        console.log("Quantity:", item.quantity);

        if (product.status !== "active") {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                `${product.name} is not available.`
            );
        }

        if (item.quantity > product.stock) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                `${product.name} has only ${product.stock} item(s) available.`
            );
        }

        subtotal += product.price * item.quantity;
    }

    console.log("Subtotal:", subtotal);

    const totalAmount = subtotal + deliveryCharge;
    if (totalAmount <= 0) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid order amount."
        );
    }
        const options = {
        amount: Math.round(totalAmount * 100),
        currency: "INR",
        receipt: `SG-${Date.now()}`,
        };

        const razorpayOrder = await razorpay.orders.create(options);

        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Razorpay order created successfully.",
                {
                    razorpayOrder,
                    amount: totalAmount,
                    currency: "INR",
                }
            )
        );

});

const verifyRazorpayPayment = wrapAsync(async (req, res) => {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
        } = req.body;

        if (
            !razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature
        ) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Payment verification failed."
            );
        }

        const generatedSignature = crypto
            .createHmac(
                "sha256",
                process.env.RAZORPAY_KEY_SECRET
            )
            .update(
                `${razorpay_order_id}|${razorpay_payment_id}`
            )
            .digest("hex");
        
        if (generatedSignature !== razorpay_signature) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Invalid payment signature."
            );
        }  

        const existingOrder = await Order.findOne({
            "payment.paymentId": razorpay_payment_id,
        });

        if (existingOrder) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Payment has already been processed."
            );
        }
        const session = await mongoose.startSession();

        try {
            session.startTransaction();

            const cart = await Cart.findOne({
                user: req.user._id,
            })
            .populate({
                path: "items.product",
            })
            .session(session);

            if (!cart || cart.items.length === 0) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Your cart is empty."
                );
            }

            const address = await Address.findOne({
                user: req.user._id,
            }).session(session);

            if (!address) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Please add a default delivery address."
                );
            }

            let totalItems = 0;
            let subtotal = 0;
            let totalMRP = 0;
            let totalDiscount = 0;
            let deliveryCharge = 0;

            const orderItems = [];

            for (const item of cart.items) {
                const product = item.product;
                if (!product) {
                    throw new ApiError(
                        StatusCodes.BAD_REQUEST,
                        "One or more products no longer exist."
                    );
                }
                if (product.status !== "active") {
                    throw new ApiError(
                        StatusCodes.BAD_REQUEST,
                        `${product.name} is not available for purchase.`
                    );
                }
                if (item.quantity > product.stock) {
                    throw new ApiError(
                        StatusCodes.BAD_REQUEST,
                        `${product.name} has only ${product.stock} item(s) available.`
                    );
                }

                totalItems += item.quantity;
                totalMRP += product.mrp * item.quantity;
                subtotal += product.price * item.quantity;
                orderItems.push({
                    product: product._id,
                    name: product.name,
                    slug: product.slug,
                    image: product.images[0] || {},
                    price: product.price,
                    mrp: product.mrp,
                    quantity: item.quantity,
                    size: item.size,
                    color: item.color,

                });
            }

            totalDiscount = totalMRP - subtotal;
            const totalAmount = Number((subtotal + deliveryCharge).toFixed(2));
            
            const razorpayPayment = await razorpay.payments.fetch(
                razorpay_payment_id
            );

            if (razorpayPayment.amount !== Math.round(totalAmount * 100)) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Payment amount mismatch."
                );
            }

            if (razorpayPayment.currency !== "INR") {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Invalid payment currency."
                );
            }

            if (razorpayPayment.status !== "captured") {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Payment is not captured."
                );
            }

            const orderNumber = await generateOrderNumber(session);

            const user = await User.findById(req.user._id)
                .select("fullName")
                .lean();

            const shippingAddress = {
                fullName: user.fullName,
                mobile: address.mobile,
                addressLine1: address.addressLine1,
                addressLine2: address.addressLine2 || "",
                city: address.city,
                state: address.state,
                pincode: address.pincode,
            };

            const payment = {
                method: "RAZORPAY",
                status: "Paid",
                paymentId: razorpay_payment_id,
                razorpayOrderId: razorpay_order_id,
            };

            const createdOrder = await Order.create(
                [
                    {
                        orderNumber,
                        user: req.user._id,
                        items: orderItems,

                        shippingAddress,

                        payment,

                        totalItems,
                        subtotal,
                        totalMRP,
                        totalDiscount,
                        deliveryCharge,
                        totalAmount,

                        orderStatus: ORDER_STATUS.CONFIRMED,
                    },
                ],
                { session }
            );

            for (const item of cart.items) {
                await Product.updateOne(
                    {
                        _id: item.product._id,
                    },
                    {
                        $inc: {
                            stock: -item.quantity,
                            totalSold: item.quantity,
                        },
                    },
                    {
                        session,
                    }
                );
            }

            await Cart.deleteOne(
                {
                    _id: cart._id,
                },
                {
                    session,
                }
            );

            await session.commitTransaction();

            return res.status(StatusCodes.OK).json(
                new ApiResponse(
                    StatusCodes.OK,
                    "Order placed successfully.",
                    createdOrder[0]
                )
            );


        }
        catch(error){
            await session.abortTransaction();
            throw error;
        }
        finally{
            await session.endSession();
        }
});


module.exports = {createRazorpayOrder,verifyRazorpayPayment};
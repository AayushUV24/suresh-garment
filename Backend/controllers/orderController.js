const mongoose = require("mongoose");
const { StatusCodes } = require("http-status-codes");
const generateOrderNumber = require("../utils/generateOrderNumber");

const Cart = require("../models/Cart");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Address = require("../models/Address");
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

const placeCodOrder = wrapAsync(async (req, res) => {
    const { paymentMethod } = req.body;
    if (!paymentMethod) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Payment method is required."
        );
    }
    if (paymentMethod !== "COD") {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Only COD payment is allowed."
        );
    } 

    const session = await mongoose.startSession();
        try {
            session.startTransaction();

            const cart = await Cart.findOne({
                user: req.user._id,
            }).populate({
                path: "items.product",
        }).session(session);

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
            deliveryCharge = 0;
            const totalAmount = subtotal + deliveryCharge;

            if (totalAmount < 500) {
                throw new ApiError(
                    StatusCodes.BAD_REQUEST,
                    "Cash on Delivery is available only for orders of ₹500 or above."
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
                addressLine2: address.addressLine2,
                city: address.city,
                state: address.state,
                pincode: address.pincode,
            };

            const payment = {
                method: paymentMethod,
                status: "Pending",
                paymentId: "",
            };
            const createdOrder  = await Order.create(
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
            return res.status(StatusCodes.CREATED).json(
                new ApiResponse(
                    StatusCodes.CREATED,
                    "Order placed successfully.",
                    createdOrder [0]
                )
            );
        }
        catch (error) {
            await session.abortTransaction();
            throw error;
        }
        finally {
           await session.endSession();
        }

});

const getMyOrders = wrapAsync(async (req, res) => {
    const orders = await Order.find({
        user: req.user._id,
    })
    .select(
        `
        orderNumber
        items
        payment
        totalItems
        subtotal
        totalMRP
        totalDiscount
        deliveryCharge
        totalAmount
        orderStatus
        shippingAddress
        createdAt
        `
    )
    .sort({
        createdAt: -1,
    })
    .lean();

    if (orders.length === 0) {
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "No orders found.",
                []
            )
        );
    }

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Orders fetched successfully.",
            orders
        )
    );

});

const getOrderById = wrapAsync(async (req, res) => {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Invalid order ID."
        );
    }
    const order = await Order.findOne({
        _id: id,
        user: req.user._id,
    }).lean();
    if (!order) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Order not found."
        );
    }
    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Order fetched successfully.",
            order
        )
    );

});

module.exports = {placeCodOrder,getMyOrders,getOrderById};

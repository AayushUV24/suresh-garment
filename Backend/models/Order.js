const mongoose = require("mongoose");
const orderItemSchema = new mongoose.Schema(
    {
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product",
            required: true,
        },

        name: {
            type: String,
            required: true,
        },

        slug: {
            type: String,
            required: true,
        },

        image: {
            url: {
                type: String,
                default: "",
            },
            public_id: {
                type: String,
                default: "",
            },
        },

        price: {
            type: Number,
            required: true,
            min:0
        },

        mrp: {
            type: Number,
            required: true,
            min:0,
        },

        quantity: {
            type: Number,
            required: true,
            min:1,
        },

        size: {
            type: String,
            required: true,
        },

        color: {
            type: String,
            default: "",
        },
    },
    {
        _id: false,
    }
);

const shippingAddressSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true,
        },

        mobile: {
            type: String,
            required: true,
        },

        addressLine1: {
            type: String,
            required: true,
            trim: true,
        },
        addressLine2: {
            type: String,
            default: "",
            trim: true,
        },

        city: {
            type: String,
            required: true,
            trim: true,
        },

        state: {
            type: String,
            required: true,
            trim: true,
        },

        pincode: {
            type: String,
            required: true,
        },
    },
    {
        _id: false,
    }
);

const paymentSchema = new mongoose.Schema(
    {
        method: {
            type: String,
            enum: ["COD", "RAZORPAY"],
            required: true,
        },

        status: {
            type: String,
            enum: [
                "Pending",
                "Paid",
                "Failed",
                "Refunded",
            ],
            default: "Pending",
        },

        paymentId: {
            type: String,
            default: "",
        },
        
        razorpayOrderId: {
            type: String,
            default: "",
        },
    },
    {
        _id: false,
    }
);

const orderSchema = new mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
            index: true,
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            index: true,
        },

        items: {
            type: [orderItemSchema],
            required: true,
            validate: [
                (value) => value.length > 0,
                "Order must contain at least one product.",
            ],
        },

        shippingAddress: {
            type: shippingAddressSchema,
            required: true,
        },

        payment: {
            type: paymentSchema,
            required: true,
        },

        totalItems: {
            type: Number,
            required: true,
            min: 1,
        },

        subtotal: {
            type: Number,
            required: true,
            min: 0,
        },

        totalMRP: {
            type: Number,
            required: true,
            min: 0,
        },

        totalDiscount: {
            type: Number,
            default: 0,
            min: 0,
        },

        deliveryCharge: {
            type: Number,
            default: 0,
            min: 0,
        },

        totalAmount: {
            type: Number,
            required: true,
            min: 0,
        },

        orderStatus: {
            type: String,
            enum: [
                "Pending",
                "Confirmed",
                "Packed",
                "Shipped",
                "OutForDelivery",
                "Delivered",
                "Cancelled",
            ],
            default: "Pending",
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;
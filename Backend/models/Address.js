const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique:true,
            index:true
        },

        mobile: {
            type: String,
            required: [true, "Mobile number is required."],
            trim:true,
            match: [/^[6-9]\d{9}$/, "Please enter a valid mobile number."],
        },

        addressLine1: {
            type: String,
            required: [true, "Address Line 1 is required."],
            trim: true
        },

        addressLine2: {
            type: String,
            default: "",
            trim: true
        },

        city: {
            type: String,
            required: [true, "City is required."],
            trim: true
        },

        state: {
            type: String,
            required: [true, "State is required."],
            trim: true
        },

        pincode: {
            type: String,
            required: [true, "Pincode is required."],
            trim:true,
            match: [/^[1-9][0-9]{5}$/, "Please enter a valid pincode."],
        },
        // Will be controlled through SMS OTP verification
        isMobileVerified: {
            type: Boolean,
            default: false
        }

    },
    {
        timestamps: true
    }
);

const Address = mongoose.model("Address", addressSchema);

module.exports = Address;
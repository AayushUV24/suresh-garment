const Address = require("../models/Address");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");

const { StatusCodes } = require("http-status-codes");
const validator = require("validator");
const mongoose = require("mongoose");

const addAddress = wrapAsync(async (req, res) => {
    const {
        mobile, 
        addressLine1, 
        addressLine2, 
        city, 
        state, 
        pincode, 
    } = req.body;

    const trimmedMobile = mobile?.trim();
    const trimmedAddressLine1 = addressLine1?.trim();
    const trimmedAddressLine2 = addressLine2?.trim() || "";
    const trimmedCity = city?.trim();
    const trimmedState = state?.trim();
    const trimmedPincode = pincode?.trim();

    if (!trimmedMobile) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Mobile number is required."
        );
    }

    if (!trimmedAddressLine1) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Address Line 1 is required."
        );
    }

    if (!trimmedCity) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "City is required."
        );
    }

    if (!trimmedState) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "State is required."
        );
    }

    if (!trimmedPincode) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Pincode is required."
        );
    }

    if (!validator.isMobilePhone(trimmedMobile, "en-IN")) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please enter a valid mobile number."
        );
    }

    if (!validator.isPostalCode(trimmedPincode, "IN")) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please enter a valid pincode."
        );
    }

    const existingAddress = await Address.findOne({
        user: req.user._id,
    });

    if (existingAddress) {
        throw new ApiError(
            StatusCodes.CONFLICT,
            "Address already exists. Please update it instead."
        );
    }

    const address = await Address.create({
        user: req.user._id,
        mobile: trimmedMobile,
        addressLine1: trimmedAddressLine1,
        addressLine2: trimmedAddressLine2,
        city: trimmedCity,
        state: trimmedState,
        pincode: trimmedPincode,
        isMobileVerified: true, // Change to false when OTP verification is implemented
    });    

    return res.status(StatusCodes.CREATED).json(
        new ApiResponse(
            StatusCodes.CREATED,
            "Address added successfully.",
            address
        )
    );
});

const getAddress = wrapAsync(async (req, res) => {

    const address = await Address.findOne({
        user: req.user._id,
    }).select("-__v")
    .lean();

    if (!address) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Address not found."
        );
    }

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Address fetched successfully.",
            address
        )
    );
});

const updateAddress = wrapAsync(async (req, res) => {
    const {
        mobile,
        addressLine1,
        addressLine2,
        city,
        state,
        pincode,
    } = req.body;

    const trimmedMobile = mobile?.trim();
    const trimmedAddressLine1 = addressLine1?.trim();
    const trimmedAddressLine2 = addressLine2?.trim() || "";
    const trimmedCity = city?.trim();
    const trimmedState = state?.trim();
    const trimmedPincode = pincode?.trim();

    if (!trimmedMobile) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Mobile number is required."
        );
    }

    if (!trimmedAddressLine1) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Address Line 1 is required."
        );
    }

    if (!trimmedCity) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "City is required."
        );
    }

    if (!trimmedState) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "State is required."
        );
    }

    if (!trimmedPincode) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Pincode is required."
        );
    }

    if (!validator.isMobilePhone(trimmedMobile, "en-IN")) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please enter a valid mobile number."
        );
    }

    if (!validator.isPostalCode(trimmedPincode, "IN")) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please enter a valid pincode."
        );
    }

    const address = await Address.findOne({
        user: req.user._id,
    });

    if (!address) {
        throw new ApiError(
            StatusCodes.NOT_FOUND,
            "Address not found."
        );
    }

    const mobileChanged = address.mobile !== trimmedMobile;

    address.mobile = trimmedMobile;
    address.addressLine1 = trimmedAddressLine1;
    address.addressLine2 = trimmedAddressLine2;
    address.city = trimmedCity;
    address.state = trimmedState;
    address.pincode = trimmedPincode;

    // Mobile verification should be reset only if mobile changes
    if (mobileChanged) {
        address.isMobileVerified = false;
    }

    await address.save();

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Address updated successfully.",
            address
        )
    );
});

module.exports = {addAddress,getAddress,updateAddress};
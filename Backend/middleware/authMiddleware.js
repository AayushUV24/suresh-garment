const jwt = require("jsonwebtoken");

const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const wrapAsync = require("../utils/wrapAsync");

const { StatusCodes } = require("http-status-codes");

const protect = wrapAsync(async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        throw new ApiError(
            StatusCodes.UNAUTHORIZED,
            "Please login to continue."
        );
    }

    let decodedToken;

    try {
        decodedToken = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
    } catch (error) {
        throw new ApiError(
            StatusCodes.UNAUTHORIZED,
            "Invalid or expired token. Please login again."
        );
    }
    const user = await User.findById(decodedToken.id)
            .select("-password")
            .lean();

    if (!user) {
        throw new ApiError(
            StatusCodes.UNAUTHORIZED,
            "User no longer exists."
        );
    }

    req.user = user;

    next();

});

const isAdmin = (req, res, next) => {
    if (req.user.role !== "admin") {
        throw new ApiError(
            StatusCodes.FORBIDDEN,
            "Access denied. Admins only."
        );
    }

    next();
};


module.exports = {protect,isAdmin};
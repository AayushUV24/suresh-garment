const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");
const generateToken = require("../utils/generateToken");
const { StatusCodes } = require("http-status-codes");
const validator = require("validator");

const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
};


const register = wrapAsync(async (req, res) => {
    let {fullName,email,password,confirmPassword} = req.body;

        if (!fullName?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Full name is required."
            );
        }

        if (!email?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Email is required."
            );
        }

        if (!password) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Password is required."
            );
        }

        if (!confirmPassword) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Confirm password is required."
            );
        }

        email = email.trim().toLowerCase();
        fullName = fullName.trim();

        if (!validator.isEmail(email)) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Please enter a valid email address."
            );
        }

        if (password.length < 6) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Password must be at least 6 characters long."
            );
        }

        if (password !== confirmPassword) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Passwords do not match."
            );
        }
        
        const existingUser = await User.findOne({ email});
        
        if (existingUser) {
            throw new ApiError(
                StatusCodes.CONFLICT,
                "User already exists with this email."
            );
        }

        const user = await User.create({
            fullName,
            email,
            password,
        });
        
        const token = generateToken(user._id);

        res.cookie("token", token, cookieOptions);

        const createdUser = user.toObject();
        delete createdUser.password;
        delete createdUser.__v;

        return res.status(StatusCodes.CREATED).json(
            new ApiResponse(
                StatusCodes.CREATED,
                "User registered successfully.",
                createdUser
            )
        );
});

const login = wrapAsync(async (req, res) => {
    let { email, password } = req.body;

    if (!email?.trim()) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Email is required."
        );
    }

    if (!password) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Password is required."
        );
    }
    email = email.trim().toLowerCase();
    if (!validator.isEmail(email)) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please enter a valid email address."
        );
    }
    
    const user = await User.findOne({ email });

    if (!user) {
        throw new ApiError(
            StatusCodes.UNAUTHORIZED,
            "Invalid email or password."
        );
    }
    const isPasswordCorrect = await user.comparePassword(password);

    if (!isPasswordCorrect) {
        throw new ApiError(
            StatusCodes.UNAUTHORIZED,
            "Invalid email or password."
        );
    }

    const token = generateToken(user._id);

    res.cookie("token", token, cookieOptions);

    const loggedInUser = user.toObject();
    delete loggedInUser.password;
    delete loggedInUser.__v;

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Login successful.",
            loggedInUser
        )
    );
});

const getProfile = wrapAsync(async (req, res) => {
    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Profile fetched successfully.",
            req.user
        )
    );
});

const logout = wrapAsync(async (req, res) => {
    res.clearCookie("token", cookieOptions);

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Logout successful."
        )
    );
});

module.exports = {register,login,logout,getProfile};

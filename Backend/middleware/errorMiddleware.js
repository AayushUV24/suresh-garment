const { StatusCodes } = require("http-status-codes");

const errorMiddleware = (err, req, res, next) => {
    if (process.env.NODE_ENV !== "production") {
        console.error(err);
    }
    
    if (err.code === 11000) {
        return res.status(StatusCodes.CONFLICT).json({
            success: false,
            message: "Duplicate value already exists.",
        });
    }

    const statusCode = err.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
    const message = err.message || "Something went wrong. Please try again later.";

    return res.status(statusCode).json({
        success: false,
        message
    });

};

module.exports = errorMiddleware;
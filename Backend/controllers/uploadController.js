const fs = require("fs");

const cloudinary = require("../config/cloudinary");

const ApiError = require("../utils/ApiError");
const ApiResponse = require("../utils/ApiResponse");
const wrapAsync = require("../utils/wrapAsync");

const { StatusCodes } = require("http-status-codes");

const uploadImage = wrapAsync(async (req, res) => {
    if (!req.files || req.files.length == 0) {
        throw new ApiError(
            StatusCodes.BAD_REQUEST,
            "Please upload at least one image."
        );
    }
    const uploadedImages = [];

    for(const file of req.files){
       try {
            const result = await cloudinary.uploader.upload(
                file.path,
                {
                    folder: "SureshGarments/Products",
                }
            );

            uploadedImages.push({
                url: result.secure_url,
                public_id: result.public_id,
            });
        } finally {
            if (fs.existsSync(file.path)) {
                fs.unlinkSync(file.path);
            }
        }
    }

    return res.status(StatusCodes.OK).json(
        new ApiResponse(
            StatusCodes.OK,
            "Image uploaded successfully.",
            uploadedImages
        )
    );

});

const deleteImage = wrapAsync(async (req, res) => {
        const { public_id } = req.body;
        if (!public_id?.trim()) {
            throw new ApiError(
                StatusCodes.BAD_REQUEST,
                "Image public_id is required."
            );
        }

        const result = await cloudinary.uploader.destroy(public_id);
        if (result.result !== "ok") {
            throw new ApiError(
                StatusCodes.NOT_FOUND,
                "Image not found."
            );
        }
        return res.status(StatusCodes.OK).json(
            new ApiResponse(
                StatusCodes.OK,
                "Image deleted successfully."
            )
        );

});

module.exports = {
    uploadImage,deleteImage
};
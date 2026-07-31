const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Product name is required."],
            trim: true,
            index:true,
        },

        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index:true,
        },

        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Category",
            required: true,
        },

        subCategory: {
            type: String,
            required: true,
            trim: true,
            index:true,
        },

        brand: {
            type: String,
            default: "",
            trim: true,
            index:true
        },

        description: {
            type: String,
            required: true,
            trim:true,
        },

        images: {
            type: [
                {
                    url: {
                        type: String,
                        required: true,
                    },
                    public_id: {
                        type: String,
                        required: true,
                    },
                },
            ],
            validate: {
                validator: (value) => value.length > 0,
                message: "At least one product image is required.",
            },
        },

        price: {
            type: Number,
            required: true,
            min: 0,
        },

        mrp: {
            type: Number,
            required: true,
            min: 0,
        },

        stock: {
            type: Number,
            required: true,
            default: 0,
            min:0
        },

        sku: {
            type: String,
            unique: true,
            required: true,
            trim: true,
            uppercase: true,
            index: true,
        },

        colors: [
            {
                type: String,
                trim:true,
            },
        ],

        sizes: [
            {
                type: String,
                trim:true,
            },
        ],

        specifications: {
            fabric: String,
            sleeve: String,
            fit: String,
            pattern: String,
            care: String,
            neck: String,
            countryOfOrigin: String,
        },

        averageRating: {
            type: Number,
            default: 0,
            min:0,
            max:5,
        },

        totalReviews: {
            type: Number,
            default: 0,
            min: 0,
        },

        totalSold: {
            type: Number,
            default: 0,
            min:0,
        },

        isFeatured: {
            type: Boolean,
            default: false,
        },

        isTrending: {
            type: Boolean,
            default: false,
        },

        isNewArrival: {
            type: Boolean,
            default: true,
        },

        status: {
            type: String,
            enum: [
                "active",
                "comingSoon",
                "outOfStock",
                "discontinued",
            ],
            default: "active",
            index: true,
        },
    },
    {
        timestamps: true,
    }
);

productSchema.pre("save", function (next) {
    if (this.price > this.mrp) {
        this.invalidate(
            "price",
            "Price cannot be greater than MRP."
        );
    }

    next();
});
productSchema.index({
    category: 1,
    status: 1,
});

const Product = mongoose.model("Product", productSchema);

module.exports = Product;
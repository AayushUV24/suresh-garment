const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const compression = require("compression");
const cookieParser = require("cookie-parser");
const rateLimit = require("express-rate-limit");

const errorMiddleware = require("./middleware/errorMiddleware.js");

const authRoutes = require("./routes/authRoutes");
const addressRoutes = require("./routes/addressRoutes");
const categoryRoutes = require("./routes/categoryRoutes");
const productRoutes = require("./routes/productRoutes");
const uploadRoutes = require("./routes/uploadRoutes");
const cartRoutes = require("./routes/cartRoutes");
const checkoutRoutes = require("./routes/checkoutRoutes");
const orderRoutes = require("./routes/orderRoutes");
const invoiceRoutes = require("./routes/invoiceRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
});

app.use(
    cors({
        origin: process.env.FRONTEND_URL,
        credentials: true,
    })
);

app.use(helmet());
app.use(morgan("dev"));
app.use(compression());

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());

app.use(limiter);

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/address", addressRoutes);
app.use("/api/v1/categories", categoryRoutes);
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/upload", uploadRoutes);
app.use("/api/v1/cart", cartRoutes);

app.use("/api/v1/checkout", checkoutRoutes);
app.use("/api/v1/payments", paymentRoutes);

app.use("/api/v1/orders", orderRoutes);
app.use("/api/v1/invoices", invoiceRoutes);


app.get("/",(req,res) => {
    res.status(200).json({
        success:true,
        message: "Welcome to Suresh Garments API 🚀"
    });
});

app.use(errorMiddleware);

module.exports = app;
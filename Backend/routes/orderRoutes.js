const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {placeCodOrder,getMyOrders,getOrderById,} = require("../controllers/orderController");

// Place COD Order
router.post("/cod", protect, placeCodOrder);

// Get all orders of logged-in user
router.get("/", protect, getMyOrders);

// Get single order details
router.get("/:id", protect, getOrderById);

module.exports = router;
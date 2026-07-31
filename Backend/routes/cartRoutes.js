const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    addToCart,
    getCart,
    updateCartItem,
    removeCartItem,
    clearCart,
} = require("../controllers/cartController");

router.post("/", protect, addToCart);

router.get("/", protect, getCart);

router.patch("/:itemId", protect, updateCartItem);

router.delete("/:itemId", protect, removeCartItem);

router.delete("/", protect, clearCart);

module.exports = router;
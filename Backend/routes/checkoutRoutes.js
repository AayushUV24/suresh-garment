const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
    getCheckout,
} = require("../controllers/checkoutController");

router.get("/", protect, getCheckout);

module.exports = router;
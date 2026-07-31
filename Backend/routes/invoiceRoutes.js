const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {downloadInvoice,} = require("../controllers/invoiceController");

// Download Invoice
router.get("/:orderId", protect, (req, res, next) => {
    console.log("Invoice route hit");
    next();
}, downloadInvoice);

module.exports = router;
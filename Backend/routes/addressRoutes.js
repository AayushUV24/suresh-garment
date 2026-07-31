const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { addAddress,getAddress,updateAddress } = require("../controllers/addressController");

router.post("/", protect, addAddress);
router.get("/", protect, getAddress);
router.put("/", protect, updateAddress);

module.exports = router;
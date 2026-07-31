const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");
const { protect, isAdmin } = require("../middleware/authMiddleware");

const {uploadImage,deleteImage} = require("../controllers/uploadController");

router.post("/",protect,isAdmin,upload.array("images",5),uploadImage);
router.delete("/",protect,isAdmin,deleteImage);

module.exports = router;
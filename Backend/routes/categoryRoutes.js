const express = require("express");

const router = express.Router();

const {addCategory,getCategories,updateCategory,deleteCategory} = require("../controllers/categoryController");
const { protect, isAdmin,} = require("../middleware/authMiddleware");

router.post("/",protect,isAdmin,addCategory);
router.get("/", getCategories);
router.put("/:id",protect,isAdmin,updateCategory);
router.delete("/:id",protect,isAdmin,deleteCategory);

router.get("/test", (req, res) => {
    res.send("Category Route Working");
});

module.exports = router;
const express = require("express");

const router = express.Router();

const {
    addProduct,
    getProducts,
    getProduct,
    getSimilarProducts,
    updateProduct,
    deleteProduct,
    getFeaturedProducts,
    getTrendingProducts,
    getNewArrivals,
} = require("../controllers/productController");

const { protect, isAdmin } = require("../middleware/authMiddleware");

router.get("/test", (req, res) => {
    res.send("Product Route Working");
});

router.get("/featured", getFeaturedProducts);
router.get("/trending", getTrendingProducts);
router.get("/new-arrivals", getNewArrivals);
router.get("/:id/similar", getSimilarProducts);
router.post("/",protect,isAdmin,addProduct);
router.get("/", getProducts);
router.get("/:id", getProduct);
router.put("/:id",protect,isAdmin,updateProduct);
router.delete("/:id",protect,isAdmin,deleteProduct);

module.exports = router;
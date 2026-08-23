const express = require("express");
const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const router = express.Router();

// Public routes
router.get("/", getProducts);

router.get("/featured", (req, res, next) => {
    req.query.featured = "true";
    return getProducts(req, res, next);
});

router.get("/:id", getProductById);

// Product management routes
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
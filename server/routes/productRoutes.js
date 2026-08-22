const express = require("express");
const {
    getProducts,
    getProductById
} = require("../controllers/productController");

const router = express.Router();

// GET /api/products
// Public product listing
router.get("/", getProducts);
// GET /api/products/featured
// Public featured product listing
router.get("/featured", (req, res, next) => {
    req.query.featured = "true";
    return getProducts(req, res, next);
});

// GET /api/products/:id
// Public single product
router.get("/:id", getProductById);

module.exports = router;


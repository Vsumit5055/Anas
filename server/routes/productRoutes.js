const express = require("express");
const {
    getProducts,
<<<<<<< HEAD
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
=======
    getProductById
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
} = require("../controllers/productController");

const router = express.Router();

<<<<<<< HEAD
// Public routes
router.get("/", getProducts);

=======
// GET /api/products
// Public product listing
router.get("/", getProducts);
// GET /api/products/featured
// Public featured product listing
>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a
router.get("/featured", (req, res, next) => {
    req.query.featured = "true";
    return getProducts(req, res, next);
});

<<<<<<< HEAD
router.get("/:id", getProductById);

// Product management routes
router.post("/", createProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

module.exports = router;
=======
// GET /api/products/:id
// Public single product
router.get("/:id", getProductById);

module.exports = router;

>>>>>>> ea20918e076d98a8cf74b64dc2f6d0152da9924a

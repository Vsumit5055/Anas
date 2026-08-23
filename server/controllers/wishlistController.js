const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

// GET /api/wishlist
exports.getWishlist = async (req, res, next) => {
    try {
        const wishlistItems = await Wishlist.findAll({
            where: { userId: req.user.id },
            include: [
                {
                    model: Product,
                    attributes: ["id", "name", "price", "image", "stock"]
                }
            ]
        });

        res.status(200).json({
            success: true,
            count: wishlistItems.length,
            wishlist: wishlistItems
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/wishlist
exports.addToWishlist = async (req, res, next) => {
    try {
        const { productId } = req.body;

        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        const existingItem = await Wishlist.findOne({
            where: { userId: req.user.id, productId }
        });

        if (existingItem) {
            return res.status(400).json({ success: false, message: "Product already in wishlist" });
        }

        const wishlistItem = await Wishlist.create({
            userId: req.user.id,
            productId
        });

        res.status(201).json({ success: true, wishlistItem });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/wishlist/:id (id is the wishlist entry id)
exports.removeFromWishlist = async (req, res, next) => {
    try {
        const wishlistItem = await Wishlist.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!wishlistItem) {
            return res.status(404).json({ success: false, message: "Wishlist item not found" });
        }

        await wishlistItem.destroy();

        res.status(200).json({ success: true, message: "Item removed from wishlist" });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/wishlist (clear all)
exports.clearWishlist = async (req, res, next) => {
    try {
        await Wishlist.destroy({ where: { userId: req.user.id } });
        res.status(200).json({ success: true, message: "Wishlist cleared" });
    } catch (error) {
        next(error);
    }
};

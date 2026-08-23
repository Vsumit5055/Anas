const Cart = require("../models/Cart");
const Product = require("../models/Product");

// GET /api/cart
exports.getCart = async (req, res, next) => {
    try {
        const cartItems = await Cart.findAll({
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
            count: cartItems.length,
            cart: cartItems
        });
    } catch (error) {
        next(error);
    }
};

// POST /api/cart
exports.addToCart = async (req, res, next) => {
    try {
        const { productId, quantity = 1 } = req.body;

        const product = await Product.findByPk(productId);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found" });
        }

        let cartItem = await Cart.findOne({
            where: { userId: req.user.id, productId }
        });

        if (cartItem) {
            cartItem.quantity += parseInt(quantity);
            await cartItem.save();
        } else {
            cartItem = await Cart.create({
                userId: req.user.id,
                productId,
                quantity: parseInt(quantity)
            });
        }

        res.status(201).json({ success: true, cartItem });
    } catch (error) {
        next(error);
    }
};

// PUT /api/cart/:id
exports.updateCartItem = async (req, res, next) => {
    try {
        const { quantity } = req.body;
        const cartItem = await Cart.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!cartItem) {
            return res.status(404).json({ success: false, message: "Cart item not found" });
        }

        cartItem.quantity = parseInt(quantity);
        await cartItem.save();

        res.status(200).json({ success: true, cartItem });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/cart/:id
exports.removeFromCart = async (req, res, next) => {
    try {
        const cartItem = await Cart.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!cartItem) {
            return res.status(404).json({ success: false, message: "Cart item not found" });
        }

        await cartItem.destroy();

        res.status(200).json({ success: true, message: "Item removed from cart" });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/cart
exports.clearCart = async (req, res, next) => {
    try {
        await Cart.destroy({ where: { userId: req.user.id } });
        res.status(200).json({ success: true, message: "Cart cleared" });
    } catch (error) {
        next(error);
    }
};

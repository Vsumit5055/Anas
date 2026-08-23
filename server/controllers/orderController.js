const Order = require("../models/Order");
const Cart = require("../models/Cart");

// POST /api/orders
exports.createOrder = async (req, res, next) => {
    try {
        const { address, city, postalCode, country, paymentMethod, items, totalPrice } = req.body;

        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: "No items in order" });
        }

        const order = await Order.create({
            userId: req.user.id,
            address,
            city,
            postalCode,
            country,
            paymentMethod,
            items,
            totalPrice
        });

        // Clear cart after order
        await Cart.destroy({ where: { userId: req.user.id } });

        res.status(201).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};

// GET /api/orders
exports.getMyOrders = async (req, res, next) => {
    try {
        const orders = await Order.findAll({
            where: { userId: req.user.id },
            order: [["createdAt", "DESC"]]
        });

        res.status(200).json({ success: true, orders });
    } catch (error) {
        next(error);
    }
};

// GET /api/orders/:id
exports.getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findOne({
            where: { id: req.params.id, userId: req.user.id }
        });

        if (!order) {
            return res.status(404).json({ success: false, message: "Order not found" });
        }

        res.status(200).json({ success: true, order });
    } catch (error) {
        next(error);
    }
};

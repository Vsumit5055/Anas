const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sequelize, connectDB } = require("./config/db");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

// Models (importing here to ensure they are registered with Sequelize)
require("./models/User");
require("./models/Product");
require("./models/Cart");
require("./models/Wishlist");
require("./models/Order");

// Routes
const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");
const orderRoutes = require("./routes/orderRoutes");
const contactRoutes = require("./routes/contactRoutes");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: function(origin, callback) {
        // Allow requests with no origin (file://, curl, Postman)
        // and any localhost/127.0.0.1 origin
        if (!origin || origin === "null" || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
            return callback(null, true);
        }
        callback(new Error("Not allowed by CORS"));
    },
    credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "SMART COMPUTER & NETWORK Backend API is running 🚀"
    });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/contact", contactRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

// Start server
const startServer = async () => {
    try {
        // Connect to PostgreSQL
        await connectDB();

        // Synchronize Sequelize models with PostgreSQL
        // Set alter: true during development to update tables without dropping data
        await sequelize.sync({ alter: true });

        console.log("✅ Database tables synchronized successfully.");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`🚀 Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("❌ Server startup failed:");
        console.error(error.message);
        process.exit(1);
    }
};

startServer();

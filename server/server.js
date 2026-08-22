const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { sequelize, connectDB } = require("./config/db");
require("./models/User");
require("./models/Product");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "SMART COMPUTER & NETWORK Backend API is running"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);


// Global 404 handler
app.use(notFound);

// Global error handler
app.use(errorHandler);
// Start server
const startServer = async () => {
    try {
        // Connect to PostgreSQL
        await connectDB();

        // Synchronize Sequelize models with PostgreSQL
        await sequelize.sync();

        console.log("Database tables synchronized successfully.");

        // Start Express server
        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup error:", error);
        process.exit(1);
    }
};

startServer();






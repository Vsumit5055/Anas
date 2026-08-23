const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");
const User = require("./User");

const Order = sequelize.define(
    "Order",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        totalPrice: {
            type: DataTypes.DECIMAL(10, 2),
            allowNull: false
        },
        status: {
            type: DataTypes.ENUM("pending", "processing", "shipped", "delivered", "cancelled"),
            allowNull: false,
            defaultValue: "pending"
        },
        address: {
            type: DataTypes.TEXT,
            allowNull: false
        },
        city: {
            type: DataTypes.STRING,
            allowNull: false
        },
        postalCode: {
            type: DataTypes.STRING,
            allowNull: false
        },
        country: {
            type: DataTypes.STRING,
            allowNull: false
        },
        paymentMethod: {
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: "COD"
        },
        items: {
            type: DataTypes.JSONB, // Storing items as JSON for simplicity, or could use OrderItems table
            allowNull: false
        }
    },
    {
        tableName: "orders",
        timestamps: true
    }
);

// Relationships
User.hasMany(Order, { foreignKey: "userId", onDelete: "CASCADE" });
Order.belongsTo(User, { foreignKey: "userId" });

module.exports = Order;

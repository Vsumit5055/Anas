const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    logging: false,
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    }
});

const connectDB = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ PostgreSQL database connected successfully.");
    } catch (error) {
        console.error("❌ PostgreSQL connection failed:", error.message);
        throw error;
    }
};

module.exports = {
    sequelize,
    connectDB
};
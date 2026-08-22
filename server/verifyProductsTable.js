const { sequelize } = require("./config/db");

(async () => {
    try {
        const [results] = await sequelize.query(`
            SELECT column_name, data_type, is_nullable
            FROM information_schema.columns
            WHERE table_schema = 'public'
              AND table_name = 'products'
            ORDER BY ordinal_position;
        `);

        console.table(results);
    } catch (error) {
        console.error("? Products table verification failed:");
        console.error(error.message);
    } finally {
        await sequelize.close();
    }
})();

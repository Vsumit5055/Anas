const Product = require("../models/Product");
const { Op } = require("sequelize");

// GET /api/products - List products with filters, search, sort, and pagination
exports.getProducts = async (req, res, next) => {
    try {
        const { category, brand, minPrice, maxPrice, search, featured, sort, page = 1, limit = 12 } = req.query;

        const whereClause = {};

        if (category) whereClause.category = category;
        if (brand) whereClause.brand = brand;
        if (featured === "true") whereClause.featured = true;

        if (minPrice || maxPrice) {
            whereClause.price = {};
            if (minPrice) whereClause.price[Op.gte] = parseFloat(minPrice);
            if (maxPrice) whereClause.price[Op.lte] = parseFloat(maxPrice);
        }

        if (search) {
            whereClause[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { description: { [Op.iLike]: `%${search}%` } },
                { brand: { [Op.iLike]: `%${search}%` } }
            ];
        }

        let order = [["createdAt", "DESC"]];
        if (sort === "price_asc") order = [["price", "ASC"]];
        if (sort === "price_desc") order = [["price", "DESC"]];
        if (sort === "rating") order = [["rating", "DESC"]];

        const offset = (parseInt(page) - 1) * parseInt(limit);

        const { count, rows: products } = await Product.findAndCountAll({
            where: whereClause,
            order,
            limit: parseInt(limit),
            offset
        });

        res.status(200).json({
            success: true,
            count: products.length,
            totalProducts: count,
            totalPages: Math.ceil(count / parseInt(limit)),
            currentPage: parseInt(page),
            products
        });
    } catch (error) {
        next(error);
    }
};

// GET /api/products/:id - Single product detail
exports.getProductById = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }
        res.status(200).json({ success: true, product });
    } catch (error) {
        next(error);
    }
};

// POST /api/products - Create new product
exports.createProduct = async (req, res, next) => {
    try {
        const { name, description, brand, category, image, imagePublicId, price, stock, rating, featured } = req.body;

        if (!name || price === undefined) {
            return res.status(400).json({ success: false, message: "Name and price are required fields." });
        }

        const imageUrl = req.file ? req.file.path : (image || null);
        const publicId = req.file ? req.file.filename : (imagePublicId || null);

        const product = await Product.create({
            name,
            description,
            brand,
            category,
            image: imageUrl,
            imagePublicId: publicId,
            price: parseFloat(price),
            stock: stock ? parseInt(stock) : 0,
            rating: rating ? parseFloat(rating) : 0,
            featured: featured === true || featured === "true"
        });

        res.status(201).json({ success: true, message: "Product created successfully", product });
    } catch (error) {
        next(error);
    }
};

// PUT /api/products/:id - Update product
exports.updateProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        const { name, description, brand, category, image, imagePublicId, price, stock, rating, featured } = req.body;

        const imageUrl = req.file ? req.file.path : (image || product.image);
        const publicId = req.file ? req.file.filename : (imagePublicId || product.imagePublicId);

        await product.update({
            name: name !== undefined ? name : product.name,
            description: description !== undefined ? description : product.description,
            brand: brand !== undefined ? brand : product.brand,
            category: category !== undefined ? category : product.category,
            image: imageUrl,
            imagePublicId: publicId,
            price: price !== undefined ? parseFloat(price) : product.price,
            stock: stock !== undefined ? parseInt(stock) : product.stock,
            rating: rating !== undefined ? parseFloat(rating) : product.rating,
            featured: featured !== undefined ? (featured === true || featured === "true") : product.featured
        });

        res.status(200).json({ success: true, message: "Product updated successfully", product });
    } catch (error) {
        next(error);
    }
};

// DELETE /api/products/:id - Delete product
exports.deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByPk(req.params.id);
        if (!product) {
            return res.status(404).json({ success: false, message: "Product not found." });
        }

        await product.destroy();

        res.status(200).json({ success: true, message: "Product deleted successfully." });
    } catch (error) {
        next(error);
    }
};
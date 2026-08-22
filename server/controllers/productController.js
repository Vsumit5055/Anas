const Product = require("../models/Product");

const { Op } = require('sequelize');
 // GET /api/products
// Supports:
// search
// category
// brand
// featured
// page
// limit
// sortBy
// order
const getProducts = async (req, res) => {
  try {
    const search =
      typeof req.query.search === "string"
        ? req.query.search.trim()
        : "";

    const category =
      typeof req.query.category === "string"
        ? req.query.category.trim()
        : "";

    const brand =
      typeof req.query.brand === "string"
        ? req.query.brand.trim()
        : "";

    const where = {};

    // ----------------------------------------------------------
    // CATEGORY FILTER
    // ----------------------------------------------------------
    if (category) {
      where.category = {
        [Op.iLike]: category
      };
    }

    // ----------------------------------------------------------
    // BRAND FILTER
    // ----------------------------------------------------------
    if (brand) {
      where.brand = {
        [Op.iLike]: brand
      };
    }

    // ----------------------------------------------------------
    // FEATURED FILTER
    // Only apply when explicitly supplied.
    // ----------------------------------------------------------
    if (
      typeof req.query.featured === "string" &&
      req.query.featured.trim() !== ""
    ) {
      const featuredValue = req.query.featured.trim().toLowerCase();

      if (featuredValue === "true") {
        where.featured = true;
      } else if (featuredValue === "false") {
        where.featured = false;
      }
    }

    // ----------------------------------------------------------
    // SEARCH FILTER
    // ----------------------------------------------------------
    if (search) {
      where[Op.or] = [
        {
          name: {
            [Op.iLike]: `%${search}%`
          }
        },
        {
          description: {
            [Op.iLike]: `%${search}%`
          }
        },
        {
          brand: {
            [Op.iLike]: `%${search}%`
          }
        },
        {
          category: {
            [Op.iLike]: `%${search}%`
          }
        }
      ];
    }

    // ----------------------------------------------------------
    // PAGINATION
    // ----------------------------------------------------------
    let page = Number.parseInt(req.query.page, 10);

    if (!Number.isInteger(page) || page < 1) {
      page = 1;
    }

    let limit = Number.parseInt(req.query.limit, 10);

    if (!Number.isInteger(limit) || limit < 1) {
      limit = 10;
    }

    // Prevent unnecessarily large queries.
    if (limit > 100) {
      limit = 100;
    }

    const offset = (page - 1) * limit;

    // ----------------------------------------------------------
    // SAFE SORTING
    // ----------------------------------------------------------
    const allowedSortFields = [
      "price",
      "rating",
      "createdAt",
      "name",
      "stock"
    ];

    const requestedSortBy =
      typeof req.query.sortBy === "string"
        ? req.query.sortBy.trim()
        : "";

    const requestedOrder =
      typeof req.query.order === "string"
        ? req.query.order.trim().toUpperCase()
        : "";

    const sortBy = allowedSortFields.includes(requestedSortBy)
      ? requestedSortBy
      : "createdAt";

    const order = requestedOrder === "ASC"
      ? "ASC"
      : "DESC";

    // ----------------------------------------------------------
    // PRODUCT QUERY
    // ----------------------------------------------------------
    const products = await Product.findAll({
      where,
      order: [[sortBy, order]],
      limit,
      offset
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {

    console.error("Failed to fetch products:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch products."
    });
  }
};
// GET /api/products/:id
const getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByPk(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found."
            });
        }

        return res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error("Get product by ID error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch product."
        });
    }
};

module.exports = {
    getProducts,
    getProductById
};




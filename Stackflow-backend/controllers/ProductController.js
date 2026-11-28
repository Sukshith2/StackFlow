const Product = require("../models/Product");

// Helper function to calculate stock status
const getStockStatus = (stock, minStock) => {
  if (stock === 0) return "Out of Stock";
  if (stock <= minStock) return "Low Stock";
  return "In Stock";
};

// GET - Fetch all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET - Fetch single product
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// POST - Create product
const createProduct = async (req, res) => {
  try {
    const { name, sku, category, price, stock, minStock } = req.body;

    const product = await Product.create({
      name,
      sku,
      category,
      price,
      stock,
      minStock,
      status: getStockStatus(Number(stock), Number(minStock)),
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "SKU already exists",
      });
    }

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// PUT - Update product
const updateProduct = async (req, res) => {
  try {
    const { name, sku, category, price, stock, minStock } = req.body;

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        sku,
        category,
        price,
        stock,
        minStock,
        status: getStockStatus(Number(stock), Number(minStock)),
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "SKU already exists",
      });
    }

    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE - Delete product
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
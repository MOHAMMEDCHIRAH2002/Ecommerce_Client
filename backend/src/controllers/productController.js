import Product from "../models/Product.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// @desc    Get all products (with filters & search)
// @route   GET /api/products
export const getProducts = async (req, res, next) => {
  try {
    const { q, category, minPrice, maxPrice, sort } = req.query;
    const query = {};

    if (q) query.title = { $regex: q, $options: "i" };
    if (category) query.category = category;
    if (minPrice || maxPrice)
      query.price = {
        ...(minPrice && { $gte: Number(minPrice) }),
        ...(maxPrice && { $lte: Number(maxPrice) }),
      };

    let dbQuery = Product.find(query);

    // Sorting
    if (sort === "priceAsc") dbQuery = dbQuery.sort({ price: 1 });
    else if (sort === "priceDesc") dbQuery = dbQuery.sort({ price: -1 });
    else if (sort === "newest") dbQuery = dbQuery.sort({ createdAt: -1 });
    else dbQuery = dbQuery.sort({ createdAt: -1 }); // Default sort

    const products = await dbQuery.exec();
    res.json(products);
  } catch (err) {
    next(err);
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
export const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Create new product (Admin only)
// @route   POST /api/products
export const createProduct = async (req, res, next) => {
  try {
    // Build product data
    const productData = { ...req.body };
    
    // Handle uploaded files
    if (req.files && req.files.length > 0) {
      productData.images = req.files.map(file => `/uploads/${file.filename}`);
    } else if (req.body.images) {
      // Handle images from text input (URLs or existing paths)
      productData.images = Array.isArray(req.body.images) 
        ? req.body.images 
        : req.body.images.split(',').map(s => s.trim()).filter(Boolean);
    }

    const product = new Product(productData);
    await product.save();
    res.status(201).json(product);
  } catch (err) {
    next(err);
  }
};

// @desc    Update product (Admin only)
// @route   PUT /api/products/:id
export const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Build update data
    const updateData = { ...req.body };
    
    // Handle uploaded files
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map(file => `/uploads/${file.filename}`);
      
      // If keeping existing images, merge them
      if (req.body.keepImages) {
        const keepImages = Array.isArray(req.body.keepImages) 
          ? req.body.keepImages 
          : req.body.keepImages.split(',').map(s => s.trim()).filter(Boolean);
        updateData.images = [...keepImages, ...newImages];
      } else {
        // Replace all images - delete old ones
        product.images.forEach(img => {
          if (img.startsWith('/uploads/')) {
            const filepath = path.join(__dirname, '../../', img);
            if (fs.existsSync(filepath)) {
              fs.unlinkSync(filepath);
            }
          }
        });
        updateData.images = newImages;
      }
    } else if (req.body.images) {
      // Handle images from text input
      updateData.images = Array.isArray(req.body.images) 
        ? req.body.images 
        : req.body.images.split(',').map(s => s.trim()).filter(Boolean);
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updateData, { 
      new: true,
      runValidators: true 
    });
    
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product (Admin only)
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    // Delete associated image files
    product.images.forEach(img => {
      if (img.startsWith('/uploads/')) {
        const filepath = path.join(__dirname, '../../', img);
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
      }
    });

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product removed" });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete specific product images (Admin only)
// @route   DELETE /api/products/:id/images
export const deleteProductImages = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const { images } = req.body; // Array of image paths to delete
    if (!images || !Array.isArray(images)) {
      return res.status(400).json({ message: "Please provide an array of image paths" });
    }

    // Delete files from filesystem
    images.forEach(img => {
      if (img.startsWith('/uploads/')) {
        const filepath = path.join(__dirname, '../../', img);
        if (fs.existsSync(filepath)) {
          fs.unlinkSync(filepath);
        }
      }
    });

    // Remove from product
    product.images = product.images.filter(img => !images.includes(img));
    await product.save();

    res.json(product);
  } catch (err) {
    next(err);
  }
};

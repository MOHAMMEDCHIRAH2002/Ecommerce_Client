import Product from "../models/Product.js";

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
    const product = new Product(req.body);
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
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, { 
      new: true,
      runValidators: true 
    });
    if (!updated) return res.status(404).json({ message: "Product not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// @desc    Delete product (Admin only)
// @route   DELETE /api/products/:id
export const deleteProduct = async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product removed" });
  } catch (err) {
    next(err);
  }
};

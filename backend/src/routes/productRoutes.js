import express from "express";
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  deleteProductImages,
} from "../controllers/productController.js";
import { protectAdmin } from "../middlewares/authMiddleware.js";
import { upload } from "../middlewares/upload.js";

const router = express.Router();

router.route("/")
  .get(getProducts)
  .post(protectAdmin, upload.array('images', 10), createProduct);

router.route("/:id")
  .get(getProductById)
  .put(protectAdmin, upload.array('images', 10), updateProduct)
  .delete(protectAdmin, deleteProduct);

router.route("/:id/images")
  .delete(protectAdmin, deleteProductImages);

export default router;

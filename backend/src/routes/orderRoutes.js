import express from "express";
import {
  createOrder,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
  trackOrder,
} from "../controllers/orderController.js";
import { protectAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/", createOrder);
router.get("/track/:id", trackOrder);

// Admin protected routes
router.get("/", protectAdmin, getAllOrders);
router.get("/:id", protectAdmin, getOrderById);
router.put("/:id/status", protectAdmin, updateOrderStatus);

export default router;

import express from "express";
import {
  getNotifications,
  markNotificationRead,
} from "../controllers/notificationController.js";
import { protectAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protectAdmin, getNotifications);
router.put("/:id/read", protectAdmin, markNotificationRead);

export default router;

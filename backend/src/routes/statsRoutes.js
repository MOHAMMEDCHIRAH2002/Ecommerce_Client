import express from "express";
import { getStats } from "../controllers/statsController.js";
import { protectAdmin } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", protectAdmin, getStats);

export default router;

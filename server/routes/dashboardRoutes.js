import { Router } from "express";
import { getStats, getRecentInquiries } from "../controllers/dashboardController.js";
import { adminOnly } from "../middleware/authMiddleware.js";

const router = Router();
router.use(adminOnly);
router.get("/stats", getStats);
router.get("/recent-inquiries", getRecentInquiries);
export default router;

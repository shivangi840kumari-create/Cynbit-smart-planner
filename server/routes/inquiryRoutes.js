import { Router } from "express";
import rateLimit from "express-rate-limit";
import * as c from "../controllers/inquiryController.js";
import { adminOnly } from "../middleware/authMiddleware.js";
import validate from "../middleware/validateMiddleware.js";
import * as s from "../validators/inquiryValidator.js";

const submitLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: Number(process.env.SUBMIT_RATE_LIMIT) || 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many submissions. Please try again later." },
});

const router = Router();
router.post("/smart-planner", submitLimiter, validate(s.createInquirySchema), c.createInquiry);

router.get("/", adminOnly, validate(s.listQuerySchema, "query"), c.getInquiries);
router.get("/:id", adminOnly, validate(s.idSchema, "params"), c.getInquiryById);
router.patch(
  "/:id/status",
  adminOnly,
  validate(s.idSchema, "params"),
  validate(s.statusSchema),
  c.updateInquiryStatus
);
router.delete("/:id", adminOnly, validate(s.idSchema, "params"), c.deleteInquiry);
export default router;

import { Router } from "express";
import rateLimit from "express-rate-limit";
import { login, getMe, logout } from "../controllers/authController.js";
import { adminOnly } from "../middleware/authMiddleware.js";
import validate from "../middleware/validateMiddleware.js";
import { loginSchema } from "../validators/authValidator.js";

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.LOGIN_RATE_LIMIT) || 10,
  skipSuccessfulRequests: true,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many login attempts. Try again in 15 minutes." },
});

const router = Router();
router.post("/login", loginLimiter, validate(loginSchema), login);
router.get("/me", adminOnly, getMe);
router.post("/logout", adminOnly, logout);
export default router;

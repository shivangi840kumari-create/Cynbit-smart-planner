import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";
import asyncHandler, { ApiError } from "../utils/asyncHandler.js";

export const COOKIE_NAME = "cynbit_token";

export const protect = asyncHandler(async (req, res, next) => {
  const token = req.cookies?.[COOKIE_NAME];
  if (!token) throw new ApiError(401, "Authentication required");

  let payload;
  try {
    payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ["HS256"] });
  } catch {
    throw new ApiError(401, "Session is invalid or has expired");
  }

  const admin = await Admin.findById(payload.sub).select("+tokenVersion");
  if (!admin || admin.tokenVersion !== payload.ver) {
    throw new ApiError(401, "Session is invalid or has expired");
  }
  req.admin = admin;
  next();
});

export const authorize = (...roles) => (req, res, next) =>
  roles.includes(req.admin?.role) ? next() : next(new ApiError(403, "Access denied"));

export const adminOnly = [protect, authorize("admin")];

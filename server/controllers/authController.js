import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import asyncHandler, { ApiError } from "../utils/asyncHandler.js";
import { COOKIE_NAME } from "../middleware/authMiddleware.js";

// Compared against when the email is unknown, so response timing does not reveal accounts
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 12);

function cookieOptions() {
  const sameSite = process.env.COOKIE_SAMESITE === "none" ? "none" : "lax";
  return {
    httpOnly: true,
    sameSite,
    secure: sameSite === "none" || process.env.NODE_ENV === "production",
    path: "/",
  };
}

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.valid.body;
  const admin = await Admin.findOne({ email }).select("+password +tokenVersion");
  const ok = admin ? await admin.matchPassword(password) : await bcrypt.compare(password, DUMMY_HASH);
  if (!admin || !ok) throw new ApiError(401, "Invalid email or password");

  const token = jwt.sign({ sub: admin.id, ver: admin.tokenVersion }, process.env.JWT_SECRET, {
    algorithm: "HS256",
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  });
  const expires = new Date(jwt.decode(token).exp * 1000);
  res.cookie(COOKIE_NAME, token, { ...cookieOptions(), expires });
  res.json({ success: true, message: "Logged in", data: admin.toPublic() });
});

export const getMe = (req, res) => res.json({ success: true, data: req.admin.toPublic() });

export const logout = asyncHandler(async (req, res) => {
  await Admin.updateOne({ _id: req.admin._id }, { $inc: { tokenVersion: 1 } });
  res.clearCookie(COOKIE_NAME, cookieOptions());
  res.json({ success: true, message: "Logged out" });
});

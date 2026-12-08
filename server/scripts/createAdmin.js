import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import Admin from "../models/Admin.js";

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
const reset = process.argv.includes("--reset");

try {
  if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Set ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD");
  }
  if (ADMIN_PASSWORD.length < 10 || ADMIN_PASSWORD === "change_this_password") {
    throw new Error("ADMIN_PASSWORD must be at least 10 characters and not the example value");
  }
  await connectDB();
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existing = await Admin.findOne({ email }).select("+tokenVersion");

  if (existing && !reset) {
    console.log("Admin already exists. Use: npm run seed:admin -- --reset");
  } else if (existing) {
    existing.set({ name: ADMIN_NAME, password: ADMIN_PASSWORD });
    existing.tokenVersion += 1;
    await existing.save();
    console.log("Admin password reset:", email);
  } else {
    await Admin.create({ name: ADMIN_NAME, email, password: ADMIN_PASSWORD });
    console.log("Admin created:", email);
  }
} catch (err) {
  console.error("Seeding failed:", err.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}

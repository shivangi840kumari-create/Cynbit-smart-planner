import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const adminSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, enum: ["admin"], default: "admin" },
    // Incremented on logout so previously issued tokens stop working
    tokenVersion: { type: Number, default: 0, select: false },
  },
  { timestamps: { createdAt: true, updatedAt: false }, versionKey: false }
);

adminSchema.pre("save", async function () {
  if (this.isModified("password")) this.password = await bcrypt.hash(this.password, 12);
});

adminSchema.methods.matchPassword = function (plain) {
  return bcrypt.compare(plain, this.password);
};

adminSchema.methods.toPublic = function () {
  const { _id: id, name, email, role, createdAt } = this;
  return { id, name, email, role, createdAt };
};

export default mongoose.model("Admin", adminSchema);

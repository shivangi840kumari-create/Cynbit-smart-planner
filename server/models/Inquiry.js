import mongoose from "mongoose";

export const STATUSES = ["New", "Reviewed", "In Progress", "Completed", "Rejected"];
// Must match SERVICE_OPTIONS ids in src/pages/ProjectPlanner.jsx
export const SERVICE_TYPES = [
  "Web Development",
  "AI & Automation",
  "Mobile Application Development",
  "SaaS Development",
  "Cloud Solutions",
];

const text = (maxlength, required = false) => ({
  type: String,
  trim: true,
  maxlength,
  ...(required ? { required: true } : { default: "" }),
});

const inquirySchema = new mongoose.Schema(
  {
    fullName: text(100, true),
    email: { ...text(254, true), lowercase: true },
    companyName: text(150, true),
    industry: text(100, true),
    projectName: text(150, true),
    serviceType: { type: String, required: true, enum: SERVICE_TYPES },
    projectSummary: { ...text(5000, true), minlength: 20 },
    targetAudience: text(300),
    selectedFeatures: {
      type: [{ type: String, trim: true, maxlength: 100 }],
      validate: [(v) => v.length > 0, "Select at least one feature"],
    },
    timeline: text(100, true),
    budget: text(100, true),
    additionalNotes: text(2000),
    generatedBrief: text(20000),
    referenceId: { type: String, required: true, unique: true },
    status: { type: String, enum: STATUSES, default: "New" },
  },
  { timestamps: true, versionKey: false }
);

inquirySchema.index({ email: 1 });
inquirySchema.index({ createdAt: -1 });
inquirySchema.index({ status: 1, createdAt: -1 });

export default mongoose.model("Inquiry", inquirySchema);

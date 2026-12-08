import Inquiry from "../models/Inquiry.js";
import asyncHandler from "../utils/asyncHandler.js";
import { LIST_FIELDS } from "./inquiryController.js";

export const getStats = asyncHandler(async (req, res) => {
  const groups = await Inquiry.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
  const count = Object.fromEntries(groups.map((g) => [g._id, g.count]));
  res.json({
    success: true,
    data: {
      totalInquiries: groups.reduce((sum, g) => sum + g.count, 0),
      newInquiries: count["New"] || 0,
      reviewedInquiries: count["Reviewed"] || 0,
      inProgressInquiries: count["In Progress"] || 0,
      completedInquiries: count["Completed"] || 0,
      rejectedInquiries: count["Rejected"] || 0,
    },
  });
});

export const getRecentInquiries = asyncHandler(async (req, res) => {
  const data = await Inquiry.find()
    .select(LIST_FIELDS)
    .sort({ createdAt: -1, _id: -1 })
    .limit(10)
    .lean();
  res.json({ success: true, data });
});

import Inquiry from "../models/Inquiry.js";
import asyncHandler, { ApiError } from "../utils/asyncHandler.js";
import generateReferenceId from "../utils/generateReferenceId.js";

export const LIST_FIELDS =
  "referenceId fullName email companyName projectName serviceType status createdAt";

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

async function saveWithUniqueReference(data, attempts = 5) {
  for (let i = 0; i < attempts; i++) {
    try {
      return await Inquiry.create({ ...data, referenceId: generateReferenceId(), status: "New" });
    } catch (err) {
      if (!(err.code === 11000 && err.keyPattern?.referenceId)) throw err;
    }
  }
  throw new Error("Could not generate a unique reference ID");
}

export const createInquiry = asyncHandler(async (req, res) => {
  const inquiry = await saveWithUniqueReference(req.valid.body);
  res.status(201).json({
    success: true,
    message: "Project inquiry submitted successfully",
    data: {
      referenceId: inquiry.referenceId,
      status: inquiry.status,
      submittedAt: inquiry.createdAt.toISOString(),
    },
  });
});

export const getInquiries = asyncHandler(async (req, res) => {
  const { page, limit, search, status } = req.valid.query;
  const filter = {};
  if (status) filter.status = status;
  if (search) {
    const rx = new RegExp(escapeRegex(search), "i");
    filter.$or = [{ fullName: rx }, { email: rx }, { companyName: rx }, { referenceId: rx }];
  }

  const [data, total] = await Promise.all([
    Inquiry.find(filter)
      .select(LIST_FIELDS)
      .sort({ createdAt: -1, _id: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Inquiry.countDocuments(filter),
  ]);

  res.json({
    success: true,
    data,
    pagination: { page, limit, total, pages: Math.max(1, Math.ceil(total / limit)) },
  });
});

const found = (doc) => {
  if (!doc) throw new ApiError(404, "Inquiry not found");
  return doc;
};

export const getInquiryById = asyncHandler(async (req, res) => {
  const inquiry = found(await Inquiry.findById(req.valid.params.id).lean());
  res.json({ success: true, data: inquiry });
});

export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const inquiry = found(
    await Inquiry.findByIdAndUpdate(
      req.valid.params.id,
      { status: req.valid.body.status },
      { new: true, runValidators: true }
    ).lean()
  );
  res.json({ success: true, message: "Status updated", data: inquiry });
});

export const deleteInquiry = asyncHandler(async (req, res) => {
  found(await Inquiry.findByIdAndDelete(req.valid.params.id));
  res.json({ success: true, message: "Inquiry deleted" });
});

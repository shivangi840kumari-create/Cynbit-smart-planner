import Joi from "joi";
import { SERVICE_TYPES, STATUSES } from "../models/Inquiry.js";

// Strip control characters (keeps tab and newlines)
const clean = (value) => value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();
const str = (max) => Joi.string().trim().max(max).custom(clean);
const required = (max) => str(max).required();
const optional = (max) => str(max).allow("").default("");

export const createInquirySchema = Joi.object({
  fullName: required(100),
  email: Joi.string().trim().lowercase().max(254).email({ tlds: false }).required(),
  companyName: required(150),
  industry: required(100),
  projectName: required(150),
  serviceType: Joi.string().valid(...SERVICE_TYPES).required(),
  projectSummary: required(5000).min(20),
  targetAudience: optional(300),
  selectedFeatures: Joi.array().items(str(100)).min(1).max(30).unique().required(),
  timeline: required(100),
  budget: required(100),
  additionalNotes: optional(2000),
  generatedBrief: optional(20000),
});

export const listQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).max(100000).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  search: Joi.string().trim().max(100).allow("").default(""),
  status: Joi.string().valid(...STATUSES).allow("").default(""),
});

export const statusSchema = Joi.object({
  status: Joi.string().valid(...STATUSES).required(),
});

export const idSchema = Joi.object({
  id: Joi.string().hex().length(24).required().messages({ "*": "Invalid inquiry ID" }),
});

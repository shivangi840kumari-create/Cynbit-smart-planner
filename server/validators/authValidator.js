import Joi from "joi";

export const loginSchema = Joi.object({
  email: Joi.string().trim().lowercase().max(254).email({ tlds: false }).required(),
  password: Joi.string().max(128).required(),
});

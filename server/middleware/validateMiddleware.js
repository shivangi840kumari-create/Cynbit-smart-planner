// Validated, sanitized values are exposed on req.valid[source]. Unknown keys are dropped,
// and non-string values (e.g. { "$ne": null }) fail type checks.
const validate = (schema, source = "body") => (req, res, next) => {
  const { value, error } = schema.validate(req[source] ?? {}, {
    abortEarly: false,
    stripUnknown: true,
  });
  if (error) {
    const errors = error.details.map((d) => ({
      field: d.path.join("."),
      message: d.message.replace(/"/g, ""),
    }));
    return res.status(400).json({
      success: false,
      message: source === "params" ? errors[0].message : "Validation failed",
      errors,
    });
  }
  req.valid = { ...req.valid, [source]: value };
  next();
};

export default validate;

export function notFound(req, res) {
  res.status(404).json({ success: false, message: "Route not found" });
}

export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  let status = err.status || 500;
  let message = err.message;

  if (err.type === "entity.parse.failed") message = "Malformed JSON body";
  else if (err.type === "entity.too.large") message = "Request body is too large";
  else if (err.name === "ValidationError" || err.name === "CastError") {
    status = 400;
    message = "Invalid data";
  }

  if (status >= 500) {
    console.error(err);
    message = "Something went wrong. Please try again.";
  }
  res.status(status).json({ success: false, message });
}

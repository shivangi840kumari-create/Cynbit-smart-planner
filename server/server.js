import "dotenv/config";
import { connectDB } from "./config/db.js";

const secret = process.env.JWT_SECRET;
if (!secret || secret.length < 32 || secret.startsWith("replace_")) {
  console.error("JWT_SECRET must be a random string of at least 32 characters.");
  process.exit(1);
}

try {
  await connectDB();
  // Imported after dotenv so CORS and rate limits see the environment
  const { default: app } = await import("./app.js");
  const port = process.env.PORT || 5000;
  app.listen(port, (err) => {
    if (err) throw err;
    console.log(`API listening on port ${port}`);
  });
} catch (err) {
  console.error("Startup failed:", err.message);
  process.exit(1);
}

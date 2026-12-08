import { randomInt } from "node:crypto";

// Uniqueness is guaranteed by the unique index; the controller retries on collision.
export default function generateReferenceId() {
  return `CYN-${randomInt(100000, 1000000)}`;
}

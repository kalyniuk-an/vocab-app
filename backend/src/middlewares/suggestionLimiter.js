import { rateLimit } from "express-rate-limit";

export const suggestionLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 година
  limit: 5,
  message: { message: "Too many suggestions, try again later" },
});

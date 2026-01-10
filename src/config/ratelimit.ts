import { rateLimiter } from "hono-rate-limiter";
import type { Bindings } from "./variables.js";

export const getRateLimiter = (env?: Bindings) => {
  return rateLimiter({
    windowMs: Number(env?.ANIWATCH_API_WINDOW_MS || process.env?.ANIWATCH_API_WINDOW_MS) || 30 * 60 * 1000,
    limit: Number(env?.ANIWATCH_API_MAX_REQS || process.env?.ANIWATCH_API_MAX_REQS) || 70,
    standardHeaders: "draft-7",
    keyGenerator(c) {
      return (
        c.req.header("cf-connecting-ip") ||
        c.req.header("x-forwarded-for") ||
        "anonymous"
      );
    },
    handler: (c) =>
      c.json({ status: 429, message: "Too Many Requests 😵" }, { status: 429 }),
  });
};

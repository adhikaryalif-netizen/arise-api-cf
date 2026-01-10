import { cors } from "hono/cors";
import type { MiddlewareHandler } from "hono";

const corsConfig: MiddlewareHandler = async (c, next) => {
  const allowedOrigins = (c.env as any)?.ANIWATCH_API_CORS_ALLOWED_ORIGINS || process.env.ANIWATCH_API_CORS_ALLOWED_ORIGINS
    ? ((c.env as any)?.ANIWATCH_API_CORS_ALLOWED_ORIGINS || process.env.ANIWATCH_API_CORS_ALLOWED_ORIGINS).split(",")
    : ["http://localhost:4000", "*"];

  return cors({
    allowMethods: ["GET"],
    maxAge: 600,
    credentials: true,
    origin: allowedOrigins,
  })(c, next);
};

export default corsConfig;

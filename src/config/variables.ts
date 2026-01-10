import type { AniwatchAPICache } from "./cache.js";

type CacheVariables = {
  CACHE_CONFIG: {
    key: string;
    duration: number;
  };
  cache: AniwatchAPICache;
};

export type AniwatchAPIVariables = {} & CacheVariables;

export type Bindings = {
  ANIWATCH_API_HOSTNAME?: string;
  UPSTASH_REDIS_REST_URL?: string;
  UPSTASH_REDIS_REST_TOKEN?: string;
  ANIWATCH_API_REDIS_CONN_URL?: string;
  ANIWATCH_API_WINDOW_MS?: string;
  ANIWATCH_API_MAX_REQS?: string;
  ANIWATCH_API_S_MAXAGE?: string;
  ANIWATCH_API_STALE_WHILE_REVALIDATE?: string;
  ANIWATCH_API_DEPLOYMENT_ENV?: string;
};

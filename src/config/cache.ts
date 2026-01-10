import { Redis as UpstashRedis } from "@upstash/redis";
import { Redis as IORedis } from "ioredis";
import type { Bindings } from "./variables.js";

export class AniwatchAPICache {
  private _upstashClient: UpstashRedis | null = null;
  private _ioRedisClient: IORedis | null = null;
  private _env: Bindings | undefined;
  public isOptional: boolean = true;

  static CACHE_EXPIRY_HEADER_NAME = "X-ANIWATCH-CACHE-EXPIRY" as const;
  static DEFAULT_CACHE_EXPIRY_SECONDS = 60;

  constructor(env?: Bindings) {
    this._env = env;
    const upstashUrl = env?.UPSTASH_REDIS_REST_URL || process.env?.UPSTASH_REDIS_REST_URL;
    const upstashToken = env?.UPSTASH_REDIS_REST_TOKEN || process.env?.UPSTASH_REDIS_REST_TOKEN;
    const redisUrl = env?.ANIWATCH_API_REDIS_CONN_URL || process.env?.ANIWATCH_API_REDIS_CONN_URL;

    if (upstashUrl && upstashToken) {
      this._upstashClient = new UpstashRedis({
        url: upstashUrl,
        token: upstashToken,
      });
      this.isOptional = false;
    } else if (redisUrl) {
      this._ioRedisClient = new IORedis(redisUrl);
      this.isOptional = false;
    }
  }

  get defaultExpiry(): number {
    return Number(this._env?.ANIWATCH_API_S_MAXAGE || process.env.ANIWATCH_API_S_MAXAGE || "60");
  }

  async set(key: string, value: any, expirySeconds: number = this.defaultExpiry) {
    if (this.isOptional) return;
    const data = typeof value === "string" ? value : JSON.stringify(value);
    
    if (this._upstashClient) {
      return this._upstashClient.set(key, data, { ex: expirySeconds });
    } else if (this._ioRedisClient) {
      return this._ioRedisClient.set(key, data, "EX", expirySeconds);
    }
  }

  async get(key: string) {
    if (this.isOptional) return;
    
    let data: any;
    if (this._upstashClient) {
      data = await this._upstashClient.get(key);
    } else if (this._ioRedisClient) {
      data = await this._ioRedisClient.get(key);
    }

    if (!data) return null;
    try {
      return typeof data === "string" ? JSON.parse(data) : data;
    } catch {
      return data;
    }
  }

  async getOrSet<T>(
    setCB: () => Promise<T>,
    key: string,
    expirySeconds: number = this.defaultExpiry
  ) {
    if (this.isOptional) {
      return await setCB();
    }

    const cachedData = await this.get(key);
    if (cachedData) {
      return cachedData as T;
    }

    const data = await setCB();
    await this.set(key, data, expirySeconds);
    return data;
  }
}

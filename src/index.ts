import corsConfig from "./config/cors.js";
import { getRateLimiter } from "./config/ratelimit.js";

import {
  cacheConfigSetter,
  cacheControlMiddleware,
} from "./middleware/cache.js";
import { hianimeRouter } from "./routes/hianime.js";

import { Hono } from "hono";
import { logger } from "hono/logger";

import pkgJson from "../package.json" assert { type: "json" };
import { errorHandler, notFoundHandler } from "./config/errorHandler.js";
import type { AniwatchAPIVariables, Bindings } from "./config/variables.js";
import { AniwatchAPICache } from "./config/cache.js";

const BASE_PATH = "/api/v2" as const;

const app = new Hono<{ Bindings: Bindings; Variables: AniwatchAPIVariables }>();

app.use(logger());
app.use(corsConfig);
app.use(cacheControlMiddleware);

// Middleware to inject config/env specific logic
app.use("*", async (c, next) => {
  const ANIWATCH_API_HOSTNAME = c.env?.ANIWATCH_API_HOSTNAME || process.env?.ANIWATCH_API_HOSTNAME;
  
  // Inject cache instance
  c.set("cache", new AniwatchAPICache(c.env));

    // Apply ratelimit if it's not a personal deployment
    if (ANIWATCH_API_HOSTNAME) {
      const ratelimit = getRateLimiter(c.env);
      return ratelimit(c as any, next);
    }
  
  await next();
});

app.get("/", (c) => {
  return c.html(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Aniwatch API | Cyberpunk Edge</title>
        <style>
            :root {
                --neon-pink: #ff2d95;
                --neon-blue: #00d2ff;
                --neon-purple: #9d4edd;
                --dark-bg: #0a0a0c;
            }
            body, html {
                margin: 0;
                padding: 0;
                width: 100%;
                height: 100%;
                background: var(--dark-bg);
                color: #fff;
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                overflow: hidden;
            }
            .container {
                position: relative;
                width: 100%;
                height: 100%;
                display: flex;
                flex-direction: column;
                justify-content: center;
                align-items: center;
                z-index: 2;
            }
            .background {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(45deg, #0a0a0c 0%, #1a1a2e 100%);
                z-index: 1;
            }
            .particles {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
            }
            .particle {
                position: absolute;
                background: rgba(255, 45, 149, 0.5);
                border-radius: 50%;
                animation: float linear infinite;
            }
            @keyframes float {
                0% { transform: translateY(100vh) translateX(0); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: translateY(-10vh) translateX(50px); opacity: 0; }
            }
            h1 {
                font-size: 4rem;
                text-transform: uppercase;
                letter-spacing: 5px;
                margin: 0;
                background: linear-gradient(to right, var(--neon-pink), var(--neon-blue));
                -webkit-background-clip: text;
                -webkit-text-fill-color: transparent;
                text-shadow: 0 0 20px rgba(255, 45, 149, 0.5);
                animation: glow 2s ease-in-out infinite alternate;
            }
            @keyframes glow {
                from { filter: drop-shadow(0 0 5px var(--neon-pink)); }
                to { filter: drop-shadow(0 0 20px var(--neon-blue)); }
            }
            p {
                font-size: 1.2rem;
                color: #888;
                margin-top: 10px;
                letter-spacing: 2px;
            }
            .links {
                margin-top: 30px;
                display: flex;
                gap: 20px;
            }
            .link-btn {
                padding: 12px 30px;
                border: 2px solid var(--neon-blue);
                color: var(--neon-blue);
                text-decoration: none;
                border-radius: 5px;
                font-weight: bold;
                transition: all 0.3s ease;
                text-transform: uppercase;
                position: relative;
                overflow: hidden;
            }
            .link-btn:hover {
                background: var(--neon-blue);
                color: #000;
                box-shadow: 0 0 30px var(--neon-blue);
            }
            .version {
                position: absolute;
                bottom: 20px;
                right: 20px;
                color: #444;
                font-size: 0.8rem;
            }
            .scanlines {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
                background-size: 100% 2px, 3px 100%;
                pointer-events: none;
                z-index: 3;
            }
        </style>
    </head>
    <body>
        <div class="background"></div>
        <div class="scanlines"></div>
        <div class="particles" id="particles"></div>
        <div class="container">
            <h1>Aniwatch API</h1>
            <p>High-Performance Anime Scraper on the Edge</p>
            <div class="links">
                <a href="/api/v2/hianime" class="link-btn">Documentation</a>
                <a href="https://github.com/ghoshRitesh12/aniwatch-api" class="link-btn">GitHub</a>
                <a href="/health" class="link-btn">Health Check</a>
            </div>
        </div>
        <div class="version">v${"version" in pkgJson && pkgJson?.version ? pkgJson.version : "2.11.1"}</div>
        <script>
            const particlesContainer = document.getElementById('particles');
            for (let i = 0; i < 50; i++) {
                const p = document.createElement('div');
                p.className = 'particle';
                const size = Math.random() * 5 + 2;
                p.style.width = size + 'px';
                p.style.height = size + 'px';
                p.style.left = Math.random() * 100 + 'vw';
                p.style.animationDuration = (Math.random() * 10 + 5) + 's';
                p.style.animationDelay = (Math.random() * 5) + 's';
                p.style.background = Math.random() > 0.5 ? '#ff2d95' : '#00d2ff';
                particlesContainer.appendChild(p);
            }
        </script>
    </body>
    </html>
  `);
});

app.get("/health", (c) => c.text("daijoubu", { status: 200 }));
app.get("/v", async (c) =>
  c.text(
    `v${"version" in pkgJson && pkgJson?.version ? pkgJson.version : "-1"}`
  )
);

app.use(cacheConfigSetter(BASE_PATH.length));

app.basePath(BASE_PATH).route("/hianime", hianimeRouter);
app
  .basePath(BASE_PATH)
  .get("/anicrush", (c) => c.text("Anicrush could be implemented in future."));

app.notFound(notFoundHandler);
app.onError(errorHandler);

export default app;

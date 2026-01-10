<p align="center">
  <a href="https://github.com/ghoshRitesh12/aniwatch-api">
    <img 
      src="https://raw.githubusercontent.com/ghoshRitesh12/aniwatch-api/refs/heads/main/public/img/hianime_v2.png" 
      alt="aniwatch_logo" 
      width="175" 
      height="175"
      decoding="async"
      fetchpriority="high"
    />
  </a>
</p>

# <p align="center">Aniwatch API - Cloudflare Workers Edition</p>

<div align="center">
  A high-performance, edge-computing API serving anime information from <a href="https://hianime.to" target="_blank">hianime.to</a>, optimized for Cloudflare Workers.

  <br/>

  <div>
    <a 
      href="https://github.com/ghoshRitesh12/aniwatch-api/issues/new?assignees=ghoshRitesh12&labels=bug&template=bug-report.yml"
    > 
      Bug report
    </a>
    ·
    <a 
      href="https://github.com/ghoshRitesh12/aniwatch-api/issues/new?assignees=ghoshRitesh12&labels=enhancement&template=feature-request.md"
    >
      Feature request
    </a>
  </div>
</div>

<br/>

## 🚀 Cloudflare Workers Deployment

This project is now compatible with Cloudflare Workers. Follow these steps to deploy:

### 1. Prerequisites
- [Cloudflare Account](https://dash.cloudflare.com/sign-up)
- [Upstash Redis Account](https://upstash.com/) (for caching)

### 2. Setup
Clone the repository and install dependencies:
```bash
git clone https://github.com/ghoshRitesh12/aniwatch-api.git
cd aniwatch-api
npm install
```

### 3. Configuration
Copy `.dev.vars.example` to `.dev.vars` and add your Upstash Redis credentials:
```bash
UPSTASH_REDIS_REST_URL="your-upstash-url"
UPSTASH_REDIS_REST_TOKEN="your-upstash-token"
```

### 4. Local Development
```bash
npm run dev
```

### 5. Deployment
Deploy to Cloudflare Workers:
```bash
npm run deploy
```

## ⚙️ Configuration

### Environment Variables
Configure these in your Cloudflare Workers Dashboard or via `wrangler.toml`:

- `UPSTASH_REDIS_REST_URL`: Upstash Redis REST URL.
- `UPSTASH_REDIS_REST_TOKEN`: Upstash Redis REST Token.
- `ANIWATCH_API_HOSTNAME`: Set to your worker's hostname to enable rate limiting.
- `ANIWATCH_API_MAX_REQS`: Max requests per window (default: 6).
- `ANIWATCH_API_WINDOW_MS`: Rate limit window in ms (default: 30 mins).

## 📚 Documentation
The API endpoints remain the same as the original Aniwatch API. 

- `GET /api/v2/hianime/home`: Get home page data.
- `GET /api/v2/hianime/search?q={query}`: Search anime.
- `GET /api/v2/hianime/anime/{id}`: Get anime details.
- `GET /api/v2/hianime/episode/sources?animeEpisodeId={id}`: Get streaming links.

Visit the landing page at your deployed URL for a visual overview.

## 📜 License
This project is licensed under the MIT License.

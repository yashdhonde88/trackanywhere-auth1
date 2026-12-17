# TrackAnywhere — Node.js, Express & React

Full-stack **Node.js + Express + React** project structured for both local execution and Vercel full-stack deployment.

## Project Layout
- `api/index.js` — Vercel Serverless Function entrypoint forwarding requests cleanly to `server/app.js`.
- `server/` — Express API (`/api/health`, `/api/auth`, `/api/vehicles`, `/api/demos`, `/api/catalog`), SEO SSR renderer (`server/seo/renderSeoHtml.js`), and local JSON storage (`server/data/store.json`; uses `/tmp` automatically on Vercel).
- `client/` — React + Webpack frontend building static assets and bundles into `client/dist/`.
- `scripts/prepare-vercel.mjs` — Post-build script saving `server/templates/index.html` and pre-injecting `/` SEO metadata into `client/dist/index.html`.
- `vercel.json` — Vercel build, output directory (`client/dist`), function bundle includes (`server/templates/**`), and `/api/*` + SSR/SPA rewrites.

## Run Locally
1. Install all dependencies:
   ```bash
   npm run install:all
   ```
2. Development mode (Express on `:5000`, React on `:5173`):
   ```bash
   npm run dev
   ```
3. Production build & run (Express serves `client/dist` on `:5000`):
   ```bash
   npm run build
   npm start
   ```

## Deploy to Vercel
1. Connect this repository in Vercel (keep the **Root Directory** as `.`).
2. Add environment variable `JWT_SECRET` (and optionally `CLIENT_URL` for any extra custom domain) in Vercel Project Settings -> Environment Variables.
3. Vercel reads `vercel.json` automatically:
   - Installs dependencies (`root`, `client/`, `server/`)
   - Builds the Webpack bundle and SEO artifacts into `client/dist`
   - Deploys static assets & `/` to Vercel CDN and mounts Express routes under `/api/index.js`

> Note: Demo/auth persistence in `server/storage/store.js` uses `server/data/store.json` locally and falls back to ephemeral `/tmp` storage in Vercel Serverless Functions. Connect a persistent database (e.g. Postgres / MongoDB) for permanent serverless user accounts.

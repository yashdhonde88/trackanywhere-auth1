# TrackAnywhere — Node.js, Express & React

Full-stack **Node.js + Express + React** project preserving the TrackAnywhere webpage identically.

## Structure
- `server/` — Node.js + Express API (`/api/health`, `/api/auth`, `/api/vehicles`, `/api/demos`, `/api/catalog`) with local JSON file persistence (`server/data/store.json`).
- `client/` — React + Webpack frontend rendering the exact TrackAnywhere webpage.

## Run Locally
1. Install dependencies:
   ```bash
   npm install
   npm --prefix server install
   npm --prefix client install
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

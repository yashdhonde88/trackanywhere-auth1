import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import vehicleRoutes from "./routes/vehicleRoutes.js";
import demoRoutes from "./routes/demoRoutes.js";
import catalogRoutes from "./routes/catalogRoutes.js";
import { buildSitemapXml, injectSeoIntoHtml } from "./seo/renderSeoHtml.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const serverEnvPath = path.resolve(__dirname, ".env");
if (fs.existsSync(serverEnvPath)) {
  dotenv.config({ path: serverEnvPath });
} else {
  dotenv.config();
}

const configuredOrigins = String(process.env.CLIENT_URL || "")
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean);

const vercelOrigins = [
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL
]
  .filter(Boolean)
  .map((host) => `https://${host}`);

const allowedOrigins = new Set([
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://trackanywhere.signimus.com",
  ...configuredOrigins,
  ...vercelOrigins
]);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;
  if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) return true;
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(origin)) return true;
  return false;
}

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      if (isAllowedOrigin(origin)) {
        return callback(null, true);
      }
      return callback(new Error("CORS origin not allowed"));
    },
    credentials: true
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "trackanywhere-api",
    runtime: "node-express",
    environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "local"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);
app.use("/api/demos", demoRoutes);
app.use("/api/catalog", catalogRoutes);

app.use("/api", (_req, res) => {
  return res.status(404).json({ error: "API route not found." });
});

app.get("/robots.txt", (_req, res) => {
  res.type("text/plain");
  return res.send(
    [
      "User-agent: *",
      "Allow: /",
      "Disallow: /api/",
      "",
      "User-agent: Googlebot",
      "Allow: /",
      "",
      "User-agent: GPTBot",
      "Allow: /",
      "",
      "User-agent: OAI-SearchBot",
      "Allow: /",
      "",
      "User-agent: PerplexityBot",
      "Allow: /",
      "",
      "User-agent: ClaudeBot",
      "Allow: /",
      "",
      "Sitemap: https://trackanywhere.signimus.com/sitemap.xml"
    ].join("\n")
  );
});

app.get("/sitemap.xml", (_req, res) => {
  res.type("application/xml");
  return res.send(buildSitemapXml());
});

const serverTemplatePath = path.resolve(__dirname, "templates", "index.html");
const serverDist = path.resolve(__dirname, "dist");
const clientDist = path.resolve(__dirname, "..", "client", "dist");
const staticDir = fs.existsSync(clientDist) ? clientDist : serverDist;
const clientIndexPath = path.join(staticDir, "index.html");

if (fs.existsSync(staticDir)) {
  app.use(express.static(staticDir, { index: false }));
}

function loadBaseHtml() {
  if (fs.existsSync(serverTemplatePath)) {
    return fs.readFileSync(serverTemplatePath, "utf8");
  }
  if (fs.existsSync(clientIndexPath)) {
    return fs.readFileSync(clientIndexPath, "utf8");
  }
  return null;
}

app.get("*", (req, res) => {
  const baseHtml = loadBaseHtml();
  if (!baseHtml) {
    return res
      .status(503)
      .type("text/plain")
      .send("Frontend build output not found. Run `npm run build` first.");
  }
  return res.type("text/html").send(injectSeoIntoHtml(baseHtml, req.path));
});

export default app;

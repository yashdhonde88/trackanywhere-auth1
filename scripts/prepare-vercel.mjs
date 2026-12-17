import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml, injectSeoIntoHtml } from "../server/seo/renderSeoHtml.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const clientDistDir = path.join(rootDir, "client", "dist");
const serverDistDir = path.join(rootDir, "server", "dist");
const distIndexPath = path.join(clientDistDir, "index.html");
const distSitemapPath = path.join(clientDistDir, "sitemap.xml");
const templateDir = path.join(rootDir, "server", "templates");
const templateIndexPath = path.join(templateDir, "index.html");

if (!fs.existsSync(distIndexPath)) {
  throw new Error(`Expected webpack build output at ${distIndexPath}`);
}

const cleanBaseHtml = fs.readFileSync(distIndexPath, "utf8");

// Save untouched webpack HTML template for dynamic server-side SEO injection on subpages
fs.mkdirSync(templateDir, { recursive: true });
fs.writeFileSync(templateIndexPath, cleanBaseHtml, "utf8");

// Pre-inject homepage SEO metadata into dist/index.html for static "/" delivery on Vercel CDN
const homeSeoHtml = injectSeoIntoHtml(cleanBaseHtml, "/");
fs.writeFileSync(distIndexPath, homeSeoHtml, "utf8");

// Keep dist/sitemap.xml synchronized with seoCatalog.js
fs.writeFileSync(distSitemapPath, buildSitemapXml(), "utf8");

// When deployed with Vercel Root Directory set to `server`, mirror built frontend into `server/dist`
const shouldSyncServerDist =
  process.argv.includes("--sync-server-dist") || path.resolve(process.cwd()) === path.resolve(rootDir, "server");

if (shouldSyncServerDist) {
  fs.rmSync(serverDistDir, { recursive: true, force: true });
  fs.cpSync(clientDistDir, serverDistDir, { recursive: true, force: true });
}

console.log(
  shouldSyncServerDist
    ? "Prepared Vercel templates, homepage SEO HTML & server/dist output."
    : "Prepared Vercel templates & homepage SEO HTML."
);

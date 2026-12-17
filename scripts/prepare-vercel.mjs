import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { buildSitemapXml, injectSeoIntoHtml } from "../server/seo/renderSeoHtml.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");

const distIndexPath = path.join(rootDir, "client", "dist", "index.html");
const distSitemapPath = path.join(rootDir, "client", "dist", "sitemap.xml");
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

console.log("Prepared Vercel templates & homepage SEO HTML.");

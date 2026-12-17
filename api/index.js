import app from "../server/app.js";

export default function handler(req, res) {
  try {
    const parsed = new URL(req.url || "/", "http://localhost");
    const rewrittenPath = parsed.searchParams.get("__vercel_path");
    if (rewrittenPath !== null) {
      parsed.searchParams.delete("__vercel_path");
      const normalizedPath = rewrittenPath.startsWith("/") ? rewrittenPath : `/${rewrittenPath}`;
      const query = parsed.searchParams.toString();
      req.url = normalizedPath + (query ? `?${query}` : "");
    } else if (req.headers["x-vercel-original-url"]) {
      req.url = String(req.headers["x-vercel-original-url"]);
    }
  } catch {
    // Preserve incoming req.url if parsing fails
  }

  return app(req, res);
}

import {
  COMPANY_NAME,
  SITE_NAME,
  SITE_URL,
  SEO_INTERNAL_LINKS,
  getAllSitemapPaths,
  getSeoMetadataForPath
} from "../../client/src/data/seoCatalog.js";

function escapeHtml(value = "") {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function buildSitemapXml() {
  const urls = getAllSitemapPaths()
    .map(
      (entry) => `  <url>
    <loc>${escapeHtml(`${SITE_URL}${entry.path}`)}</loc>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
}

function buildNoscriptSummary(meta) {
  const page = meta.landingPage;
  const h1 = page ? page.h1 : meta.product ? meta.product.name : meta.title;
  const summary = page ? page.subtitle : meta.description;

  const sectionsHtml = page
    ? page.sections
        .map(
          (sec) => `
      <section>
        <h2>${escapeHtml(sec.h2)}</h2>
        <p>${escapeHtml(sec.intro)}</p>
        ${sec.subSections
          .map(
            (sub) => `
          <h3>${escapeHtml(sub.h3)}</h3>
          <ul>${sub.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join("")}</ul>`
          )
          .join("")}
      </section>`
        )
        .join("")
    : "";

  const faqsHtml =
    meta.faqItems && meta.faqItems.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${meta.faqItems
          .map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`)
          .join("")}</section>`
      : "";

  const navLinksHtml = SEO_INTERNAL_LINKS.map(
    (l) => `<li><a href="${escapeHtml(l.path)}">${escapeHtml(l.label)} — ${escapeHtml(l.desc)}</a></li>`
  ).join("");

  return `<noscript data-ta-crawler="true">
  <main>
    <header>
      <p>${escapeHtml(SITE_NAME)} by ${escapeHtml(COMPANY_NAME)} (Indore, India • +91-8225998112)</p>
      <h1>${escapeHtml(h1)}</h1>
      <p>${escapeHtml(summary)}</p>
    </header>
    ${sectionsHtml}
    ${faqsHtml}
    <nav aria-label="Trackanywhere GPS Pages">
      <h2>Explore Trackanywhere Pages</h2>
      <ul>
        ${navLinksHtml}
        <li><a href="/products">All GPS Tracker Products</a></li>
        <li><a href="/pricing">Pricing &amp; Bulk Slabs</a></li>
        <li><a href="/resources">User Manuals, Guides &amp; Brochures</a></li>
      </ul>
    </nav>
  </main>
</noscript>`;
}

export function injectSeoIntoHtml(baseHtml, requestPath) {
  const meta = getSeoMetadataForPath(requestPath);

  // Strip prior injected SEO tags if baseHtml was read from a pre-rendered file
  const cleanHtml = baseHtml
    .replace(/<link\s+rel=["']canonical["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+property=["']og:[^"']*["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']*["'][^>]*>\s*/gi, "")
    .replace(/<script\s+type=["']application\/ld\+json["']\s+data-ta-seo=["']true["']>[\s\S]*?<\/script>\s*/gi, "")
    .replace(/<noscript\s+data-ta-crawler=["']true["']>[\s\S]*?<\/noscript>\s*/gi, "");

  const headTags = [
    `<link rel="canonical" href="${escapeHtml(meta.canonicalUrl)}">`,
    `<meta property="og:type" content="${escapeHtml(meta.ogType)}">`,
    `<meta property="og:site_name" content="${escapeHtml(SITE_NAME)}">`,
    `<meta property="og:locale" content="en_IN">`,
    `<meta property="og:title" content="${escapeHtml(meta.title)}">`,
    `<meta property="og:description" content="${escapeHtml(meta.description)}">`,
    `<meta property="og:url" content="${escapeHtml(meta.canonicalUrl)}">`,
    `<meta property="og:image" content="${escapeHtml(meta.ogImage)}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${escapeHtml(meta.title)}">`,
    `<meta name="twitter:description" content="${escapeHtml(meta.description)}">`,
    `<meta name="twitter:image" content="${escapeHtml(meta.ogImage)}">`,
    ...meta.schemas.map(
      (schema) =>
        `<script type="application/ld+json" data-ta-seo="true">${JSON.stringify(schema)}</script>`
    )
  ].join("\n    ");

  let html = cleanHtml
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(
      /<meta\s+name=["']?description["']?\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${escapeHtml(meta.description)}">`
    )
    .replace(
      /<meta\s+name=["']?keywords["']?\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="keywords" content="${escapeHtml(meta.keywords)}">`
    )
    .replace(
      /<meta\s+name=["']?robots["']?\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="robots" content="index, follow, max-image-preview:large">`
    )
    .replace("</head>", `    ${headTags}\n</head>`)
    .replace(/<div\s+id=["']?root["']?\s*><\/div>/i, `<div id="root"></div>\n  ${buildNoscriptSummary(meta)}`);

  return html;
}

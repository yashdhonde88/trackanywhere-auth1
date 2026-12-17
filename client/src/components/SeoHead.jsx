import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE_NAME, getSeoMetadataForPath } from "../data/seoCatalog";

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

export default function SeoHead() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getSeoMetadataForPath(pathname);
    document.title = meta.title;

    upsertMeta("name", "description", meta.description);
    upsertMeta("name", "keywords", meta.keywords);
    upsertMeta("name", "robots", "index, follow, max-image-preview:large");
    upsertLink("canonical", meta.canonicalUrl);

    upsertMeta("property", "og:type", meta.ogType);
    upsertMeta("property", "og:site_name", SITE_NAME);
    upsertMeta("property", "og:locale", "en_IN");
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", meta.canonicalUrl);
    upsertMeta("property", "og:image", meta.ogImage);

    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
    upsertMeta("name", "twitter:image", meta.ogImage);

    document.head.querySelectorAll('script[data-ta-seo="true"]').forEach((node) => node.remove());
    for (const schema of meta.schemas) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-ta-seo", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
}

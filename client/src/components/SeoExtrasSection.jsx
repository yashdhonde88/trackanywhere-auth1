import { Link } from "react-router-dom";
import { SEO_INTERNAL_LINKS } from "../data/seoCatalog";

export default function SeoExtrasSection({ currentPath, faqs }) {
  const relatedLinks = SEO_INTERNAL_LINKS.filter((l) => l.path !== currentPath);

  return (
    <>
      {Array.isArray(faqs) && faqs.length > 0 && (
        <section className="ta-card ta-spec-card" style={{ marginBottom: 28 }}>
          <h2 className="ta-spec-heading">Frequently Asked Questions</h2>
          <div className="ta-pricing-grid-2">
            {faqs.map((item) => (
              <div key={item.q} className="ta-spec-card" style={{ padding: 18, marginBottom: 0 }}>
                <h3 className="ta-product-title" style={{ fontSize: "1.02rem", marginBottom: 8 }}>
                  {item.q}
                </h3>
                <p className="ta-banner-desc" style={{ margin: 0 }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="ta-card ta-spec-card" style={{ marginBottom: 0 }}>
        <h2 className="ta-spec-heading">Explore Trackanywhere GPS Solutions in India</h2>
        <div className="ta-ht-modules-grid" style={{ marginBottom: 16 }}>
          {relatedLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className="ta-spec-card"
              style={{ padding: 16, display: "block", marginBottom: 0 }}
            >
              <h3 className="ta-product-title" style={{ fontSize: "1rem", marginBottom: 4 }}>
                {link.label} &rarr;
              </h3>
              <p className="ta-banner-desc" style={{ margin: 0 }}>
                {link.desc}
              </p>
            </Link>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link to="/tracking-app" className="ta-btn-outline">
            Tracking App Overview
          </Link>
          <Link to="/fleet-management" className="ta-btn-outline">
            Desktop Fleet Portal
          </Link>
          <Link to="/resources" className="ta-btn-outline">
            Manuals &amp; GT06 Commands
          </Link>
          <Link to="/pricing" className="ta-btn-primary">
            Interactive Quote Calculator
          </Link>
        </div>
      </section>
    </>
  );
}

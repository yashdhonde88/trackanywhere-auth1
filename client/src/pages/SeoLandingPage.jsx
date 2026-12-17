import { Link } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { SEO_LANDING_PAGES } from "../data/seoCatalog";
import SeoExtrasSection from "../components/SeoExtrasSection";

export default function SeoLandingPage({ pageKey }) {
  const page = SEO_LANDING_PAGES[pageKey];
  if (!page) return null;

  const matchedProducts = page.productIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter(Boolean);

  return (
    <main className="ta-products-wrap">
      <div className="ta-products-container">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
            fontSize: "0.875rem",
            marginBottom: 18,
            color: "#64748b"
          }}
        >
          <Link to="/" style={{ fontWeight: 600 }}>
            Home
          </Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{page.h1.split(" — ")[0].split(" for ")[0]}</span>
        </nav>

        {/* Hero Section */}
        <div className="ta-card ta-hero-card">
          <div className="ta-ht-badge">
            <span className="ta-ht-dot" aria-hidden="true" />
            <span>{page.badge}</span>
          </div>

          <h1 className="ta-page-title">{page.h1}</h1>
          <p className="ta-page-subtitle" style={{ maxWidth: 920, marginBottom: 18 }}>
            {page.subtitle}
          </p>

          <ul className="ta-info-list" style={{ marginBottom: 22 }}>
            {page.heroHighlights.map((point) => (
              <li key={point}>
                <span className="ta-info-bullet">&#10003;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="ta-cta-row">
            <a
              href={`https://wa.me/918225998112?text=${encodeURIComponent(
                `Hi Trackanywhere / Signimus Team! I want details and pricing for ${page.h1}.`
              )}`}
              target="_blank"
              rel="noreferrer"
              className="ta-btn-orange"
            >
              Get Quote on WhatsApp &#8599;
            </a>
            <Link to="/contact-us" className="ta-btn-primary">
              Request Callback
            </Link>
            <Link to="/gps-tracker-price" className="ta-btn-outline">
              View Rate Card &amp; Bulk Slabs
            </Link>
            <Link to="/products" className="ta-btn-outline">
              All Hardware Models
            </Link>
          </div>
        </div>

        {/* Rich Content Sections & Comparison Tables */}
        {page.sections.map((section) => (
          <section key={section.h2} className="ta-card ta-spec-card" style={{ marginBottom: 28 }}>
            <h2 className="ta-spec-heading">{section.h2}</h2>
            <p className="ta-banner-desc" style={{ marginBottom: 20 }}>
              {section.intro}
            </p>

            <div className="ta-pricing-grid-2" style={{ marginBottom: 24 }}>
              {section.subSections.map((sub) => (
                <div key={sub.h3} className="ta-spec-card" style={{ padding: 18, marginBottom: 0 }}>
                  <h3 className="ta-product-title" style={{ fontSize: "1.05rem", marginBottom: 10 }}>
                    {sub.h3}
                  </h3>
                  <ul className="ta-info-list" style={{ margin: 0 }}>
                    {sub.points.map((pt) => (
                      <li key={pt}>
                        <span className="ta-info-bullet">&#10003;</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {section.tableRows && section.tableRows.length > 0 && (
              <>
                <h3 className="ta-product-title" style={{ fontSize: "1.05rem", marginBottom: 12 }}>
                  {section.tableHeading}
                </h3>
                <div className="ta-table-scroll">
                  <table className="ta-spec-table">
                    <thead>
                      <tr>
                        {section.tableColumns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.tableRows.map((row, idx) => (
                        <tr key={`${section.tableHeading}-${idx}`}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={`${section.tableHeading}-${idx}-${cIdx}`}
                              className={cIdx === 0 ? "ta-spec-key" : "ta-spec-val"}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        ))}

        {/* Compatible Products Cards */}
        <section style={{ marginBottom: 28 }}>
          <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
            Recommended Trackanywhere Devices
          </h2>
          <div className="ta-product-grid">
            {matchedProducts.map((item) => (
              <article key={item.id} className="ta-card ta-product-card">
                <div>
                  <Link to={`/products/${item.id}`} className="ta-product-img-link">
                    <img
                      src={item.image}
                      alt={`${item.name} - Trackanywhere India`}
                      className="ta-product-img"
                      loading="lazy"
                    />
                  </Link>
                  <div className="ta-product-body">
                    <div className="ta-product-meta">
                      <span className="ta-cat-badge">{item.category}</span>
                      <span className="ta-model-code">
                        {item.priceLabel ? `${item.priceLabel} • ` : ""}Model: {item.model}
                      </span>
                    </div>
                    <h3 className="ta-product-title">
                      <Link to={`/products/${item.id}`}>{item.name}</Link>
                    </h3>
                    <p className="ta-product-tagline">{item.tagline}</p>

                    <ul className="ta-feat-list">
                      {item.features.slice(0, 4).map((feat) => (
                        <li key={feat}>
                          <span className="ta-feat-check">&#10003;</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="ta-card-actions" style={{ padding: "0 20px 20px" }}>
                  <Link to={`/products/${item.id}`} className="ta-btn-primary">
                    View Full Specifications
                  </Link>
                  <Link to="/pricing" className="ta-btn-outline">
                    Bulk Pricing
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <SeoExtrasSection currentPath={page.path} faqs={page.faqs} />
      </div>
    </main>
  );
}

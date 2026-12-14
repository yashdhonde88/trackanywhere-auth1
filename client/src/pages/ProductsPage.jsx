import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { api } from "../api/client";
import { PRODUCT_TYPES, PRODUCTS, VEHICLE_SECTIONS } from "../data/products";

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialUse = searchParams.get("use") || "All";
  const validUse = VEHICLE_SECTIONS.some((s) => s.id === initialUse) ? initialUse : "All";

  const [products, setProducts] = useState(PRODUCTS);
  const [activeSection, setActiveSection] = useState(validUse);
  const [activeType, setActiveType] = useState("All");
  const [query, setQuery] = useState("");

  useEffect(() => {
    const paramUse = searchParams.get("use") || "All";
    if (VEHICLE_SECTIONS.some((s) => s.id === paramUse)) {
      setActiveSection(paramUse);
    }
  }, [searchParams]);

  useEffect(() => {
    api
      .getProducts()
      .then((res) => {
        if (
          Array.isArray(res.products) &&
          res.products.length >= PRODUCTS.length &&
          res.products.every((p) => Array.isArray(p.sections))
        ) {
          setProducts(res.products);
        }
      })
      .catch(() => {});
  }, []);

  function handleSelectSection(sectionId) {
    setActiveSection(sectionId);
    if (sectionId === "All") {
      setSearchParams({});
    } else {
      setSearchParams({ use: sectionId });
    }
  }

  const filtered = products.filter((item) => {
    const matchesSection = activeSection === "All" || item.sections.includes(activeSection);
    const matchesType = activeType === "All" || item.category === activeType;
    const term = query.trim().toLowerCase();
    const matchesSearch =
      !term ||
      item.name.toLowerCase().includes(term) ||
      item.tagline.toLowerCase().includes(term) ||
      item.features.some((f) => f.toLowerCase().includes(term)) ||
      item.suitableFor.some((s) => s.toLowerCase().includes(term));
    return matchesSection && matchesType && matchesSearch;
  });

  const currentSectionInfo =
    VEHICLE_SECTIONS.find((s) => s.id === activeSection) || VEHICLE_SECTIONS[0];

  function countForSection(sectionId) {
    if (sectionId === "All") return products.length;
    return products.filter((p) => p.sections.includes(sectionId)).length;
  }

  return (
    <section className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          ← Back to Home
        </Link>
        <h1 className="ta-page-title">GPS Tracker Products</h1>
        <p className="ta-page-subtitle">
          Select a vehicle category below to view the exact TrackAnywhere GPS hardware built for Cars, Bikes, Trucks, Logistics, School Buses, Taxi/Rental, and JCB / Heavy Equipment.
        </p>

        <div className="ta-catalog-grid">
          <aside className="ta-card ta-sidebar" aria-label="Product Categories">
            <h2 className="ta-sidebar-heading">Products by Vehicle Use</h2>
            <div className="ta-sidebar-list">
              {VEHICLE_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => handleSelectSection(sec.id)}
                  className={`ta-filter-btn ${activeSection === sec.id ? "active" : ""}`}
                >
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <span>{sec.icon}</span>
                    <span>{sec.label}</span>
                  </span>
                  <span className="ta-count-badge">{countForSection(sec.id)}</span>
                </button>
              ))}
            </div>

            <div className="ta-sidebar-divider">
              <h2 className="ta-sidebar-heading">Hardware Type</h2>
              <div className="ta-sidebar-list">
                {PRODUCT_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setActiveType(type)}
                    className={`ta-type-btn ${activeType === type ? "active" : ""}`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div>
            <div className="ta-card ta-section-banner">
              <div className="ta-banner-left">
                <div className="ta-banner-icon" aria-hidden="true">
                  {currentSectionInfo.icon}
                </div>
                <div>
                  <div className="ta-banner-title-row">
                    <h2 className="ta-banner-title">{currentSectionInfo.label}</h2>
                    <span className="ta-model-pill">
                      {filtered.length} {filtered.length === 1 ? "Model" : "Models"}
                    </span>
                  </div>
                  <p className="ta-banner-desc">{currentSectionInfo.description}</p>
                </div>
              </div>

              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search model or feature..."
                aria-label="Search GPS products"
                className="ta-search-input"
              />
            </div>

            {filtered.length === 0 ? (
              <div className="ta-card" style={{ padding: 32, textAlign: "center" }}>
                <h3 className="ta-product-title">No matching GPS trackers found</h3>
                <p className="ta-product-tagline" style={{ marginBottom: 16 }}>
                  Try resetting filters to browse all TrackAnywhere models.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    handleSelectSection("All");
                    setActiveType("All");
                    setQuery("");
                  }}
                  className="ta-btn-primary"
                  style={{ border: "none", cursor: "pointer" }}
                >
                  Show All Products
                </button>
              </div>
            ) : (
              <div className="ta-product-grid">
                {filtered.map((product) => (
                  <article key={product.id} className="ta-card ta-product-card">
                    <div>
                      <Link to={`/products/${product.id}`} className="ta-product-img-link">
                        <img src={product.image} alt={product.name} className="ta-product-img" />
                      </Link>

                      <div className="ta-product-body">
                        <div className="ta-product-meta">
                          <span className="ta-cat-badge">{product.category}</span>
                          <span className="ta-model-code">
                            {product.priceLabel ? product.priceLabel : product.model}
                          </span>
                        </div>

                        <h3 className="ta-product-title">{product.name}</h3>
                        <p className="ta-product-tagline">{product.tagline}</p>

                        <div className="ta-use-label">Used For</div>
                        <div className="ta-use-tags">
                          {product.sections.map((sec) => {
                            const meta = VEHICLE_SECTIONS.find((v) => v.id === sec);
                            return (
                              <button
                                key={sec}
                                type="button"
                                onClick={() => handleSelectSection(sec)}
                                className="ta-use-tag"
                              >
                                {meta ? `${meta.icon} ` : ""}{sec}
                              </button>
                            );
                          })}
                        </div>

                        <ul className="ta-feat-list">
                          {product.features.slice(0, 4).map((feat) => (
                            <li key={feat}>
                              <span className="ta-feat-check">✓</span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="ta-product-actions">
                      <Link to={`/products/${product.id}`} className="ta-btn-outline">
                        View Specs
                      </Link>
                      <a
                        href={`https://wa.me/918225998112?text=${encodeURIComponent(
                          `Hi! I want details and pricing for ${product.name}.`
                        )}`}
                        target="_blank"
                        rel="noreferrer"
                        className="ta-btn-primary"
                      >
                        Get Quote
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

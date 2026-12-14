import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../api/client";
import { PRODUCTS, VEHICLE_SECTIONS } from "../data/products";

export default function ProductDetailPage() {
  const { id } = useParams();
  const localProduct = PRODUCTS.find((p) => p.id === id);
  const [product, setProduct] = useState(localProduct || null);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    setProduct(PRODUCTS.find((p) => p.id === id) || null);
    setActiveTab("all");
    api
      .getProductById(id)
      .then((res) => {
        if (
          res.product &&
          Array.isArray(res.product.parameters) &&
          Array.isArray(res.product.functions)
        ) {
          setProduct(res.product);
        }
      })
      .catch(() => {});
  }, [id]);

  if (!product) {
    return (
      <section className="ta-products-wrap">
        <div className="ta-products-container" style={{ maxWidth: 560, textAlign: "center" }}>
          <div className="ta-card" style={{ padding: 32 }}>
            <h1 className="ta-product-title" style={{ fontSize: "1.5rem" }}>Product Not Found</h1>
            <p className="ta-product-tagline">The selected GPS product could not be found.</p>
            <Link to="/products" className="ta-btn-primary">
              Browse All Products
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="ta-products-wrap">
      <div className="ta-products-container">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, fontSize: "0.875rem", marginBottom: 20, color: "#64748b" }}>
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/products" style={{ color: "#2563eb", fontWeight: 600 }}>Products</Link>
          <span>/</span>
          <span style={{ fontWeight: 600 }}>{product.name}</span>
        </div>

        {/* Top Overview Grid */}
        <div className="ta-detail-grid">
          <div className="ta-card" style={{ padding: 16, background: "#ffffff" }}>
            <img src={product.image} alt={product.name} style={{ width: "100%", borderRadius: 12, objectFit: "contain" }} />
          </div>

          <div className="ta-card" style={{ padding: 24 }}>
            <div className="ta-product-meta" style={{ marginBottom: 12 }}>
              <span className="ta-cat-badge">{product.category}</span>
              <span className="ta-model-code">
                {product.priceLabel ? `${product.priceLabel} • ` : ""}Model: {product.model}
              </span>
            </div>

            <h1 className="ta-page-title" style={{ fontSize: "1.9rem" }}>{product.name}</h1>
            <p className="ta-banner-desc" style={{ marginBottom: 18 }}>{product.tagline}</p>

            <div className="ta-use-label">Used For Sections</div>
            <div className="ta-use-tags" style={{ marginBottom: 20 }}>
              {product.sections.map((sec) => {
                const meta = VEHICLE_SECTIONS.find((v) => v.id === sec);
                return (
                  <Link
                    key={sec}
                    to={`/products?use=${encodeURIComponent(sec)}`}
                    className="ta-use-tag"
                  >
                    {meta ? `${meta.icon} ` : ""}{sec}
                  </Link>
                );
              })}
            </div>

            <div className="ta-use-label">Suitable Applications</div>
            <ul className="ta-feat-list" style={{ marginBottom: 22 }}>
              {product.suitableFor.map((item) => (
                <li key={item}>
                  <span className="ta-feat-check">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href={`https://wa.me/918225998112?text=${encodeURIComponent(
                  `Hi! I want to enquire about ${product.name} (${product.model}).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="ta-btn-primary"
              >
                Enquire on WhatsApp
              </a>
              <Link to="/pricing" className="ta-btn-outline">
                View Software Pricing
              </Link>
              <Link to="/products" className="ta-btn-outline">
                ← All Products
              </Link>
            </div>
          </div>
        </div>

        {/* Section Switcher modeled on WanwayTech Product Detail */}
        <div className="ta-detail-tabs" role="tablist" aria-label="Product Details Sections">
          <button
            type="button"
            className={`ta-detail-tab-btn ${activeTab === "all" ? "active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All Specifications
          </button>
          <button
            type="button"
            className={`ta-detail-tab-btn ${activeTab === "parameters" ? "active" : ""}`}
            onClick={() => setActiveTab("parameters")}
          >
            PARAMETERS
          </button>
          <button
            type="button"
            className={`ta-detail-tab-btn ${activeTab === "functions" ? "active" : ""}`}
            onClick={() => setActiveTab("functions")}
          >
            FUNCTIONS
          </button>
        </div>

        {/* PARAMETERS Table */}
        {(activeTab === "all" || activeTab === "parameters") && (
          <div className="ta-card ta-spec-card">
            <h2 className="ta-spec-heading">PARAMETERS</h2>
            <div className="ta-table-scroll">
              <table className="ta-spec-table">
                <tbody>
                  {product.parameters.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* FUNCTIONS Table */}
        {(activeTab === "all" || activeTab === "functions") && (
          <div className="ta-card ta-spec-card">
            <h2 className="ta-spec-heading">FUNCTIONS</h2>
            <div className="ta-table-scroll">
              <table className="ta-spec-table">
                <tbody>
                  {product.functions.map((fn) => (
                    <tr key={fn.name}>
                      <th scope="row">{fn.name}</th>
                      <td>{fn.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

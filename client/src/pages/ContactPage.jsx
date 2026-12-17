import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api/client";
import SeoExtrasSection from "../components/SeoExtrasSection";
import { CONTACT_US_FAQS } from "../data/seoCatalog";

const CONTACT_CHANNELS = [
  ["Call / WhatsApp (24/7)", "+91 - 8225998112"],
  ["Alternate Phone", "+91 - 8839486844"],
  ["Support Email", "support@signimus.com"],
  ["Business & Portal Email", "info@signimus.com • info@hatracking.com"],
  ["Operational Office (Indore)", "Scheme 114, Vijay Nagar / Scheme 54, PU4, Indore, Madhya Pradesh 452010"],
  ["Registered Office (MCA)", "Makan No. 14, Ward No. 33, Vidhyut Nagar, Lokmanya Tilak Ward, Khandwa, MP 450001"],
  ["Company Entity & GSTIN", "Signimus Technologies Private Limited • GSTIN: 23ABICS6843F1Z9"],
  ["Support Hours", "24/7 Customer & Fleet Technical Support"]
];

const PLAN_OPTIONS = [
  "Bulk GPS Supply (51+ Units)",
  "Standard GPS Package (1–50 Units)",
  "Enterprise / White-Label Portal (151+ Units)",
  "Personal Vehicle GPS (Car / Bike / Scooter)",
  "Installation, SIM Recharge & Technical Support"
];

const INDUSTRY_OPTIONS = [
  "Trucks & Logistics",
  "Cars & Personal Vehicles",
  "Bikes & Two-Wheelers",
  "School Bus Fleet",
  "JCB / Tractors & Heavy Equipment",
  "Taxi / Cabs / Rentals",
  "Dairy / Tankers / Other"
];

const INITIAL_FORM = {
  name: "",
  phone: "",
  vehiclesCount: "10",
  plan: PLAN_OPTIONS[0],
  industry: INDUSTRY_OPTIONS[0],
  notes: ""
};

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const whatsappDirectUrl = `https://wa.me/918225998112?text=${encodeURIComponent(
    `Hi TrackAnywhere / Signimus Team!\nName: ${form.name || "-"}\nPhone: ${
      form.phone || "-"
    }\nVehicles: ${form.vehiclesCount || "1"}\nInterest: ${form.plan}\nCategory: ${
      form.industry
    }${form.notes ? `\nDetails: ${form.notes}` : ""}`
  )}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg("");
    setStatusMsg(null);

    if (!form.name.trim() || !form.phone.trim()) {
      setErrorMsg("Please enter both your name and phone / WhatsApp number.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.submitDemo({
        name: form.name.trim(),
        phone: form.phone.trim(),
        vehiclesCount: Math.max(1, parseInt(form.vehiclesCount, 10) || 1),
        plan: form.plan,
        industry: form.industry,
        notes: form.notes.trim()
      });
      setStatusMsg(
        `Thank you! Your inquiry (${res.demo?.id || "saved"}) has been received. Our Indore team will contact you shortly.`
      );
      setForm(INITIAL_FORM);
    } catch (err) {
      setErrorMsg(
        err.message ||
          "Could not reach the backend server right now. Please click WhatsApp Direct or Call +91 - 8225998112."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          &larr; Back to Track Anywhere Home
        </Link>

        {/* Hero Banner */}
        <div className="ta-card ta-hero-card">
          <div className="ta-ht-badge">
            <span className="ta-ht-dot" aria-hidden="true" />
            <span>24/7 CUSTOMER SUPPORT • SIGNIMUS TECHNOLOGIES PRIVATE LIMITED</span>
          </div>

          <h1 className="ta-page-title">Contact TrackAnywhere &amp; Signimus Technologies</h1>
          <p className="ta-page-subtitle" style={{ maxWidth: 920, marginBottom: 20 }}>
            Reach our Indore team for GPS tracker orders, bulk quotations, installation support,
            GT06 protocol setup, or custom white-label fleet solutions.
          </p>

          <div className="ta-cta-row">
            <a href="tel:+918225998112" className="ta-btn-primary">
              Call +91 - 8225998112
            </a>
            <a
              href="https://wa.me/918225998112?text=Hi!%20I%20would%20like%20to%20speak%20with%20TrackAnywhere%20%2F%20Signimus%20support."
              target="_blank"
              rel="noreferrer"
              className="ta-btn-orange"
            >
              WhatsApp Support &#8599;
            </a>
            <a href="mailto:support@signimus.com" className="ta-btn-outline">
              Email support@signimus.com
            </a>
            <Link to="/pricing" className="ta-btn-outline">
              View Bulk Pricing Slabs
            </Link>
          </div>
        </div>

        {/* Two Column Details + Form */}
        <div className="ta-pricing-grid-2" style={{ marginBottom: 28 }}>
          {/* Direct Contact Details */}
          <div className="ta-card ta-spec-card" style={{ marginBottom: 0 }}>
            <h2 className="ta-spec-heading">Direct Contact &amp; Office Address</h2>
            <div className="ta-table-scroll">
              <table className="ta-spec-table">
                <tbody>
                  {CONTACT_CHANNELS.map(([label, val]) => (
                    <tr key={label}>
                      <td className="ta-spec-key">{label}</td>
                      <td className="ta-spec-val">{val}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{ marginTop: 20, display: "flex", flexWrap: "wrap", gap: 10 }}>
              <Link to="/about" className="ta-btn-outline">
                About Signimus Technologies
              </Link>
              <Link to="/products" className="ta-btn-outline">
                Browse GPS Hardware
              </Link>
            </div>
          </div>

          {/* Interactive Callback / Quote Form */}
          <div className="ta-card" style={{ padding: 24 }}>
            <h2 className="ta-plan-title" style={{ marginBottom: 6 }}>
              Send an Inquiry / Request Callback
            </h2>
            <p className="ta-banner-desc" style={{ marginBottom: 18 }}>
              Submit your fleet requirements and our sales or engineering team will call back.
            </p>

            {statusMsg && (
              <div
                className="ta-calc-result-card"
                style={{
                  padding: 14,
                  borderRadius: 10,
                  marginBottom: 16,
                  border: "1px solid #22c55e"
                }}
              >
                <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: 600 }}>{statusMsg}</p>
              </div>
            )}

            {errorMsg && (
              <div
                className="ta-card"
                style={{
                  padding: 12,
                  marginBottom: 16,
                  borderColor: "#ef4444",
                  color: "#dc2626",
                  fontSize: "0.875rem",
                  fontWeight: 600
                }}
              >
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
              <div>
                <label
                  htmlFor="contact-name"
                  style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                >
                  Full Name or Company Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange("name")}
                  placeholder="e.g. Rajesh Sharma / ABC Logistics"
                  className="ta-search-input"
                  style={{ width: "100%" }}
                />
              </div>

              <div className="ta-pricing-grid-2" style={{ gap: 12 }}>
                <div>
                  <label
                    htmlFor="contact-phone"
                    style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={handleChange("phone")}
                    placeholder="e.g. +91 98XXXXXXXX"
                    className="ta-search-input"
                    style={{ width: "100%" }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-qty"
                    style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                  >
                    Number of Vehicles
                  </label>
                  <input
                    id="contact-qty"
                    type="number"
                    min="1"
                    max="10000"
                    value={form.vehiclesCount}
                    onChange={handleChange("vehiclesCount")}
                    className="ta-search-input"
                    style={{ width: "100%" }}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-plan"
                  style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                >
                  Requirement / Plan
                </label>
                <select
                  id="contact-plan"
                  value={form.plan}
                  onChange={handleChange("plan")}
                  className="ta-search-input"
                  style={{ width: "100%" }}
                >
                  {PLAN_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-industry"
                  style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                >
                  Vehicle / Industry Type
                </label>
                <select
                  id="contact-industry"
                  value={form.industry}
                  onChange={handleChange("industry")}
                  className="ta-search-input"
                  style={{ width: "100%" }}
                >
                  {INDUSTRY_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  style={{ display: "block", fontSize: "0.82rem", fontWeight: 700, marginBottom: 6 }}
                >
                  Message / Requirements
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={form.notes}
                  onChange={handleChange("notes")}
                  placeholder="Share vehicle models, installation city, SIM preference, or custom feature needs..."
                  className="ta-search-input"
                  style={{ width: "100%", resize: "vertical" }}
                />
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
                <button type="submit" disabled={submitting} className="ta-btn-primary">
                  {submitting ? "Sending..." : "Submit Callback Request"}
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ta-btn-outline"
                >
                  Send via WhatsApp Instead &#8599;
                </a>
              </div>
            </form>
          </div>
        </div>

        <SeoExtrasSection currentPath="/contact-us" faqs={CONTACT_US_FAQS} />
      </div>
    </main>
  );
}

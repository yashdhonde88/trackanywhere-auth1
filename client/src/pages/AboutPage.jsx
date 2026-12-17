import { Link } from "react-router-dom";
import SeoExtrasSection from "../components/SeoExtrasSection";
import { ABOUT_US_FAQS } from "../data/seoCatalog";

const COMPANY_PROFILE_ROWS = [
  ["Legal Entity Name", "Signimus Technologies Private Limited"],
  ["Flagship Fleet Platform", "TrackAnywhere™ GPS & Fleet Management (trackanywhere.signimus.com)"],
  ["Date of Incorporation", "06 June 2022 (ROC Gwalior • Active Private Limited Company)"],
  ["Corporate Identification No. (CIN)", "U72900MP2022PTC061220"],
  ["GSTIN", "23ABICS6843F1Z9"],
  ["Founder & Leadership", "Divyesh Khamele (Founder) • Seema Khamele & Rajesh Kumar Khamele (Directors)"],
  ["Indore Operational Office", "Scheme 114, Vijay Nagar / Scheme 54, PU4, Indore, Madhya Pradesh 452010, India"],
  ["Registered Office (MCA)", "Makan No. 14, Ward No. 33, Vidhyut Nagar, Lokmanya Tilak Ward, Khandwa, MP 450001"],
  ["Official Websites", "signimus.com • trackanywhere.signimus.com • khamele.com"],
  ["Support Phone / WhatsApp", "+91 - 8225998112 (24/7 Customer Support)"],
  ["Support & Business Email", "support@signimus.com • info@signimus.com"]
];

const SIGNIMUS_DIVISIONS = [
  {
    badge: "GPS & Fleet Telematics",
    title: "TrackAnywhere™ Platform & Hardware",
    description:
      "End-to-end vehicle tracking ecosystem combining 4G LTE/2G GPS devices (cars, bikes, trucks, school buses, tractors, and JCB/heavy machinery) with real-time map tracking, route playback, fuel/engine control, and tractor acre billing."
  },
  {
    badge: "Software & Technology",
    title: "Custom Software, Cloud, Mobile & IoT",
    description:
      "Signimus owns its telematics software, source code, and device protocol integrations—enabling custom feature development, white-label portals for 151+ unit fleet partners, web/mobile apps, cloud engineering, and ERP/API integrations."
  },
  {
    badge: "Store & Ecosystem",
    title: "Khamele Online Store, MilkRecord & Initiator",
    description:
      "Through khamele.com, Signimus also delivers ready-to-deploy 1-year GPS kits, MilkRecord AMCU/DPU & ultrasonic dairy hardware, and Initiator smart NFC/QR business cards and fleet support tags."
  }
];

const WHY_SIGNIMUS = [
  "Full ownership of tracking software, source code, and device protocols (GT06 / L57) for tailored deployments",
  "Direct bulk manufacturer-grade supply slabs from 1–50 units up to 250+ white-label partner fleets",
  "Dedicated India-wide installation support guidance and pre-activated IoT SIM bundles",
  "Desktop & mobile fleet telematics coverage across Cars, Two-Wheelers, Commercial Trucks, Logistics, School Buses, Rentals, Tractors, and Heavy Equipment",
  "24/7 direct phone and WhatsApp technical support from our Indore engineering & operations team"
];

export default function AboutPage() {
  return (
    <main className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          &larr; Back to Track Anywhere Home
        </Link>

        {/* Hero Company Overview */}
        <div className="ta-card ta-hero-card">
          <div className="ta-ht-badge">
            <span className="ta-ht-dot" aria-hidden="true" />
            <span>SIGNIMUS TECHNOLOGIES PRIVATE LIMITED • INDORE, INDIA</span>
          </div>

          <h1 className="ta-page-title">About TrackAnywhere &amp; Signimus Technologies</h1>
          <p className="ta-page-subtitle" style={{ maxWidth: 920, marginBottom: 20 }}>
            <strong>Signimus Technologies Private Limited</strong> builds intelligent GPS
            tracking hardware solutions, cloud telematics software, web/mobile engineering
            products, and IoT automation platforms. Through <strong>TrackAnywhere™</strong>, we
            help vehicle owners, transporters, dairy plants, construction fleets, and enterprise
            partners monitor and secure assets in real time across India.
          </p>

          <div className="ta-pricing-grid-2" style={{ marginBottom: 20 }}>
            <div className="ta-spec-card" style={{ padding: 18 }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, opacity: 0.75, marginBottom: 4 }}>
                CORPORATE IDENTITY
              </div>
              <div style={{ fontSize: "1.02rem", fontWeight: 700, marginBottom: 4 }}>
                Signimus Technologies Private Limited
              </div>
              <div className="ta-banner-desc">
                Incorporated 06 June 2022 • CIN: U72900MP2022PTC061220 • GSTIN: 23ABICS6843F1Z9
              </div>
            </div>

            <div className="ta-spec-card" style={{ padding: 18 }}>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, opacity: 0.75, marginBottom: 4 }}>
                HEADQUARTERS &amp; SUPPORT
              </div>
              <div style={{ fontSize: "1.02rem", fontWeight: 700, marginBottom: 4 }}>
                Scheme 114, Indore, Madhya Pradesh 452010
              </div>
              <div className="ta-banner-desc">
                24/7 Support: +91 - 8225998112 • support@signimus.com
              </div>
            </div>
          </div>

          <div className="ta-cta-row">
            <a
              href="https://signimus.com"
              target="_blank"
              rel="noreferrer"
              className="ta-btn-primary"
            >
              Visit Signimus.com &#8599;
            </a>
            <a
              href="https://khamele.com"
              target="_blank"
              rel="noreferrer"
              className="ta-btn-orange"
            >
              Visit Khamele Store &#8599;
            </a>
            <a
              href="https://wa.me/918225998112?text=Hi!%20I%20would%20like%20to%20connect%20with%20Signimus%20Technologies%20regarding%20TrackAnywhere."
              target="_blank"
              rel="noreferrer"
              className="ta-btn-outline"
            >
              WhatsApp +91 8225998112
            </a>
            <Link to="/pricing" className="ta-btn-outline">
              View Bulk &amp; SaaS Pricing
            </Link>
          </div>
        </div>

        {/* Company Registration & Contact Table */}
        <div className="ta-card ta-spec-card" style={{ marginBottom: 28 }}>
          <h2 className="ta-spec-heading">Signimus Company Information &amp; Credentials</h2>
          <div className="ta-table-scroll">
            <table className="ta-spec-table">
              <thead>
                <tr>
                  <th>Particular</th>
                  <th>Official Details</th>
                </tr>
              </thead>
              <tbody>
                {COMPANY_PROFILE_ROWS.map(([key, val]) => (
                  <tr key={key}>
                    <td className="ta-spec-key">{key}</td>
                    <td className="ta-spec-val">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Core Divisions */}
        <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
          What Signimus Technologies Builds
        </h2>
        <div className="ta-ht-modules-grid" style={{ marginBottom: 28 }}>
          {SIGNIMUS_DIVISIONS.map((div) => (
            <div key={div.title} className="ta-card" style={{ padding: 22 }}>
              <div style={{ marginBottom: 10 }}>
                <span className="ta-cat-badge">{div.badge}</span>
              </div>
              <h3 className="ta-product-title" style={{ fontSize: "1.08rem", marginBottom: 8 }}>
                {div.title}
              </h3>
              <p className="ta-banner-desc">{div.description}</p>
            </div>
          ))}
        </div>

        {/* Technology Ownership & Partner Advantages */}
        <div className="ta-card ta-spec-card" style={{ marginBottom: 28 }}>
          <h2 className="ta-spec-heading">Technology Ownership &amp; Partner Benefits</h2>
          <ul className="ta-info-list" style={{ margin: 0 }}>
            {WHY_SIGNIMUS.map((point) => (
              <li key={point}>
                <span className="ta-info-bullet">&#10003;</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom CTA */}
        <div
          className="ta-card"
          style={{
            padding: 24,
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16
          }}
        >
          <div>
            <h2 className="ta-banner-title">Partner With Signimus Technologies</h2>
            <p className="ta-banner-desc" style={{ marginTop: 4 }}>
              Looking for OEM/white-label fleet software, bulk 4G GPS hardware, or custom IT
              development? Connect directly with our Indore team.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <Link to="/products" className="ta-btn-primary">
              Explore GPS Devices
            </Link>
            <Link to="/resources" className="ta-btn-outline">
              Manuals &amp; Quotations
            </Link>
          </div>
        </div>

        <SeoExtrasSection currentPath="/about-us" faqs={ABOUT_US_FAQS} />
      </div>
    </main>
  );
}

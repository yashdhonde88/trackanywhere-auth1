import { useState } from "react";
import { Link } from "react-router-dom";

const SLABS = [
  { id: "1-50", label: "1–50", min: 1, max: 50, hw: 2000, sw: 300, benefit: "Standard software" },
  { id: "51-100", label: "51–100", min: 51, max: 100, hw: 1450, sw: 250, benefit: "Reduced renewal rate" },
  { id: "101-150", label: "101–150", min: 101, max: 150, hw: 1400, sw: 200, benefit: "Software branding available" },
  { id: "151-200", label: "151–200", min: 151, max: 200, hw: 1350, sw: 150, benefit: "Free branding + agreed features*" },
  { id: "201-250", label: "201–250", min: 201, max: 250, hw: 1300, sw: 100, benefit: "Free branding + agreed features*" },
  { id: "251+", label: "Above 250", min: 251, max: Infinity, hw: null, sw: null, benefit: "Tailored partner package*" }
];

const ADDITIONAL_CHARGES = [
  { item: "SIM / recharge", detail: "₹650 + GST/device for normal GPS data; dashcam/high-data at actuals." },
  { item: "Delivery", detail: "Indicative ₹140; final amount depends on quantity." },
  { item: "Software (e.g., 51 devices)", detail: "₹12,750/year + applicable GST. SAC 998319 (indicative)." },
  { item: "Setup / installation", detail: "Not included; wiring, sensors, relays and accessories extra." },
  { item: "Printers / billing machines", detail: "Quoted separately by paper width, quality and model." }
];

const formatINR = (num) =>
  "₹" + Number(num).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatINRWhole = (num) => "₹" + Number(num).toLocaleString("en-IN");

export default function PricingPage() {
  const [qtyInput, setQtyInput] = useState(51);
  const [includeSim, setIncludeSim] = useState(false);

  const qty = Math.max(1, Math.min(10000, parseInt(qtyInput, 10) || 1));
  const activeSlab = SLABS.find((s) => qty >= s.min && qty <= s.max) || SLABS[SLABS.length - 1];

  const isCustom = activeSlab.hw === null;
  const hwTaxable = isCustom ? 0 : qty * activeSlab.hw;
  const hwGst = hwTaxable * 0.18;
  const hwTotalWithGst = hwTaxable + hwGst;
  const effectiveHwUnitWithGst = isCustom ? 0 : Math.round(activeSlab.hw * 1.18);

  const swAnnualExclGst = isCustom ? 0 : qty * activeSlab.sw;
  const simExclGst = includeSim ? qty * 650 : 0;

  const whatsappText = isCustom
    ? `Hi! I want a tailored partner quote for ${qty} GPS tracking devices (Above 250 slab).`
    : `Hi! I want a TrackAnywhere quotation for ${qty} GPS tracking devices (${activeSlab.label} slab: Hardware ${formatINRWhole(
        activeSlab.hw
      )}/unit, Software ${formatINRWhole(activeSlab.sw)}/unit/yr + GST${
        includeSim ? ", with SIM/recharge ₹650/device" : ""
      }).`;

  return (
    <section className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          ← Back to Home
        </Link>

        <h1 className="ta-page-title">Track Anywhere Pricing &amp; Bulk Slabs</h1>
        <p className="ta-page-subtitle">
          Transparent volume hardware &amp; annual software pricing by Signimus Technologies Private Limited (HSN 85269190 • Software SAC 998319). All rates exclude 18% applicable GST.
        </p>

        {/* Interactive Volume Quote Calculator */}
        <div className="ta-card ta-calc-card">
          <div className="ta-calc-top">
            <div>
              <div className="ta-banner-title-row" style={{ marginBottom: 8 }}>
                <h2 className="ta-banner-title">Bulk Supply Cost Calculator</h2>
                <span className="ta-model-pill">{activeSlab.label} Slab</span>
              </div>
              <p className="ta-banner-desc" style={{ marginBottom: 16 }}>
                Slab applies to total devices ordered. Enter device quantity below (default: 51 devices quotation example).
              </p>

              <label
                htmlFor="taQtyInput"
                style={{ display: "block", fontSize: "0.85rem", fontWeight: 700, marginBottom: 6 }}
              >
                Number of 4G LTE GPS Devices
              </label>
              <input
                id="taQtyInput"
                type="number"
                min="1"
                max="10000"
                value={qtyInput}
                onChange={(e) => setQtyInput(e.target.value)}
                className="ta-search-input"
                style={{ width: "100%", maxWidth: 260 }}
              />

              <div className="ta-qty-presets">
                {[1, 10, 51, 101, 151, 201, 300].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setQtyInput(preset)}
                    className={`ta-preset-btn ${qty === preset ? "active" : ""}`}
                  >
                    {preset} {preset === 1 ? "Device" : "Devices"}
                  </button>
                ))}
              </div>

              <label
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  marginTop: 16,
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  cursor: "pointer"
                }}
              >
                <input
                  type="checkbox"
                  checked={includeSim}
                  onChange={(e) => setIncludeSim(e.target.checked)}
                />
                <span>Include SIM / recharge (₹650 + GST / device)</span>
              </label>
            </div>

            <div className="ta-quote-summary">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                <span style={{ fontSize: "0.8rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#93c5fd" }}>
                  4G LTE GPS Tracker ({qty} {qty === 1 ? "Unit" : "Units"})
                </span>
                <span style={{ fontSize: "0.75rem", color: "#94a3b8" }}>{activeSlab.benefit}</span>
              </div>

              {isCustom ? (
                <div>
                  <div className="ta-quote-total-amount" style={{ margin: "10px 0" }}>
                    Special Partner Pricing
                  </div>
                  <p style={{ fontSize: "0.875rem", color: "#cbd5e1", margin: "0 0 16px" }}>
                    Orders above 250 devices qualify for special hardware rates, custom software pricing, free branding, and tailored partner features.
                  </p>
                </div>
              ) : (
                <>
                  <div className="ta-quote-line">
                    <span>Hardware Rate ({qty} × {formatINRWhole(activeSlab.hw)})</span>
                    <strong>{formatINR(hwTaxable)}</strong>
                  </div>
                  <div className="ta-quote-line">
                    <span>GST @ 18% (Hardware)</span>
                    <strong>{formatINR(hwGst)}</strong>
                  </div>
                  <div className="ta-quote-total-bar">
                    <div>
                      <div style={{ fontSize: "0.85rem", fontWeight: 700 }}>HARDWARE TOTAL INCLUDING GST</div>
                      <div style={{ fontSize: "0.75rem", color: "#94a3b8" }}>
                        Effective hardware unit price incl. GST: {formatINRWhole(effectiveHwUnitWithGst)}
                      </div>
                    </div>
                    <div className="ta-quote-total-amount">{formatINR(hwTotalWithGst)}</div>
                  </div>

                  <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #1e293b" }}>
                    <div className="ta-quote-line">
                      <span>Annual Software ({qty} × {formatINRWhole(activeSlab.sw)}/yr)</span>
                      <strong>{formatINRWhole(swAnnualExclGst)}/yr + GST</strong>
                    </div>
                    {includeSim && (
                      <div className="ta-quote-line">
                        <span>SIM / Recharge ({qty} × ₹650)</span>
                        <strong>{formatINRWhole(simExclGst)} + GST</strong>
                      </div>
                    )}
                  </div>
                </>
              )}

              <div style={{ marginTop: 16, display: "flex", flexWrap: "wrap", gap: 10 }}>
                <a
                  href={`https://wa.me/918225998112?text=${encodeURIComponent(whatsappText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="ta-btn-primary"
                  style={{ flex: 1 }}
                >
                  Request Official Quotation on WhatsApp
                </a>
                <Link
                  to="/products"
                  className="ta-btn-outline"
                  style={{ borderColor: "#475569", color: "#ffffff" }}
                >
                  Browse Devices
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bulk Pricing & Partner Benefits Table */}
        <div className="ta-card ta-spec-card">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <h2 className="ta-spec-heading" style={{ margin: 0 }}>Bulk Pricing &amp; Partner Benefits</h2>
            <span style={{ fontSize: "0.8rem", color: "#64748b" }}>
              Slab applies to total devices ordered. All rates exclude applicable GST.
            </span>
          </div>

          <div className="ta-table-scroll">
            <table className="ta-spec-table ta-slab-table">
              <thead>
                <tr>
                  <th>Quantity</th>
                  <th>Hardware / unit</th>
                  <th>Software / unit / yr</th>
                  <th>Volume benefits</th>
                </tr>
              </thead>
              <tbody>
                {SLABS.map((slab) => (
                  <tr
                    key={slab.id}
                    className={`ta-slab-row ${activeSlab.id === slab.id ? "active" : ""}`}
                    onClick={() => setQtyInput(slab.min)}
                    style={{ cursor: "pointer" }}
                  >
                    <th>{slab.label}</th>
                    <td>{slab.hw === null ? "Special pricing" : formatINRWhole(slab.hw)}</td>
                    <td>{slab.sw === null ? "On request" : formatINRWhole(slab.sw)}</td>
                    <td>{slab.benefit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Technology & Customization + Additional Charges */}
        <div className="ta-pricing-grid-2">
          <div className="ta-card" style={{ padding: 24 }}>
            <h2 className="ta-spec-heading">Technology &amp; Customization</h2>
            <ul className="ta-info-list">
              <li>
                <span className="ta-info-bullet">•</span>
                <span>We own our software, source code and device solution, enabling tailored development.</span>
              </li>
              <li>
                <span className="ta-info-bullet">•</span>
                <span>Below 101 devices: customization at nominal, mutually agreed charges.</span>
              </li>
              <li>
                <span className="ta-info-bullet">•</span>
                <span>101–150 devices: custom software branding available at mutually agreed charges.</span>
              </li>
              <li>
                <span className="ta-info-bullet">•</span>
                <span><strong>*151+ devices:</strong> free software branding and agreed custom features; extra scope chargeable.</span>
              </li>
              <li>
                <span className="ta-info-bullet">•</span>
                <span>Annual software rates are subject to future revision; no lifetime-free commitment.</span>
              </li>
            </ul>
          </div>

          <div className="ta-card" style={{ padding: 24 }}>
            <h2 className="ta-spec-heading">Additional Charges (Excluded from Hardware)</h2>
            <div className="ta-table-scroll">
              <table className="ta-spec-table">
                <tbody>
                  {ADDITIONAL_CHARGES.map((row) => (
                    <tr key={row.item}>
                      <th scope="row" style={{ width: 170, minWidth: 140 }}>{row.item}</th>
                      <td>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Commercial Terms */}
        <div className="ta-card" style={{ padding: 24 }}>
          <h2 className="ta-spec-heading">Commercial Terms &amp; Tax Information</h2>
          <ul className="ta-info-list">
            <li>
              <span className="ta-info-bullet">✓</span>
              <span>Non-refundable and non-returnable after dispatch, subject to applicable law and warranty or defective / incorrect supply remedies. SIM/data charges are always separate.</span>
            </li>
            <li>
              <span className="ta-info-bullet">✓</span>
              <span>Compatibility, payment and dispatch schedule to be confirmed. Tax split as per place of supply (GSTIN: 23ABICS6843F1Z9 • Hardware HSN: 85269190 • Software SAC: 998319).</span>
            </li>
            <li>
              <span className="ta-info-bullet">✓</span>
              <span>Signimus Technologies Private Limited — Scheme 114, Indore, Madhya Pradesh 452010, India.</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

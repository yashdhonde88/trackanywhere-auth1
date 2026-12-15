import { useState } from "react";
import { Link } from "react-router-dom";

const DESKTOP_KPI_TILES = [
  { label: "USERS", value: "0", bg: "#3f51b5" },
  { label: "VEHICLES", value: "2", bg: "#0097a7" },
  { label: "RUNNING", value: "1", bg: "#43a047" },
  { label: "STOPPED", value: "1", bg: "#d32f2f" },
  { label: "OVERSPEED", value: "1", bg: "#f57c00" }
];

const PORTAL_PILLS = [
  "Real-time Tracking",
  "Secure & Reliable",
  "Instant Alerts",
  "Powerful Analytics"
];

const DESKTOP_SCREENS = [
  {
    id: "map",
    tab: "Live Map Console",
    url: "https://hatracking.com/ — Desktop Map & Vehicle Workspace",
    img: "/fleet-management/hatracking-desktop-map.png",
    alt: "HA Tracking Desktop Live Map Workspace"
  },
  {
    id: "tractor",
    tab: "Tractor Acre Calculator",
    url: "https://hatracking.com/ — Tractor Acre & Plowing Calculator",
    img: "/fleet-management/hatracking-desktop-tractor.png",
    alt: "HA Tracking Desktop Tractor Acre and Plowing Calculator"
  },
  {
    id: "reports",
    tab: "Desktop Reports Console",
    url: "https://hatracking.com/reports — Fleet Reports & Playback Suite",
    img: "/fleet-management/hatracking-desktop-reports.png",
    alt: "HA Tracking Desktop Reports Panel"
  },
  {
    id: "login",
    tab: "Web Portal Login",
    url: "https://hatracking.com/login — Smart Tracking Solution Portal",
    img: "/fleet-management/hatracking-desktop-login.jpg",
    alt: "HA Tracking Desktop Web Portal Login Page"
  },
  {
    id: "live",
    tab: "Live Web Portal (hatracking.com)",
    url: "https://hatracking.com/",
    alt: "HA Tracking Live Desktop Portal"
  }
];

const DESKTOP_MODULES = [
  {
    id: "map",
    tab: "Desktop Map",
    title: "Widescreen Live Map & Persistent Left Sidebar",
    summary:
      "Full desktop command center pairing an always-visible vehicle drawer on the left with a multi-vehicle live India map and top 5-tile KPI strip.",
    items: [
      "Top desktop status strip: Users (0), Vehicles (2), Running (1), Stopped (1), Overspeed (1)",
      "Persistent left sidebar with Search Devices, All Statuses filter, Sort: Default, Map checkbox, Edit/Draw icon, and + Add Device",
      "Vehicle telemetry rows showing IND plates (TRACTOR-1, CAR 1), speed (km/h), trip odometer (km), timestamp, ignition, battery, and signal bars",
      "Right floating map toolbar: Zoom (+/-), Compass orientation, Layers switcher, Center on vehicle, Quick Search, Polygon Geofences, Alerts bell, and Route Replay"
    ]
  },
  {
    id: "reports",
    tab: "Reports Console",
    title: "Dedicated Desktop Reports Workspace (10 Modules)",
    summary:
      "Side-by-side desktop reporting panel with left report navigation, top device/group/period filters, and structured result tables.",
    items: [
      "Navigation menu: Combined, Events, Trips, Stops, Summary, Chart, Replay, Positions, Logs, and Scheduled Reports",
      "Filter bar for selecting Devices (e.g. TRACTOR-1), Vehicle Groups, and Date Period (Today or custom range) with one-click SHOW trigger",
      "Clean tabular output columns (Vehicle Number, Fix Time, Type) with instant playback and audit visibility",
      "Built for desktop dispatchers reviewing multi-vehicle daily trips, stop durations, overspeed alerts, and scheduled exports"
    ]
  },
  {
    id: "tractor",
    tab: "Tractor Calculator",
    title: "Tractor Acre & Plowing Calculator (Field Area Billing)",
    summary:
      "Built-in agricultural workflow directly on the desktop map for live field area measurement and instant farmer billing.",
    items: [
      "Live field area readouts in Acres, Bigha, and Hectares (Ha) alongside Elapsed Time (HH:MM:SS), Distance (km), and Speed (km/h)",
      "One-click Start Plowing and reset controls right inside the TRACTOR-1 modal overlay",
      "Implement / Plough Width (Swath) presets such as 7 ft (2.13 m) - 9-Tine Cultivator (Standard / Most Common)",
      "Client Billing & Charge Calculation with Farmer / Client Name, Rate per Acre (e.g. ₹800), Copy Bill, and Send WhatsApp Bill actions"
    ]
  },
  {
    id: "dashboard",
    tab: "Dashboard",
    title: "Cloud Fleet Dashboard, Commands & Compliance",
    summary:
      "Centralized cloud management from desktop browsers for alerts, drivers, maintenance, geofences, and remote immobilization.",
    items: [
      "Cloud Fleet Telematics Network with 99.9% Uptime Active monitoring badge",
      "Remote engine cut-off and engine resume commands from the web portal",
      "Geofences, driver assignments, vehicle groups, calendars, and computed attributes",
      "Maintenance schedules, instant event notifications, and device hardware connection diagnostics"
    ]
  },
  {
    id: "account",
    tab: "Portal & Account",
    title: "HA Tracking Desktop Login, Multi-User & Support",
    summary:
      "Role-based email and password web portal with multi-language support, QR onboarding, and live sharing controls.",
    items: [
      "Secure desktop portal login at hatracking.com (Email, Password with visibility toggle, Privacy Policy, QR code quick access)",
      "Multi-language interface selector (English and regional presets) and multi-user sub-account management",
      "Revocable live tracking Share Links for dispatch partners and consignees",
      "Direct support channel at info@hatracking.com plus TrackAnywhere hardware & SIM recharge management"
    ]
  }
];

const FEATURE_CARDS = [
  {
    title: "Smart Tracking Solution Portal",
    description:
      "Dedicated HA Tracking desktop login portal delivering Advanced Real-Time GPS Tracking & Asset Management with 99.9% network uptime."
  },
  {
    title: "Widescreen Map + Sidebar View",
    description:
      "Monitor IND license plate cards, ignition, speed, battery, and GSM signal on the left while viewing moving icons across the full India map."
  },
  {
    title: "Tractor Acre & Plowing Billing",
    description:
      "Measure field plowing in Acres, Bigha, and Hectares using implement swath widths (9-Tine Cultivator) and generate WhatsApp farmer bills."
  },
  {
    title: "10 Desktop Reporting Modules",
    description:
      "Switch cleanly between Combined, Events, Trips, Stops, Summary, Chart, Replay, Positions, Logs, and Scheduled Reports filtered by Device or Group."
  },
  {
    title: "Real-Time Alerts & Engine Cut",
    description:
      "Instant overspeed, geofence entry/exit, ignition, and power-cut alerts paired with remote engine stop/resume controls."
  },
  {
    title: "Multi-User, QR & Live Sharing",
    description:
      "Manage dispatch operators, share temporary tracking links, track device SIM validity, and switch portal languages seamlessly."
  }
];

const REFERENCE_GALLERY = [
  {
    title: "1. Live Desktop Map & Left Vehicle Sidebar",
    desc: "Wide desktop command center showing the 5 live KPI tiles (0 Users, 2 Vehicles, 1 Running, 1 Stopped, 1 Overspeed), IND TRACTOR-1 and CAR 1 cards, right map tools, and Map / Reports / Dashboard / Account navigation.",
    img: "/fleet-management/hatracking-desktop-map.png",
    alt: "HA Tracking Desktop Map and Vehicle List Reference"
  },
  {
    title: "2. Desktop Reports Workspace",
    desc: "Full desktop reporting layout with Combined, Events, Trips, Stops, Summary, Chart, Replay, Positions, Logs, and Scheduled Reports on the left and Device / Groups / Period filters above the data grid.",
    img: "/fleet-management/hatracking-desktop-reports.png",
    alt: "HA Tracking Desktop Reports Screen Reference"
  },
  {
    title: "3. Tractor Acre & Plowing Calculator",
    desc: "Interactive agricultural field area tracker overlay inside the desktop map for Acres / Bigha / Ha measurement, implement swath selection (7 ft 9-Tine Cultivator), ₹800/acre billing, and WhatsApp bill sharing.",
    img: "/fleet-management/hatracking-desktop-tractor.png",
    alt: "HA Tracking Desktop Tractor Acre Calculator Reference"
  },
  {
    title: "4. HA Tracking Web Portal Login (hatracking.com)",
    desc: "Desktop authentication screen highlighting Smart Tracking Solution, Advanced Real-Time GPS Tracking & Asset Management, 99.9% uptime status bar, info@hatracking.com contact, language menu, and Email/Password sign-in.",
    img: "/fleet-management/hatracking-desktop-login.jpg",
    alt: "HA Tracking Desktop Web Login Screen Reference"
  }
];

export default function FleetManagementPage() {
  const [previewMode, setPreviewMode] = useState("map");
  const [activeTab, setActiveTab] = useState("map");

  const activeScreen =
    DESKTOP_SCREENS.find((s) => s.id === previewMode) || DESKTOP_SCREENS[0];
  const selectedModule =
    DESKTOP_MODULES.find((m) => m.id === activeTab) || DESKTOP_MODULES[0];

  return (
    <section className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          &larr; Back to Home
        </Link>

        {/* Hero Section */}
        <div className="ta-card" style={{ padding: 28, marginBottom: 28 }}>
          <div className="ta-ht-badge">
            <span className="ta-ht-dot" aria-hidden="true" />
            <span>HA TRACKING • GPS &amp; TELEMATICS DESKTOP PLATFORM (hatracking.com)</span>
          </div>

          <h1 className="ta-page-title">
            Advanced Real-Time GPS Tracking &amp; Fleet Management
          </h1>
          <p className="ta-page-subtitle" style={{ maxWidth: 900, marginBottom: 18 }}>
            HA Tracking is a company specializing in geolocation and GPS tracking solutions. We
            offer technology solutions that enable individuals and businesses to track, secure, and
            manage their vehicles and assets in real time using reliable and accessible tracking
            systems — built for wide-screen desktop dispatch and control rooms.
          </p>

          <div className="ta-use-tags" style={{ marginBottom: 20 }}>
            {PORTAL_PILLS.map((pill) => (
              <span key={pill} className="ta-use-tag">
                {pill}
              </span>
            ))}
            <span className="ta-cat-badge">Cloud Fleet Telematics Network • 99.9% Uptime Active</span>
            <span className="ta-use-tag">Support: info@hatracking.com</span>
          </div>

          {/* 5-Tile Live Desktop KPI Strip */}
          <div className="ta-kpi-strip" aria-label="HA Tracking Desktop Status Overview Bar">
            {DESKTOP_KPI_TILES.map((tile) => (
              <div key={tile.label} className="ta-kpi-tile" style={{ background: tile.bg }}>
                <div className="ta-kpi-num">{tile.value}</div>
                <div className="ta-kpi-lbl">{tile.label}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            <a
              href="https://hatracking.com/"
              target="_blank"
              rel="noreferrer"
              className="ta-btn-orange"
            >
              Open Desktop Web Portal &#8599;
            </a>
            <a
              href="https://wa.me/918225998112?text=Hi!%20I%20want%20login%20and%20demo%20access%20for%20the%20HA%20Tracking%20Desktop%20Fleet%20Management%20platform."
              target="_blank"
              rel="noreferrer"
              className="ta-btn-primary"
            >
              Request Portal Demo / Login
            </a>
            <Link to="/products" className="ta-btn-outline">
              Compatible GPS Hardware
            </Link>
            <Link to="/tracking-app" className="ta-btn-outline">
              Mobile Tracking App View
            </Link>
          </div>
        </div>

        {/* Interactive Widescreen Desktop Viewer */}
        <div className="ta-card" style={{ padding: 22, marginBottom: 28 }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
              marginBottom: 16
            }}
          >
            <div>
              <h2 className="ta-banner-title" style={{ marginBottom: 4 }}>
                Desktop View Workspace Preview
              </h2>
              <p className="ta-banner-desc">
                Switch between the live India fleet map, tractor acre billing calculator, reports
                console, portal login, or interactive hatracking.com web portal.
              </p>
            </div>
          </div>

          <div className="ta-ht-switch" style={{ marginBottom: 16 }}>
            {DESKTOP_SCREENS.map((screen) => (
              <button
                key={screen.id}
                type="button"
                onClick={() => setPreviewMode(screen.id)}
                className={`ta-ht-switch-btn ${previewMode === screen.id ? "active" : ""}`}
              >
                {screen.tab}
              </button>
            ))}
          </div>

          <div className="ta-ht-desktop-box">
            <div className="ta-ht-browser-bar">
              <div className="ta-ht-browser-dots" aria-hidden="true">
                <span style={{ background: "#ef4444" }} />
                <span style={{ background: "#f59e0b" }} />
                <span style={{ background: "#22c55e" }} />
              </div>
              <div className="ta-ht-browser-url">{activeScreen.url}</div>
              <span className="ta-cat-badge">Desktop View</span>
            </div>

            {activeScreen.id === "live" ? (
              <iframe
                src="https://hatracking.com/"
                title={activeScreen.alt}
                className="ta-ht-desktop-iframe"
                loading="lazy"
              />
            ) : (
              <img
                src={activeScreen.img}
                alt={activeScreen.alt}
                className="ta-ht-desktop-img"
              />
            )}
          </div>
        </div>

        {/* Interactive Desktop Modules Breakdown */}
        <div className="ta-card ta-spec-card">
          <div
            className="ta-detail-tabs"
            style={{ marginTop: 0 }}
            role="tablist"
            aria-label="Fleet Management Desktop Sections"
          >
            {DESKTOP_MODULES.map((mod) => (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={activeTab === mod.id}
                onClick={() => setActiveTab(mod.id)}
                className={`ta-detail-tab-btn ${activeTab === mod.id ? "active" : ""}`}
                style={
                  activeTab === mod.id
                    ? { background: "#ff7f00", borderColor: "#ff7f00", color: "#ffffff" }
                    : undefined
                }
              >
                {mod.tab}
              </button>
            ))}
          </div>

          <h2 className="ta-banner-title" style={{ marginBottom: 6 }}>
            {selectedModule.title}
          </h2>
          <p className="ta-banner-desc" style={{ marginBottom: 16 }}>
            {selectedModule.summary}
          </p>
          <ul className="ta-feat-list">
            {selectedModule.items.map((item) => (
              <li key={item}>
                <span className="ta-feat-check" style={{ color: "#ff7f00" }}>
                  &#10003;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* All Extracted Features Grid */}
        <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
          What You Get Inside HA Tracking Desktop Fleet Management
        </h2>
        <div className="ta-ht-modules-grid">
          {FEATURE_CARDS.map((card) => (
            <div key={card.title} className="ta-card" style={{ padding: 20 }}>
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                {card.title}
              </h3>
              <p className="ta-banner-desc">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Desktop Interface Reference Gallery (2x2 Landscape Cards) */}
        <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
          Desktop Interface Reference Screens
        </h2>
        <div className="ta-ht-ref-grid">
          {REFERENCE_GALLERY.map((ref) => (
            <div key={ref.title} className="ta-card" style={{ padding: 18 }}>
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                {ref.title}
              </h3>
              <p className="ta-banner-desc" style={{ marginBottom: 14 }}>
                {ref.desc}
              </p>
              <img src={ref.img} alt={ref.alt} className="ta-ht-desktop-ref-img" />
            </div>
          ))}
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
            <h2 className="ta-banner-title">Launch Desktop Fleet Management Today</h2>
            <p className="ta-banner-desc" style={{ marginTop: 4 }}>
              Sign in at hatracking.com (contact info@hatracking.com) or pair any TrackAnywhere GPS
              hardware unit.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a
              href="https://hatracking.com/"
              target="_blank"
              rel="noreferrer"
              className="ta-btn-orange"
            >
              Launch hatracking.com &#8599;
            </a>
            <Link to="/pricing" className="ta-btn-outline">
              View Bulk Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";

const KPI_TILES = [
  { label: "USERS", value: "0", bg: "#3f51b5" },
  { label: "VEHICLES", value: "2", bg: "#0097a7" },
  { label: "RUNNING", value: "0", bg: "#43a047" },
  { label: "STOPPED", value: "2", bg: "#d32f2f" },
  { label: "OVERSPEED", value: "0", bg: "#f57c00" }
];

const APP_SECTIONS = [
  {
    id: "map",
    tab: "Map",
    title: "Live Fleet Map & Map Controls",
    summary: "Real-time India map view with vehicle icons, status tiles, and quick map tools.",
    items: [
      "Top live status bar: Users, Vehicles, Running, Stopped, Overspeed",
      "Vehicle markers with direction and vehicle type icons (Car, Tractor, Truck, Bus)",
      "Zoom (+ / -), compass orientation reset, and live center-on-vehicle button",
      "Map layers switcher, quick device search, geofence overlay, alerts bell, and route replay"
    ]
  },
  {
    id: "vehicles",
    tab: "Vehicles",
    title: "Vehicles List & Live Telemetry Cards",
    summary: "Searchable vehicle drawer with Indian license plate badges and live device health.",
    items: [
      "Search Devices bar, All Statuses filter, Sort: Default selector, Map toggle, and quick Add (+)",
      "Indian number plate display (e.g. IND | TRACTOR-1, IND | CAR 1)",
      "Live status pill (Moving / Stopped) with current speed in km/h",
      "Odometer / trip distance (km), last update timestamp, ignition status, battery, and signal bars"
    ]
  },
  {
    id: "reports",
    tab: "Reports",
    title: "Complete Reporting & Playback Suite",
    summary: "10 built-in reporting modules extracted from Hatracking for trips, stops, and events.",
    items: [
      "Combined Report, Route / Positions Report, and Replay Playback",
      "Trips Report, Stops Report, Summary Report, and Daily Summary",
      "Events Report (Overspeed, Ignition, Geofence) and Chart Report",
      "Audit Report, Scheduled Reports, and Excel / file export"
    ]
  },
  {
    id: "dashboard",
    tab: "Dashboard",
    title: "Fleet Dashboard, Geofences & Commands",
    summary: "Centralized control panel for alerts, drivers, maintenance, and remote immobilization.",
    items: [
      "Add Users, Devices, Preferences, Notifications, and Account management",
      "Geofences, Vehicle Groups, Calendars, Maintenance rules, and Drivers",
      "Saved Commands & Remote Immobilization (Engine Stop / Engine Resume)",
      "Announcements, Dashboard Statistics, and Contact & Support center"
    ]
  },
  {
    id: "account",
    tab: "Account",
    title: "Account, Multi-User, Sharing & Recharge",
    summary: "Manage users, tracking share links, device recharges, and active subscriptions.",
    items: [
      "Multi-user management (Users) and user preferences",
      "Temporary or revocable Live Share Links (SharePage)",
      "Device Recharge & Recharge History tracking",
      "Subscription Plans management and network status tools"
    ]
  }
];

const FEATURE_CARDS = [
  {
    title: "Map & Live Status KPIs",
    description:
      "Color-coded status bar at the top tracks Users, Vehicles, Running, Stopped, and Overspeed counts in real time above the map."
  },
  {
    title: "Indian Plate & Telemetry Cards",
    description:
      "Each vehicle card highlights its IND registration plate, current speed, trip distance, timestamp, ignition state, battery, and signal strength."
  },
  {
    title: "10+ Reports & Route Replay",
    description:
      "Generate Combined, Route, Trips, Stops, Summary, Daily, Chart, Events, Audit, and Scheduled reports with visual Route Replay."
  },
  {
    title: "Remote Engine Stop & Resume",
    description:
      "Send remote cut-off and resume commands directly from the app to protect commercial trucks, cars, tractors, and rental fleets."
  },
  {
    title: "Geofences, Drivers & Maintenance",
    description:
      "Create map geofences, assign drivers, organize vehicle groups, set service maintenance rules, and trigger instant notifications."
  },
  {
    title: "Recharge, Plans & Live Share",
    description:
      "Check subscription plans, track recharge history, and share live tracking access links securely with customers or team members."
  }
];

export default function TrackingAppPage() {
  const [previewMode, setPreviewMode] = useState("map");
  const [activeTab, setActiveTab] = useState("map");

  const selectedTabInfo = APP_SECTIONS.find((s) => s.id === activeTab) || APP_SECTIONS[0];

  const handleSelectModule = (tabId) => {
    setActiveTab(tabId);
    if (tabId === "map" || tabId === "vehicles" || tabId === "dashboard") {
      setPreviewMode(tabId);
    } else if (tabId === "account") {
      setPreviewMode("login");
    }
  };

  return (
    <section className="ta-products-wrap">
      <div className="ta-products-container">
        <Link to="/" className="ta-back-link">
          ← Back to Home
        </Link>

        {/* Hero Section */}
        <div className="ta-ht-hero">
          <div>
            <div className="ta-ht-badge">
              <span className="ta-ht-dot" aria-hidden="true" />
              <span>Hatracking GPS Tracking • hatracking.com</span>
            </div>

            <h1 className="ta-page-title">Hatracking GPS Tracking App</h1>
            <p className="ta-page-subtitle" style={{ marginBottom: 16 }}>
              Powered by Traccar cloud telematics (<strong>hatracking.com</strong>), the Hatracking Tracking App gives you live fleet visibility across India with instant status KPIs, Indian plate telemetry cards, 10+ report modules, geofencing, and remote engine cut commands.
            </p>

            {/* 5-Tile Live KPI Bar matching Hatracking UI */}
            <div className="ta-kpi-strip" aria-label="Hatracking Status Overview Bar">
              {KPI_TILES.map((tile) => (
                <div key={tile.label} className="ta-kpi-tile" style={{ background: tile.bg }}>
                  <div className="ta-kpi-num">{tile.value}</div>
                  <div className="ta-kpi-lbl">{tile.label}</div>
                </div>
              ))}
            </div>

            <div className="ta-cta-row" style={{ marginBottom: 20 }}>
              <a
                href="https://hatracking.com/"
                target="_blank"
                rel="noreferrer"
                className="ta-btn-orange"
              >
                Open Hatracking App ↗
              </a>
              <a
                href="https://wa.me/918225998112?text=Hi!%20I%20want%20login%20and%20demo%20access%20for%20the%20Hatracking%20GPS%20Tracking%20App."
                target="_blank"
                rel="noreferrer"
                className="ta-btn-primary"
              >
                Request Login / Demo
              </a>
              <Link to="/products" className="ta-btn-outline">
                Compatible GPS Devices
              </Link>
            </div>

            <div className="ta-card" style={{ padding: 20, marginBottom: 16 }}>
              <div className="ta-use-label" style={{ marginBottom: 10 }}>
                App Navigation Modules
              </div>
              <div className="ta-detail-tabs" style={{ marginTop: 0, marginBottom: 14, paddingBottom: 10 }} role="tablist" aria-label="Hatracking App Navigation Tabs">
                {APP_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === sec.id}
                    onClick={() => handleSelectModule(sec.id)}
                    className={`ta-detail-tab-btn ${activeTab === sec.id ? "active" : ""}`}
                    style={
                      activeTab === sec.id
                        ? { background: "#ff7f00", borderColor: "#ff7f00", color: "#ffffff", padding: "7px 14px", fontSize: "0.82rem" }
                        : { padding: "7px 14px", fontSize: "0.82rem" }
                    }
                  >
                    {sec.tab}
                  </button>
                ))}
              </div>

              <h2 className="ta-banner-title" style={{ fontSize: "1.1rem", marginBottom: 6 }}>
                {selectedTabInfo.title}
              </h2>
              <p className="ta-banner-desc" style={{ marginBottom: 12 }}>
                {selectedTabInfo.summary}
              </p>
              <ul className="ta-feat-list" style={{ marginBottom: 0 }}>
                {selectedTabInfo.items.map((item) => (
                  <li key={item}>
                    <span className="ta-feat-check" style={{ color: "#ff7f00" }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ta-card" style={{ padding: 16 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                <span className="ta-use-tag">Real-time Tracking</span>
                <span className="ta-use-tag">Secure &amp; Reliable</span>
                <span className="ta-use-tag">Instant Alerts</span>
                <span className="ta-use-tag">Powerful Analytics</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 8, fontSize: "0.8rem" }}>
                <span className="ta-banner-desc">Cloud Fleet Network • 99.9% Uptime • info@hatracking.com</span>
                <Link to="/fleet-management" className="ta-back-link" style={{ marginBottom: 0, fontSize: "0.8rem" }}>
                  Desktop Console →
                </Link>
              </div>
            </div>
          </div>

          {/* Interactive App Screen & Live Portal Viewer */}
          <div className="ta-card ta-ht-preview-card">
            <div className="ta-ht-switch">
              <button
                type="button"
                onClick={() => setPreviewMode("map")}
                className={`ta-ht-switch-btn ${previewMode === "map" ? "active" : ""}`}
              >
                Live Map Screen
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("vehicles")}
                className={`ta-ht-switch-btn ${previewMode === "vehicles" ? "active" : ""}`}
              >
                Vehicles Drawer
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("dashboard")}
                className={`ta-ht-switch-btn ${previewMode === "dashboard" ? "active" : ""}`}
              >
                Dashboard Menu
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("login")}
                className={`ta-ht-switch-btn ${previewMode === "login" ? "active" : ""}`}
              >
                App Login Screen
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode("live")}
                className={`ta-ht-switch-btn ${previewMode === "live" ? "active" : ""}`}
              >
                Live Portal (hatracking.com)
              </button>
            </div>

            <div className="ta-ht-screen-box">
              {previewMode === "map" && (
                <img
                  src="/tracking-app/hatracking-map.jpg"
                  alt="Hatracking Live Map Interface"
                  className="ta-ht-screen-img"
                />
              )}
              {previewMode === "vehicles" && (
                <img
                  src="/tracking-app/hatracking-vehicles.png"
                  alt="Hatracking Vehicles and Telemetry List"
                  className="ta-ht-screen-img"
                />
              )}
              {previewMode === "dashboard" && (
                <img
                  src="/tracking-app/hatracking-dashboard.png"
                  alt="Hatracking Dashboard Drawer Menu"
                  className="ta-ht-screen-img"
                />
              )}
              {previewMode === "login" && (
                <img
                  src="/tracking-app/hatracking-login.jpg"
                  alt="HA Tracking App Login Screen"
                  className="ta-ht-screen-img"
                />
              )}
              {previewMode === "live" && (
                <iframe
                  src="https://hatracking.com/"
                  title="Hatracking Live Portal"
                  className="ta-ht-screen-iframe"
                  loading="lazy"
                />
              )}
            </div>
          </div>
        </div>

        {/* All Extracted Features Grid */}
        <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
          What You Get Inside Hatracking
        </h2>
        <div className="ta-ht-modules-grid">
          {FEATURE_CARDS.map((card) => (
            <div key={card.title} className="ta-card" style={{ padding: 20 }}>
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>{card.title}</h3>
              <p className="ta-banner-desc">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Reference Screenshots Side by Side */}
        <h2 className="ta-spec-heading" style={{ marginBottom: 16 }}>
          Hatracking Interface Reference
        </h2>
        <div className="ta-ht-ref-grid">
          <div className="ta-card ta-ht-ref-card">
            <div className="ta-ht-ref-copy">
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                1. Live Map &amp; Status Overview
              </h3>
              <p className="ta-banner-desc" style={{ marginBottom: 0 }}>
                Displays live USERS, VEHICLES, RUNNING, STOPPED, and OVERSPEED counters, vehicle markers across India, map layer controls, geofence/alert shortcuts, and the 5-tab bottom bar (Map, Vehicles, Reports, Dashboard, Account).
              </p>
            </div>
            <img
              src="/tracking-app/hatracking-map.jpg"
              alt="Hatracking Map View Reference"
              className="ta-ht-ref-img"
            />
          </div>

          <div className="ta-card ta-ht-ref-card">
            <div className="ta-ht-ref-copy">
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                2. Device Search &amp; Vehicle Telemetry Drawer
              </h3>
              <p className="ta-banner-desc" style={{ marginBottom: 0 }}>
                Includes Search Devices, status dropdown, sorting, Map toggle, IND license plate tags (TRACTOR-1, CAR 1), moving speed, odometer distance, update time, ignition icon, battery, and signal indicators.
              </p>
            </div>
            <img
              src="/tracking-app/hatracking-vehicles.png"
              alt="Hatracking Vehicles Drawer Reference"
              className="ta-ht-ref-img"
            />
          </div>

          <div className="ta-card ta-ht-ref-card">
            <div className="ta-ht-ref-copy">
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                3. HA Tracking Login &amp; Access Portal
              </h3>
              <p className="ta-banner-desc" style={{ marginBottom: 0 }}>
                Features Real-time Tracking, Secure &amp; Reliable, Instant Alerts, and Powerful Analytics highlights alongside QR quick access, English language selector, Email &amp; Password sign-in, Privacy Policy, and info@hatracking.com support.
              </p>
            </div>
            <img
              src="/tracking-app/hatracking-login.jpg"
              alt="HA Tracking App Login Reference"
              className="ta-ht-ref-img"
            />
          </div>

          <div className="ta-card ta-ht-ref-card">
            <div className="ta-ht-ref-copy">
              <h3 className="ta-product-title" style={{ fontSize: "1.05rem" }}>
                4. Dashboard &amp; Fleet Settings Drawer
              </h3>
              <p className="ta-banner-desc" style={{ marginBottom: 0 }}>
                Full management drawer with quick links for Add Users, Devices, Preferences, Notifications, Account, Geofences, Groups, Calendars, Maintenance, Drivers, Saved Commands, Announcement, and Contact &amp; Support.
              </p>
            </div>
            <img
              src="/tracking-app/hatracking-dashboard.png"
              alt="Hatracking Dashboard Menu Reference"
              className="ta-ht-ref-img"
            />
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="ta-card" style={{ padding: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div>
            <h2 className="ta-banner-title">Start Tracking on Hatracking Today</h2>
            <p className="ta-banner-desc" style={{ marginTop: 4 }}>
              Log into hatracking.com or pair any TrackAnywhere 4G / 2G / Machine GPS device.
            </p>
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            <a href="https://hatracking.com/" target="_blank" rel="noreferrer" className="ta-btn-orange">
              Launch hatracking.com ↗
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

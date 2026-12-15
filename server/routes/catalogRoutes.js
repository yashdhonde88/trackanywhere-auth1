import express from "express";

const router = express.Router();

const PRICING_SLABS = [
  { id: "1-50", quantity: "1–50", minQty: 1, maxQty: 50, hardwareUnit: 2000, softwareUnitYr: 300, benefits: "Standard software" },
  { id: "51-100", quantity: "51–100", minQty: 51, maxQty: 100, hardwareUnit: 1450, softwareUnitYr: 250, benefits: "Reduced renewal rate" },
  { id: "101-150", quantity: "101–150", minQty: 101, maxQty: 150, hardwareUnit: 1400, softwareUnitYr: 200, benefits: "Software branding available" },
  { id: "151-200", quantity: "151–200", minQty: 151, maxQty: 200, hardwareUnit: 1350, softwareUnitYr: 150, benefits: "Free branding + agreed features*" },
  { id: "201-250", quantity: "201–250", minQty: 201, maxQty: 250, hardwareUnit: 1300, softwareUnitYr: 100, benefits: "Free branding + agreed features*" },
  { id: "251+", quantity: "Above 250", minQty: 251, maxQty: null, hardwareUnit: null, softwareUnitYr: null, benefits: "Tailored partner package*" }
];

const ADDITIONAL_CHARGES = [
  { item: "SIM / recharge", detail: "₹650 + GST/device for normal GPS data; dashcam/high-data at actuals." },
  { item: "Delivery", detail: "Indicative ₹140; final amount depends on quantity." },
  { item: "Software (51 devices)", detail: "₹12,750/year + applicable GST. SAC 998319 (indicative)." },
  { item: "Setup / installation", detail: "Not included; wiring, sensors, relays and accessories extra." },
  { item: "Printers / billing machines", detail: "Quoted separately by paper width, quality and model." }
];

const PRODUCTS = [
  {
    id: "ta-133",
    model: "TA-133",
    name: "TA-133 4G LTE GPS Tracker",
    category: "4G LTE Vehicle Trackers",
    tagline: "Reliable Vehicle Tracking for Personal & Commercial Fleets",
    image: "/products/ta-133.jpg",
    sections: ["Cars", "Bikes", "Trucks", "Logistics", "School Bus", "Taxi/Rental", "JCB / Heavy"],
    suitableFor: [
      "Cars & SUVs",
      "Bikes & Scooters",
      "Trucks & Logistics",
      "Tractors & Farm Vehicles",
      "Cranes & Heavy Equipment",
      "JCB / Construction"
    ],
    features: [
      "Live GPS Tracking",
      "Ignition On/Off Alert",
      "Overspeed Alert",
      "Route History & Playback",
      "Remote Engine Cut (Optional)",
      "Anti-Theft & Power Cut Alert"
    ],
    parameters: [
      { label: "Device Name", value: "4G LTE GPS Tracker" },
      { label: "Model", value: "TA-133" },
      { label: "Features", value: "Live tracking, ignition alert, route playback & optional engine cut" },
      { label: "Device Dimension", value: "72 × 30 × 14 mm" },
      { label: "Device Weight", value: "≈ 30 g" },
      { label: "Network / Quad Band", value: "4G LTE (Cat1) / GSM (Fallback)" },
      { label: "GNSS", value: "GPS / BDS" },
      { label: "GPS Accuracy", value: "< 5 meters CEP" },
      { label: "Voltage Input", value: "9 – 90 V DC" },
      { label: "Operating Temperature", value: "-20°C to +70°C" },
      { label: "Protocol", value: "GT06" },
      { label: "Suitable For", value: "Cars & SUVs, Bikes & Scooters, Trucks & Logistics, Tractors, Cranes & JCB" }
    ],
    functions: [
      { name: "Live GPS Tracking", description: "Continuous real-time position tracking for personal vehicles and commercial fleets." },
      { name: "4G LTE (Cat1) + GSM Fallback", description: "Fast 4G LTE positioning service with automatic GSM fallback coverage." },
      { name: "Ignition On/Off Alert", description: "Monitors ignition status and alerts when the vehicle engine is turned on or off." },
      { name: "Overspeed Alert", description: "Sends an immediate warning when vehicle speed crosses your configured limit." },
      { name: "Route History & Playback", description: "Check past travel routes, stops, and trip timelines to optimize operations." },
      { name: "Remote Engine Cut (Optional)", description: "Remotely immobilize vehicle engine via platform or app (optional relay & compatibility required)." },
      { name: "Anti-Theft & Power Cut Alert", description: "Detects external power disconnection and triggers instant anti-theft notifications." },
      { name: "Wide Voltage (9 – 90 V DC)", description: "Supports bikes, cars, trucks, tractors, cranes, and heavy construction equipment." }
    ]
  },
  {
    id: "ta-57-gt06",
    model: "TA-57 GT06",
    name: "TA-57 GT06 4G GPS Tracker",
    category: "4G LTE Vehicle Trackers",
    tagline: "Advanced vehicle GPS terminal",
    image: "/products/ta-57-gt06.jpg",
    sections: ["Cars", "Trucks", "Logistics", "School Bus", "Taxi/Rental"],
    suitableFor: [
      "Cars & Corporate Fleets",
      "Trucks & Commercial Logistics",
      "School & College Buses",
      "Taxi & Rental Fleets"
    ],
    features: [
      "GPS + BDS + LBS",
      "Harsh braking",
      "Harsh acceleration",
      "Harsh cornering",
      "Geofence alerts",
      "Vehicle battery detection"
    ],
    parameters: [
      { label: "Device Name", value: "4G GPS Tracker (Advanced Vehicle Terminal)" },
      { label: "Model", value: "TA-57 GT06" },
      { label: "Features", value: "Driving behaviour alerts, geofencing & battery detection" },
      { label: "Device Dimension", value: "80 × 31 × 13 mm" },
      { label: "Device Weight", value: "28 g" },
      { label: "Network", value: "4G" },
      { label: "Positioning / GNSS", value: "GPS + BDS + LBS" },
      { label: "Voltage Input", value: "9–90 V DC" },
      { label: "Protection Rating", value: "IPX4" },
      { label: "Interface", value: "TTL interface optional" },
      { label: "Engine Cut-off", value: "Relay required for cut-off" },
      { label: "Protocol", value: "GT06" }
    ],
    functions: [
      { name: "GPS + BDS + LBS Positioning", description: "Multi-mode positioning combining GPS, BeiDou satellites, and LBS cell tower fallback." },
      { name: "Harsh Braking Alert", description: "Detects sudden braking events to monitor driver safety and reduce maintenance costs." },
      { name: "Harsh Acceleration Alert", description: "Tracks rapid acceleration events to curb aggressive driving and fuel waste." },
      { name: "Harsh Cornering Alert", description: "Flags sharp high-speed turns to protect cargo, passengers, and fleet vehicles." },
      { name: "Geofence Alerts", description: "Set virtual geofence boundaries and receive instant entry or exit alerts via platform or app." },
      { name: "Vehicle Battery Detection", description: "Continuously monitors vehicle battery status to warn against low voltage or tampering." },
      { name: "Remote Cut-off (Relay Required)", description: "Supports remote fuel/power immobilization when wired with a compatible relay." },
      { name: "TTL Interface (Optional)", description: "Optional TTL serial interface for connecting supported external vehicle accessories." }
    ]
  },
  {
    id: "ta-57",
    model: "TA-57",
    name: "TA-57 4G GPS Tracker",
    category: "4G LTE Vehicle Trackers",
    tagline: "Compact vehicle GPS tracker",
    image: "/products/ta-57.jpg",
    sections: ["Cars", "Bikes", "Trucks", "Logistics", "School Bus", "Taxi/Rental"],
    suitableFor: [
      "Cars & SUVs",
      "Bikes & Scooters",
      "Trucks & Logistics",
      "School Buses & Staff Vans"
    ],
    features: [
      "GPS + BeiDou",
      "Route playback",
      "Mileage statistics",
      "Overspeed warning",
      "Geofencing",
      "Remote restart"
    ],
    parameters: [
      { label: "Device Name", value: "Compact Vehicle 4G GPS Tracker" },
      { label: "Model", value: "TA-57" },
      { label: "Features", value: "Route playback, mileage statistics, geofencing & remote restart" },
      { label: "Device Dimension", value: "72 × 30 × 14 mm" },
      { label: "Device Weight", value: "30 g" },
      { label: "Network", value: "4G" },
      { label: "GNSS", value: "GPS + BeiDou" },
      { label: "Voltage Input", value: "9–90 V DC" },
      { label: "Power & Cut-off", value: "Power failure alert and relay cut-off optional" }
    ],
    functions: [
      { name: "GPS + BeiDou Tracking", description: "Dual-satellite positioning for accurate real-time location across urban and highway routes." },
      { name: "Route Playback", description: "Replay historical trip traces on the map to verify routes and stop durations." },
      { name: "Mileage Statistics", description: "Track daily and trip-wise distance travelled to measure vehicle utilization." },
      { name: "Overspeed Warning", description: "Alerts fleet owners when a vehicle exceeds preset speed limits." },
      { name: "Geofencing", description: "Receive entry and exit notifications whenever vehicles cross configured virtual zones." },
      { name: "Remote Restart", description: "Reboot the tracker remotely from the platform to keep device telemetry responsive." },
      { name: "Power Failure Alert (Optional)", description: "Optional alert if primary vehicle power is disconnected." },
      { name: "Relay Cut-off (Optional)", description: "Supports optional relay installation for remote engine immobilization." }
    ]
  },
  {
    id: "ta-5",
    model: "TA-5",
    name: "TA-5 4G GPS Tracker",
    category: "4G LTE Vehicle Trackers",
    tagline: "Vehicle GPS tracker",
    image: "/products/ta-5.jpg",
    sections: ["Cars", "Bikes", "Trucks", "Logistics", "School Bus", "Taxi/Rental"],
    suitableFor: [
      "Cars & SUVs",
      "Bikes & Scooters",
      "Trucks & Commercial Logistics",
      "School Buses & Rental Fleets"
    ],
    features: [
      "Live tracking",
      "Ignition alerts",
      "Movement alerts",
      "Overspeed alerts",
      "Voltage detection",
      "Mileage statistics"
    ],
    parameters: [
      { label: "Device Name", value: "4G GPS Tracker" },
      { label: "Model", value: "TA-5" },
      { label: "Features", value: "Live tracking, ignition, movement & overspeed alerts, mileage statistics" },
      { label: "Device Dimension", value: "79 × 34 × 18 mm" },
      { label: "Network", value: "4G" },
      { label: "Voltage Input", value: "9–90 V DC" },
      { label: "Relay & Power Cut", value: "Relay optional; power-cut alert requires backup battery" }
    ],
    functions: [
      { name: "Live Tracking", description: "Real-time vehicle location tracking across personal and commercial fleets." },
      { name: "Ignition Alerts", description: "Instant notifications when the vehicle engine ignition turns ON or OFF." },
      { name: "Movement Alerts", description: "Receive alerts if a parked vehicle begins moving without authorization." },
      { name: "Overspeed Alerts", description: "Sends automatic overspeed notifications when configured limits are crossed." },
      { name: "Voltage Detection", description: "Monitors vehicle electrical voltage levels across 9–90 V DC systems." },
      { name: "Mileage Statistics", description: "Summarizes trip and daily distance travelled for fleet reporting." },
      { name: "Optional Relay & Power-Cut Alert", description: "Supports optional engine cut-off relay; power-cut alert requires backup battery." }
    ]
  },
  {
    id: "ta-02",
    model: "TA-02",
    name: "TA-02 2G GPS Tracker",
    category: "2G Everyday Trackers",
    tagline: "Everyday vehicle tracking",
    image: "/products/ta-02.jpg",
    sections: ["Cars", "Bikes", "Taxi/Rental"],
    suitableFor: ["Cars", "Bikes", "Scooters", "Taxi & Rental Vehicles"],
    features: [
      "Live location",
      "Trip history",
      "Distance tracking",
      "Speed monitoring",
      "Geofencing alerts",
      "Vehicle profile"
    ],
    parameters: [
      { label: "Device Name", value: "2G GPS Tracker" },
      { label: "Model", value: "TA-02" },
      { label: "Features", value: "Everyday vehicle tracking, trip history & distance monitoring" },
      { label: "Connectivity", value: "2G connectivity" },
      { label: "Supported Vehicles", value: "Cars • Bikes • Scooters" },
      { label: "Profile Support", value: "Vehicle profile management" }
    ],
    functions: [
      { name: "Live Location", description: "Monitor everyday cars, bikes, and scooters in real time via mobile app and web dashboard." },
      { name: "Trip History", description: "Check past trips and daily movement logs for personal or rental vehicles." },
      { name: "Distance Tracking", description: "View distance travelled across trips, days, and billing periods." },
      { name: "Speed Monitoring", description: "Keep track of vehicle speed to promote safe riding and driving." },
      { name: "Geofencing Alerts", description: "Get notified when a car, bike, or scooter enters or leaves designated zones." },
      { name: "Vehicle Profile", description: "Maintain vehicle registration details and tracking logs inside a unified profile." }
    ]
  },
  {
    id: "ta-machine-gps",
    model: "TA-Machine GPS",
    name: "TA-Machine GPS",
    category: "Heavy & Equipment Trackers",
    tagline: "Equipment tracking",
    image: "/products/ta-machine-gps.jpg",
    sections: ["JCB / Heavy", "Trucks", "Logistics"],
    suitableFor: [
      "Agricultural tractors",
      "Construction equipment",
      "Commercial vehicles"
    ],
    features: [
      "Agricultural tractors",
      "Construction equipment",
      "Commercial vehicles"
    ],
    parameters: [
      { label: "Device Name", value: "Equipment Tracking GPS" },
      { label: "Model", value: "TA-Machine GPS" },
      { label: "Solution Type", value: "Equipment tracking solution" },
      { label: "Applications", value: "Agricultural tractors, Construction equipment, Commercial vehicles" },
      { label: "Specifications Note", value: "Exact model, supported features and compatibility to be confirmed." }
    ],
    functions: [
      { name: "Agricultural Tractor Tracking", description: "Track tractors across farmland and rural routes from a single dashboard." },
      { name: "Construction Equipment Tracking", description: "Monitor JCBs, excavators, and site machinery across project locations." },
      { name: "Commercial Vehicle Tracking", description: "Keep visibility over heavy commercial trucks and utility fleet vehicles." },
      { name: "Compatibility Confirmation", description: "Exact hardware specifications, supported sensors, and relay compatibility confirmed per machine." }
    ]
  },
  {
    id: "gps-dashcam-camera",
    model: "GPS Dashcam",
    name: "GPS Dashcam Camera",
    category: "Video Telematics & Dashcams",
    priceLabel: "₹12,000 + GST",
    tagline: "Road & driver-side video recording combined with live GPS location tracking",
    image: "/products/gps-dashcam.jpg",
    sections: ["Cars", "Trucks", "Logistics", "School Bus", "Taxi/Rental"],
    suitableFor: [
      "Cars & Executive Vehicles",
      "Taxi & Cab Fleets",
      "School & Staff Buses",
      "Trucks & Logistics Vehicles"
    ],
    features: [
      "Dual road & driver-side camera recording",
      "Live GPS vehicle location tracking",
      "Post-incident video footage review",
      "₹12,000 + GST (Total ₹14,160 incl. GST ₹2,160)"
    ],
    parameters: [
      { label: "Device Name", value: "GPS Dashcam Camera" },
      { label: "Category", value: "Video Telematics & Dashcams" },
      { label: "Camera Coverage", value: "Road-facing and driver-side camera" },
      { label: "Video Review", value: "Post-incident recorded footage playback" },
      { label: "Price", value: "₹12,000 + GST (GST ₹2,160 • Total ₹14,160)" },
      { label: "Suitable For", value: "Cars, Taxis, School Buses, Trucks & Logistics Fleets" }
    ],
    functions: [
      { name: "Live GPS Location", description: "Know exactly where the vehicle is in real time alongside video telematics." },
      { name: "Road & Driver-Side Recording", description: "Records both the road ahead and the driver cabin simultaneously." },
      { name: "Incident Footage Playback", description: "Review recorded video footage after any road incident or dispute." },
      { name: "Fleet Accountability", description: "Improves driver discipline and passenger safety for school buses, taxis, and logistics." }
    ]
  },
  {
    id: "ta-pickup-complete1y",
    model: "TA-PICKUP-COMPLETE1Y",
    name: "TA-PICKUP-COMPLETE1Y",
    category: "Complete GPS Packages",
    tagline: "Complete 1-Year Pickup & Delivery GPS Tracking Bundle (Hardware + SIM + Software)",
    image: "/products/ta-pickup-complete1y.jpg",
    sections: ["Trucks", "Logistics", "Taxi/Rental"],
    suitableFor: [
      "Pickup & Light Commercial Vehicles",
      "Delivery & Distribution Fleets",
      "Logistics & Transport Operators",
      "Commercial Rental Vehicles"
    ],
    features: [
      "Compact Wired GPS Device + Standard Wiring Harness",
      "Activated SIM Card with 1-Year Recharge Included",
      "One Year TrackAnywhere Software Access",
      "Live Location, Route Playback & Revocable Share Link"
    ],
    parameters: [
      { label: "Package Name", value: "Complete 1-Year Pickup GPS Package" },
      { label: "Model / SKU", value: "TA-PICKUP-COMPLETE1Y" },
      { label: "Hardware Included", value: "Compact Wired GPS Device + Standard Wiring Harness" },
      { label: "SIM & Connectivity", value: "Activated SIM Card with 1-Year Recharge Included (vetted network)" },
      { label: "Software Included", value: "One Year TrackAnywhere Software Access" },
      { label: "Installation", value: "Separate (to be completed by a qualified local installer)" },
      { label: "Package Terms", value: "Vehicle type selected at checkout; hardware and software package remains fixed" }
    ],
    functions: [
      { name: "Live Location", description: "See where your pickup or delivery vehicle is in real time—not just where the driver says." },
      { name: "Trip History (Route Playback)", description: "Replay complete pickup and delivery routes to verify stops and prevent misuse." },
      { name: "Revocable Share Link", description: "Share live tracking links with customers or partners and revoke access anytime." },
      { name: "Geofence Alerts (Movement, Ignition)", description: "Receive instant alerts for unauthorized movement, ignition status, and zone entry/exit." },
      { name: "Ready-to-Run 1-Year Bundle", description: "Includes wired GPS tracker, wiring harness, pre-configured 1-year SIM, and 1-year software." }
    ]
  },
  {
    id: "beidou-gps-4g",
    model: "Beidou/GPS 4G",
    name: "Beidou/GPS 4G Positioning Device",
    category: "4G LTE Vehicle Trackers",
    tagline: "SIMCOM H7690C 4G LTE-FDD/TDD + Core & Object CC1161W Beidou/GPS Terminal (ABS Fireproof)",
    image: "/products/ta-57.jpg",
    sections: ["Cars", "Bikes", "Trucks", "Logistics", "School Bus", "Taxi/Rental"],
    suitableFor: [
      "Cars & SUVs (12V–24V DC)",
      "Bikes & Scooters (9–90 V DC)",
      "Trucks & Commercial Logistics",
      "School & Staff Buses",
      "Taxi & Rental Fleets"
    ],
    features: [
      "Beidou + GPS positioning (< 5 meters accuracy)",
      "4G LTE-FDD/TDD Asia Pacific (SIMCOM H7690C) & GPRS Class 12",
      "Trajectory Replay, Electronic Fence & Mileage Statistics",
      "Remote Restart, Overspeed Warning, ACC & Fuel/Power Cut-off (Optional)"
    ],
    parameters: [
      { label: "Device Name", value: "Beidou/GPS Positioning Device" },
      { label: "Model", value: "Beidou/GPS 4G (SIMCOM H7690C / CC1161W)" },
      { label: "Size (Body)", value: "72 × 30 × 14 mm" },
      { label: "Shell Material", value: "ABS fireproof material" },
      { label: "Unit Weight", value: "0.03 KG (30 g)" },
      { label: "Frequency Band (Asia Pacific)", value: "LTE-FDD: B1/B3/B5/B8; LTE-TDD: B34/B38/B39/B40/B41" },
      { label: "GPRS", value: "Class 12, TCP/IP" },
      { label: "Communication Chip", value: "SIMCOM H7690C" },
      { label: "Positioning Chip", value: "Core & Object CC1161W" },
      { label: "Startup Positioning Time", value: "Warm start: ≤ 1 s (open area) | Cold start: ≤ 35 s (open area)" },
      { label: "Positioning Accuracy", value: "< 5 meters" },
      { label: "Voltage Input", value: "9–90 V DC (Standard power supply: 12V~24VDC)" },
      { label: "Standby Current", value: "100 uA" },
      { label: "Operating Current", value: "75 mA/h" },
      { label: "Operating Temperature", value: "-20°C to +70°C" },
      { label: "Storage Temperature", value: "-40°C to +80°C" }
    ],
    functions: [
      { name: "Beidou + GPS Positioning", description: "Dual-constellation tracking with Core & Object CC1161W chip and < 5 meters accuracy." },
      { name: "Electronic Fence", description: "Configure virtual electronic fence boundaries and trigger instant entry/exit alerts." },
      { name: "Trajectory Replay", description: "Replay recorded travel trajectories and route paths directly on the map." },
      { name: "Mileage Statistics", description: "Calculates trip and daily mileage statistics for operational tracking." },
      { name: "Remote Restart", description: "Reboot the positioning terminal remotely from the platform." },
      { name: "Overspeed Warning", description: "Alerts when a vehicle exceeds preset speed thresholds." },
      { name: "Power Failure Alarm (Optional)", description: "Triggers alarm on external power disconnection (battery-equipped models)." },
      { name: "Remote Fuel/Power Cut-Off (Optional)", description: "Connect yellow wire to external relay and send stop/resume SMS commands." }
    ],
    installation: [
      { label: "SIM Card Requirement", value: "4G GSM SIM card with activated GPRS data, sufficient balance, and PIN code disabled." },
      { label: "SIM Insertion", value: "Power off device before inserting/removing SIM. Open front cover latches, slide SIM holder up, insert SIM, and lock latch left." },
      { label: "Red Wire (Required)", value: "Connect to positive (+) terminal of vehicle power supply (12V~24VDC standard; 9–90 V DC range)." },
      { label: "Black Wire (Required)", value: "Connect to negative (-) terminal / dedicated separate ground wire (do not share other ground wires)." },
      { label: "Orange Wire (Optional)", value: "Connect to vehicle ACC ignition wire for ignition status detection." },
      { label: "Yellow Wire (Optional)", value: "Connect to external relay oil/power cut-off control wire." },
      { label: "App Login", value: "Account = device barcode number; Initial password = 123456 (change after logging in)." }
    ],
    indicators: [
      { color: "Yellow", meaning: "GSM signal", normal: "Blinking", abnormal: "Constant light: GSM not connected" },
      { color: "Blue", meaning: "Communication signals", normal: "Blinking", abnormal: "Always on / Not on: Not located" },
      { color: "Red", meaning: "Power signal", normal: "Solid on", abnormal: "Flashing: External power supply not connected" }
    ],
    smsCommands: [
      { action: "Restore factory settings", command: "begin123456" },
      { action: "Configure platform IP & port (0 primary, 1 secondary)", command: "adminip123456 www.gps2828.com 7018 0" },
      { action: "Vehicle Status Inquiry", command: "check123456" },
      { action: "Set APN", command: "apn123456 + space APN + space APN username + space APN password" },
      { action: "ACC alarm (enabled / off)", command: "ACC + password + space + 1  /  ACC + password + space + 0" },
      { action: "Fuel and power cut-off", command: "stop + password" },
      { action: "Restore oil and electricity", command: "resume + password" },
      { action: "Reporting interval (e.g. 20s)", command: "itv + password + space + 20" },
      { action: "Real-time mode / Vibration mode", command: "mod + password + space + 0  /  mod + password + space + 1" }
    ],
    troubleshooting: [
      { issue: "Poor signal reception", cause: "In densely populated areas with tall buildings or basements, radio waves cannot propagate effectively.", solution: "Move the vehicle to an open location with better signal." },
      { issue: "Unable to connect to the network", cause: "Weak cellular signal.", solution: "Move to an area with strong network coverage." },
      { issue: "Unable to locate", cause: "Satellite signal at the installation location is blocked or attenuated by metal.", solution: "Change to an optimal installation location with clear sky view." },
      { issue: "Platform offline / Indicator not lit", cause: "Terminal main power supply failure or indicator light in sleep.", solution: "Check the power supply wiring and manually restart the device." },
      { issue: "Platform location anomaly", cause: "Location not located yet; location data is delayed.", solution: "Move terminal outdoors / change installation location." }
    ]
  }
];

router.get("/", (_req, res) => {
  res.json({ pricingSlabs: PRICING_SLABS, additionalCharges: ADDITIONAL_CHARGES, gstRate: 0.18, hsn: "85269190", sac: "998319", products: PRODUCTS });
});

router.get("/products", (req, res) => {
  const { section, category, q } = req.query;
  let items = PRODUCTS;
  if (section && section !== "All") {
    items = items.filter((p) =>
      p.sections.some((s) => s.toLowerCase() === String(section).toLowerCase())
    );
  }
  if (category && category !== "All") {
    items = items.filter((p) => p.category.toLowerCase() === String(category).toLowerCase());
  }
  if (q && String(q).trim()) {
    const term = String(q).trim().toLowerCase();
    items = items.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.tagline.toLowerCase().includes(term) ||
        p.features.some((f) => f.toLowerCase().includes(term)) ||
        p.sections.some((s) => s.toLowerCase().includes(term))
    );
  }
  res.json({ products: items });
});

router.get("/products/:id", (req, res) => {
  const product = PRODUCTS.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found." });
  }
  return res.json({ product });
});

export default router;

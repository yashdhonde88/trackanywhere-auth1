import { PRODUCTS } from "./products.js";

export const SITE_URL = "https://trackanywhere.signimus.com";
export const SITE_NAME = "Trackanywhere";
export const COMPANY_NAME = "Signimus Technologies Private Limited";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/products/ta-133.jpg`;

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Trackanywhere",
  legalName: "Signimus Technologies Private Limited",
  url: SITE_URL,
  logo: `${SITE_URL}/Track%20Anywhere%20-%20GPS%20Tracker%20%26%20Fleet%20Management%20Software_files/logo.png`,
  email: "support@signimus.com",
  telephone: "+91-8225998112",
  taxID: "23ABICS6843F1Z9",
  identifier: "U72900MP2022PTC061220",
  foundingDate: "2022-06-06",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Scheme 114, Vijay Nagar",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: "452010",
    addressCountry: "IN"
  },
  sameAs: ["https://signimus.com", "https://khamele.com"]
};

export const SEO_INTERNAL_LINKS = [
  { path: "/car-gps-tracker", label: "Car GPS Tracker", desc: "Real-time 4G & 2G GPS devices for cars & SUVs in India" },
  { path: "/bike-gps-tracker", label: "Bike GPS Tracker", desc: "9–90 V DC & hidden two-wheeler tracking for bikes & scooters" },
  { path: "/fleet-tracking", label: "Fleet Tracking", desc: "Cloud desktop & mobile software, reports & remote cut-off" },
  { path: "/gps-tracker-price", label: "GPS Tracker Price", desc: "Hardware bulk slabs, EV02 1-year bundle & software pricing" },
  { path: "/vehicle-tracking", label: "Vehicle Tracking", desc: "Unified GPS system for cars, trucks, buses, tractors & JCBs" },
  { path: "/gps-dashcam", label: "GPS Dashcam", desc: "Road + driver-side video recording with live GPS (₹12,000 + GST)" },
  { path: "/about-us", label: "About Us", desc: "Signimus Technologies Private Limited corporate profile" },
  { path: "/contact-us", label: "Contact Us", desc: "24/7 Indore support (+91 - 8225998112) & callback requests" }
];

export const SEO_LANDING_PAGES = {
  "/car-gps-tracker": {
    path: "/car-gps-tracker",
    badge: "Car Security & Live Tracking • India",
    title: "Car GPS Tracker in India | Live Tracking & Engine Cut | Trackanywhere",
    metaDescription:
      "Trackanywhere car GPS trackers by Signimus Technologies. Real-time location, route playback, geofencing, ignition alerts & optional engine cut for Indian cars & SUVs.",
    keywords:
      "car gps tracker india, gps tracker for car, live car tracking device, car anti theft gps tracker, trackanywhere car gps",
    ogImage: `${SITE_URL}/products/ta-133.jpg`,
    h1: "Car GPS Tracker for Personal Cars, SUVs & Corporate Fleets in India",
    subtitle:
      "Monitor parked and moving cars across India in real time with Trackanywhere 4G LTE and EV02 2G GPS devices backed by mobile and desktop cloud software.",
    heroHighlights: [
      "Real-time location map visibility with route playback history",
      "Ignition ON/OFF alerts, overspeed notifications & custom geofencing",
      "Wide 9–90 V DC support plus hidden dashboard/windshield placement",
      "Optional remote fuel/power cut-off relay and dual-camera GPS Dashcam option"
    ],
    productIds: ["ta-133", "ta-57-gt06", "ta-02", "gps-dashcam-camera"],
    sections: [
      {
        h2: "Best Trackanywhere GPS Hardware Options for Cars & SUVs",
        intro:
          "Depending on whether you own one family car or manage a fleet of corporate cabs, Trackanywhere supplies both wired 4G LTE terminals and complete 1-year EV02 packages.",
        subSections: [
          {
            h3: "4G LTE Car Trackers (TA-133, TA-57 GT06 & Beidou/GPS 4G)",
            points: [
              "TA-133 4G LTE (72 × 30 × 14 mm, ≈30 g): < 5 meters CEP accuracy, 4G LTE (Cat1) with GSM fallback, 9–90 V DC input, GT06 protocol, ignition alert, overspeed warning, and optional remote engine cut.",
              "TA-57 GT06 (80 × 31 × 13 mm, 28 g, IPX4): Adds harsh braking, harsh acceleration, and harsh cornering driver behaviour alerts plus vehicle battery detection.",
              "Recommended indoor car placement (with built-in GPS/GSM antenna facing skyward without metal shielding): under front windshield, under rear windshield, or around dashboard."
            ]
          },
          {
            h3: "Complete 1-Year Car GPS Package (EV02 / TA-02)",
            points: [
              "Complete Package at ₹3,599 + 18% GST (₹4,246.82 incl. GST; MRP ₹4,499, 20% off) including GPS tracking device, SIM card, 1-year tracking plan, and mobile tracking access.",
              "Installation & delivery are charged extra; arrange local installation after confirming vehicle compatibility."
            ]
          }
        ],
        tableHeading: "Verified Car GPS Device & Package Comparison",
        tableColumns: ["Model / Package", "Connectivity & Voltage", "Key Car Tracking Capabilities", "Pricing Reference"],
        tableRows: [
          ["TA-133 4G LTE", "4G LTE (Cat1) / GSM • 9–90 V DC", "Live tracking, ignition ON/OFF, route playback, optional engine cut", "₹1,300–₹2,000 + GST (bulk slabs)"],
          ["TA-57 GT06 4G", "4G GPS+BDS+LBS • 9–90 V DC • IPX4", "Harsh braking/acceleration/cornering, geofence alerts, battery detection", "Bulk hardware quotation rates"],
          ["EV02 / TA-02 Package", "2G Everyday Tracker • Device + SIM + 1 Yr", "Live location, trip history, KM tracking, speed & geofencing", "₹3,599 + 18% GST (₹4,246.82 incl.)"],
          ["GPS Dashcam Camera", "Road + Driver-Side Video + Live GPS", "Live location plus post-incident dual-camera footage review", "₹12,000 + GST (₹14,160 total)"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere Car GPS Tracker Solutions (TA-133 & EV02 Complete Package)",
      description:
        "Real-time car GPS tracking hardware by Signimus Technologies Private Limited featuring live location, ignition alerts, route playback, geofencing, and optional remote cut-off.",
      image: `${SITE_URL}/products/ta-133.jpg`,
      sku: "TA-133-CAR",
      model: "TA-133 / EV02",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "1300",
        highPrice: "3599",
        offerCount: "4",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/car-gps-tracker`
      }
    },
    faqs: [
      {
        q: "What is the price of a Trackanywhere car GPS tracker with a 1-year plan?",
        a: "The Complete EV02 2G Personal Vehicle GPS Package is ₹3,599 + 18% GST (₹4,246.82 incl. GST; MRP ₹4,499), including the device, SIM, 1-year tracking plan, and mobile access. Bulk 4G LTE hardware units range from ₹1,300 to ₹2,000 + GST per unit by quantity slab, with SIM/recharge at ₹650 + GST/device."
      },
      {
        q: "Where is a car GPS tracker installed without blocking signal?",
        a: "Per our official installation guides, devices with built-in GPS/GSM antennas should face upward away from metal shielding—typically under the front windshield, under the rear windshield, or neatly concealed around the dashboard."
      },
      {
        q: "Can I cut off my car's engine remotely from the app?",
        a: "Models like TA-133, TA-57 GT06, TA-57, and Beidou/GPS 4G support optional remote fuel or power cut-off when wired with a compatible 12V/24V relay and authorized via the platform or SMS commands (such as RELAY,1# or stop + password)."
      },
      {
        q: "Are installation and SIM charges included in hardware-only 4G tracker quotes?",
        a: "No. Hardware-only 4G quotations exclude SIM/recharge (₹650 + GST/device for normal GPS data), delivery (indicative ₹140), setup/installation, and optional accessories or relays. Complete 1-year EV02 bundles include the device, SIM, and 1-year plan (installation and delivery extra)."
      }
    ]
  },

  "/bike-gps-tracker": {
    path: "/bike-gps-tracker",
    badge: "Bikes, Motorcycles & Scooters • India",
    title: "Bike GPS Tracker in India | Hidden Motorcycle & Scooter GPS | Trackanywhere",
    metaDescription:
      "Compact waterproof-ready 9–90 V DC Trackanywhere bike GPS trackers for motorcycles and scooters in India. Live tracking, movement alert, geofence & EV02 1-year bundle.",
    keywords:
      "bike gps tracker india, motorcycle gps tracker, scooter gps tracking device, hidden bike tracker, two wheeler gps tracker",
    ogImage: `${SITE_URL}/products/ta-5.jpg`,
    h1: "Bike & Scooter GPS Tracker for Indian Motorcycles and Two-Wheelers",
    subtitle:
      "Protect commuters, delivery two-wheelers, and rental bikes with compact wired Trackanywhere 4G & 2G trackers engineered for wide 9–90 V DC electrical compatibility.",
    heroHighlights: [
      "Ultra-compact housing (72 × 30 × 14 mm / 30 g on TA-133 & TA-57) fits hidden spots",
      "Wide 9–90 V DC working voltage suitable for bikes, scooters & commercial fleets",
      "Movement, ignition ON/OFF, overspeed, and parking geofence zone alerts",
      "EV02 2G Complete Package (₹3,599 + 18% GST) includes SIM + 1-year plan"
    ],
    productIds: ["ta-133", "ta-5", "ta-02", "beidou-gps-4g"],
    sections: [
      {
        h2: "Hidden Placement & Wiring Built for Motorcycles and Scooters",
        intro:
          "Trackanywhere two-wheeler trackers are built with compact enclosures and built-in antennas so installers can conceal the unit without obstructing GPS/GSM signals.",
        subSections: [
          {
            h3: "Recommended Two-Wheeler Mounting Positions",
            points: [
              "Under the back seat where plastic panels cover the frame cleanly.",
              "Inside the taillight cover or rear plastic housing.",
              "Around the speedometer console or inside the front headlight fairing (front face oriented upward, free from metal shielding)."
            ]
          },
          {
            h3: "Key Safety & Anti-Theft Features",
            points: [
              "Home / regular parking geofencing alerts if your motorcycle or scooter leaves your zone.",
              "TA-5 & TA-133 support ignition ON/OFF alerts, movement alerts, external voltage detection, and optional relay immobilization.",
              "Low-power sleep/standby management (100 µA standby on Beidou/GPS 4G; 7.8 mA standby on Quectel EC800G-CN L57 manual specs)."
            ]
          }
        ],
        tableHeading: "Bike & Scooter Tracker Specifications",
        tableColumns: ["Model", "Size & Voltage", "Positioning & Alerts", "Availability"],
        tableRows: [
          ["TA-133 4G LTE", "72 × 30 × 14 mm • 9–90 V DC", "GPS/BDS (< 5 m CEP), Ignition, Overspeed, Optional Engine Cut", "4G Bulk & Retail Orders"],
          ["TA-5 4G GPS", "79 × 34 × 18 mm • 9–90 V DC", "Live tracking, Movement, Ignition, Overspeed, Mileage stats", "4G Fleet & Bike Support"],
          ["EV02 / TA-02 Complete", "2G + SIM + 1-Year Plan", "Live location, trip history, KM tracking, speed & parking geofence", "₹3,599 + 18% GST (₹4,246.82 incl.)"],
          ["Beidou/GPS 4G (L57)", "72 × 30 × 14 mm • ABS Fireproof", "SIMCOM H7690C + CC1161W, < 5 m accuracy, trajectory replay", "4G Terminal with Manual"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere Bike & Scooter GPS Tracker (EV02 1-Year Package & 4G Models)",
      description:
        "Hidden motorcycle and scooter GPS tracker in India with 9–90 V DC input, live location, movement alerts, home geofencing, and 1-year connectivity bundles.",
      image: `${SITE_URL}/products/ta-5.jpg`,
      sku: "EV02-BIKE-1Y",
      model: "TA-02 / TA-133",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "3599",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/bike-gps-tracker`
      }
    },
    faqs: [
      {
        q: "Does Trackanywhere offer an all-in-one GPS tracker package for a bike or scooter?",
        a: "Yes. The Complete Personal Vehicle GPS Package (EV02 2G) costs ₹3,599 + 18% GST (₹4,246.82 incl. GST) and includes the GPS tracker, activated SIM card, 1-year tracking plan, and mobile app access. Installation and delivery are extra."
      },
      {
        q: "Can TA-133 or TA-5 drain my motorcycle battery quickly?",
        a: "Trackanywhere 4G terminals operate across 9–90 V DC and include low-power standby management (as low as 100 µA on Beidou/GPS 4G or 7.8 mA on L57 Quectel EC800G-CN hardware) plus external voltage detection."
      },
      {
        q: "Where can an installer hide the GPS device on a scooter or bike?",
        a: "As detailed in our 4G LTE User Manual, recommended hidden locations are under the back seat, inside the taillight plastic cover, or around the speedometer / headlight cover with zero metal shielding above the antenna."
      },
      {
        q: "Can delivery fleets monitor commuter bike distance and speed?",
        a: "Yes. Both the mobile app and desktop portal log real-time speed, daily distance travelled (mileage statistics), trip history playback, and overspeed warnings."
      }
    ]
  },

  "/fleet-tracking": {
    path: "/fleet-tracking",
    badge: "Commercial Fleet Telematics & Reports • India",
    title: "Fleet Tracking Software & GPS Management System India | Trackanywhere",
    metaDescription:
      "Manage 5 to 5,000+ trucks, pickups, school buses, tractors, and rentals with Trackanywhere cloud fleet tracking software by Signimus Technologies.",
    keywords:
      "fleet tracking software india, gps fleet management system, commercial truck gps tracking, logistics fleet tracking, tractor plowing tracker",
    ogImage: `${SITE_URL}/fleet-management/hatracking-desktop-map.png`,
    h1: "Commercial Fleet Tracking Software & Cloud Telematics Platform in India",
    subtitle:
      "Unify live fleet maps, 10+ downloadable reports, driver behaviour alerts, tractor acre billing, and volume-priced 4G GPS hardware under Signimus Technologies' owned codebase.",
    heroHighlights: [
      "Widescreen desktop command center + instant Tracking App with 5-tile KPI status bar",
      "10+ Reports: Combined, Events, Trips, Stops, Summary, Chart, Replay, Positions, Logs & Scheduled",
      "Built-in Tractor Acre & Plowing Calculator (Acres, Bigha, Hectares + ₹/acre WhatsApp billing)",
      "Volume pricing from ₹1,300/unit hardware & ₹100/unit/yr software; free branding for 151+ units"
    ],
    productIds: ["ta-57-gt06", "ta-pickup-complete1y", "ta-machine-gps", "gps-dashcam-camera"],
    sections: [
      {
        h2: "Desktop Dispatch & Mobile Fleet Capabilities",
        intro:
          "Powered by Traccar cloud telematics and Signimus-owned platform integrations, fleet managers can monitor every vehicle on one unified live map across India.",
        subSections: [
          {
            h3: "Live Telemetry, Commands & Driver Safety",
            points: [
              "Persistent sidebar with Search Devices, All Statuses filter, Sort controls, vehicle cards, speed, odometer distance, ignition state, battery, and GSM signal bars.",
              "Harsh braking, harsh acceleration, and harsh cornering monitoring with TA-57 GT06.",
              "Remote engine stop/resume commands (RELAY,1# / RELAY,0# / DYD#), polygon geofences, driver assignment, and maintenance rules.",
              "Revocable live tracking Share Links (included in TA-PICKUP-COMPLETE1Y bundles) so consignees track deliveries securely."
            ]
          },
          {
            h3: "White-Label Branding & Custom Source-Code Development",
            points: [
              "Signimus Technologies owns its software, source code, and GT06/L57 protocol stack.",
              "101–150 devices: custom software branding available at mutually agreed charges.",
              "151+ devices: free software branding and agreed custom features (additional custom scope quoted separately)."
            ]
          }
        ],
        tableHeading: "Commercial Fleet Hardware & Software Bundles",
        tableColumns: ["Fleet Solution", "Target Fleet Vertical", "Core Advantage", "Commercial Terms"],
        tableRows: [
          ["4G LTE Fleet Slabs (51–250+)", "Transporters, Cold Chain, Enterprise", "Hardware down to ₹1,300/unit & software down to ₹100/unit/yr", "Excl. 18% GST • HSN 85269190"],
          ["TA-PICKUP-COMPLETE1Y", "Pickups, Delivery & Distribution", "Wired GPS + harness + 1-year pre-activated SIM + 1-year software", "Includes revocable share link"],
          ["TA-Machine GPS", "Tractors, JCBs, Cranes & Construction", "Heavy machinery tracking + desktop Tractor Acre Calculator workflow", "Model & sensor compatibility confirmed"],
          ["GPS Dashcam Camera", "School Buses, Taxis & Long-Haul", "Road + driver-side video recording paired with live GPS", "₹12,000 + GST (₹14,160 total)"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere Fleet Tracking Platform & 4G Hardware Slabs",
      description:
        "Commercial GPS fleet tracking platform for Indian transport, logistics, tractor, and bus operators with volume hardware pricing and 10+ reports.",
      image: `${SITE_URL}/fleet-management/hatracking-desktop-map.png`,
      sku: "TA-FLEET-51",
      model: "4G LTE Fleet Bundle",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "1300",
        highPrice: "2000",
        offerCount: "5",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/fleet-tracking`
      }
    },
    faqs: [
      {
        q: "How does Trackanywhere bulk fleet pricing scale above 50 vehicles?",
        a: "4G LTE hardware rates start at ₹2,000/unit (1–50), drop to ₹1,450/unit (51–100), ₹1,400/unit (101–150), ₹1,350/unit (151–200), and ₹1,300/unit (201–250), with software renewals scaling from ₹300 down to ₹100/unit/yr (excl. GST). Orders above 250 qualify for special partner pricing."
      },
      {
        q: "Can we get white-label fleet tracking under our own company brand?",
        a: "Yes. Because Signimus Technologies owns the software and source code, orders of 101–150 units qualify for custom software branding at agreed charges, and 151+ unit orders receive free software branding and agreed custom features."
      },
      {
        q: "What reports are included in the desktop fleet management portal?",
        a: "The desktop Reports workspace includes Combined, Events, Trips, Stops, Summary, Chart, Replay, Positions, Logs, and Scheduled Reports with Device, Group, and Date Period filtering."
      },
      {
        q: "Does the platform include tractor field area calculation?",
        a: "Yes. The Tractor Acre & Plowing Calculator inside the desktop workspace tracks elapsed plowing time, distance, speed, and Area Covered in Acres, Bigha, and Hectares with selectable implement swath width and WhatsApp farmer billing."
      }
    ]
  },

  "/gps-tracker-price": {
    path: "/gps-tracker-price",
    badge: "Transparent Rate Card • Excl. & Incl. GST",
    title: "GPS Tracker Price in India | Hardware, Software & SIM Cost | Trackanywhere",
    metaDescription:
      "Check verified Trackanywhere GPS tracker prices in India: EV02 1-year bundle ₹3,599 + GST, 4G bulk slabs ₹1,300–₹2,000 + GST, GPS Dashcam ₹12,000 + GST & SIM rates.",
    keywords:
      "gps tracker price in india, car gps tracker price, bike gps tracker cost, 4g gps tracker bulk price, gps dashcam price india",
    ogImage: `${SITE_URL}/products/ta-133.jpg`,
    h1: "GPS Tracker Price in India — Complete Hardware, Software & Upgrade Rate Guide",
    subtitle:
      "Every rate published by Signimus Technologies Private Limited is transparent: compare single-vehicle EV02 packages, bulk 4G LTE volume slabs, video dashcams, SIM recharge, and optional upgrades.",
    heroHighlights: [
      "Personal Vehicle Complete Package (EV02 2G): ₹3,599 + 18% GST = ₹4,246.82 incl. GST",
      "Bulk 4G LTE Hardware Slabs (HSN 85269190): ₹2,000 down to ₹1,300/unit + 18% GST",
      "Annual Cloud Software (SAC 998319): ₹300 down to ₹100/unit/yr + GST by slab",
      "GPS Dashcam (Dual Camera): ₹12,000 + GST (₹14,160 total) • SIM Recharge: ₹650 + GST"
    ],
    productIds: ["ta-02", "ta-133", "gps-dashcam-camera", "ta-pickup-complete1y"],
    sections: [
      {
        h2: "1. Complete Price Breakdown Across All Trackanywhere Offerings",
        intro:
          "Whether buying a single device for personal security or procuring 51+ trackers for a commercial fleet, here are the exact pre-GST and GST-inclusive figures.",
        subSections: [
          {
            h3: "Sample 51-Unit 4G Quotation Reference (Ref: QT-20261204-01 Rev. 4)",
            points: [
              "4G LTE GPS Tracker (Hardware only, without recharge): 51 units × ₹1,450 = ₹73,950.00 taxable value.",
              "GST @ 18% on hardware: ₹13,311.00 -> Hardware Total Including GST: ₹87,261.00 (effective ₹1,711/unit incl. GST).",
              "Annual software (51 devices): ₹12,750/year + applicable GST (₹250/unit/yr, SAC 998319)."
            ]
          },
          {
            h3: "Optional Paid Upgrades & Separate Service Charges",
            points: [
              "Fuel monitoring in litres upgrade (personal brochure): ₹16,000 extra + 18% GST (₹18,880 incl. GST, compatible setup required).",
              "Vehicle issue diagnostics upgrade: ₹10,000 extra + 18% GST (₹11,800 incl. GST, subject to vehicle compatibility).",
              "Normal GPS SIM / recharge: ₹650 + GST/device (dashcam/high-data at actuals). Indicative delivery: ₹140. Setup/installation, wiring, sensors & relays extra."
            ]
          }
        ],
        tableHeading: "Bulk 4G LTE Volume Slabs (Excl. 18% GST)",
        tableColumns: ["Quantity Ordered", "Hardware Rate / Unit", "Software / Unit / Year", "Partner Volume Benefits"],
        tableRows: [
          ["1 – 50 units", "₹2,000", "₹300", "Standard cloud software"],
          ["51 – 100 units", "₹1,450", "₹250", "Reduced annual renewal rate"],
          ["101 – 150 units", "₹1,400", "₹200", "Custom software branding available"],
          ["151 – 200 units", "₹1,350", "₹150", "Free branding + agreed custom features*"],
          ["201 – 250 units", "₹1,300", "₹100", "Free branding + agreed custom features*"],
          ["Above 250 units", "Special pricing", "On request", "Tailored enterprise partner package*"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere GPS Tracker Hardware & Annual Software Pricing",
      description:
        "Official pricing slabs in India for Trackanywhere 4G LTE GPS trackers, EV02 2G personal bundles, GPS dashcams, SIM recharge, and cloud fleet software.",
      image: `${SITE_URL}/products/ta-133.jpg`,
      sku: "TA-PRICING-CATALOG",
      model: "EV02 / 4G LTE / Dashcam",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "1300",
        highPrice: "16000",
        offerCount: "8",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/gps-tracker-price`
      }
    },
    faqs: [
      {
        q: "What is the lowest starting price for a complete personal GPS tracker?",
        a: "The EV02 2G Personal Vehicle GPS Complete Package is priced at ₹3,599 + 18% GST (₹4,246.82 incl. GST, 20% off MRP ₹4,499) including device, SIM, 1-year tracking plan, and mobile app access. Installation and delivery are extra."
      },
      {
        q: "How much does annual SIM recharge cost per GPS device?",
        a: "In bulk hardware quotations, standard GPS data SIM/recharge is ₹650 + GST per device per year, while dashcam or high-data SIMs are billed at actuals."
      },
      {
        q: "What is the HSN code and GST rate for GPS hardware and software?",
        a: "As per official Signimus Technologies quotations, GPS tracking hardware carries HSN 85269190 with 18% GST, and annual tracking software carries SAC 998319 (indicative) plus applicable GST."
      },
      {
        q: "Can I calculate exact bulk order costs dynamically?",
        a: "Yes. Visit the Trackanywhere Pricing Calculator page (/pricing) to enter any vehicle count (1 to 10,000), toggle SIM inclusion, and send a WhatsApp quotation request immediately."
      }
    ]
  },

  "/vehicle-tracking": {
    path: "/vehicle-tracking",
    badge: "All-Vehicle GPS Ecosystem • India",
    title: "Vehicle Tracking System India | Cars, Bikes, Trucks, Buses & JCB | Trackanywhere",
    metaDescription:
      "End-to-end GPS vehicle tracking system by Signimus Technologies for cars, bikes, trucks, logistics pickups, school buses, taxis, tractors & JCB heavy equipment.",
    keywords:
      "vehicle tracking system india, gps vehicle tracking software, live vehicle location tracker, commercial vehicle gps india, gt06 gps system",
    ogImage: `${SITE_URL}/tracking-app/hatracking-map.jpg`,
    h1: "Complete Vehicle Tracking System for Every Personal and Commercial Vehicle",
    subtitle:
      "From personal two-wheelers to construction cranes and interstate logistics trucks, Trackanywhere connects 9–90 V DC GPS hardware to mobile apps and desktop control rooms.",
    heroHighlights: [
      "Dedicated hardware profiles for Cars, Bikes, Trucks, Logistics, School Bus, Taxi/Rental & JCB/Heavy",
      "Standard GT06 protocol & SIMCOM H7690C / Quectel EC800G-CN / AT6558R chipsets",
      "Real-time tracking, route playback, mileage stats, overspeed & power-cut alarms",
      "Supported by 24/7 technical assistance from Indore (+91 - 8225998112)"
    ],
    productIds: ["ta-133", "ta-57", "ta-machine-gps", "beidou-gps-4g"],
    sections: [
      {
        h2: "One Cloud Platform Across 7 Specialized Vehicle Segments",
        intro:
          "Different vehicles face different operational risks—student safety in buses, fuel/route discipline in trucks, parking security for cars/bikes, and site geofencing for tractors and cranes.",
        subSections: [
          {
            h3: "Personal, Rental & Student Transport Vehicles",
            points: [
              "Cars & SUVs: Parked safety checks, trip playback, ignition ON/OFF notifications, and dual-camera dashcam option.",
              "Bikes & Scooters: Hidden 9–90 V DC terminals and home parking geofence alarms.",
              "Taxi, Rental & School Bus: Anti-theft immobilization (relay), harsh driving monitoring (TA-57 GT06), and cabin video accountability."
            ]
          },
          {
            h3: "Commercial Trucks, Logistics & Heavy Machinery",
            points: [
              "Trucks & Pickups: TA-PICKUP-COMPLETE1Y pre-configured 1-year bundles with shareable live tracking links.",
              "Tractors, JCBs, Cranes & Construction: TA-Machine GPS plus Desktop Tractor Acre & Plowing Calculator for field area billing."
            ]
          }
        ],
        tableHeading: "Vehicle Compatibility & Recommended Models",
        tableColumns: ["Vehicle Category", "Recommended Trackanywhere Model", "Key Monitoring Benefit"],
        tableRows: [
          ["Cars & SUVs", "TA-133, TA-57 GT06, EV02, GPS Dashcam", "Ignition alerts, route playback & optional video recording"],
          ["Motorcycles & Scooters", "TA-133, TA-5, EV02 Complete Package", "Compact 9–90 V DC fitment, movement & parking geofences"],
          ["Trucks & Logistics Pickups", "TA-133, TA-PICKUP-COMPLETE1Y, TA-57", "Delivery verification, revocable share links & mileage logs"],
          ["School Buses & Staff Vans", "TA-57 GT06, GPS Dashcam Camera", "Harsh driving alerts, speed checks & cabin/road camera video"],
          ["Tractors, Cranes & JCB / Heavy", "TA-Machine GPS, TA-133", "Equipment site geofencing, field area tracking & trip logs"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere Vehicle Tracking System (Hardware + Cloud Software)",
      description:
        "Complete Indian vehicle tracking solution covering cars, bikes, trucks, logistics, school buses, taxis, tractors, and JCB machinery by Signimus Technologies Private Limited.",
      image: `${SITE_URL}/tracking-app/hatracking-map.jpg`,
      sku: "TA-VTS-4G",
      model: "TA-133 / TA-57 / TA-Machine",
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "INR",
        lowPrice: "1300",
        highPrice: "12000",
        offerCount: "8",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/vehicle-tracking`
      }
    },
    faqs: [
      {
        q: "Does one Trackanywhere account manage different vehicle types together?",
        a: "Yes. As seen in our desktop and mobile app portals, cars, tractors, trucks, and two-wheelers appear together in one vehicle list with custom registration plates, vehicle icons, live speed, and total distance."
      },
      {
        q: "Which communication protocol and satellite systems do Trackanywhere 4G devices use?",
        a: "Documented 4G hardware uses the GT06 protocol (plus L57 binary extensions for input voltage, ACC, and alarm packets) with GPS and BeiDou (BDS) positioning accurate to under 5 meters CEP."
      },
      {
        q: "Can I review complete installation guides and SMS commands online?",
        a: "Yes. Plain-English quick installation guides, setup SMS commands, and L57 communication protocol summaries are published inside our /resources hub."
      },
      {
        q: "Is an optional vehicle diagnostics or fuel monitoring upgrade available?",
        a: "Yes. Fuel monitoring in litres (₹16,000 extra + 18% GST) and vehicle issue diagnostics (₹10,000 extra + 18% GST) are available as optional paid upgrades subject to vehicle compatibility."
      }
    ]
  },

  "/gps-dashcam": {
    path: "/gps-dashcam",
    badge: "Dual-Camera Video Telematics • ₹12,000 + GST",
    title: "GPS Dashcam Camera in India | Dual Road & Cabin Recording | Trackanywhere",
    metaDescription:
      "Trackanywhere GPS Dashcam Camera at ₹12,000 + GST (₹14,160 total): live GPS vehicle location paired with dual road-facing and driver-side video recording.",
    keywords:
      "gps dashcam india, fleet dashcam camera, dual camera gps tracker, school bus camera gps, taxi dashcam with gps",
    ogImage: `${SITE_URL}/products/gps-dashcam.jpg`,
    h1: "GPS Dashcam Camera — Live GPS Location + Dual Road & Driver Video",
    subtitle:
      "Standard GPS shows where a vehicle is; Trackanywhere GPS Dashcam also records road-ahead and driver-side footage so fleets can review evidence after every incident.",
    heroHighlights: [
      "Transparent price: ₹12,000 + GST (₹2,160 GST • ₹14,160 total incl. GST)",
      "Dual coverage: Road-facing front camera + driver-side interior camera",
      "Real-time GPS location combined with post-incident recorded footage review",
      "Built for Cars, Taxis & Cabs, School Buses, and Logistics Trucks"
    ],
    productIds: ["gps-dashcam-camera", "ta-57-gt06", "ta-133", "ta-pickup-complete1y"],
    sections: [
      {
        h2: "Why Commercial Fleets & Car Owners Upgrade to GPS Dashcams",
        intro:
          "Combining live GPS telemetry with synchronized road and cabin video eliminates guesswork during road accidents, false insurance claims, driver disputes, or passenger safety audits.",
        subSections: [
          {
            h3: "Video + Location Protection Across Indian Roads",
            points: [
              "Road-facing camera documents traffic signals, overtaking lanes, and collision impact events.",
              "Driver-side camera monitors cabin accountability for school buses, corporate cabs, and commercial trucks.",
              "Immediate post-incident footage playback helps resolve disputes quickly and objectively."
            ]
          },
          {
            h3: "Pricing & SIM Data Notes",
            points: [
              "GPS Dashcam hardware unit is priced at ₹12,000 + GST (18% GST = ₹2,160; Total = ₹14,160 incl. GST).",
              "Note: Per our quotation terms, normal GPS SIM recharge is ₹650 + GST/device while high-data / dashcam SIM plans are billed at actuals; setup/installation is extra."
            ]
          }
        ],
        tableHeading: "GPS Dashcam Camera Summary",
        tableColumns: ["Specification / Attribute", "Verified Detail"],
        tableRows: [
          ["Product Name", "GPS Dashcam Camera"],
          ["Category", "Video Telematics & Dashcams"],
          ["Camera Coverage", "Road-facing and driver-side cabin camera"],
          ["GPS Integration", "Live GPS vehicle location tracking"],
          ["Video Playback", "Post-incident recorded footage review"],
          ["Hardware Price", "₹12,000 + GST (GST ₹2,160 • Total ₹14,160)"],
          ["Ideal Vehicles", "Cars, Executive Vehicles, Taxi & Cab Fleets, School Buses, Trucks & Logistics"]
        ]
      }
    ],
    productSchema: {
      name: "Trackanywhere GPS Dashcam Camera (Dual Road & Driver-Side)",
      description:
        "Dual-camera GPS Dashcam combining road-facing and driver-side cabin video recording with live GPS location tracking for Indian cars, taxis, buses, and trucks.",
      image: `${SITE_URL}/products/gps-dashcam.jpg`,
      sku: "TA-GPS-DASHCAM",
      model: "GPS Dashcam",
      offers: {
        "@type": "Offer",
        priceCurrency: "INR",
        price: "12000",
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/gps-dashcam`
      }
    },
    faqs: [
      {
        q: "What is the price of the Trackanywhere GPS Dashcam Camera?",
        a: "The GPS Dashcam Camera is ₹12,000 + GST. With 18% GST (₹2,160), the total unit price is ₹14,160 (installation and high-data SIM/delivery extra as applicable)."
      },
      {
        q: "What angles does the GPS Dashcam record?",
        a: "It records both the road ahead (front road-facing camera) and the driver-side interior cabin simultaneously while tracking the vehicle's live GPS location."
      },
      {
        q: "Who benefits most from a GPS Dashcam vs a standard GPS tracker?",
        a: "While a standard GPS tracker shows location and speed, a GPS Dashcam is ideal for school buses, corporate cabs, taxis, high-value cars, and long-haul trucks needing video evidence after road incidents."
      },
      {
        q: "Are dashcam SIM data charges the same as standard GPS tracker SIMs?",
        a: "Standard GPS tracking SIM recharge is ₹650 + GST per device annually; because video dashcams consume higher mobile data, dashcam/high-data SIM plans are billed at actuals."
      }
    ]
  }
};

export const ABOUT_US_FAQS = [
  {
    q: "Who operates Trackanywhere in India?",
    a: "Trackanywhere is operated by Signimus Technologies Private Limited, an Indore, Madhya Pradesh company incorporated on 06 June 2022 (CIN: U72900MP2022PTC061220, GSTIN: 23ABICS6843F1Z9)."
  },
  {
    q: "Does Signimus Technologies develop its own tracking software?",
    a: "Yes. Signimus owns its telematics software, source code integrations, and GT06/L57 device compatibility layer, allowing custom development, Tractor Acre calculation tools, and white-label partner branding."
  },
  {
    q: "What other products does Signimus Technologies offer besides GPS?",
    a: "Along with Trackanywhere GPS & Dashcams, Signimus offers custom web/mobile software, cloud & AI engineering (signimus.com), MilkRecord dairy AMCU/DPU hardware, and Initiator smart NFC cards on khamele.com."
  }
];

export const CONTACT_US_FAQS = [
  {
    q: "What is the official customer support phone and WhatsApp number?",
    a: "You can call or message +91 - 8225998112 (24/7 support) or reach +91 - 8839486844 and email support@signimus.com or info@signimus.com."
  },
  {
    q: "Where is Signimus Technologies Private Limited located?",
    a: "Our operational office is at Scheme 114, Vijay Nagar / Scheme 54, PU4, Indore, Madhya Pradesh 452010, and our MCA registered office is in Khandwa, Madhya Pradesh 450001."
  },
  {
    q: "How quickly can I receive a bulk GPS quotation?",
    a: "Submit the callback inquiry form on /contact-us with your vehicle quantity or message us directly on WhatsApp (+91 - 8225998112) for immediate volume slab pricing."
  }
];

function buildFaqSchema(faqItems) {
  if (!Array.isArray(faqItems) || faqItems.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };
}

function buildBreadcrumbSchema(breadcrumbs) {
  if (!Array.isArray(breadcrumbs) || breadcrumbs.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((b, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: b.name,
      item: `${SITE_URL}${b.path}`
    }))
  };
}

function buildProductSchema(spec) {
  if (!spec) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: spec.name,
    description: spec.description,
    image: spec.image || DEFAULT_OG_IMAGE,
    sku: spec.sku,
    mpn: spec.model,
    brand: {
      "@type": "Brand",
      name: SITE_NAME
    },
    manufacturer: {
      "@type": "Organization",
      name: COMPANY_NAME
    },
    ...(spec.offers ? { offers: spec.offers } : {})
  };
}

const STATIC_ROUTE_META = {
  "/": {
    path: "/",
    canonicalPath: "/",
    title: "Trackanywhere - GPS Tracker & Fleet Management Software India",
    metaDescription:
      "Trackanywhere by Signimus Technologies: 4G GPS trackers, car & bike trackers, GPS dashcams, and cloud fleet management software in India.",
    keywords:
      "Trackanywhere, GPS Tracker India, Car GPS Tracker, Bike GPS Tracker, Fleet Management Software India, Vehicle Tracking System",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [{ name: "Home", path: "/" }],
    faqItems: []
  },
  "/products": {
    path: "/products",
    canonicalPath: "/products",
    title: "GPS Tracker Products for Cars, Bikes, Trucks & Heavy Machinery | Trackanywhere",
    metaDescription:
      "Explore Trackanywhere 4G LTE & 2G GPS trackers, TA-133, TA-57 GT06, TA-5, EV02, TA-Machine GPS, and GPS Dashcam models by vehicle category.",
    keywords: "TA-133 4G GPS Tracker, TA-57 GT06, GPS Dashcam Camera, Trackanywhere Devices",
    ogImage: `${SITE_URL}/products/ta-133.jpg`,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "GPS Products", path: "/products" }
    ],
    faqItems: []
  },
  "/pricing": {
    path: "/pricing",
    canonicalPath: "/pricing",
    title: "Trackanywhere Bulk GPS Hardware & Annual Software Pricing | India",
    metaDescription:
      "Calculate bulk 4G GPS tracker quotes from ₹1,300 to ₹2,000/unit plus ₹100 to ₹300/yr software (excl. GST). HSN 85269190 & SAC 998319.",
    keywords: "Trackanywhere pricing, 4G GPS bulk quotation, fleet software cost India",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Pricing", path: "/pricing" }
    ],
    faqItems: SEO_LANDING_PAGES["/gps-tracker-price"].faqs
  },
  "/tracking-app": {
    path: "/tracking-app",
    canonicalPath: "/tracking-app",
    title: "Hatracking GPS Tracking App & Live Portal Overview | Trackanywhere",
    metaDescription:
      "Live India map tracking, vehicle telemetry cards, 10+ reports, dashboard drawer controls, and instant alerts inside Trackanywhere / Hatracking.",
    keywords: "Trackanywhere app, Hatracking app, live GPS tracking India, vehicle tracking dashboard",
    ogImage: `${SITE_URL}/tracking-app/hatracking-map.jpg`,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Tracking App", path: "/tracking-app" }
    ],
    faqItems: []
  },
  "/fleet-management": {
    path: "/fleet-management",
    canonicalPath: "/fleet-management",
    title: "Desktop Fleet Management Portal & Tractor Acre Calculator | Trackanywhere",
    metaDescription:
      "HA Tracking / Trackanywhere widescreen desktop fleet portal: 5-tile KPI status strip, 10 report modules, Tractor Acre & Plowing Calculator, and 99.9% network uptime.",
    keywords: "fleet management portal desktop, tractor acre calculator gps, commercial vehicle tracking platform",
    ogImage: `${SITE_URL}/fleet-management/hatracking-desktop-map.png`,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Fleet Management", path: "/fleet-management" }
    ],
    faqItems: SEO_LANDING_PAGES["/fleet-tracking"].faqs
  },
  "/resources": {
    path: "/resources",
    canonicalPath: "/resources",
    title: "Trackanywhere Resources: GPS Manuals, L57 Protocol & Product Brochures",
    metaDescription:
      "Read plain-English Signimus Technologies GPS manuals, L57 communication protocol guide, EV02 brochure, 51+ GPS bulk quotation & Khamele product catalog.",
    keywords: "GPS tracker installation guide, L57 GPS manual, GPS tracker communication protocol, Trackanywhere quotation PDF",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Resources", path: "/resources" }
    ],
    faqItems: []
  },
  "/about": {
    path: "/about",
    canonicalPath: "/about-us",
    title: "About Trackanywhere & Signimus Technologies Private Limited | Indore, India",
    metaDescription:
      "Learn about Signimus Technologies Private Limited (CIN U72900MP2022PTC061220, GSTIN 23ABICS6843F1Z9), creator of Trackanywhere GPS & fleet software.",
    keywords: "Signimus Technologies Private Limited, Trackanywhere company, Indore GPS telematics company",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" }
    ],
    faqItems: ABOUT_US_FAQS
  },
  "/about-us": {
    path: "/about-us",
    canonicalPath: "/about-us",
    title: "About Us | Trackanywhere & Signimus Technologies Private Limited (India)",
    metaDescription:
      "About Trackanywhere by Signimus Technologies Private Limited, Indore (CIN U72900MP2022PTC061220, GSTIN 23ABICS6843F1Z9): GPS hardware, SaaS & custom telematics.",
    keywords: "about trackanywhere, signimus technologies private limited indore, gps tracking company india",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about-us" }
    ],
    faqItems: ABOUT_US_FAQS
  },
  "/contact": {
    path: "/contact",
    canonicalPath: "/contact-us",
    title: "Contact Trackanywhere & Signimus Technologies | +91 - 8225998112",
    metaDescription:
      "Contact Signimus Technologies Private Limited in Indore for Trackanywhere GPS trackers, bulk quotes, installation guidance & 24/7 WhatsApp/phone support.",
    keywords: "contact trackanywhere, signimus technologies phone number, gps tracker support indore",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" }
    ],
    faqItems: CONTACT_US_FAQS
  },
  "/contact-us": {
    path: "/contact-us",
    canonicalPath: "/contact-us",
    title: "Contact Us | Trackanywhere Sales & 24/7 Support | Signimus Technologies",
    metaDescription:
      "Get in touch with Trackanywhere & Signimus Technologies Private Limited in Indore: call/WhatsApp +91 - 8225998112, email support@signimus.com, or request a callback.",
    keywords: "contact us trackanywhere, signimus technologies contact indore, gps tracker quotation callback india",
    ogImage: DEFAULT_OG_IMAGE,
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact-us" }
    ],
    faqItems: CONTACT_US_FAQS
  }
};

export function getSeoMetadataForPath(rawPathname = "/") {
  const cleanPath = rawPathname.length > 1 ? rawPathname.replace(/\/+$/, "") : rawPathname || "/";

  if (SEO_LANDING_PAGES[cleanPath]) {
    const page = SEO_LANDING_PAGES[cleanPath];
    const breadcrumbs = [
      { name: "Home", path: "/" },
      { name: page.h1.split(" — ")[0].split(" for ")[0], path: page.path }
    ];
    const schemas = [
      ORGANIZATION_SCHEMA,
      buildBreadcrumbSchema(breadcrumbs),
      buildProductSchema(page.productSchema),
      buildFaqSchema(page.faqs)
    ].filter(Boolean);

    return {
      path: page.path,
      canonicalUrl: `${SITE_URL}${page.path}`,
      title: page.title,
      description: page.metaDescription,
      keywords: page.keywords,
      ogType: "website",
      ogImage: page.ogImage || DEFAULT_OG_IMAGE,
      breadcrumbs,
      faqItems: page.faqs,
      schemas,
      landingPage: page
    };
  }

  if (cleanPath.startsWith("/products/")) {
    const productId = cleanPath.slice("/products/".length);
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      const breadcrumbs = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: product.name, path: `/products/${product.id}` }
      ];
      const priceMatch = product.priceLabel ? product.priceLabel.replace(/[^\d]/g, "") : "";
      const productSchema = buildProductSchema({
        name: product.name,
        description: product.tagline,
        image: `${SITE_URL}${product.image}`,
        sku: product.id.toUpperCase(),
        model: product.model,
        offers: priceMatch
          ? {
              "@type": "Offer",
              priceCurrency: "INR",
              price: priceMatch,
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/products/${product.id}`
            }
          : {
              "@type": "AggregateOffer",
              priceCurrency: "INR",
              lowPrice: "1300",
              highPrice: "2000",
              offerCount: "5",
              availability: "https://schema.org/InStock",
              url: `${SITE_URL}/products/${product.id}`
            }
      });

      return {
        path: cleanPath,
        canonicalUrl: `${SITE_URL}${cleanPath}`,
        title: `${product.name} (${product.model}) | Specs & Features | Trackanywhere`,
        description: `${product.name} — ${product.tagline}. Features: ${product.features.slice(0, 4).join(", ")}. Supplied by Signimus Technologies Private Limited.`,
        keywords: `${product.name}, ${product.model}, ${product.category}, Trackanywhere GPS India`,
        ogType: "product",
        ogImage: `${SITE_URL}${product.image}`,
        breadcrumbs,
        faqItems: [],
        schemas: [ORGANIZATION_SCHEMA, buildBreadcrumbSchema(breadcrumbs), productSchema].filter(Boolean),
        product
      };
    }
  }

  const staticMeta = STATIC_ROUTE_META[cleanPath] || STATIC_ROUTE_META["/"];
  const canonicalUrl = `${SITE_URL}${staticMeta.canonicalPath || staticMeta.path}`;
  const schemas = [
    ORGANIZATION_SCHEMA,
    buildBreadcrumbSchema(staticMeta.breadcrumbs),
    buildFaqSchema(staticMeta.faqItems)
  ].filter(Boolean);

  return {
    path: staticMeta.path,
    canonicalUrl,
    title: staticMeta.title,
    description: staticMeta.metaDescription,
    keywords: staticMeta.keywords,
    ogType: "website",
    ogImage: staticMeta.ogImage || DEFAULT_OG_IMAGE,
    breadcrumbs: staticMeta.breadcrumbs,
    faqItems: staticMeta.faqItems || [],
    schemas
  };
}

export function getAllSitemapPaths() {
  const staticPaths = [
    { path: "/", changefreq: "weekly", priority: "1.0" },
    { path: "/car-gps-tracker", changefreq: "weekly", priority: "0.95" },
    { path: "/bike-gps-tracker", changefreq: "weekly", priority: "0.95" },
    { path: "/fleet-tracking", changefreq: "weekly", priority: "0.95" },
    { path: "/gps-tracker-price", changefreq: "weekly", priority: "0.95" },
    { path: "/vehicle-tracking", changefreq: "weekly", priority: "0.95" },
    { path: "/gps-dashcam", changefreq: "weekly", priority: "0.90" },
    { path: "/about-us", changefreq: "monthly", priority: "0.80" },
    { path: "/contact-us", changefreq: "monthly", priority: "0.85" },
    { path: "/products", changefreq: "weekly", priority: "0.90" },
    { path: "/pricing", changefreq: "weekly", priority: "0.90" },
    { path: "/tracking-app", changefreq: "monthly", priority: "0.85" },
    { path: "/fleet-management", changefreq: "monthly", priority: "0.85" },
    { path: "/resources", changefreq: "monthly", priority: "0.80" }
  ];

  const productPaths = PRODUCTS.map((p) => ({
    path: `/products/${p.id}`,
    changefreq: "monthly",
    priority: "0.80"
  }));

  return [...staticPaths, ...productPaths];
}

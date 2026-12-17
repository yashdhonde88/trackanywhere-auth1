// Plain-English structured summaries of all 6 TrackAnywhere / Signimus PDFs

export const RESOURCE_DOCS = [
  {
    id: "l57-quick-install",
    tabTitle: "Quick Installation Guide",
    badge: "Installation Manual • 8 Pages",
    title: "BeiDou & GPS Vehicle Tracker — Quick Installation Guide",
    subtitle:
      "Plain-English hardware specifications, step-by-step wiring guide, indicator light meanings, SMS setup commands, and troubleshooting tips.",
    sourceFileName: "L57-English_Manual_(2).pdf",
    pdfUrl: "/resources/L57-Beidou-GPS-Quick-Installation-Guide.pdf",
    notice:
      "Please read this guide carefully before installing or using the tracker so everything works smoothly from day one. Product appearance, color, and included accessories may vary without prior notice. Always use this device strictly for lawful tracking purposes.",
    highlights: [
      { label: "Size & Weight", value: "72 × 30 × 14 mm, 30 grams (fire-resistant ABS plastic casing)" },
      { label: "Cellular & GPS Chips", value: "SIMCOM H7690C cellular modem + Core & Object CC1161W GPS chip" },
      { label: "Supported Vehicle Power", value: "9V to 90V DC (compatible with 12V and 24V vehicle batteries)" },
      { label: "GPS Accuracy & Lock Speed", value: "Accurate within 5 meters (locks in 1 sec warm / under 35 sec cold)" }
    ],
    sections: [
      {
        kind: "table",
        heading: "Device Specifications",
        intro: "Key physical dimensions, cellular network support, and electrical ratings for this tracker.",
        columns: ["Category", "Specification", "Details"],
        rows: [
          ["Physical Body", "Dimensions", "72 × 30 × 14 mm"],
          ["Physical Body", "Casing Material", "Fire-resistant ABS plastic"],
          ["Physical Body", "Weight", "30 grams (0.03 kg)"],
          [
            "Mobile Network",
            "Supported 4G Bands (Asia-Pacific)",
            "LTE-FDD: B1, B3, B5, B8 | LTE-TDD: B34, B38, B39, B40, B41"
          ],
          ["Connectivity", "Mobile Data Protocol", "GPRS Class 12, TCP/IP"],
          ["Internal Chips", "Cellular Modem Chip", "SIMCOM H7690C"],
          ["Internal Chips", "Satellite Positioning Chip", "Core & Object CC1161W"],
          [
            "GPS Speed",
            "Time to Find Location",
            "Warm start: 1 second or less | Cold start: 35 seconds or less (under open sky)"
          ],
          ["GPS Accuracy", "Location Precision", "Within 5 meters"],
          ["Temperature", "Operating Temperature", "-20°C to +70°C"],
          ["Temperature", "Safe Storage Temperature", "-40°C to +80°C"],
          ["Power", "Operating Voltage Range", "9V to 90V DC"],
          ["Power", "Standby Power Draw", "100 microamps (100 µA)"],
          ["Power", "Active Power Draw", "75 mA/h"]
        ]
      },
      {
        kind: "list",
        heading: "Key Features",
        intro: "Core tracking, safety, and fleet management capabilities built into the device.",
        items: [
          "Dual-satellite live positioning using both GPS and BeiDou satellites for faster locks",
          "Geofence alerts (virtual boundaries) when a vehicle enters or exits a set zone",
          "Trip and route history playback to review where a vehicle traveled",
          "Distance and mileage reporting for daily operations",
          "Remote device restart via command without physically touching the unit",
          "Instant overspeed alerts when the vehicle exceeds your speed limit",
          "Power-disconnect warning alert if external battery power is cut (optional)",
          "Remote fuel or ignition cut-off control via relay (optional)"
        ]
      },
      {
        kind: "list",
        heading: "SIM Card Setup, 4-Wire Installation & First Login",
        intro: "Follow these practical steps carefully before hiding and powering on the tracker.",
        items: [
          "Install outdoors in an open-sky area; professional installation is recommended. Always turn the tracker OFF before inserting or removing a SIM card.",
          "Inserting the SIM card: Slide the front cover latches open, lift the SIM holder cover, insert an active 4G SIM card (with mobile data active, account balance, and SIM PIN lock disabled), then slide the latch left to LOCK it.",
          "Powering the unit: Inserting the SIM turns the unit on, and removing it turns the unit off. If a backup battery is fitted, always disconnect main power before taking the SIM card out.",
          "Red Wire (Required): Connect to the positive (+) terminal of your vehicle battery (standard 12V to 24V power).",
          "Black Wire (Required): Connect to a separate negative (-) ground point. Always use the original power cable and keep the negative ground wire isolated from shared vehicle grounds.",
          "Orange Wire (Optional): Connect to the ACC ignition wire to detect when the vehicle engine is turned on or off.",
          "Yellow Wire (Optional): Connects to an external 12V/24V fused relay (pins 85, 86, 30, 87a) if you want remote fuel or power cut-off.",
          "First app sign-in: Use the barcode number printed on the tracker as your login ID and 123456 as the initial password (be sure to change this password right after logging in)."
        ]
      },
      {
        kind: "table",
        heading: "What the Indicator Lights Mean",
        intro: "Check the three LED status lights on the tracker to confirm mobile data, GPS lock, and power.",
        columns: ["Light Color", "What It Monitors", "Normal Status", "Problem / Alert Status"],
        rows: [
          ["Yellow", "Mobile Network (GSM) Signal", "Blinking regularly", "Solid light (not blinking): Not connected to mobile network"],
          ["Blue", "GPS / Satellite Signal", "Blinking regularly", "Solid light or off: Waiting for GPS location lock"],
          ["Red", "Vehicle Power Supply", "Solid on", "Flashing: External vehicle power is disconnected"]
        ]
      },
      {
        kind: "table",
        heading: "Basic SMS Setup Commands (Default Password: 123456)",
        intro: "Send these text messages from your phone to the SIM number inside the tracker to configure or check it remotely.",
        columns: ["What You Want to Do", "SMS Command to Send"],
        rows: [
          ["Reset device back to factory defaults", "begin123456"],
          ["Set server address and port (0 = primary server, 1 = backup server)", "adminip123456 www.gps2828.com 7018 0"],
          ["Check current vehicle and tracker status", "check123456"],
          ["Configure mobile data APN settings", "apn123456 <APN> <username> <password> (separated by spaces)"],
          ["Turn ignition (ACC) alerts ON", "ACC123456 1 (replace 123456 with your password)"],
          ["Turn ignition (ACC) alerts OFF", "ACC123456 0"],
          ["Remotely cut off fuel and engine power", "stop123456"],
          ["Restore fuel and engine power", "resume123456"],
          ["Set location update frequency (e.g., every 20 seconds)", "itv123456 20"],
          ["Switch to continuous real-time tracking mode", "mod123456 0"],
          ["Switch to vibration / movement-activated mode", "mod123456 1"]
        ]
      },
      {
        kind: "table",
        heading: "Troubleshooting Common Problems",
        intro: "Quick fixes if your tracker shows offline, cannot get a signal, or reports delayed positions.",
        columns: ["Common Problem", "Likely Cause", "How to Fix It"],
        rows: [
          [
            "Poor cellular or GPS reception",
            "Tall buildings, dense urban areas, or underground basements block wireless and satellite signals.",
            "Move the vehicle outdoors to an area with clearer network coverage and open sky."
          ],
          [
            "Cannot connect to the mobile network",
            "Mobile carrier signal is too weak at the vehicle's current location.",
            "Drive or move the vehicle to an area with stronger cellular coverage."
          ],
          [
            "Tracker cannot find its GPS location",
            "Metal panels or obstructions above the tracker are blocking or weakening satellite signals.",
            "Reposition the tracker to a spot facing upward with no metal covering it."
          ],
          [
            "Tracker appears offline and LEDs are off",
            "Main vehicle battery power is disconnected, or the device lights entered power-saving sleep mode.",
            "Inspect the power wiring and fuse, restore battery power, and restart the device manually."
          ],
          [
            "Location looks inaccurate or delayed on the app",
            "The device does not have a fresh satellite lock yet, causing queued or delayed updates.",
            "Move the vehicle out into an open-sky area so the tracker can refresh its GPS lock."
          ]
        ]
      }
    ]
  },
  {
    id: "signimus-l57-manual",
    tabTitle: "4G LTE Tracker User Manual",
    badge: "User Manual • 6 Pages",
    title: "Signimus Technologies — 4G LTE GPS Tracker User Manual",
    subtitle:
      "Plain-English setup instructions for cars, motorcycles, and scooters, hardware specifications, wiring guide, and status lights.",
    sourceFileName: "L57_GPS_Tracker_User_Manual_Signimus_Technologies.pdf",
    pdfUrl: "/resources/Signimus-Technologies-4G-LTE-GPS-Tracker-User-Manual.pdf",
    notice:
      "Important: Always insert the SIM card BEFORE switching the device power ON, otherwise the tracker may fail to detect the SIM card. Security and status alerts are sent only to your registered admin phone number.",
    highlights: [
      { label: "Dimensions & Chipsets", value: "79 × 34 × 18 mm | Quectel EC800G-CN 4G modem + AT6558R GPS" },
      { label: "Mobile Network Support", value: "4G LTE with 2G GSM backup (FDD B1/B3/B5/B8, TDD B34/B38/B39/B40/B41)" },
      { label: "Internal Backup Battery", value: "110 mAh / 3.7V Li-Polymer (7.8 mA standby, 92–118 mA active)" },
      { label: "Accuracy & Protocol", value: "GT06 protocol | Within 5 meters (CEP) | -162 dBm sensitivity" }
    ],
    sections: [
      {
        kind: "list",
        heading: "Key Capabilities",
        intro: "Everyday tracking, security alerts, and vehicle telemetry included with this 4G LTE model.",
        items: [
          "Live GPS tracking anytime from the mobile app or web portal",
          "Instant alerts when the vehicle moves unexpectedly or ignition turns on/off",
          "Overspeed warnings and ignition (ACC) status detection",
          "Power-cut tamper alert powered by the built-in backup battery",
          "Automatic location updates whenever the vehicle makes a turn",
          "External vehicle battery voltage monitoring",
          "Trip mileage and distance summaries",
          "Optional remote fuel or engine power cut-off"
        ]
      },
      {
        kind: "table",
        heading: "Hardware & Technical Specifications",
        intro: "Complete technical details covering cellular bands, GPS lock speed, operating temperatures, and power usage.",
        columns: ["Specification", "Details"],
        rows: [
          ["Dimensions", "79 × 34 × 18 mm"],
          ["4G LTE Module", "Quectel EC800G-CN (LTE Cat 1)"],
          ["GPS Satellite Chip", "AT6558R"],
          ["Network Connectivity", "4G LTE with automatic 2G GSM fallback"],
          ["Supported Frequency Bands", "LTE-FDD B1/B3/B5/B8 | LTE-TDD B34/B38/B39/B40/B41"],
          ["Satellite Systems", "GPS and BeiDou (BDS)"],
          ["Tracking Signal Sensitivity", "-162 dBm"],
          ["Location Accuracy", "Within 5 meters (CEP)"],
          ["Time to First GPS Lock (Open Sky)", "Cold start: under 35 seconds | Hot start: under 1 second"],
          ["Working Voltage", "9V to 90V DC"],
          ["Data Protocol", "GPRS Class 12, TCP/IP"],
          ["Operating Temperature", "-20°C to +70°C"],
          ["Backup Battery", "110 mAh / 3.7V rechargeable Li-Polymer battery"],
          ["Standby Current", "7.8 mA"],
          ["Active Working Current", "92 to 118 mA"],
          ["Server Protocol Type", "GT06 protocol"]
        ]
      },
      {
        kind: "list",
        heading: "SIM Card Setup, Wiring & Recommended Mounting Spots",
        intro: "Step-by-step instructions to insert the SIM, wire the power harness, and hide the device cleanly.",
        items: [
          "SIM Card Setup: Use an active 4G SIM card with mobile data enabled, sufficient balance, and no PIN lock. Open the back cover, insert the SIM card first, and then turn the ON/OFF switch to ON.",
          "Power & Ignition Wiring: Connect the Red wire through a 3A fuse to the positive (+) terminal of the 12V/24V battery, the Black wire to negative (-) ground, and the Green wire to the ACC ignition key switch.",
          "Optional Engine Cut-Off Relay: Connect the Yellow wire to relay pin 86, connect pin 85 (white) to positive (+), and wire the green fuel pump circuit through relay pins 87a and 30.",
          "Mounting in a Car: Place the tracker facing upward with no metal directly above it — ideal spots include under the front windshield, under the rear windshield, or inside the dashboard.",
          "Mounting on a Motorcycle or Scooter: Place securely under the rear seat, inside the taillight cover or plastic body panel, or around the speedometer and headlight cover."
        ]
      },
      {
        kind: "table",
        heading: "LED Status Light Guide",
        intro: "Quickly verify whether the tracker has network reception, a satellite fix, and steady vehicle power.",
        columns: ["Light Color", "What It Monitors", "Normal Working Light", "Problem / Alert Light"],
        rows: [
          ["Yellow", "Mobile Network (GSM) Signal", "Flashes once every 3 seconds", "Solid light: No mobile network connection"],
          ["Blue", "GPS Satellite Signal", "Flashing steadily", "Solid light or no light: GPS signal not locked yet"],
          ["Red", "Power Supply", "Solid light on", "Flashing: External vehicle power is disconnected"]
        ]
      }
    ]
  },
  {
    id: "signimus-l57-protocol",
    tabTitle: "L57 Communication Protocol",
    badge: "Developer Guide • 38 Pages",
    title: "Signimus Technologies — GPS Tracker Communication Protocol (L57)",
    subtitle:
      "Plain-English explanation of how the L57 tracker communicates login, location, heartbeat, voltage, AC, ignition, and alarm messages with the server.",
    sourceFileName: "L57_Protocol_with_input_vol,ac,_acc_alarm_(1)_(2).pdf",
    pdfUrl: "/resources/Signimus-Technologies-GPS-Tracker-Communication-Protocol-L57.pdf",
    notice:
      "This technical reference explains how L57 GPS devices exchange binary packets with a tracking server over mobile data. Every packet has a (10 + N) byte frame starting with 0x78 0x78, ending with 0x0D 0x0A, and verified using a CRC-ITU checksum.",
    highlights: [
      { label: "Packet Start & End Markers", value: "Starts with 0x78 0x78  •  Ends with 0x0D 0x0A  •  2-Byte CRC-ITU check" },
      { label: "Main Message IDs", value: "0x01 Login • 0x12 Location • 0x13 Status • 0x16 Alarm • 0x80 Command" },
      { label: "Ignition & AC Alarm Codes", value: "0x07 Ignition On • 0x08 Ignition Off • 0x09 AC On • 0x0A AC Off" },
      { label: "Address Lookup Replies", value: "0x17 Chinese Address (1-byte len) • 0x97 English Address (2-byte len)" }
    ],
    sections: [
      {
        kind: "table",
        heading: "How Data Packets Are Structured",
        intro: "Every message sent between the tracker and server follows this standard layout and uses these packet IDs.",
        columns: ["Field or Packet ID", "Packet Size", "What It Does in Plain English"],
        rows: [
          ["Start Marker (Start Bit)", "2 Bytes", "Fixed bytes (0x78 0x78) that mark the start of every packet."],
          [
            "Packet Length",
            "1 Byte (2 Bytes on 0x97)",
            "Tells the server the remaining length: Packet Type + Data Payload + Serial Number + Error Check (5 + N bytes)."
          ],
          [
            "Login Message (0x01)",
            "18 Bytes total",
            "Sent when the device connects. Shares its 15-digit IMEI number (encoded in 8 bytes), and the server replies with a 0x01 confirmation."
          ],
          [
            "Location Data (0x12)",
            "36 Bytes (0x1F length)",
            "Reports date and time (6 bytes), satellite count, latitude and longitude coordinates, current speed (0–255 km/h), heading/status (2 bytes), and mobile tower details (MCC, MNC, LAC, Cell ID)."
          ],
          [
            "Heartbeat / Status (0x13)",
            "15 Bytes (0x0A length)",
            "Sent roughly every 3 minutes to confirm the device is online, along with device flags, battery voltage level (0–6), and signal strength (0–4). Server replies with 0x13."
          ],
          [
            "Text Command Reply (0x15)",
            "Variable length",
            "Returns the text output after the tracker runs a server-sent command (0x80)."
          ],
          [
            "Alarm Packet (0x16)",
            "42 Bytes (0x25 length)",
            "Combines full GPS coordinates, mobile tower IDs, status info, voltage, signal level, plus a 2-byte alarm and language code whenever an alert triggers."
          ],
          [
            "Phone Address Lookup (0x1A)",
            "46+ Bytes",
            "Asks the server to look up a street address for a 21-byte SOS phone number."
          ],
          [
            "Street Address Reply (0x17 / 0x97)",
            "Variable length",
            "Server responds with a formatted UNICODE address string: ADDRESS&&Content&&Phone## (0x17 for Chinese, 0x97 for English)."
          ],
          [
            "Server Command (0x80)",
            "15 + M + N Bytes",
            "Lets the server push ASCII commands plus a 4-byte server flag to the tracker (such as DWXX#, DYD#, or HFYD#)."
          ],
          [
            "Error Check & End Marker",
            "2 Bytes + 2 Bytes",
            "2-byte CRC-ITU checksum calculated from Packet Length through Serial Number, followed by fixed stop bytes 0x0D 0x0A."
          ]
        ]
      },
      {
        kind: "table",
        heading: "Device Status, Battery Voltage, Signal & Alarm Codes",
        intro: "How the status byte, signal bars, battery indicator, and alert codes are decoded by the server.",
        columns: ["Status Field", "Bit / Hex Value", "Plain-English Meaning"],
        rows: [
          ["Fuel / Power Status (Bit 7)", "1 or 0", "1 = Fuel and engine power cut off | 0 = Connected normally"],
          ["GPS Tracking Switch (Bit 6)", "1 or 0", "1 = GPS tracking is ON | 0 = GPS tracking is OFF"],
          [
            "Alert Status Bits (Bits 5 to 3)",
            "100 / 011 / 010 / 001 / 000",
            "100 = SOS Alert | 011 = Low Battery | 010 = External Power Cut | 001 = Shock/Vibration | 000 = Normal"
          ],
          [
            "Charging, Ignition & Arm Bits (Bits 2 to 0)",
            "Bit 2 / Bit 1 / Bit 0",
            "Bit 2 = Charging On/Off | Bit 1 = Ignition (ACC) High/Low | Bit 0 = Device Armed/Disarmed"
          ],
          [
            "Battery Voltage Level (0 to 6)",
            "0x00 to 0x06",
            "0 = Shut down, 1 = Extremely Low, 2 = Very Low, 3 = Low, 4 = Medium, 5 = High, 6 = Very High"
          ],
          [
            "Mobile Signal Strength (0 to 4)",
            "0x00 to 0x04",
            "0 = No signal, 1 = Extremely weak, 2 = Very weak, 3 = Good, 4 = Strong"
          ],
          [
            "Alarm Type Byte (0x16 Packet)",
            "0x00 to 0x0A",
            "00 = Normal, 01 = SOS, 02 = Power Cut, 03 = Shock, 04 = Entered Geofence, 05 = Left Geofence, 06 = Overspeed, 07 = Ignition On, 08 = Ignition Off, 09 = AC On, 0A = AC Off"
          ],
          ["Reply Language Byte", "0x01 or 0x02", "0x01 = Chinese | 0x02 = English (for example, 0x00 0x02 means Normal + English)"]
        ]
      },
      {
        kind: "list",
        heading: "How Connections, Retries & Coordinates Work",
        intro: "Connection lifecycle rules and math formulas used by developers integrating L57 hardware.",
        items: [
          "Standard connection sequence: The tracker connects via mobile data, sends a Login packet (0x01), waits up to 5 seconds for server acknowledgment, and then uploads combined GPS/cell location packets (0x12) plus a heartbeat check (0x13) every 3 minutes.",
          "Unregistered device rule: Even if an IMEI is not registered yet, the server still acknowledges Login and Heartbeat packets instead of dropping the connection right away, preventing constant reconnect loops.",
          "Automatic recovery from timeouts: If a Login or Status reply is missed within 5 seconds, the device resets and rebuilds its mobile data session. After 3 failed attempts in a row, it schedules a reboot in 10 minutes (or 20 minutes if initial GPRS connections fail 3 times).",
          "How coordinates are encoded: GPS degrees and minutes (ddmm.mmmm) are converted into decimal minutes, multiplied by 30,000, and packed into a 4-byte big-endian unsigned integer.",
          "How CRC-ITU error checking (GetCrc16) works: Starts with 16-bit fcs = 0xFFFF, steps byte-by-byte from Packet Length through Serial Number using the 256-entry crctab16[] lookup table, and finishes with a bitwise inversion (~fcs)."
        ]
      }
    ]
  },
  {
    id: "personal-vehicle-brochure",
    tabTitle: "Personal Vehicle Brochure",
    badge: "Product Brochure • 5 Pages",
    title: "TrackAnywhere Personal Vehicle GPS — EV02 Complete Package",
    subtitle:
      "Plain-English overview of the EV02 personal GPS package for cars, bikes, and scooters — including SIM, 1-year plan, optional add-ons, and everyday uses.",
    sourceFileName: "TrackAnywhere_Premium_Brochure_GST.pdf",
    pdfUrl: "/resources/TrackAnywhere-Personal-Vehicle-GPS-Brochure-GST.pdf",
    notice:
      "One device for one vehicle with a full 1-year plan. Track your car, bike, or scooter right from your mobile phone anytime. Installation and delivery charges are billed extra — please confirm compatibility with your vehicle before ordering.",
    highlights: [
      { label: "Complete Package Price", value: "₹3,599 + 18% GST = ₹4,246.82 total (MRP ₹4,499 • 20% off)" },
      { label: "What Is in the Box", value: "EV02 2G GPS tracker, SIM card, 1-year plan & mobile app access" },
      { label: "Optional Fuel Monitoring", value: "Track fuel level in litres: ₹16,000 + 18% GST (₹18,880 total)" },
      { label: "Optional Health Diagnostics", value: "Read vehicle fault alerts: ₹10,000 + 18% GST (₹11,800 total)" }
    ],
    sections: [
      {
        kind: "table",
        heading: "Package Pricing & Optional Add-Ons",
        intro: "Transparent breakdown of the standard personal package and optional hardware upgrades.",
        columns: ["Package or Add-On", "Price (Before GST)", "Total (Incl. 18% GST)", "What Is Included"],
        rows: [
          [
            "Standard GPS Package (EV02 2G)",
            "₹3,599 (MRP ₹4,499 — 20% off)",
            "₹4,246.82",
            "GPS tracker, included SIM card, 1-year tracking subscription, and mobile app access for 1 personal vehicle."
          ],
          [
            "Optional Upgrade: Fuel Monitoring (in Litres)",
            "₹16,000 extra",
            "₹18,880",
            "Additional fuel-level sensor hardware to monitor fuel in litres (requires compatible vehicle setup)."
          ],
          [
            "Optional Upgrade: Vehicle Issue Diagnostics",
            "₹10,000 extra",
            "₹11,800",
            "Additional diagnostic capability to check vehicle health alerts (subject to vehicle compatibility)."
          ],
          [
            "Installation & Delivery",
            "Charged at actual cost",
            "Depends on location",
            "Arrange professional installation after delivery and confirm compatibility with your technician."
          ]
        ]
      },
      {
        kind: "list",
        heading: "Where to Mount It & Simple 3-Step Setup",
        intro: "Recommended placement spots and how quickly you can get started.",
        items: [
          "For Cars: Track parking locations, past drives, and entry/exit zones. Best placement spots are inside the dashboard, or under the front or rear windshield.",
          "For Bikes & Scooters: Check live location, daily distance, and speed, and set an alert zone around your home or regular parking spot.",
          "How to get started: Order the EV02 package online at khamele.com, arrange local technician installation, and log in to start live tracking."
        ]
      },
      {
        kind: "table",
        heading: "Everyday App Features & Vehicle Uses",
        intro: "See what you can check inside the app and which vehicles are supported.",
        columns: ["Category", "Feature or Vehicle Type", "How You Use It"],
        rows: [
          ["App Feature", "Live Location Map", "See your vehicle moving on a live map in real time (LIVE • Moving)."],
          ["App Feature", "Trip History", "Replay past routes and check trip times (for example, Trip • 09:15 AM)."],
          ["App Feature", "Daily Distance Tracking", "Check total kilometers driven today (example display: 32.6 km today)."],
          ["App Feature", "Speed Monitoring", "View live driving speed (example display: 48 km/h)."],
          ["App Feature", "Geofencing Zone Alerts", "Receive instant alerts whenever the vehicle enters or exits saved zones."],
          ["App Feature", "Vehicle Profile Card", "Save vehicle details and linked tracker info (e.g., My Car — MP 09 XX 1234)."],
          ["Vehicle Use", "Mobile Cranes", "Track crane locations between job sites and monitor site arrival/departure."],
          ["Vehicle Use", "Agricultural Tractors", "Review trips between farm fields and set boundaries around your yard."],
          ["Vehicle Use", "Commercial Trucks", "Monitor live delivery progress and review completed transport routes."],
          ["Vehicle Use", "Motorcycles", "Check commuter or delivery bike location, trip distance, and riding speed."],
          ["Vehicle Use", "Jeeps & SUVs", "Review family trips or field visits and set alerts for arrival points."],
          ["Vehicle Use", "Pickup Vans", "Locate service vans between customer visits and track kilometers per trip."]
        ]
      }
    ]
  },
  {
    id: "bulk-quotation-rev4",
    tabTitle: "Bulk Order Quotation (51+ Units)",
    badge: "Commercial Quote • 1 Page",
    title: "TrackAnywhere Bulk Supply Quotation (51+ GPS Units)",
    subtitle:
      "Plain-English summary of the 51-unit 4G GPS hardware quote, GST tax details, tiered volume discounts, extra charges, and partner terms (Ref: QT-20261204-01, Rev. 4).",
    sourceFileName: "Signimus_TrackAnywhere_Quotation_51_GPS_Rev4.pdf",
    pdfUrl: "/resources/Signimus-TrackAnywhere-Quotation-51-GPS-Rev4.pdf",
    notice:
      "Commercial price quotation only — this document is not a tax invoice. Issued by Signimus Technologies Private Limited (Scheme 114, Indore, MP 452010 | GSTIN: 23ABICS6843F1Z9) on December 4, 2026 for FY 2026–27.",
    highlights: [
      { label: "51 Units Hardware (Before Tax)", value: "₹73,950.00 (₹1,450 per unit • HSN Tax Code: 85269190)" },
      { label: "51 Units Hardware (Incl. 18% GST)", value: "₹87,261.00 total (₹13,311 GST • ₹1,711 per unit effective)" },
      { label: "Annual Software (51 Units)", value: "₹12,750 per year + GST (₹250/unit/year • SAC Code: 998319)" },
      { label: "SIM & Data Recharge (Extra)", value: "₹650 + GST per GPS device (dashcam plans billed at actuals)" }
    ],
    sections: [
      {
        kind: "table",
        heading: "Quotation Breakdown for 51 GPS Tracking Devices",
        intro: "Exact hardware and GST figures for a 51-device 4G LTE order.",
        columns: ["Item Description", "HSN Code", "Quantity", "Rate per Unit", "Total Amount"],
        rows: [
          ["4G LTE GPS Tracker (Hardware only, without SIM recharge)", "85269190", "51 units", "₹1,450.00", "₹73,950.00"],
          ["GST @ 18% on Hardware", "—", "51 units", "₹261.00", "₹13,311.00"],
          [
            "Total Hardware Amount (Including 18% GST)",
            "—",
            "51 units",
            "₹1,711.00 per unit",
            "₹87,261.00 (Eighty-Seven Thousand Two Hundred Sixty-One Rupees Only)"
          ]
        ]
      },
      {
        kind: "table",
        heading: "Volume Pricing Tiers & Partner Benefits (Excluding GST)",
        intro: "Per-unit hardware and annual software rates decrease as your order quantity grows.",
        columns: ["Order Quantity", "Hardware Price / Unit", "Software Price / Unit / Year", "Partner Benefits"],
        rows: [
          ["1 to 50 units", "₹2,000", "₹300", "Standard tracking software"],
          ["51 to 100 units", "₹1,450", "₹250", "Discounted annual renewal rate"],
          ["101 to 150 units", "₹1,400", "₹200", "Custom software branding option available"],
          ["151 to 200 units", "₹1,350", "₹150", "Free custom branding + agreed features*"],
          ["201 to 250 units", "₹1,300", "₹100", "Free custom branding + agreed features*"],
          ["More than 250 units", "Special pricing", "On request", "Custom-tailored partner package*"]
        ]
      },
      {
        kind: "table",
        heading: "Additional & Optional Charges (Excluded from Hardware Total)",
        intro: "Separate items such as SIM data plans, annual software, shipping, and installation.",
        columns: ["Charge Item", "Rate & Terms"],
        rows: [
          ["SIM Card & Data Recharge", "₹650 + GST per standard GPS tracker; dashcams and high-data setups are billed at actual cost."],
          ["Shipping & Delivery", "Estimated around ₹140; final delivery fee depends on order quantity and destination."],
          ["Annual Software Subscription (51 units)", "₹12,750 per year + applicable GST (SAC Code 998319)."],
          ["Installation & Accessories", "Not included in hardware price; wiring harnesses, sensors, relays, and installation are billed extra."],
          ["Printers & Billing Machines", "Quoted separately based on paper width, print quality, and model."]
        ]
      },
      {
        kind: "list",
        heading: "Software Ownership, Custom Branding & Order Terms",
        intro: "Key commercial policies that apply to bulk and partner orders.",
        items: [
          "In-house technology ownership: Signimus Technologies owns its software source code and device solution, enabling custom features and tailored development.",
          "Custom branding tiers: Orders below 101 devices can request custom work for a nominal agreed charge; 101–150 devices qualify for custom software branding at agreed rates; 151+ devices include free software branding and agreed features (extra scope billed separately).",
          "Renewals & returns: Annual software renewal prices may be adjusted in future years (there is no lifetime-free commitment). Orders are non-refundable and non-returnable after dispatch, except where required by law for warranty claims or defective/incorrect items.",
          "Before shipping: Vehicle compatibility, payment terms, and dispatch schedules are confirmed prior to shipment, with GST split based on the delivery state."
        ]
      }
    ]
  },
  {
    id: "khamele-store-catalog",
    tabTitle: "Complete Product Catalog",
    badge: "Product Catalog • 8 Pages",
    title: "Signimus Technologies & Khamele — Complete Product Catalog",
    subtitle:
      "Plain-English guide to every product sold via Khamele: GPS trackers, dual dashcams, dairy automation hardware, digital scales, NFC smart cards, and customer support.",
    sourceFileName:
      "SIGNIMUS_TECHNOLOGIES_PRIVATE_LIMITED_All_Products_-_Buy_All_Products_from_https___khamele.com_online_at_best_prices.pdf",
    pdfUrl: "/resources/Khamele-Signimus-All-Products-Catalog.pdf",
    notice:
      "Storefront promotion: Minimum 30% off featured products (exact discounts vary by product as listed below). All orders are fulfilled by Signimus Technologies Private Limited through khamele.com.",
    highlights: [
      { label: "Call or WhatsApp Support", value: "+91 82259 98112 (Customer Support open 24/7)" },
      { label: "Email & Office Location", value: "support@signimus.com | Indore, Madhya Pradesh 452001" },
      { label: "GPS Packages Listed", value: "₹4,129 – ₹5,427 (1-Year Bundles) | ₹16,709 (GPS Dashcam)" },
      { label: "Accepted Payment Methods", value: "PhonePe, Google Pay, Paytm, UPI, RuPay, Mastercard, and Visa" }
    ],
    sections: [
      {
        kind: "table",
        heading: "GPS Trackers & Dashcam Hardware",
        intro: "Complete 1-year GPS tracker bundles and road/cabin video dashcams listed on khamele.com.",
        columns: ["Product Name", "Sale Price", "MRP & Discount", "What Is Included"],
        rows: [
          ["TrackAnywhere Complete GPS Tracker (Car / Dashboard)", "₹4,247", "₹5,309 (20% off)", "GPS tracker + SIM card + 1-year tracking plan"],
          ["TrackAnywhere Complete GPS Tracker (EV02 2G Scooter)", "₹4,247", "₹5,309 (20% off)", "EV02 2G tracker + SIM card + 1-year tracking plan"],
          ["TrackAnywhere Complete GPS Tracker (Under-Seat / Motorcycle)", "₹4,247", "₹5,309 (20% off)", "Compact wired under-seat or handlebar kit"],
          ["TrackAnywhere Complete GPS Tracker (Taxi & Bike Variant)", "₹4,129", "₹5,309 (22% off)", "Tracking device + SIM + connectivity bundle"],
          [
            "TrackAnywhere Complete 4G GPS Tracker (TA-PICKUP-COMPLETE1Y)",
            "₹5,427",
            "₹7,669 (29% off)",
            "4G GPS tracker + wiring harness + active 1-year SIM + shareable live location link"
          ],
          ["TrackAnywhere GPS Dashcam (Road & Driver Recording)", "₹16,709", "₹16,710 (Listed price)", "Dual-camera video dashcam with built-in GPS location tracking"]
        ]
      },
      {
        kind: "table",
        heading: "Dairy Automation (MilkRecord AMCU / DPU) & Weighing Scales",
        intro: "Digital milk collection software, Bluetooth adapters, platform scales, and ultrasonic analyzers.",
        columns: ["Product Name", "Sale Price", "MRP & Discount", "What It Does"],
        rows: [
          ["MilkRecord POS Starter — 1 Year", "₹1,415", "₹4,720 (70% off)", "Dairy shop point-of-sale billing, customer credit tracking, and stock management"],
          ["MilkRecord AMCU / DPU Bluetooth Connect", "₹5,013", "₹5,014 (Listed price)", "Connects your milk analyzer and digital weighing scale wirelessly to the mobile app"],
          ["MilkRecord AMCU / DPU with Bluetooth Receiver", "₹10,025", "₹10,026 (Listed price)", "Complete dairy collection unit with a Bluetooth receiver"],
          ["Wicom 30 kg RS-232 Digital Weighing Scale", "₹5,309", "₹8,259 (35% off)", "30 kg digital scale equipped with an RS-232 data port"],
          ["Kishan 60 kg Digital Milk Weighing Scale", "₹6,475", "₹6,476 (Listed price)", "Heavy-duty 60 kg digital platform scale built for dairy collection centers"],
          ["WICOM Ultrasonic Milk Analyzer (FAT & SNF)", "₹48,734", "₹48,735 (Listed price)", "Ultrasonic Lactoscan analyzer that measures milk fat and solids-not-fat (SNF)"]
        ]
      },
      {
        kind: "table",
        heading: "Initiator Smart NFC & QR Cards, Keychains & Standees",
        intro: "Tap-or-scan digital cards, counter standees, and keychains for quick sharing and bookings.",
        columns: ["Product Line", "Sale Price", "MRP & Discount", "Common Uses"],
        rows: [
          [
            "Initiator Practice, TableTap & Pro NFC Cards (Clinic, Menu, Sales, Property, Advisory)",
            "₹1,179",
            "₹1,769 (33% off)",
            "Tap-or-scan digital business card, Google review standee, and digital menu"
          ],
          ["Initiator Signature NFC Founder Card", "₹1,533", "₹2,359 (35% off)", "Premium tap-to-share NFC digital business card for founders"],
          ["Initiator Tour Operator NFC Booking & Itinerary Card", "₹943", "₹1,415 (33% off)", "Share trip itineraries, WhatsApp chat links, and quick trip rebooking"],
          [
            "Initiator Taxi Driver, Pickup, Clinic & Custom NFC Card",
            "₹825",
            "₹1,179 (30% off)",
            "One-tap customer support, ride booking, and repeat service reorders"
          ],
          [
            "Initiator Lifetime Service, Bike Rental & ServicePro NFC Keychains",
            "₹353",
            "₹943 (62% off)",
            "Quick-connect NFC keychain for two-wheeler rentals and service returns"
          ]
        ]
      },
      {
        kind: "list",
        heading: "Company Details, Customer Support & Store Policies",
        intro: "Official contact details and policies published on the Signimus Khamele storefront.",
        items: [
          "Company overview: Signimus Technologies Private Limited offers GPS trackers, vehicle safety accessories, dairy AMCU hardware, and smart NFC products.",
          "24/7 customer support: Call or message on WhatsApp at +91 82259 98112, or email support@signimus.com.",
          "Registered office: Signimus Technologies Private Limited, Indore, Madhya Pradesh 452001.",
          "Published storefront policies: About Us, Privacy Policy, Return Policy, Shipping Policy, and Terms & Conditions are available on khamele.com.",
          "Popular categories: Car & Bike Trackers, Dairy POS Billing & Weighing Scales, NFC Visiting Cards, Quick-Connect Keychains, Standees, and Combo Packs."
        ]
      }
    ]
  }
];

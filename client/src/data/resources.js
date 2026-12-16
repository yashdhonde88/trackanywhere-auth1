// Structured content extracted verbatim from all 6 TrackAnywhere / Signimus PDFs

export const RESOURCE_DOCS = [
  {
    id: "l57-quick-install",
    badge: "Manual • 8 Pages",
    category: "Installation Manuals",
    title: "Beidou/GPS Positioning Device — Quick Installation Guide",
    subtitle: "Hardware specifications, 4-wire installation diagram, LED indicators, SMS commands & troubleshooting",
    sourceFileName: "L57-English_Manual_(2).pdf",
    pdfUrl: "/resources/L57-Beidou-GPS-Quick-Installation-Guide.pdf",
    notice:
      "Please read the quick installation and usage guide carefully before use to ensure correct and rapid operation. Product appearance, color, and accessories are subject to change without notice! *Please use this product legally only; illegal use is strictly prohibited.",
    highlights: [
      { label: "Dimensions & Body", value: "72 × 30 × 14 mm (ABS fireproof, 0.03 kg)" },
      { label: "Chipsets", value: "SIMCOM H7690C (Comm) / Core & Object CC1161W (GNSS)" },
      { label: "Operating Voltage", value: "9–90 V DC (Standard supply 12V–24V DC)" },
      { label: "Positioning Accuracy", value: "< 5 meters (Warm <= 1 s, Cold <= 35 s)" }
    ],
    tables: [
      {
        heading: "I. Basic Parameters of Equipment",
        columns: ["Group", "Content", "Parameter"],
        rows: [
          ["Body", "Size", "72*30*14 mm"],
          ["Body", "Shell material", "ABS fireproof material"],
          ["Body", "Unit weight", "0.03 KG"],
          [
            "Version selection (frequency band)",
            "Asia Pacific version",
            "LTE-FDD: B1/B3/B5/B8 | LTE-TDD: B34/B38/B39/B40/B41"
          ],
          ["Parameter", "GPRS", "Class 12, TCP/IP"],
          ["Parameter", "Communication chips", "SIMCOM H7690C"],
          ["Parameter", "Positioning chip", "Core & Object CC1161W"],
          ["Parameter", "Power supply upon startup", "Warm start: <= 1 s (open area) | Cold start: <= 35 s (open area)"],
          ["Parameter", "Positioning accuracy", "< 5 meters"],
          ["Current", "Operating temperature", "-20°C to +70°C"],
          ["Current", "Storage temperature", "-40°C to +80°C"],
          ["Current", "Voltage", "9-90 V DC"],
          ["Current", "Standby current", "100uA"],
          ["Current", "Operating current", "75 mA/h"]
        ]
      },
      {
        heading: "IV. Indicator Light Description",
        columns: ["Indicator Light Color", "Meaning", "Normal Working Condition", "Work Abnormality"],
        rows: [
          ["Yellow", "GSM signal", "Blinking", "Constant light: GSM not connected"],
          ["Blue", "Communication signals", "Blinking", "Always on / Not on: Not located"],
          ["Red", "Power signal", "Solid on", "Flashing: External power supply not connected"]
        ]
      },
      {
        heading: "V. SMS Commands (Default Password: 123456)",
        columns: ["Function", "SMS Command"],
        rows: [
          ["Restore factory settings", "begin123456"],
          ["Configure platform IP and port (0 = primary, 1 = secondary)", "adminip123456 www.gps2828.com 7018 0"],
          ["Vehicle Status Inquiry", "check123456"],
          ["Set APN", "apn123456 + space APN + space APN username + space APN password"],
          ["ACC alarm (enabled)", "ACC + password + space + 1"],
          ["ACC alarm (off)", "ACC + password + space + 0"],
          ["Fuel and power cut-off", "stop + password"],
          ["Restore oil and electricity", "resume + password"],
          ["Reporting interval", "itv + password + space + 20"],
          ["Real-time mode", "mod + password + space + 0"],
          ["Vibration mode", "mod + password + space + 1"]
        ]
      },
      {
        heading: "VI. Troubleshooting Guide",
        columns: ["Frequently Asked Questions", "Fault Analysis", "Solution"],
        rows: [
          [
            "Poor signal reception",
            "In densely populated areas with tall buildings and in basements, radio waves cannot propagate effectively.",
            "Please move to a location with better signal."
          ],
          ["Unable to connect to the network", "Weak signal", "Please move to an area with a strong signal."],
          [
            "Unable to locate",
            "The satellite signal at the installation location is blocked or significantly attenuated by metal, making positioning impossible.",
            "Change to the optimal installation location."
          ],
          [
            "Platform showing offline / Indicator light not lit",
            "Terminal main power supply failure / indicator light in sleep",
            "Check the power supply and manually restart the device."
          ],
          [
            "Platform location anomaly",
            "Location not located; location data is delayed.",
            "Remove the terminal from the outdoor testing area / change its location."
          ]
        ]
      }
    ],
    lists: [
      {
        heading: "II. Product Functions",
        items: [
          "Beidou + GPS positioning",
          "Electronic fence (geofencing)",
          "Trajectory Replay",
          "Mileage statistics",
          "Remote restart",
          "Overspeed warning",
          "Power failure alarm (optional)",
          "Remote fuel/power cut-off (optional)"
        ]
      },
      {
        heading: "III. SIM Card Insertion & 4-Wire Installation Steps",
        items: [
          "Conduct installation outdoors; professional installer recommended. Turn device OFF before inserting or removing SIM card.",
          "1) Open front cover by sliding panel using latches; 2) Slide cover upwards to open SIM card holder; 3) Insert activated 4G GSM SIM (GPRS enabled, full balance, no PIN code) and lock latch to left (LOCK).",
          "Insert SIM to power on device; remove SIM to power off device. Turn off / remove card after removing power if battery is fitted.",
          "Wiring: Red -> positive terminal (+) of vehicle power supply (required); Black -> negative terminal (-) separate ground wire (required); Orange -> ACC ignition wire (optional); Yellow -> oil/power cut-off control via external 12V/24V relay pins 85/86/30/87a with fuse (optional).",
          "Wiring precaution: Standard power supply is 12V–24VDC; always use the original power cord and isolate black negative pole from shared ground wires.",
          "App login: Enter the barcode number printed on the device as login account; initial password is 123456 (change after login)."
        ]
      }
    ]
  },
  {
    id: "signimus-l57-manual",
    tabTitle: "Signimus Technologies — 4G LTE Manual",
    badge: "Manual • 6 Pages",
    category: "Installation Manuals",
    title: "Signimus Technologies — 4G LTE GPS Tracker User Manual",
    subtitle: "Vehicle, motorcycle & scooter installation, Quectel EC800G-CN specs, wiring diagram & complete GT06 command list",
    sourceFileName: "L57_GPS_Tracker_User_Manual_Signimus_Technologies.pdf",
    pdfUrl: "/resources/Signimus-Technologies-4G-LTE-GPS-Tracker-User-Manual.pdf",
    notice:
      "Reminder: Make sure to insert the SIM card FIRST, then power on the device; otherwise SIM recognition may fail. All alarms are sent to the configured admin number only.",
    highlights: [
      { label: "Dimensions & Module", value: "79 × 34 × 18 mm | Quectel EC800G-CN + AT6558R" },
      { label: "Network & Bands", value: "4G LTE / GSM fallback (FDD B1/B3/B5/B8, TDD B34/B38/B39/B40/B41)" },
      { label: "Backup Battery", value: "110mAh / 3.7V Li-Polymer (Standby 7.8mA, Work 92–118mA)" },
      { label: "Protocol & Accuracy", value: "GT06 protocol | < 5m CEP | -162 dBm sensitivity" }
    ],
    tables: [
      {
        heading: "2. Technical Specifications",
        columns: ["Content", "Specs."],
        rows: [
          ["Dim.", "79*34*18mm"],
          ["LTE Cat1 module", "Quectel EC800G-CN"],
          ["GPS chipset", "AT6558R"],
          ["Network", "4G LTE / GSM (with fallback support)"],
          ["Bands", "LTE-FDD B1/B3/B5/B8 | LTE-TDD B34/B38/B39/B40/B41"],
          ["GNSS", "GPS/BDS"],
          ["Tracking sensitivity", "-162dBm"],
          ["Location accuracy", "<5 meters CEP"],
          ["Time To First Fix (open sky)", "Cold status <35s | Hot status <1s"],
          ["Working voltage", "9-90VDC"],
          ["GPRS Protocol", "Class12, TCP/IP"],
          ["Operating temp.", "-20°C to +70°C"],
          ["Back up battery", "110mAh / 3.7V Li-Polymer battery"],
          ["Standby consumption", "7.8mA"],
          ["Working consumption", "92~118mA"],
          ["Protocol type", "GT06 protocol"]
        ]
      },
      {
        heading: "4. Device Light Description",
        columns: ["Light", "Signal", "Normal", "Abnormal"],
        rows: [
          ["Yellow", "GSM signal", "3s flashing", "Constant on: no network"],
          ["Blue", "GPS signal", "Flashing", "Constant on/or no light: not have GPS signal"],
          ["Red", "Power signal", "Constant on", "Flashing: disconnected power"]
        ]
      },
      {
        heading: "7. GT06 SMS Command List",
        columns: ["Function", "SMS Command / Syntax & Parameters"],
        rows: [
          ["APN query", "APN#"],
          ["APN set up", "APN,cmnet,,#  or  APN,cmnet,aaa,bbb#"],
          ["Server parameter query", "SERVER#"],
          ["Server parameter settings", "SERVER,1,domain,port,0#  or  SERVER,0,IP,port,0#"],
          ["Get Google link", "666#  |  URL#  |  POSITION#"],
          ["Status query", "STATUS#"],
          ["Version query", "VERSION#"],
          ["Query parameter settings", "PARAM#"],
          ["Restart command", "RESET#"],
          ["Cut engine", "RELAY,1#"],
          ["Resume engine", "RELAY,0#"],
          ["Add center number 1", "CENTER,A,center number#"],
          ["Delete center number 1", "CENTER,D#"],
          ["Query center number", "CENTER#"],
          ["Set data upload interval", "TIMER,T1,T2#  (T1=5~60s ACC ON; T2=60~3600s ACC OFF)"],
          ["Query data upload interval", "TIMER#"],
          ["Turn on vibration alarm settings", "SENALM,A,M#  (A=ON; M=0 GPRS, 1 SMS+GPRS, 2 GPRS+SMS+CALL)"],
          ["Turn off vibration alarm", "SENALM,OFF#"],
          ["Enable power cut alarm settings", "POWERALM,A,M,T1,T2,#  (M=0/1/2; T1=2~60s detect; T2=1-3600s min charge)"],
          ["Turn off power cut alarm", "POWERALM,OFF#"],
          ["Turn on ACC on alarm", "ACCALM,A,M#  (A=ON; M=0 GPRS, 1 SMS+GPRS, 2 GPRS+SMS+CALL)"],
          ["Close ACC on alarm", "ACCALM,OFF#"],
          ["Turn on ACC off alarm", "ACCOFFALM,A,M#  (A=ON; M=0 GPRS, 1 SMS+GPRS, 2 GPRS+SMS+CALL)"],
          ["Close ACC off alarm", "ACCOFFALM,OFF#"],
          ["Query ACC off alarm", "ACCOFFALM#"],
          ["SMS time zone setting", "GMT,A,B,C#  (A: E/W; B: Timezone; C: 0/15/30/45)"],
          ["SMS time zone query", "GMT#"],
          ["Set external voltage upload", "SZCS#GT06IEXVOL=1"],
          ["Set mileage data upload", "SZCS#GT06METER=0"]
        ]
      }
    ],
    lists: [
      {
        heading: "1. Features",
        items: [
          "Real-time tracking by APP / Platform",
          "Movement / Ignition on off alarm",
          "Speeding / ACC detection",
          "Power Cut alarm with internal battery",
          "Angle change update location",
          "External Voltage detection",
          "Mileage statistics",
          "Disable fuel or electricity (Optional)"
        ]
      },
      {
        heading: "3, 5 & 6. SIM Setup, Wiring & Vehicle Placement",
        items: [
          "SIM setup: Prepare 4G SIM with active GPRS data, balance, and PIN code disabled. Open back cover, insert SIM first, then toggle ON/OFF switch to ON.",
          "Wiring diagram: Red connects through a 3A FUSE to 12V/24V Storage battery (+); Black connects to (-); Green goes to ACC Ignition key; Yellow goes to relay pin 86 (with pin 85 wired white to +, and Oil Pump green circuit routed across relay 87a & 30).",
          "Car placement: Place with front side upward and no metal shielding under front windshield, under rear windshield, or around dashboard.",
          "Motorcycle / scooter placement: Under the back seat, inside the taillight cover or plastic component, or around the speedometer / headlight cover."
        ]
      }
    ]
  },
  {
    id: "signimus-l57-protocol",
    tabTitle: "Signimus Technologies — L57 Protocol",
    badge: "Protocol • 38 Pages",
    category: "Developer & Protocol Docs",
    title: "Signimus Technologies — GPS Tracker Communication Protocol (L57)",
    subtitle: "Binary TCP application-layer packet framing, protocol numbers, input voltage, AC & ACC alarm bits, commands & CRC-ITU",
    sourceFileName: "L57_Protocol_with_input_vol,ac,_acc_alarm_(1)_(2).pdf",
    pdfUrl: "/resources/Signimus-Technologies-GPS-Tracker-Communication-Protocol-L57.pdf",
    notice:
      "Defines the application-layer interaction between GPS tracking terminals and location-based servers. Frame structure is (10+N) bytes with Fixed Start Bit 0x78 0x78, Stop Bit 0x0D 0x0A, and CRC-ITU verification.",
    highlights: [
      { label: "Packet Delimiters", value: "Start: 0x78 0x78  |  Stop: 0x0D 0x0A  |  CRC-ITU (2 Bytes)" },
      { label: "Core Packet IDs", value: "0x01 Login • 0x12 Location • 0x13 Status • 0x16 Alarm • 0x80 Cmd" },
      { label: "Input Vol / AC / ACC Alarms", value: "0x07 Ignition On • 0x08 Ignition Off • 0x09 AC On • 0x0A AC Off" },
      { label: "Address Response IDs", value: "0x17 Chinese Address (1B len) • 0x97 English Address (2B len)" }
    ],
    tables: [
      {
        heading: "IV. Data Packet Structure & Protocol Numbers",
        columns: ["Protocol Value / Field", "Size / Packet", "Meaning & Behavior"],
        rows: [
          ["Start Bit", "2 Bytes", "Fixed value in HEX: 0x78 0x78"],
          ["Packet Length", "1 Byte (2B on 0x97)", "Length = Protocol Number + Information Content + Serial No. + Error Check (5 + N bytes)"],
          ["0x01 (Login Message)", "18 Bytes total", "Carries 15-digit IMEI BCD in 8 bytes; server responds with matching 0x01 ACK"],
          ["0x12 (Location Data)", "36 Bytes (0x1F len)", "GPS DateTime (6B), Sats/Len (1B), Lat/Lon (4B each = min*30000), Speed (1B 0–255 km/h), Course/Status (2B), LBS MCC/MNC/LAC/CellID"],
          ["0x13 (Heartbeat / Status)", "15 Bytes (0x0A len)", "Sent periodically (every ~3 mins) with Terminal Info, Voltage Level (0–6) & GSM Signal (0–4); server ACKs 0x13"],
          ["0x15 (String Information)", "Variable", "Terminal response payload after executing 0x80 command sent by server"],
          ["0x16 (Alarm Data)", "42 Bytes (0x25 len)", "Combined GPS + LBS + Status Information + Voltage + GSM + 2-byte Alarm/Language"],
          ["0x1A (Address Query by Phone)", "46+ Bytes", "Requests address resolution for a 21-byte SOS phone number"],
          ["0x17 / 0x97 (Address Reply)", "Variable", "Server returns UNICODE address string: ADDRESS&&Content&&Phone## (0x17 Chinese, 0x97 English)"],
          ["0x80 (Server Command)", "15+M+N Bytes", "Server pushes ASCII command + 4B Server Flag Bit to terminal (e.g. DWXX#, DYD#, HFYD#)"],
          ["Error Check & Stop Bit", "2B + 2B", "CRC-ITU lookup from Packet Length through Serial Number; ends with 0x0D 0x0A"]
        ]
      },
      {
        heading: "5.3.1.14–5.3.1.17 Terminal Status, Voltage, GSM & Alarm Codes",
        columns: ["Field / Byte", "Bit / Hex Code", "Decoded Meaning"],
        rows: [
          ["Terminal Byte Bit 7", "1 / 0", "1: Oil and electricity disconnected | 0: Connected"],
          ["Terminal Byte Bit 6", "1 / 0", "1: GPS tracking is on | 0: GPS tracking is off"],
          ["Terminal Byte Bit 5..3", "100 / 011 / 010 / 001 / 000", "100: SOS | 011: Low Battery | 010: Power Cut | 001: Shock | 000: Normal"],
          ["Terminal Byte Bit 2..0", "Bit2 / Bit1 / Bit0", "Bit2: Charge On/Off | Bit1: ACC High/Low | Bit0: Activated/Deactivated"],
          ["Voltage Level (0–6)", "0x00 .. 0x06", "0: Shutdown, 1: Extremely Low, 2: Very Low, 3: Low, 4: Medium, 5: High, 6: Very High"],
          ["GSM Signal Strength", "0x00 .. 0x04", "0: No signal, 1: Extremely weak, 2: Very weak, 3: Good, 4: Strong"],
          ["Alarm Former Bit (0x16)", "0x00 .. 0x0A", "00 Normal, 01 SOS, 02 Power Cut, 03 Shock, 04 Fence In, 05 Fence Out, 06 Overspeed, 07 Ignition On, 08 Ignition Off, 09 AC On, 0A AC Off"],
          ["Language Latter Bit", "0x01 / 0x02", "0x01: Chinese | 0x02: English (e.g. 0x00 0x02 = Normal + English)"]
        ]
      },
      {
        heading: "VI & Appendix B. Online Server Commands & Hex Packet Examples",
        columns: ["Operation", "ASCII Command / Hex Sample"],
        rows: [
          ["Query location", "DWXX#  -> returns  DWXX=Lat:<N/S>,Lon:<E/W>,Course:<deg>,Speed:<km/h>,DateTime:<t>"],
          ["Cut oil & electricity", "DYD#  (online hex: DYD,000000#) -> returns DYD=Success! (blocked if speed > 20 km/h)"],
          ["Restore oil & electricity", "HFYD# (online hex: HFYD,000000#) -> returns HFYD=Success!"],
          ["Server address push", "ADDRESS, Address Content, Phone Number  (UNICODE for non-ASCII)"],
          ["Login example (0x01)", "78 78 0D 01 01 23 45 67 89 01 23 45 00 01 8C DD 0D 0A  |  ACK: 78 78 05 01 00 01 D9 DC 0D 0A"],
          ["Location example (0x12)", "78 78 1F 12 0B 08 1D 11 2E 10 CF 02 7A C7 EB 0C 46 58 49 00 14 8F 01 CC 00 28 7D 00 1F B8 00 03 80 81 0D 0A"],
          ["Status example (0x13)", "78 78 0A 13 4B 04 03 00 01 00 11 06 1F 0D 0A  |  ACK: 78 78 05 13 00 11 F9 70 0D 0A"]
        ]
      }
    ],
    lists: [
      {
        heading: "III & VII. Connection State Rules & CRC-ITU Algorithm",
        items: [
          "Normal flow: GPRS connect -> terminal sends 0x01 Login -> server ACK within 5 seconds -> terminal uploads combined 0x12 GPS/LBS data and 0x13 heartbeat every 3 minutes.",
          "Unregistered IMEI rule: Server still replies to Login and Heartbeat packets instead of dropping the TCP socket immediately, preventing excessive GPRS reconnection loops.",
          "Failure recovery: If Login or Status ACK is missed within 5s, terminal drops & rebuilds GPRS; 3 consecutive abnormal failures trigger scheduled reboot in 10 min; 3 failed initial GPRS connects trigger reboot in 20 min.",
          "Latitude/Longitude encoding: Convert GPS module ddmm.mmmm into decimal minutes, multiply by 30000, and encode as 4-byte big-endian unsigned integer.",
          "Appendix A CRC-ITU (GetCrc16): Initializes 16-bit fcs = 0xFFFF, steps over Packet Length through Serial Number using 256-entry crctab16[] lookup table, and returns bitwise ~fcs."
        ]
      }
    ]
  },
  {
    id: "personal-vehicle-brochure",
    badge: "Brochure • 5 Pages",
    category: "Brochures & Quotations",
    title: "TrackAnywhere Personal Vehicle GPS — EV02 Complete Package",
    subtitle: "Know where your vehicle is — Car, Bike & Scooter complete package with SIM, 1-year plan, upgrades & applications",
    sourceFileName: "TrackAnywhere_Premium_Brochure_GST.pdf",
    pdfUrl: "/resources/TrackAnywhere-Personal-Vehicle-GPS-Brochure-GST.pdf",
    notice:
      "One device. One vehicle. One year. Apni car, bike ya scooter ki location mobile se track kijiye. Installation and delivery charges are additional; confirm vehicle compatibility before ordering.",
    highlights: [
      { label: "Complete Package Price", value: "₹3,599 + 18% GST = ₹4,246.82 incl. GST (MRP ₹4,499 • 20% off)" },
      { label: "Included in Box", value: "EV02 2G GPS Tracker + SIM included + 1-year plan + Mobile access" },
      { label: "Optional Fuel Upgrade", value: "Fuel monitoring in litres: ₹16,000 extra + 18% GST (₹18,880 incl.)" },
      { label: "Optional Diagnostics", value: "Vehicle issue diagnostics: ₹10,000 extra + 18% GST (₹11,800 incl.)" }
    ],
    tables: [
      {
        heading: "Page 1 & 5. Pricing, Package Inclusions & Optional Upgrades",
        columns: ["Item / Package", "Base Price (Excl. GST)", "Incl. 18% GST", "Details & Notes"],
        rows: [
          [
            "Standard GPS Package (EV02 2G)",
            "₹3,599 (MRP ₹4,499, 20% OFF)",
            "₹4,246.82 incl. GST",
            "GPS tracking device + SIM included + 1-year tracking plan + mobile access for 1 personal vehicle"
          ],
          [
            "Optional: Fuel monitoring in litres",
            "₹16,000 extra",
            "₹18,880 incl. GST",
            "Additional fuel monitoring device; measures fuel level with compatible setup"
          ],
          [
            "Optional: Vehicle issue diagnostics",
            "₹10,000 extra",
            "₹11,800 incl. GST",
            "Additional diagnostic capability; subject to vehicle compatibility"
          ],
          [
            "Installation & delivery",
            "Extra at actuals",
            "—",
            "Arrange professional installation after delivery; confirm vehicle compatibility with installer"
          ]
        ]
      },
      {
        heading: "Page 2 & 4. Included Everyday Features & Vehicle Applications",
        columns: ["Category", "Feature / Vehicle Type", "Practical Use Case"],
        rows: [
          ["Core Feature", "Live location", "View your vehicle on a map in real time (LIVE • Moving)"],
          ["Core Feature", "Trip history", "Review earlier journeys and routes (e.g. Trip • 09:15 AM)"],
          ["Core Feature", "KM tracking", "Check daily distance travelled (example display: 32.6 km today)"],
          ["Core Feature", "Speed monitoring", "View reported vehicle speed (example display: 48 km/h)"],
          ["Core Feature", "Geofencing alerts", "Receive instant zone entry and zone exit alerts"],
          ["Core Feature", "Vehicle profile", "View vehicle & device details (e.g. My Car — MP 09 XX 1234)"],
          ["Work & Everyday", "Mobile crane", "Locate cranes between jobs and monitor site geofence entry/exit"],
          ["Work & Everyday", "Agricultural tractor", "Review trips between farms and geofence the equipment yard"],
          ["Work & Everyday", "Commercial truck", "Check live delivery location and review completed routes"],
          ["Work & Everyday", "Motorcycle", "Check commuter or delivery bike location, trip distance and speed"],
          ["Work & Everyday", "Jeep / SUV", "Review family or field visits and set alerts for arrival zones"],
          ["Work & Everyday", "Pickup", "Locate service pickups between calls and review kilometres by trip"]
        ]
      }
    ],
    lists: [
      {
        heading: "Page 3. Placement & Simple Setup",
        items: [
          "01 / CAR: Check where it is parked, review recent journeys, monitor zone movements. Recommended car placements: under front windshield, under rear windshield, or around dashboard.",
          "02 / BIKE & SCOOTER: Check latest location, review distance and speed, and set a geofence around home or regular parking area.",
          "Simple Setup: Order the EV02 package online at khamele.com, arrange professional installation, and activate tracking access."
        ]
      }
    ]
  },
  {
    id: "bulk-quotation-rev4",
    badge: "Quotation • 1 Page",
    category: "Brochures & Quotations",
    title: "Track Anywhere Bulk Supply Quotation (Ref: QT-20261204-01 | Rev. 4)",
    subtitle: "51+ 4G LTE GPS tracker quote, HSN/SAC tax details, volume pricing slabs & partner customization terms",
    sourceFileName: "Signimus_TrackAnywhere_Quotation_51_GPS_Rev4.pdf",
    pdfUrl: "/resources/Signimus-TrackAnywhere-Quotation-51-GPS-Rev4.pdf",
    notice:
      "Commercial quotation only — not a tax invoice. Issued by Signimus Technologies Private Limited (Scheme 114, Indore, MP 452010 | GSTIN: 23ABICS6843F1Z9 | Date: 04 December 2026 | FY 2026-27).",
    highlights: [
      { label: "51 Units Hardware Subtotal", value: "₹73,950.00 taxable (₹1,450/unit, HSN 85269190)" },
      { label: "51 Units Hardware Total", value: "₹87,261.00 incl. 18% GST (₹13,311 GST • ₹1,711/unit effective)" },
      { label: "Annual Software (51 Units)", value: "₹12,750/year + GST (₹250/unit/yr • SAC 998319)" },
      { label: "SIM / Recharge (Separate)", value: "₹650 + GST / device for normal GPS data (dashcam at actuals)" }
    ],
    tables: [
      {
        heading: "Quotation Line Item — Bulk Supply of 51 GPS Tracking Devices",
        columns: ["Description", "HSN", "Qty", "Rate (₹)", "Amount (₹)"],
        rows: [
          ["4G LTE GPS tracker (Hardware only - without recharge)", "85269190", "51", "1,450.00", "73,950.00"],
          ["GST @ 18% on hardware", "—", "51", "261.00", "13,311.00"],
          [
            "HARDWARE TOTAL INCLUDING GST",
            "—",
            "51",
            "₹1,711.00 eff.",
            "₹87,261.00 (Eighty-Seven Thousand Two Hundred Sixty-One Only)"
          ]
        ]
      },
      {
        heading: "Bulk Pricing & Partner Benefits (All Rates Exclude GST)",
        columns: ["Quantity Slab", "Hardware / Unit", "Software / Unit / Yr", "Volume Benefits"],
        rows: [
          ["1–50", "₹2,000", "₹300", "Standard software"],
          ["51–100", "₹1,450", "₹250", "Reduced renewal rate"],
          ["101–150", "₹1,400", "₹200", "Software branding available"],
          ["151–200", "₹1,350", "₹150", "Free branding + agreed features*"],
          ["201–250", "₹1,300", "₹100", "Free branding + agreed features*"],
          ["Above 250", "Special pricing", "On request", "Tailored partner package*"]
        ]
      },
      {
        heading: "Additional Charges (Excluded from Hardware Quotation)",
        columns: ["Charge Head", "Terms & Rate"],
        rows: [
          ["SIM / recharge", "₹650 + GST/device for normal GPS data; dashcam/high-data at actuals."],
          ["Delivery", "Indicative ₹140; final amount depends on quantity."],
          ["Software (51 devices)", "₹12,750/year + applicable GST. SAC 998319 (indicative)."],
          ["Setup / installation", "Not included; wiring, sensors, relays and accessories extra."],
          ["Printers / billing machines", "Quoted separately by paper width, quality and model."]
        ]
      }
    ],
    lists: [
      {
        heading: "Technology, Customization & Commercial Terms",
        items: [
          "Technology ownership: Signimus owns its software, source code and device solution, enabling tailored development.",
          "Customization tiers: Below 101 devices -> nominal mutually agreed charges; 101–150 devices -> custom software branding available at agreed charges; 151+ devices -> free software branding and agreed custom features (extra scope chargeable).",
          "Renewal & Commercial terms: Annual software rates are subject to future revision (no lifetime-free commitment). Non-refundable and non-returnable after dispatch subject to applicable law and warranty or defective/incorrect supply remedies.",
          "Compatibility, payment and dispatch schedule to be confirmed before dispatch; tax split as per place of supply."
        ]
      }
    ]
  },
  {
    id: "khamele-store-catalog",
    badge: "Store Catalog • 8 Pages",
    category: "Product Catalogs",
    title: "Khamele / Signimus Technologies — All Products Catalog",
    subtitle: "GPS packages, fleet dashcams, MilkRecord AMCU/DPU & weighing scales, Initiator NFC smart cards, support & policies",
    sourceFileName: "SIGNIMUS_TECHNOLOGIES_PRIVATE_LIMITED_All_Products_-_Buy_All_Products_from_https___khamele.com_online_at_best_prices.pdf",
    pdfUrl: "/resources/Khamele-Signimus-All-Products-Catalog.pdf",
    notice:
      "Storefront banner: Minimum 30% off on all products (category-dependent discounts shown per item). Fulfilled by Signimus Technologies Private Limited via khamele.com.",
    highlights: [
      { label: "Call / WhatsApp Support", value: "+91 - 8225998112 (Customer Support Time: 24/7)" },
      { label: "Email & Office Address", value: "support@signimus.com | Indore, Madhya Pradesh 452001" },
      { label: "GPS Packages Listed", value: "₹4,129 – ₹5,427 (1-Yr Complete Bundles) | ₹16,709 (GPS Dashcam)" },
      { label: "Accepted Payments", value: "PhonePe, G Pay, Paytm, UPI, RuPay, Mastercard, Visa" }
    ],
    tables: [
      {
        heading: "GPS Tracking Trackers & Fleet Hardware",
        columns: ["Product Name", "Sale Price", "MRP / Discount", "Notes"],
        rows: [
          ["Trackanywhere Complete Gps Tracker (Car / Dashboard)", "₹4,247", "₹5,309 (20% OFF)", "Complete tracker + SIM + 1-year plan"],
          ["Trackanywhere Complete Gps Tracker (EV02 2G Scooter)", "₹4,247", "₹5,309 (20% OFF)", "EV02 2G + SIM + 1-year tracking plan"],
          ["Trackanywhere Complete Gps Tracker (Under-seat / Motorcycle)", "₹4,247", "₹5,309 (20% OFF)", "Compact wired under-seat / handlebar kit"],
          ["Trackanywhere Complete Gps Tracker (Taxi Plan / Bike variant)", "₹4,129", "₹5,309 (22% OFF)", "Device + SIM + Connectivity bundle"],
          [
            "Trackanywhere Complete 4G Gps Tracker (TA-PICKUP-COMPLETE1Y)",
            "₹5,427",
            "₹7,669 (29% OFF)",
            "4G GPS + harness + activated 1-year SIM + revocable share link"
          ],
          ["TrackAnywhere GPS Dashcam with Road & Driver Recording", "₹16,709", "₹16,710 (0% OFF)", "Video dashcam + GPS location tracking"]
        ]
      },
      {
        heading: "Dairy Automation (MilkRecord AMCU / DPU) & Weighing Scales",
        columns: ["Product Name", "Sale Price", "MRP / Discount", "Notes"],
        rows: [
          ["MilkRecord POS Starter - 1 Year", "₹1,415", "₹4,720 (70% OFF)", "Dairy shop POS billing, udhar & stock starter plan"],
          ["MilkRecord AMCU / DPU Bluetooth Connect", "₹5,013", "₹5,014 (0% OFF)", "Connects milk analyser & weighing scale to mobile app"],
          ["MilkRecord AMCU / DPU and Bluetooth Receiver", "₹10,025", "₹10,026 (0% OFF)", "Complete AMCU/DPU + Bluetooth receiver unit"],
          ["Wicom 30 Kg RS-232 Weighing Scale", "₹5,309", "₹8,259 (35% OFF)", "30 kg digital scale with RS-232 serial interface"],
          ["Kishan 60 kg Digital Milk Weighing Scale", "₹6,475", "₹6,476 (0% OFF)", "60 kg heavy-duty dairy platform scale"],
          ["WICOM Ultrasonic Milk Analyser (FAT & SNF)", "₹48,734", "₹48,735 (0% OFF)", "Ultrasonic Lactoscan analyser for FAT & SNF"]
        ]
      },
      {
        heading: "Initiator NFC & QR Smart Cards, Keychains & Standees",
        columns: ["Product Line", "Sale Price", "MRP / Discount", "Use Case"],
        rows: [
          [
            "Initiator Practice / Tabletap / Pro NFC Cards (Clinic, Menu, Sales, Property, Advisory)",
            "₹1,179",
            "₹1,769 (33% OFF)",
            "Tap-or-scan digital business card, Google review & menu standee"
          ],
          ["Initiator Signature NFC Founder Card", "₹1,533", "₹2,359 (35% OFF)", "Premium executive NFC founder profile card"],
          ["Initiator Tour Operator NFC Booking & Itinerary Card", "₹943", "₹1,415 (33% OFF)", "Journey hub, WhatsApp chat & trip rebooking"],
          [
            "Initiator Taxi Driver / Pickup / Clinic / Custom NFC Card",
            "₹825",
            "₹1,179 (30% OFF)",
            "Support access, vehicle booking & repeat service reorder"
          ],
          [
            "Initiator Lifetime Service / Bike Rental / Servicepro NFC Keychains",
            "₹353",
            "₹943 (62% OFF)",
            "Two-wheeler service & rental return quick-connect keychain"
          ]
        ]
      }
    ],
    lists: [
      {
        heading: "Contact Information, Policies & Store Categories",
        items: [
          "Company: Signimus Technologies Private Limited — offers GPS solutions, automotive accessories, safety aids, dairy AMCU hardware & NFC smart products.",
          "Call / WhatsApp: +91 - 8225998112 | Email: support@signimus.com | Customer Support: 24/7.",
          "Address: Signimus Technologies Private Limited, Madhya Pradesh, Indore, 452001.",
          "Policies published on store: About Us, Privacy Policy, Return Policy, Shipping Policy, Terms & Conditions.",
          "Most searched store tags: Keychains for Quick Connect, Standees, Vehicles, Billing Counter POS & Scales, Car & Bike Trackers, NFC Visiting Cards, Combos."
        ]
      }
    ]
  }
];

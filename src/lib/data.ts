export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  deliverables: string[];
  specs: { label: string; value: string }[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: "OOH Media" | "Pavilions" | "Transit" | "Retail & Signage";
  location: string;
  year: string;
  scale: string;
  turnaround: string;
  summary: string;
  challenge: string;
  execution: string;
  materials: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface FacilityBay {
  id: string;
  number: string;
  name: string;
  area: string;
  summary: string;
  equipment: string[];
  tolerance: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  detail: string;
}

export const SITE_INFO = {
  name: "Aditya Outdoors",
  tagline: "Brands. Beyond Spaces.",
  email: "prasadcvs@adityaoutdoors.com",
  phone: "+91 99800 48111",
  secondaryPhone: "+91 96000 38138",
  hqAddress: "Yeshwanthpur Suburb II Stage, Peenya 1st Stage, Bengaluru",
  plantAddress: "Yeshwanthpur Suburb II Stage, Peenya 1st Stage, Bengaluru",
  hours: "Monday – Saturday, 09:30 – 19:00 IST",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Our Services" },
  { href: "/work", label: "Our Work" },
  { href: "/our-machinery", label: "Our Machinery" },
  { href: "/contact", label: "Contact Us" },
] as const;

export const STATS = [
  { value: "42,000", unit: "sq. ft.", label: "Integrated Fabrication Facility" },
  { value: "380+", unit: "builds", label: "Turnkey Installations Delivered" },
  { value: "24", unit: "cities", label: "Pan-India Rigging & Rollout Network" },
  { value: "99.2%", unit: "on-time", label: "Show-Ready Handover Record" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "ooh-transit",
    slug: "ooh-transit",
    number: "01",
    title: "Out-of-Home & Transit Media Structures",
    shortTitle: "OOH & Transit Media",
    tagline: "High-visibility architectural landmarks engineered for urban skylines and concourses.",
    description:
      "We design, engineer, fabricate, and maintain monumental outdoor hoardings, airport concourse media takeovers, and sculptural street-level digital monoliths built to withstand extreme monsoon wind loads and continuous urban operation.",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Large-format outdoor real estate site hoarding and perimeter branding structure",
    deliverables: [
      "Structural wind-load & municipal compliance engineering",
      "Custom steel unipoles, gantry facades & backlit tension-fabric frames",
      "Airport & metro concourse suspended media canopies",
      "Integrated high-nit DOOH LED cabinetry with concealed thermal airflow",
    ],
    specs: [
      { label: "Wind Rating", value: "Up to 180 km/h certified" },
      { label: "Lighting", value: "CRI 92+ edge-lit & front-wash LED" },
      { label: "Rollout", value: "24 metropolitan corridors" },
    ],
  },
  {
    id: "experiential-pavilions",
    slug: "experiential-pavilions",
    number: "02",
    title: "Experiential Brand Pavilions & Activations",
    shortTitle: "Experiential Pavilions",
    tagline: "Sculptural temporary architecture that transforms public plazas and expo halls.",
    description:
      "From multi-sensory automotive launches to international trade pavilions, our architects and master fabricators build bespoke spatial experiences combining curved timber joinery, structural steel cantilevers, and theatrical lighting.",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Immersive corporate event gallery corridor with thematic columns and overhead lighting",
    deliverables: [
      "3D spatial conceptualization & structural CAD detailing",
      "Modular steel-and-timber subframes for rapid overnight assembly",
      "Acoustic, AV & interactive kinetic display integration",
      "On-site structural supervision & multi-city touring logistics",
    ],
    specs: [
      { label: "Clear Span", value: "Up to 18m modular truss" },
      { label: "Assembly", value: "12–48 hr venue turnaround" },
      { label: "Finish", value: "Museum-grade architectural coatings" },
    ],
  },
  {
    id: "architectural-signage",
    slug: "architectural-signage",
    number: "03",
    title: "Architectural Signage & Campus Wayfinding",
    shortTitle: "Architectural Signage",
    tagline: "Precision-milled identity monoliths crafted in bronze, travertine, and anodized aluminum.",
    description:
      "Permanent brand environments demand enduring materiality. We fabricate corporate campus wayfinding systems, facade illumination crowns, and custom metal identity installations with concealed fasteners and hairline shadow-gap joinery.",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Illuminated 3D architectural storefront fascia and bronze signage for Tasva",
    deliverables: [
      "Wayfinding masterplans for corporate parks, hospitality & cultural districts",
      "5-axis CNC milled aluminum, Corten steel & brushed brass fabrication",
      "IP67 weather-sealed halo & face-illuminated dimensional typography",
      "PU automotive & fluoropolymer PVDF architectural finishes",
    ],
    specs: [
      { label: "Tolerance", value: "±0.2 mm CNC precision" },
      { label: "Weathering", value: "IP67 / Marine-grade anodized" },
      { label: "Warranty", value: "5-year structural & finish cover" },
    ],
  },
  {
    id: "exhibition-retail",
    slug: "exhibition-retail",
    number: "04",
    title: "Exhibition Architecture & Flagship Retail Environments",
    shortTitle: "Exhibition & Retail",
    tagline: "Turnkey double-deck stands and luxury retail spatial takeovers.",
    description:
      "We bridge architectural design and millwork execution for global trade fairs and flagship retail rollouts—managing everything from pre-build workshop mockups to final white-glove merchandising handover.",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Bespoke modular exhibition stall and spatial product display for Eurogrip",
    deliverables: [
      "Double-deck structural exhibition pavilions with certified load decks",
      "Flagship retail window installations, stone plinths & metal vitrines",
      "Full pre-dispatch dry-fit inspection at our Taloja facility",
      "Dedicated project director from briefing through post-show dismantling",
    ],
    specs: [
      { label: "Pre-Build", value: "100% workshop dry-assembly QA" },
      { label: "Materials", value: "Ash timber, travertine, MS/SS, glass" },
      { label: "Footprint", value: "40 sq.m to 1,200 sq.m builds" },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Spatial Brief & Technical Survey",
    duration: "Days 1–4",
    description:
      "Site laser measurements, municipal load checks, sightline audits, and material moodboards aligned with brand architecture.",
    deliverable: "Site Feasibility & Material Dossier",
  },
  {
    step: "02",
    title: "Structural Engineering & CAD",
    duration: "Days 5–10",
    description:
      "Finite-element load verification, shop-drawing packages, electrical schematics, and CNC cut-files signed off by structural engineers.",
    deliverable: "Stamped Fabrication Drawings",
  },
  {
    step: "03",
    title: "In-House Fabrication & Print",
    duration: "Days 11–22",
    description:
      "Parallel execution across our steel fabrication, 5-axis CNC millwork, UV flatbed printing, and automotive paint booths.",
    deliverable: "Workshop Dry-Fit Sign-Off",
  },
  {
    step: "04",
    title: "Logistics, Rigging & Handover",
    duration: "Days 23–28",
    description:
      "Dedicated fleet dispatch, overnight venue rigging by certified crews, lighting calibration, and final client walkthrough.",
    deliverable: "Show-Ready Handover Certificate",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "bharat-mobility-pavilion",
    slug: "bharat-mobility-pavilion",
    title: "AeroForm Mobility Double-Deck Pavilion",
    client: "Vanguard Electric Mobility",
    category: "Pavilions",
    location: "Yashobhoomi, New Delhi",
    year: "2026",
    scale: "680 sq. m • 7.4m Height",
    turnaround: "26 Days Workshop-to-Floor",
    summary:
      "A cantilevered timber-lattice and charcoal-steel showcase housing four concept EVs, a suspended acoustic lounge, and a 14-metre seamless curved LED horizon.",
    challenge:
      "Achieve a column-free 14-metre main vehicle stage while supporting a 180 sq. m upper hospitality deck within a strict 60-hour venue build window.",
    execution:
      "Pre-assembled the entire primary steel portal frame at Taloja, numbered every CNC-milled ash louver, and executed overnight modular crane rigging on-site.",
    materials: ["Powder-coated MS Portal Trusses", "Steam-bent Ash Timber Fins", "Recessed 3000K Linear LED", "Honed Limestone Flooring"],
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Custom modular exhibition pavilion fabricated and assembled for Eurogrip",
    featured: true,
  },
  {
    id: "t2-horizon-concourse",
    slug: "t2-horizon-concourse",
    title: "Terminal 2 Suspended Concourse Canopy",
    client: "Meridian Aviation & Luxury Group",
    category: "Transit",
    location: "Chhatrapati Shivaji Maharaj Intl. Airport, Mumbai",
    year: "2025",
    scale: "42m Curved Span",
    turnaround: "34 Days Night-Slot Rigging",
    summary:
      "A sweeping acoustic tension-fabric and fine-pitch digital media ribbon suspended seamlessly above the international departures travertine concourse.",
    challenge:
      "Zero disruption to live passenger flow, ultra-strict aviation fire-retardant certifications, and millimeter alignment across existing ceiling suspension points.",
    execution:
      "Engineered lightweight aircraft-grade aluminum curvature ribs with Class-A FR tension membranes, installed exclusively between 01:00 and 04:30 IST.",
    materials: ["6061-T6 Aluminum Curved Ribs", "Class-A FR Acoustic Membrane", "2.6mm Pitch Curved LED", "Matte Champagne Anodized Trim"],
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Full-body branded transit bus vinyl wrap engineered for Renault fleet deployment",
    featured: true,
  },
  {
    id: "solstice-plaza-monolith",
    slug: "solstice-plaza-monolith",
    title: "BKC Civic Plaza Experiential Pavilion",
    client: "Solstice Horology",
    category: "Pavilions",
    location: "Bandra Kurla Complex, Mumbai",
    year: "2026",
    scale: "220 sq. m Outdoor Plaza",
    turnaround: "19 Days",
    summary:
      "An architectural open-air timepiece gallery anchored by a cantilevered matte-steel roof, terracotta acoustic louvers, and museum-grade vitrines.",
    challenge:
      "Maintain gallery-level humidity control and dust sealing inside an outdoor urban plaza exposed to coastal breeze and direct afternoon sun.",
    execution:
      "Designed recessed perimeter air-curtain thresholds integrated cleanly into custom terracotta aluminum soffits and travertine plinth bases.",
    materials: ["Terracotta Anodized Louvers", "Matte Charcoal Steel Canopy", "Low-Iron Anti-Reflective Glass", "Honed Sandstone Paving"],
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Large-scale glass facade architectural wrap for DivyaSree Neighbourhood District",
    featured: true,
  },
  {
    id: "kora-flagship-atrium",
    slug: "kora-flagship-atrium",
    title: "Kora Atelier Flagship Spatial Installation",
    client: "Kora Heritage Craft",
    category: "Retail & Signage",
    location: "Khan Market & DLF Emporio, New Delhi",
    year: "2025",
    scale: "190 sq. m Interior Architecture",
    turnaround: "21 Days",
    summary:
      "Monolithic travertine display plinths, hand-troweled terracotta lime-plaster walls, and slim brushed-bronze vitrines tailored for artisanal collections.",
    challenge:
      "Fabricate heavy monolithic stone plinths capable of accommodating concealed security cabling and museum track illumination within heritage floor load limits.",
    execution:
      "Developed lightweight honeycomb-backed travertine cladding over CNC-routed aluminum cores, cutting plinth deadweight by 65%.",
    materials: ["Honeycomb-Backed Travertine", "Natural Lime Terracotta Plaster", "Brushed Architectural Bronze", "2700K Museum Spotlights"],
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Illuminated boutique flagship storefront signage and architectural fascia for Tasva",
  },
  {
    id: "marine-boulevard-ooh",
    slug: "marine-boulevard-ooh",
    title: "Metropolitan Boulevard Architectural Monoliths",
    client: "Aurelia Urban Mobility",
    category: "OOH Media",
    location: "Worli Sea Face & Aerocity Corridors",
    year: "2025",
    scale: "14 Street-Level Landmarks",
    turnaround: "30 Days Multi-Site Rollout",
    summary:
      "Sculptural brushed-bronze street-level architectural media totems replacing standard vinyl frames with high-luminance diffused amber-ivory light panels.",
    challenge:
      "Elevate street-level OOH fixtures to complement heritage civic streetscapes while resisting coastal salt-spray corrosion.",
    execution:
      "Fabricated marine-grade 316 stainless subframes clad in PVD bronze panels with tool-free magnetic service access.",
    materials: ["316 Marine Stainless Core", "PVD Brushed Bronze Cladding", "Tempered Laminated Glass", "IP66 Edge-Lit LED Array"],
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Large-format outdoor real estate site hoarding along urban highway corridor",
  },
  {
    id: "crest-campus-wayfinding",
    slug: "crest-campus-wayfinding",
    title: "Crest Corporate Campus Wayfinding System",
    client: "Crest Financial Centre",
    category: "Retail & Signage",
    location: "GIFT City, Gandhinagar",
    year: "2026",
    scale: "64 Directional Monoliths & Facade Crowns",
    turnaround: "38 Days",
    summary:
      "A cohesive architectural wayfinding family of burnt-terracotta and bronze anodized totems guiding pedestrians across a 28-acre financial district.",
    challenge:
      "Ensure zero visible welds or fasteners and uniform color consistency across three fabrication batches under intense Gujarat sunlight.",
    execution:
      "Specified architectural Class-1 anodizing and PVDF baked coatings with laser-aligned shadow-gap channels milled in-house.",
    materials: ["PVDF Terracotta Aluminum", "Class-1 Bronze Anodized Plate", "Sandstone Anchor Plinths", "Concealed Internal Stiffeners"],
    image: "/images/projects/3d-signages/aativa-salon.jpeg",
    imageAlt: "Precision 3D channel lettering and exterior architectural fascia for Aativa Salon",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Architecture Over Decoration",
    description:
      "Every billboard, pavilion, or signage totem sits inside a real public space. We treat temporary and permanent brand builds with architectural proportion and restraint.",
  },
  {
    number: "02",
    title: "Single-Roof Accountability",
    description:
      "Subcontracting fractures quality. Our structural engineers, CNC operators, UV printers, and rigging crews work under one roof with one shared schedule.",
  },
  {
    number: "03",
    title: "Material Honesty",
    description:
      "Whether milling ash timber, welding structural steel, or calibrating edge-lit LED diffusers, we specify finishes that hold up under physical scrutiny at arm's length.",
  },
  {
    number: "04",
    title: "Zero-Surprise Handovers",
    description:
      "Full workshop dry-assembly before a single truck leaves Taloja means venues receive tested, numbered, clean structures ready for rapid installation.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2012",
    title: "Founding & OOH Structural Roots",
    detail:
      "Started in Mumbai engineering weather-resilient steel hoardings and municipal outdoor media structures along Western Express corridors.",
  },
  {
    year: "2016",
    title: "Experiential & Exhibition Division",
    detail:
      "Expanded into architectural trade pavilions and pop-up brand activations with dedicated 3D spatial designers and structural CAD leads.",
  },
  {
    year: "2020",
    title: "Taloja 42,000 sq. ft. Integrated Plant",
    detail:
      "Commissioned our unified fabrication campus housing 5-axis CNC routing, heavy steel bays, grand-format UV printing, and automotive paint booths.",
  },
  {
    year: "2024",
    title: "Pan-India Aviation & Civic Rollouts",
    detail:
      "Delivered multi-city airport concourse canopies, corporate campus wayfinding systems, and flagship retail spatial rollouts across 24 cities.",
  },
];

export const INTEGRATED_MODEL = [
  {
    stage: "01",
    title: "Design & Spatial Studio",
    owner: "Lower Parel HQ",
    summary:
      "Creative direction, 3D visualization, material specification, and environmental lighting design.",
  },
  {
    stage: "02",
    title: "Structural Engineering",
    owner: "In-House CAD & FEA",
    summary:
      "Wind-load calculations, load-bearing deck certification, electrical schematics, and CNC nesting.",
  },
  {
    stage: "03",
    title: "Taloja Fabrication Campus",
    owner: "42,000 sq. ft. Plant",
    summary:
      "Metalwork, timber millwork, grand-format UV print, finishing booths, and 100% dry-fit assembly.",
  },
  {
    stage: "04",
    title: "Rigging & Field Command",
    owner: "24-City Network",
    summary:
      "Dedicated transport fleet, night-slot crane rigging, site safety compliance, and maintenance SLA.",
  },
];

export const FACILITY_BAYS: FacilityBay[] = [
  {
    id: "metal-truss",
    number: "BAY 01",
    name: "Heavy Steel & Aluminum Truss Fabrication",
    area: "14,000 sq. ft.",
    summary:
      "Dedicated structural welding, MIG/TIG aluminum joinery, overhead EOT cranes, and custom portal-frame assembly for clear-span pavilions and OOH unipoles.",
    equipment: ["10-Ton Overhead EOT Crane", "CNC Plasma & Fiber Laser Cutter", "MIG / TIG Precision Welding Stations"],
    tolerance: "±0.5 mm structural fitment",
  },
  {
    id: "cnc-millwork",
    number: "BAY 02",
    name: "5-Axis CNC & Architectural Millwork",
    area: "10,500 sq. ft.",
    summary:
      "High-speed 5-axis routing for curved timber ribs, acoustic baffles, acrylic light guides, and bespoke stone-composite retail fixtures.",
    equipment: ["5-Axis Italian CNC Gantry", "Vacuum Veneer & Bending Press", "Precision Panel Saw & Edgebander"],
    tolerance: "±0.2 mm profile accuracy",
  },
  {
    id: "uv-print",
    number: "BAY 03",
    name: "Grand-Format UV Flatbed & Textile Lab",
    area: "6,500 sq. ft.",
    summary:
      "Dust-controlled print lab executing direct-to-substrate architectural graphics on metal, glass, timber, and tensioned acoustic fabrics.",
    equipment: ["5m Roll-to-Roll UV Printer", "3.2m Rigid Flatbed UV Press", "ICC Spectrophotometric Color Calibration"],
    tolerance: "Delta-E < 1.5 brand color lock",
  },
  {
    id: "finishing",
    number: "BAY 04",
    name: "Downdraft Automotive Paint & Powder Booths",
    area: "5,500 sq. ft.",
    summary:
      "Temperature-controlled finishing chambers delivering matte architectural PU, metallic bronze lacquers, and exterior PVDF coatings.",
    equipment: ["12m Pressurized Downdraft Booth", "Electrostatic Powder Coating Line", "Infrared Thermal Curing Tunnel"],
    tolerance: "Zero-dust satin & matte finishes",
  },
  {
    id: "dry-fit",
    number: "BAY 05",
    name: "Pre-Dispatch Dry-Fit & Rigging Yard",
    area: "5,500 sq. ft.",
    summary:
      "Full-scale test erection bays where clients can walk through pavilions, inspect lighting temperature, and sign off prior to crate dispatch.",
    equipment: ["Full-Height Test Rigging Grid", "DMX Lighting & AV Burn-In Rack", "Custom Foam-Lined Flight Crating"],
    tolerance: "100% pre-site verification",
  },
];

export const WORKSHOP_TO_VENUE_STAGES = [
  {
    stage: "STAGE 01 • MILL & WELD",
    title: "Raw Steel & Timber Become Precision Modules",
    description:
      "At our 42,000 sq. ft. Taloja plant, laser-cut steel trusses and 5-axis CNC timber panels are fabricated simultaneously under strict tolerances.",
    metric: "14,000 sq. ft. Structural Steel & CNC Bays",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Structural steel rigging and 3D rooftop signage mounting for Ramaiah Hospital",
  },
  {
    stage: "STAGE 02 • PRINT, COAT & DRY-FIT",
    title: "Graphics, Finishes & Full Pre-Build Inspection",
    description:
      "Every graphic panel is color-calibrated on our UV flatbeds while structural modules undergo full dry-fit rigging and lighting burn-in before crating.",
    metric: "100% Dry-Fit QA Sign-Off Before Dispatch",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "High-definition wide-format wall graphic production for Renault facility",
  },
  {
    stage: "STAGE 03 • DISPATCH & VENUE HANDOVER",
    title: "Overnight Rigging Into Architectural Reality",
    description:
      "Numbered flight crates move on our dedicated fleet directly to airports, expo halls, or civic plazas for quiet, disciplined show-ready installation.",
    metric: "24-City Certified Rigging Crews",
    image: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    imageAlt: "Completed storefront signage installation verified on-site for MedPlus",
  },
];

export const CLIENT_SECTORS = [
  "Automotive & EV Mobility",
  "Aviation & Transit Hubs",
  "Luxury Retail & Horology",
  "Real Estate & Civic Districts",
  "Technology & Enterprise",
  "Consumer Electronics",
  "Hospitality & Cultural Venues",
  "Financial Institutions",
];

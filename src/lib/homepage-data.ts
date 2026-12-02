export interface CapabilityCardData {
  number: string;
  title: string;
  href: string;
  image: string;
  imageAlt: string;
  revealDirection: "vertical" | "horizontal";
}

export interface StatCounterData {
  target: number;
  suffix: string;
  displayLabel: string;
  label: string;
}

export interface MachineryCategoryData {
  id: string;
  label: string;
  title: string;
  specBadge: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStepHomeData {
  number: string;
  title: string;
  shortNote: string;
  detailedNote: string;
  deliverable: string;
}

export interface ServiceTileData {
  title: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface IndiaCityData {
  id: string;
  name: string;
  region: string;
  role: string;
  lat: number;
  lon: number;
}

export const HOME_CAPABILITIES: CapabilityCardData[] = [
  {
    number: "01",
    title: "PRINTING",
    href: "/services#atl",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "Large-format wall graphic printing and acoustic lounge installation for Renault",
    revealDirection: "vertical",
  },
  {
    number: "02",
    title: "INSTALLATION",
    href: "/services#btl",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Structural steel rigging and 3D rooftop signage installation for Ramaiah Hospital",
    revealDirection: "horizontal",
  },
  {
    number: "03",
    title: "TRANSIT",
    href: "/services#atl",
    image: "/images/projects/vehicle-branding/renault-bus-4.jpeg",
    imageAlt: "Full-body commercial fleet transit vinyl wrap for Renault",
    revealDirection: "vertical",
  },
  {
    number: "04",
    title: "RETAIL",
    href: "/services#btl",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Flagship illuminated retail storefront architecture and 3D lettering for Tasva",
    revealDirection: "horizontal",
  },
];

export const HOME_STATS: StatCounterData[] = [
  {
    target: 4,
    suffix: " lakh+",
    displayLabel: "4 lakh+",
    label: "Sq. ft. monthly print output",
  },
  {
    target: 250,
    suffix: "+",
    displayLabel: "250+",
    label: "Campaigns supported",
  },
  {
    target: 12,
    suffix: "+",
    displayLabel: "12+",
    label: "Cities covered",
  },
  {
    target: 50,
    suffix: "+",
    displayLabel: "50+",
    label: "Brands served",
  },
];

export const ABOUT_EXPERTISE = [
  {
    title: "Outdoor Media",
    description: "High-impact outdoor advertising across key locations.",
  },
  {
    title: "Brand Activations",
    description: "Immersive on-ground experiences that create real connections.",
  },
  {
    title: "Printing & Fabrication",
    description: "Large-format printing and custom fabrication.",
  },
  {
    title: "Pan-India Execution",
    description: "Campaign execution support across multiple regions.",
  },
];

export const IN_HOUSE_MACHINERY: MachineryCategoryData[] = [
  {
    id: "printing-lamination",
    label: "Printing & Lamination",
    title: "Grand-Format UV & Roll-to-Roll Print Lab",
    specBadge: "3.2m Flatbed & 5m UV Roll Systems",
    image: "/images/projects/renault/renault-branding-1.jpeg",
    imageAlt: "High-resolution wide-format printed cafeteria wall graphic for Renault",
  },
  {
    id: "cutting-finishing",
    label: "Cutting & Finishing",
    title: "Precision CNC Routing & Laser Cutting",
    specBadge: "5-Axis CNC Gantry & Fiber Laser",
    image: "/images/projects/3d-signages/swiggy-insta-mart.jpeg",
    imageAlt: "Precision-routed 3D acrylic channel letters and backlit fascia for Swiggy Instamart",
  },
  {
    id: "custom-fabrication",
    label: "Custom Fabrication",
    title: "Structural Steel, Timber & Pavilion Assembly",
    specBadge: "10-Ton EOT Bay & Structural Assembly",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Custom-fabricated modular exhibition pavilion and display stall for Eurogrip",
  },
  {
    id: "quality-delivery",
    label: "Quality & Dry-Fit Assembly",
    title: "Pre-Dispatch Dry-Fit & Finishing Inspection",
    specBadge: "100% Pre-Site Verification",
    image: "/images/projects/medplus-installation-pictures/04-project-completed.jpg",
    imageAlt: "Verified post-installation signage quality inspection for MedPlus Pharmacy",
  },
];

export const HOW_WE_WORK_STEPS: ProcessStepHomeData[] = [
  {
    number: "01",
    title: "Discovery",
    shortNote: "Brief alignment, site realities and objectives.",
    detailedNote:
      "We begin by mapping campaign objectives, physical site constraints, municipal regulations, sightlines and timeline parameters so every design decision starts grounded in real-world feasibility.",
    deliverable: "Site Audit & Technical Brief",
  },
  {
    number: "02",
    title: "Strategy & Planning",
    shortNote: "Media formats, engineering and execution schedule.",
    detailedNote:
      "Our planning and engineering leads lock format mix, structural wind-load calculations, material specifications, vendor-free routing and city-by-city deployment schedules.",
    deliverable: "Structural & Rollout Plan",
  },
  {
    number: "03",
    title: "Creative Design",
    shortNote: "Spatial concepts, 3D visuals and print artwork.",
    detailedNote:
      "Environmental designers translate brand guidelines into architectural elevations, lighting moods, 3D renders and colour-calibrated print-ready production files.",
    deliverable: "3D Visuals & Shop Drawings",
  },
  {
    number: "04",
    title: "In-house Production",
    shortNote: "Printing, cutting and fabrication under one roof.",
    detailedNote:
      "Large-format UV printing, lamination, CNC routing, metal fabrication and custom joinery execute simultaneously inside our own facility with full pre-dispatch inspection.",
    deliverable: "Dry-Fit Approved Modules",
  },
  {
    number: "05",
    title: "Installation & Execution",
    shortNote: "Disciplined logistics and on-ground mounting.",
    detailedNote:
      "Dedicated transport and trained installation crews execute hoardings, transit takeovers, retail displays and on-ground activations safely within strict venue windows.",
    deliverable: "On-Site Commissioned Build",
  },
  {
    number: "06",
    title: "Quality & Delivery",
    shortNote: "Lighting checks, audits and final handover.",
    detailedNote:
      "Every installation undergoes illumination verification, finish inspection, photographic documentation and ongoing campaign maintenance until final handover.",
    deliverable: "Verified Handover Report",
  },
];

export const ATL_SERVICES: ServiceTileData[] = [
  {
    title: "Hoardings & Billboards",
    image: "/images/projects/real-estate/whatsapp-image-2026-07-07-at-1-44-11-pm-1.jpeg",
    imageAlt: "Large-format outdoor real estate site hoarding and perimeter branding",
    href: "/services#atl",
  },
  {
    title: "Unipoles & Large Formats",
    image: "/images/projects/3d-signages/ramaiah-hospital-1.jpeg",
    imageAlt: "Monumental steel sky-sign structure and elevated 3D lettering for Ramaiah Hospital",
    href: "/services#atl",
  },
  {
    title: "Transit Advertising",
    image: "/images/projects/vehicle-branding/whatsapp-image-2026-07-07-at-1-50-41-pm.jpeg",
    imageAlt: "Mobile campaign van transit wrap and roadshow vehicle branding",
    href: "/services#atl",
  },
  {
    title: "Building Wraps & Facades",
    image: "/images/projects/dnd/dnd.png",
    imageAlt: "Full-elevation glass facade wrap for DivyaSree Neighbourhood District",
    href: "/services#atl",
  },
  {
    title: "Mall & Commercial Branding",
    image: "/images/projects/neelkanth-gold-diamonds/neelkanth-1.jpeg",
    imageAlt: "Grand commercial entrance arch branding for Neelkanth Gold & Diamonds",
    href: "/services#atl",
  },
  {
    title: "Large-Format Printing",
    image: "/images/projects/renault/renault-branding-17.jpeg",
    imageAlt: "High-definition interior and exterior mural graphic production for Renault",
    href: "/services#atl",
  },
];

export const BTL_SERVICES: ServiceTileData[] = [
  {
    title: "Retail & In-Store Branding",
    image: "/images/projects/3d-signages/tasva.png",
    imageAlt: "Flagship luxury retail elevation and 3D storefront branding for Tasva",
    href: "/services#btl",
  },
  {
    title: "POS Displays & Standees",
    image: "/images/projects/euro-grip/eurogrip-in-shop.png",
    imageAlt: "Precision point-of-sale tyre rack display and retail merchandising for Eurogrip",
    href: "/services#btl",
  },
  {
    title: "Mall Activations & Promotions",
    image: "/images/projects/car-mela/car-mela-1.jpeg",
    imageAlt: "On-ground MSME Car Mela promotional pavilion and customer engagement lounge",
    href: "/services#btl",
  },
  {
    title: "Exhibition & Event Branding",
    image: "/images/projects/corporate-events/corporate-events-12.jpeg",
    imageAlt: "Bespoke corporate convention corridor and thematic staging installation",
    href: "/services#btl",
  },
  {
    title: "Custom Fabrication",
    image: "/images/projects/euro-grip/eurogrip-stall-1.png",
    imageAlt: "Custom engineered exhibition stall fabrication and structural finishing",
    href: "/services#btl",
  },
  {
    title: "Promotional Display Materials",
    image: "/images/projects/glow-sign-boards/eurogrip-gsb-6.jpeg",
    imageAlt: "Illuminated dealer glow sign board and retail trade branding unit",
    href: "/services#btl",
  },
];

export const INDIA_CITIES: IndiaCityData[] = [
  {
    id: "delhi-ncr",
    name: "Delhi NCR",
    region: "North Hub",
    role: "Expressway OOH, Expo Pavilions & Transit Corridors",
    lat: 28.6139,
    lon: 77.209,
  },
  {
    id: "jaipur",
    name: "Jaipur",
    region: "Rajasthan",
    role: "Arterial Hoardings, Retail & Heritage District Signage",
    lat: 26.9124,
    lon: 75.7873,
  },
  {
    id: "ahmedabad",
    name: "Ahmedabad",
    region: "Gujarat",
    role: "Corporate Campus Wayfinding & Highway Large Formats",
    lat: 23.0225,
    lon: 72.5714,
  },
  {
    id: "mumbai",
    name: "Mumbai",
    region: "Headquarters & Plant",
    role: "Creative HQ, 42,000 sq. ft. Production Campus & Aviation Hub",
    lat: 19.076,
    lon: 72.8777,
  },
  {
    id: "pune",
    name: "Pune",
    region: "Maharashtra",
    role: "Automotive Activations, IT Park Signage & Mall Branding",
    lat: 18.5204,
    lon: 73.8567,
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    region: "South Hub",
    role: "Tech Campus Environments, Metro Media & Retail Rollouts",
    lat: 12.9716,
    lon: 77.5946,
  },
  {
    id: "chennai",
    name: "Chennai",
    region: "Tamil Nadu",
    role: "Port & Industrial Corridors, Expo Stands & POS Displays",
    lat: 13.0827,
    lon: 80.2707,
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    region: "Telangana",
    role: "HITEC City Unipoles, Commercial Wraps & Event Pavilions",
    lat: 17.385,
    lon: 78.4867,
  },
  {
    id: "kochi",
    name: "Kochi",
    region: "Kerala",
    role: "Coastal Retail Installations & Commercial Mall Activations",
    lat: 9.9312,
    lon: 76.2673,
  },
  {
    id: "kolkata",
    name: "Kolkata",
    region: "East Hub",
    role: "Metropolitan Hoardings, Transit & Retail Execution",
    lat: 22.5726,
    lon: 88.3639,
  },
  {
    id: "lucknow",
    name: "Lucknow",
    region: "Uttar Pradesh",
    role: "Regional Outdoor Campaigns & On-Ground Brand Activations",
    lat: 26.8467,
    lon: 80.9462,
  },
  {
    id: "guwahati",
    name: "Guwahati",
    region: "Northeast Gateway",
    role: "Northeast Transit Corridors & Multi-State Campaign Support",
    lat: 26.1445,
    lon: 91.7362,
  },
];

export const PAN_INDIA_HIGHLIGHTS = [
  "Pan-India Execution",
  "Local Partnerships",
  "Scalable Campaigns",
];

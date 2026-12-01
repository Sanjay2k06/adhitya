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
    image: "/images/infra-print-rigging.jpg",
    imageAlt: "Grand-format UV flatbed printing and color-calibrated graphic production",
    revealDirection: "vertical",
  },
  {
    number: "02",
    title: "INSTALLATION",
    href: "/services#btl",
    image: "/images/service-signage.jpg",
    imageAlt: "Precision outdoor architectural signage installation and structural mounting",
    revealDirection: "horizontal",
  },
  {
    number: "03",
    title: "TRANSIT",
    href: "/services#atl",
    image: "/images/work-transit.jpg",
    imageAlt: "Airport concourse suspended transit media and panoramic branding",
    revealDirection: "vertical",
  },
  {
    number: "04",
    title: "RETAIL",
    href: "/services#btl",
    image: "/images/work-retail.jpg",
    imageAlt: "Bespoke flagship retail spatial display and architectural millwork",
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
    image: "/images/infra-print-rigging.jpg",
    imageAlt: "Wide-format UV printing and lamination finishing bay inside Aditya Outdoors",
  },
  {
    id: "cutting-finishing",
    label: "Cutting & Finishing",
    title: "Precision CNC Routing & Laser Cutting",
    specBadge: "5-Axis CNC Gantry & Fiber Laser",
    image: "/images/infra-workshop.jpg",
    imageAlt: "5-axis CNC router gantry and precision cutting workshop floor",
  },
  {
    id: "custom-fabrication",
    label: "Custom Fabrication",
    title: "Structural Steel, Timber & Pavilion Assembly",
    specBadge: "10-Ton EOT Bay & Structural Assembly",
    image: "/images/service-experiential.jpg",
    imageAlt: "Custom architectural timber and steel pavilion fabrication",
  },
  {
    id: "quality-delivery",
    label: "Quality & Dry-Fit Assembly",
    title: "Pre-Dispatch Dry-Fit & Finishing Inspection",
    specBadge: "100% Pre-Site Verification",
    image: "/images/work-pavilion.jpg",
    imageAlt: "Completed exhibition pavilion undergoing pre-dispatch quality verification",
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
    image: "/images/service-ooh.jpg",
    imageAlt: "Large-format outdoor hoarding and illuminated boulevard billboard",
    href: "/services#atl",
  },
  {
    title: "Unipoles & Large Formats",
    image: "/images/hero-home.jpg",
    imageAlt: "Monumental outdoor steel structure and large-format media installation",
    href: "/services#atl",
  },
  {
    title: "Transit Advertising",
    image: "/images/work-transit.jpg",
    imageAlt: "Airport terminal and metropolitan transit advertising installation",
    href: "/services#atl",
  },
  {
    title: "Building Wraps & Facades",
    image: "/images/service-signage.jpg",
    imageAlt: "Architectural facade cladding and exterior building branding",
    href: "/services#atl",
  },
  {
    title: "Mall & Commercial Branding",
    image: "/images/service-experiential.jpg",
    imageAlt: "Commercial atrium suspended branding and mall spatial installation",
    href: "/services#atl",
  },
  {
    title: "Large-Format Printing",
    image: "/images/infra-print-rigging.jpg",
    imageAlt: "Large-format UV printing production for outdoor campaigns",
    href: "/services#atl",
  },
];

export const BTL_SERVICES: ServiceTileData[] = [
  {
    title: "Retail & In-Store Branding",
    image: "/images/work-retail.jpg",
    imageAlt: "Flagship retail interior branding and stone display plinths",
    href: "/services#btl",
  },
  {
    title: "POS Displays & Standees",
    image: "/images/service-signage.jpg",
    imageAlt: "Precision point-of-sale display totems and architectural standees",
    href: "/services#btl",
  },
  {
    title: "Mall Activations & Promotions",
    image: "/images/service-experiential.jpg",
    imageAlt: "Interactive atrium brand activation pavilion inside modern mall",
    href: "/services#btl",
  },
  {
    title: "Exhibition & Event Branding",
    image: "/images/work-pavilion.jpg",
    imageAlt: "Double-height bespoke exhibition stand and event pavilion",
    href: "/services#btl",
  },
  {
    title: "Custom Fabrication",
    image: "/images/infra-workshop.jpg",
    imageAlt: "In-house custom metal and timber fabrication workshop",
    href: "/services#btl",
  },
  {
    title: "Promotional Display Materials",
    image: "/images/about-studio.jpg",
    imageAlt: "Tailored material swatches and promotional brand display kits",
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

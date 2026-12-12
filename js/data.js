// Business data for the Services showcase (businesses 11-20).
// Each entry drives its section, theme, design tokens, and animations.

window.SERVICES = [
  {
    id: "j-lozano-lawn",
    name: "J. Lozano Lawn Services",
    category: "Lawn Care",
    subcategory: "Lawn Maintenance & Mowing",
    city: "San Antonio",
    location: "San Antonio, TX",
    phone: "+1 210-880-5296",
    hours: "Mon–Fri 8 AM – 6 PM, Sat 8 AM – 1 PM",
    theme: "light",
    badge: "LAWN",
    headline: "Your yard, our craft.",
    sub: "Reliable lawn maintenance and mowing in San Antonio. Crisp edges, healthy turf, on schedule.",
    ctas: ["Request Yard Quote", "View Services"],
    actions: [
      { label: "Request Quote", type: "quote", icon: "quote" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+12108805296" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Basic Mow", price: "$35", duration: "30 min", desc: "Mow, edge, blow. Clean finish." },
      { name: "Full Service", price: "$65", duration: "60 min", desc: "Mow, edge, trim, fertilize." },
      { name: "Premium Care", price: "$120", duration: "90 min", desc: "Full service + weed control + aeration." }
    ],
    services: ["Lawn Mowing", "Edging", "Trimming", "Fertilization", "Weed Control", "Seasonal Cleanup"],
    design: {
      bg: "#F4F6F2", ink: "#12261A", accent: "#3B873E",
      font: "'Space Grotesk', sans-serif", style: "editorial-light"
    }
  },
  {
    id: "positive-vibes-lawn",
    name: "Positive Vibes Lawn and Landscaping",
    category: "Lawn Care",
    subcategory: "Landscaping & Lawn Care",
    city: "San Antonio",
    location: "San Antonio, TX",
    phone: "+1 210-724-7324",
    hours: "Open 24 hours",
    theme: "light",
    badge: "24H",
    headline: "Good vibes, great yards.",
    sub: "24-hour availability. Landscaping and lawn care that transforms your outdoor space.",
    ctas: ["Book a Quote", "Explore Packages"],
    actions: [
      { label: "Book Quote", type: "quote", icon: "quote" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+12107247324" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Starter", price: "$50", duration: "45 min", desc: "Lawn mow + basic cleanup." },
      { name: "Landscape", price: "$150", duration: "2 hrs", desc: "Design consult + install." },
      { name: "Full Transform", price: "$350+", duration: "1 day", desc: "Complete yard makeover." }
    ],
    services: ["Lawn Care", "Landscaping Design", "Hardscaping", "Tree Trimming", "Irrigation", "Mulching"],
    design: {
      bg: "#FAF7F2", ink: "#1C1917", accent: "#D97706",
      font: "'Inter', sans-serif", style: "organic-warm"
    }
  },
  {
    id: "el-paso-electrical",
    name: "El Paso Electrical Services",
    category: "Electrical",
    subcategory: "Diagnostics & Electrical Repair",
    city: "El Paso",
    location: "1123 Wyoming Ave, El Paso, TX",
    phone: "+1 915-290-5948",
    hours: "Mon–Sun 7 AM – 9 PM",
    theme: "dark",
    badge: "ELECTRIC",
    headline: "Power, precisely delivered.",
    sub: "Diagnostics and electrical repair. Licensed, insured, dispatched fast.",
    ctas: ["Request Dispatch", "View Services"],
    actions: [
      { label: "Dispatch Now", type: "quote", icon: "quote" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+19152905948" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Diagnostic", price: "$75", duration: "45 min", desc: "Full system scan + report." },
      { name: "Standard Repair", price: "$150+", duration: "1–2 hrs", desc: "Outlet, switch, fixture." },
      { name: "Major Upgrade", price: "Quote", duration: "4–8 hrs", desc: "Panel, rewiring, new circuits." }
    ],
    services: ["Wiring", "Panel Upgrades", "Outlet Installation", "Lighting", "Troubleshooting", "Emergency Repair"],
    design: {
      bg: "#090A0F", ink: "#F8FAFC", accent: "#F59E0B",
      font: "'JetBrains Mono', monospace", style: "tech-hud"
    }
  },
  {
    id: "ab-towing",
    name: "A&B TOWING SERVICE LLC",
    category: "Towing",
    subcategory: "24/7 Roadside Assistance & Towing",
    city: "Phoenix",
    location: "8240 W Trafalgar Ave, Phoenix, AZ",
    phone: "+1 602-886-8653",
    hours: "Open 24 hours",
    theme: "dark",
    badge: "24/7",
    headline: "Stuck? We're already moving.",
    sub: "24/7 roadside assistance and towing across Phoenix. Fast dispatch, fair rates.",
    ctas: ["Call Dispatch", "Towing Rates"],
    actions: [
      { label: "Call Now", type: "call", icon: "phone", href: "tel:+16028868653" },
      { label: "Dispatch", type: "quote", icon: "quote" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Local Tow", price: "$75", duration: "30 min", desc: "Up to 5 miles." },
      { name: "Roadside", price: "$50", duration: "20 min", desc: "Jump start, tire, lockout." },
      { name: "Long Haul", price: "$3/mi", duration: "Varies", desc: "Beyond 5 miles." }
    ],
    services: ["Towing", "Jump Start", "Tire Change", "Lockout", "Fuel Delivery", "Winching"],
    design: {
      bg: "#0B0B0D", ink: "#FFFFFF", accent: "#FF6B00",
      font: "'Space Grotesk', sans-serif", style: "dispatch-urgent"
    }
  },
  {
    id: "mercury-carwash",
    name: "Mercury Mobile Car Wash & Detailing",
    category: "Auto Detailing",
    subcategory: "Mobile Car Wash & Detailing",
    city: "Houston",
    location: "9811 Harwin Dr., Houston, TX 77036",
    phone: "",
    hours: "Tue–Sat 8 AM – 5 PM, Sun 8 AM – 12:30 PM",
    theme: "dark",
    badge: "DETAIL",
    headline: "Showroom shine, delivered.",
    sub: "Mobile car wash and detailing. We come to you. Book your slot.",
    ctas: ["Book Detailing Slot", "View Packages"],
    actions: [
      { label: "Book Slot", type: "book", icon: "calendar" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Call", type: "call", icon: "phone" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Express Wash", price: "$25", duration: "20 min", desc: "Exterior wash + dry." },
      { name: "Full Detail", price: "$120", duration: "2 hrs", desc: "Interior + exterior + wax." },
      { name: "Premium", price: "$250", duration: "4 hrs", desc: "Full detail + ceramic coat." }
    ],
    services: ["Exterior Wash", "Interior Detail", "Full Detail", "Wax & Polish", "Engine Bay", "Ceramic Coating"],
    design: {
      bg: "#0C0E14", ink: "#F1F5F9", accent: "#38BDF8",
      font: "'Inter', sans-serif", style: "auto-glass"
    }
  },
  {
    id: "diamond-handyman",
    name: "Diamond Handyman services",
    category: "Handyman",
    subcategory: "Home Repair & Maintenance",
    city: "Toronto",
    location: "Scarborough, Toronto, ON",
    phone: "+1 647-280-8806",
    hours: "Open 24 hours",
    theme: "light",
    badge: "24H",
    headline: "Your home, fixed right.",
    sub: "24-hour handyman services in Scarborough. Plumbing, electrical, carpentry, and more.",
    ctas: ["Get Estimate", "View Services"],
    actions: [
      { label: "Get Estimate", type: "quote", icon: "quote" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+16472808806" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Small Job", price: "$50", duration: "1 hr", desc: "Minor repairs, fixes." },
      { name: "Medium", price: "$150", duration: "3 hrs", desc: "Multi-task home repair." },
      { name: "Large Project", price: "Quote", duration: "1 day+", desc: "Renovation, remodel." }
    ],
    services: ["Plumbing", "Electrical", "Carpentry", "Painting", "Drywall", "General Repairs"],
    design: {
      bg: "#F7F7F5", ink: "#111111", accent: "#2563EB",
      font: "'Inter', sans-serif", style: "swiss-grid"
    }
  },
  {
    id: "kirpa-cleaners",
    name: "Kirpa cleaners",
    category: "Cleaning",
    subcategory: "Residential & Commercial Cleaning",
    city: "Brampton",
    location: "19 Avondale Blvd, Brampton, ON",
    phone: "+1 942-663-3355",
    hours: "Mon–Sat 6 AM – 11 PM, Sun 8 AM – 10 PM",
    theme: "light",
    badge: "CLEAN",
    headline: "Spotless spaces, every time.",
    sub: "Professional cleaning services in Brampton. Residential, move-out, and deep cleans.",
    ctas: ["Book Cleaning", "View Packages"],
    actions: [
      { label: "Book Cleaning", type: "book", icon: "calendar" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+19426633355" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Standard", price: "$80", duration: "2 hrs", desc: "Regular home cleaning." },
      { name: "Deep Clean", price: "$150", duration: "4 hrs", desc: "Top-to-bottom deep clean." },
      { name: "Move-Out", price: "$200", duration: "5 hrs", desc: "Full move-out cleaning." }
    ],
    services: ["Residential Cleaning", "Move-Out Cleaning", "Deep Cleaning", "Office Cleaning", "Carpet Cleaning", "Window Cleaning"],
    design: {
      bg: "#F8FAFC", ink: "#0F172A", accent: "#0D9488",
      font: "'Inter', sans-serif", style: "airy-minimal"
    }
  },
  {
    id: "amk-home-cleaning",
    name: "AMK HOME CLEANING",
    category: "Cleaning",
    subcategory: "Home Cleaning Services",
    city: "Brampton",
    location: "53 Colonel Frank Ching Cres, Brampton, ON",
    phone: "+1 437-313-4232",
    hours: "Open 24 hours",
    theme: "light",
    badge: "24H",
    headline: "A cleaner home, a calmer mind.",
    sub: "24-hour home cleaning in Brampton. Deep cleans, regular maintenance, and move-in/out.",
    ctas: ["Book Cleaning", "View Packages"],
    actions: [
      { label: "Book Cleaning", type: "book", icon: "calendar" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+14373134232" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Basic", price: "$70", duration: "2 hrs", desc: "Standard home cleaning." },
      { name: "Deep Clean", price: "$140", duration: "4 hrs", desc: "Deep clean all rooms." },
      { name: "Premium", price: "$220", duration: "6 hrs", desc: "Full home + extras." }
    ],
    services: ["Home Cleaning", "Deep Cleaning", "Move-In/Out", "Post-Construction", "Regular Maintenance", "Organizing"],
    design: {
      bg: "#FBF9F5", ink: "#18181B", accent: "#B45309",
      font: "'Space Grotesk', sans-serif", style: "warm-editorial"
    }
  },
  {
    id: "bc-wide-mechanic",
    name: "BC Wide Mobile Mechanic",
    category: "Auto Repair",
    subcategory: "Mobile Mechanic Services",
    city: "Surrey",
    location: "14630 64 Ave, Surrey, BC",
    phone: "+1 778-240-1617",
    hours: "Open 24 hours",
    theme: "dark",
    badge: "24H",
    headline: "We come to you. Fixed.",
    sub: "24/7 mobile mechanic in Surrey. Diagnostics and on-site repairs at your location.",
    ctas: ["Request Mechanic", "View Services"],
    actions: [
      { label: "Request Mechanic", type: "quote", icon: "quote" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+17782401617" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Diagnostic", price: "$60", duration: "30 min", desc: "On-site scan + report." },
      { name: "Standard Repair", price: "$120+", duration: "1–2 hrs", desc: "Brakes, battery, alternator." },
      { name: "Major Repair", price: "Quote", duration: "3–6 hrs", desc: "Engine, transmission, AC." }
    ],
    services: ["Mobile Diagnostics", "Brake Repair", "Oil Change", "Battery Replacement", "Alternator", "Starter"],
    design: {
      bg: "#0A0C0E", ink: "#F4F4F5", accent: "#F97316",
      font: "'JetBrains Mono', monospace", style: "industrial-dark"
    }
  },
  {
    id: "prabhfix-auto",
    name: "Prabhfix Auto Legacy Ltd. (Mobile Mechanic)",
    category: "Auto Repair",
    subcategory: "Mobile Auto Repair",
    city: "Surrey",
    location: "9931 122 St, Surrey, BC",
    phone: "+1 604-355-3823",
    hours: "Open 24 hours",
    theme: "dark",
    badge: "24H",
    headline: "Legacy of trust, on-site repair.",
    sub: "24/7 mobile auto repair in Surrey. Engine, transmission, electrical, and more.",
    ctas: ["Book On-Site Repair", "View Services"],
    actions: [
      { label: "Book Repair", type: "book", icon: "calendar" },
      { label: "Call", type: "call", icon: "phone", href: "tel:+16043553823" },
      { label: "WhatsApp", type: "whatsapp", icon: "whatsapp" },
      { label: "Directions", type: "maps", icon: "map" }
    ],
    tiers: [
      { name: "Diagnostic", price: "$55", duration: "30 min", desc: "Full vehicle scan." },
      { name: "Standard", price: "$130+", duration: "2 hrs", desc: "Common repairs." },
      { name: "Major", price: "Quote", duration: "4–8 hrs", desc: "Engine, transmission, AC." }
    ],
    services: ["Engine Repair", "Transmission", "Electrical", "AC Repair", "Diagnostics", "Preventive Maintenance"],
    design: {
      bg: "#0E1015", ink: "#FFFFFF", accent: "#FB923C",
      font: "'Space Grotesk', sans-serif", style: "garage-telemetry"
    }
  }
];

window.SERVICES_META = {
  total: 10,
  categories: ["All", "Lawn Care", "Electrical", "Towing", "Auto Detailing", "Handyman", "Cleaning", "Auto Repair"],
  cities: ["All", "San Antonio", "El Paso", "Phoenix", "Houston", "Toronto", "Brampton", "Surrey"]
};

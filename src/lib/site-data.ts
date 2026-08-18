export type Tool = {
  title: string;
  blurb: string;
  bullets: string[];
};

export type IndustryProfile = {
  slug: string;
  name: string;
  headline: string;
  summary: string;
  city: string;
  localSignals: string[];
  sectionTitle: string;
  sections: Array<{
    title: string;
    description: string;
    sample: string;
  }>;
  localBusinesses: Array<{
    name: string;
    city: string;
    focus: string;
  }>;
};

export const businessTools: Tool[] = [
  {
    title: "Website Launch Kit",
    blurb: "A complete setup for a new local brand, including design, forms, SEO, and booking flow.",
    bullets: ["High-converting homepage", "Lead capture forms", "On-page SEO setup"],
  },
  {
    title: "CRM + Follow-Up Suite",
    blurb: "Turn interested visitors into booked jobs with simple automations and lead tracking.",
    bullets: ["Lead intake workflow", "SMS/email reminders", "Pipeline visibility"],
  },
  {
    title: "Local SEO Engine",
    blurb: "Target neighborhood and service-area searches to win more calls from Metro Detroit buyers.",
    bullets: ["Google Business setup", "Keyword mapping", "Location pages"],
  },
  {
    title: "Content & Offer System",
    blurb: "Publish offer-driven content, FAQs, and trust-building pages tailored to each business.",
    bullets: ["Service pages", "Trust-building calls to action", "Review request system"],
  },
  {
    title: "Booking & Sales Tools",
    blurb: "Offer appointments, estimate requests, or quote requests without extra admin overhead.",
    bullets: ["Quote requests", "Service booking", "Invoice follow-up"],
  },
  {
    title: "Analytics Dashboard",
    blurb: "Track calls, leads, conversion rate, and content performance in one simple view.",
    bullets: ["Traffic overview", "Lead source tracking", "Conversion insights"],
  },
];

export const industryProfiles: IndustryProfile[] = [
  {
    slug: "dental",
    name: "Dental Practice",
    headline: "Win more new patients with a modern, trust-based patient experience.",
    summary:
      "From family dentistry in Dearborn to cosmetic offices in Royal Oak, this template uses patient reviews, treatment pages, and emergency-call CTAs to convert visitors into appointments.",
    city: "Metro Detroit",
    localSignals: ["Dental office marketing", "Same-day cleaning", "Cosmetic consultation"],
    sectionTitle: "Patient-first conversion framework",
    sections: [
      {
        title: "Emergency appointments",
        description: "Prominent same-day availability and a clear patient intake flow help turn urgent care visitors into booked appointments.",
        sample: "New patient exam – same week availability",
      },
      {
        title: "Trust-driven service pages",
        description: "Practice pages focus on routine care, Invisalign, implants, and whitening with social proof to strengthen trust.",
        sample: "See before and after care examples",
      },
      {
        title: "Location-focused visibility",
        description: "The site targets service-area keywords like 'dentist in Detroit' and 'family dentist near me' to compete locally.",
        sample: "Serving Detroit, Dearborn, and Southfield",
      },
    ],
    localBusinesses: [
      { name: "Metro Dental Studio", city: "Detroit", focus: "Family & cosmetic care" },
      { name: "Oak Valley Dental", city: "Royal Oak", focus: "Smile design" },
      { name: "Dearborn Family Dentistry", city: "Dearborn", focus: "Preventive care" },
    ],
  },
  {
    slug: "law",
    name: "Law Firm",
    headline: "Convert injury, family, and business inquiries into high-value consultations.",
    summary:
      "This layout is tuned for legal lead generation with trust-heavy content, attorney bios, and strong local SEO targeting for Metro Detroit neighborhoods and county-level searches.",
    city: "Metro Detroit",
    localSignals: ["Car accident attorney", "Family law consultation", "Business law support"],
    sectionTitle: "Attorney-led growth system",
    sections: [
      {
        title: "Practice-area landing pages",
        description: "Each service has focused legal content, FAQs, and direct intake forms that match common client pain points.",
        sample: "Free consultation for injury claims",
      },
      {
        title: "Authority messaging",
        description: "Attorney bios, case results, and credentials help build trust early in the client journey.",
        sample: "15+ years litigating in Michigan courts",
      },
      {
        title: "County-level SEO",
        description: "The design maps content to counties and neighborhoods for search visibility across Metro Detroit.",
        sample: "Serving Wayne, Oakland, and Macomb counties",
      },
    ],
    localBusinesses: [
      { name: "Apex Legal Group", city: "Southfield", focus: "Personal injury" },
      { name: "Oakland Counsel", city: "Bloomfield Hills", focus: "Business law" },
      { name: "Civic Family Law", city: "Detroit", focus: "Family law" },
    ],
  },
  {
    slug: "home-services",
    name: "Home Services",
    headline: "Capture residential leads quickly with urgency-driven service pages and review proof.",
    summary:
      "Ideal for plumbers, contractors, cleaning services, and installers serving suburbs from Novi to Warren, this design emphasizes trust signals, local service areas, and instant quote requests.",
    city: "Metro Detroit",
    localSignals: ["Emergency plumbing", "HVAC service", "Kitchen remodel"],
    sectionTitle: "Service-area conversion engine",
    sections: [
      {
        title: "Quick quote requests",
        description: "Visitors can request a quote or book a service call without friction, helping local businesses respond faster.",
        sample: "Book a same-day estimate",
      },
      {
        title: "Neighborhood trust signals",
        description: "Location-specific pages and review snippets reassure homeowners choosing a local expert.",
        sample: "Serving Livonia, Troy, and Canton",
      },
      {
        title: "Offer-led pages",
        description: "Promotions and reliability guarantees give service businesses a clear reason to convert on first visit.",
        sample: "Upfront pricing and 5-star local service",
      },
    ],
    localBusinesses: [
      { name: "Redline Plumbing", city: "Warren", focus: "Residential plumbing" },
      { name: "Northwest Renovations", city: "Novi", focus: "Kitchen remodeling" },
      { name: "Summit HVAC & Cooling", city: "Farmington Hills", focus: "Heating and cooling" },
    ],
  },
  {
    slug: "medical",
    name: "Healthcare Clinic",
    headline: "Turn local search demand into booked visits, patient education, and retention.",
    summary:
      "Designed for clinics, med spas, and multi-specialty practice groups, this layout balances health education, transparent service pages, and a polished call-to-action strategy.",
    city: "Metro Detroit",
    localSignals: ["Primary care near me", "Telehealth visits", "Aesthetic treatment consultation"],
    sectionTitle: "Patient acquisition flow",
    sections: [
      {
        title: "Clinician credibility",
        description: "Profiles, accreditations, and patient experience details help reduce hesitation for new patients.",
        sample: "Board-certified providers and accessible scheduling",
      },
      {
        title: "Service clarity",
        description: "Patients can compare services and understand next steps before booking a visit or consultation.",
        sample: "New patient forms and virtual consults",
      },
      {
        title: "Retention systems",
        description: "The site design supports follow-up, review requests, and recurring service campaigns for ongoing growth.",
        sample: "Care plan check-ins and rebooking prompts",
      },
    ],
    localBusinesses: [
      { name: "Allied Wellness Group", city: "Southfield", focus: "Primary care" },
      { name: "Aster Aesthetics", city: "Royal Oak", focus: "Med spa" },
      { name: "Harbor Clinic", city: "Detroit", focus: "Family medicine" },
    ],
  },
  {
    slug: "restaurant",
    name: "Restaurant & Hospitality",
    headline: "Build appetite with menus, reviews, and direct reservation or order funnels.",
    summary:
      "Perfect for neighborhood bars, family restaurants, and modern eateries, this design highlights menus, social proof, and location-based SEO to capture local diners.",
    city: "Metro Detroit",
    localSignals: ["Detroit restaurant reservations", "Italian near me", "Family restaurant in Dearborn"],
    sectionTitle: "Dining experience conversion strategy",
    sections: [
      {
        title: "Menu-first conversion",
        description: "High-visibility menu sections and special offers make it easy for diners to take action fast.",
        sample: "Lunch specials and chef picks",
      },
      {
        title: "Local dining SEO",
        description: "Service-area pages and neighborhood references help restaurants rank for nearby and mobile searches.",
        sample: "Downtown Detroit favorites and family dining in Livonia",
      },
      {
        title: "Reservation & ordering",
        description: "The homepage and menu sections support bookings, online ordering, and catering inquiries.",
        sample: "Table booking and private event inquiries",
      },
    ],
    localBusinesses: [
      { name: "Briar & Barrel", city: "Detroit", focus: "Modern American" },
      { name: "Maple & Mint", city: "Dearborn", focus: "Family dining" },
      { name: "Troy Table House", city: "Troy", focus: "Casual dining" },
    ],
  },
  {
    slug: "automotive",
    name: "Auto & Repair Shop",
    headline: "Turn local service searches into booked inspections, repairs, and maintenance visits.",
    summary:
      "Great for mechanics, detail shops, and tire centers, this site emphasizes trust, pricing transparency, and proximity-focused promotion for busy drivers.",
    city: "Metro Detroit",
    localSignals: ["Auto repair near me", "Oil change Detroit", "Brake service Southfield"],
    sectionTitle: "High-intent repair funnel",
    sections: [
      {
        title: "Service & maintenance pages",
        description: "Clear service categories and common issue pages make it easy for drivers to understand pricing and next steps.",
        sample: "Brake service, tire rotation, oil change",
      },
      {
        title: "Trust and review proof",
        description: "Local customer reviews and shop certifications help new customers feel confident booking a repair.",
        sample: "ASE-certified technicians and 4.9-star rating",
      },
      {
        title: "Service-area growth",
        description: "The design supports neighborhood targeting and repeat maintenance campaigns for drivers across Metro Detroit.",
        sample: "Serving Canton, Livonia, and Detroit",
      },
    ],
    localBusinesses: [
      { name: "Harbor Auto Works", city: "Detroit", focus: "Repair & diagnostics" },
      { name: "Civic Tire Pros", city: "Southfield", focus: "Tires & alignments" },
      { name: "Oakline Auto Detail", city: "Royal Oak", focus: "Detailing & maintenance" },
    ],
  },
];

export const ctaPlans = [
  {
    name: "Launch Kit",
    price: "$899",
    description: "For service businesses ready to launch a stronger local presence.",
    features: ["Custom homepage", "Up to 5 service pages", "Local SEO setup", "Lead form integration"],
  },
  {
    name: "Growth Site",
    price: "$1,999",
    description: "Best for businesses growing into multiple services and locations.",
    features: ["Full website build", "Industry template selection", "CRM setup", "Analytics dashboard"],
  },
  {
    name: "Business Stack",
    price: "$3,999",
    description: "For owners who want a full digital sales engine with tools and automation.",
    features: ["Landing page strategy", "Automation workflows", "Content calendar", "Premium support"],
  },
];

export const trustStats = [
  { value: "11-county", label: "Metro Detroit focus" },
  { value: "6", label: "Industry launch templates" },
  { value: "7 days", label: "Typical setup sprint" },
  { value: "24/7", label: "Lead capture tools" },
];

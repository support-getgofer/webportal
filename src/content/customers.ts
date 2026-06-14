export interface Customer {
  name: string;
  logo: string;
  industry: string;
}

export const customers: Customer[] = [
  { name: "NovaTech Solutions", logo: "/images/logos/novatech.svg", industry: "Technology" },
  { name: "MedVista Health", logo: "/images/logos/medvista.svg", industry: "Healthcare" },
  { name: "Pinnacle Financial", logo: "/images/logos/pinnacle.svg", industry: "Finance" },
  { name: "ShopStream", logo: "/images/logos/shopstream.svg", industry: "Retail" },
  { name: "BrightPath Academy", logo: "/images/logos/brightpath.svg", industry: "Education" },
  { name: "CloudSync Labs", logo: "/images/logos/cloudsync.svg", industry: "Technology" },
  { name: "CarePoint Medical", logo: "/images/logos/carepoint.svg", industry: "Healthcare" },
  { name: "TrustBridge Capital", logo: "/images/logos/trustbridge.svg", industry: "Finance" },
  { name: "UrbanCart", logo: "/images/logos/urbancart.svg", industry: "Retail" },
  { name: "LearnForward", logo: "/images/logos/learnforward.svg", industry: "Education" },
  { name: "DataPulse AI", logo: "/images/logos/datapulse.svg", industry: "Technology" },
  { name: "Horizon Insurance", logo: "/images/logos/horizon.svg", industry: "Finance" },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "Gofer Voice Agents cut our average call handling time in half and our CSAT scores have never been higher. Customers genuinely can't tell they're talking to AI.",
    author: "Rachel Kim",
    role: "VP of Customer Experience",
    company: "ShopStream",
    image: "/images/testimonials/rachel-kim.jpg",
  },
  {
    quote:
      "ResolveMind transformed our IT service desk. We went from a 36-hour average resolution time to under 14 hours, and 40% of tickets now resolve without any human involvement.",
    author: "Marcus Johnson",
    role: "Director of IT Operations",
    company: "Pinnacle Financial",
    image: "/images/testimonials/marcus-johnson.jpg",
  },
  {
    quote:
      "We rolled out Spark across 200 schools in our district. Teachers love the progress dashboards, and students are genuinely more engaged — especially those who were falling behind.",
    author: "Dr. Amelia Torres",
    role: "Superintendent",
    company: "BrightPath Academy",
    image: "/images/testimonials/amelia-torres.jpg",
  },
];

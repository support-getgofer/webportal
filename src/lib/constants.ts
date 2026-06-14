export const siteConfig = {
  name: "getgofer.ai",
  description:
    "AI-powered agents that automate and enhance customer interactions. Voice agents, chat agents, intelligent triage, and education AI.",
  url: "https://getgofer.ai",
  email: "contactus@getgofer.ai",
  socials: {
    twitter: "https://twitter.com/goferai",
    linkedin: "https://linkedin.com/company/goferai",
    github: "https://github.com/goferai",
  },
};

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const navItems: NavItem[] = [
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Voice Agents", href: "/products/voice-agents" },
      { label: "Chat Agents", href: "/products/chat-agents" },
      { label: "ResolveMind", href: "/products/resolvemind" },
      { label: "Spark", href: "/products/spark" },
    ],
  },
  { label: "Research", href: "/research" },
  { label: "Customers", href: "/customers" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  products: [
    { label: "Voice Agents", href: "/products/voice-agents" },
    { label: "Chat Agents", href: "/products/chat-agents" },
    { label: "ResolveMind", href: "/products/resolvemind" },
    { label: "Spark", href: "/products/spark" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  resources: [
    { label: "Research", href: "/research" },
    { label: "Tools", href: "/tools" },
    { label: "Case Studies", href: "/customers" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};

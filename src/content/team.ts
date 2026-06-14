export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  linkedin: string;
}

export const team: TeamMember[] = [
  {
    name: "Arjun Mehta",
    role: "Chief Executive Officer",
    bio: "Arjun founded getgofer.ai with the vision of making enterprise-grade AI accessible to every organization. Previously, he led product strategy at a Fortune 500 cloud company and holds an MBA from Stanford.",
    image: "/images/team/arjun-mehta.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "Priya Sharma",
    role: "Chief Technology Officer",
    bio: "Priya oversees getgofer.ai's technical architecture and engineering culture. She spent a decade building large-scale ML systems at Google and holds a PhD in Computer Science from MIT.",
    image: "/images/team/priya-sharma.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "David Chen",
    role: "VP of Engineering",
    bio: "David leads the engineering organization, driving reliability and velocity across all product teams. Before getgofer.ai, he was a principal engineer at Stripe where he scaled payment infrastructure to millions of transactions per day.",
    image: "/images/team/david-chen.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "Sarah Okonkwo",
    role: "VP of Product",
    bio: "Sarah shapes getgofer.ai's product roadmap and go-to-market strategy. She brings 12 years of product leadership from Salesforce and HubSpot, with a deep focus on customer-centric design.",
    image: "/images/team/sarah-okonkwo.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "Dr. Liang Wei",
    role: "Head of AI Research",
    bio: "Liang leads the research team pushing the boundaries of conversational AI, NLU, and speech synthesis. He has published over 40 papers at NeurIPS, ICML, and ACL, and previously led an applied ML lab at Microsoft Research.",
    image: "/images/team/liang-wei.jpg",
    linkedin: "https://linkedin.com/in/",
  },
  {
    name: "Elena Vasquez",
    role: "Head of Design",
    bio: "Elena ensures every getgofer.ai product is intuitive, beautiful, and accessible. She previously led design teams at Figma and Notion, and is passionate about the intersection of AI and human-centered design.",
    image: "/images/team/elena-vasquez.jpg",
    linkedin: "https://linkedin.com/in/",
  },
];

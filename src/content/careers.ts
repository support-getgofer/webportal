export interface Job {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: "Full-time" | "Part-time" | "Contract";
  description: string;
  responsibilities: string[];
  requirements: string[];
  niceToHave: string[];
}

export const jobs: Job[] = [
  {
    slug: "senior-ml-engineer",
    title: "Senior ML Engineer",
    department: "AI Research",
    location: "Remote (US / India)",
    type: "Full-time",
    description:
      "Join our AI Research team to design, train, and deploy the large language and speech models that power getgofer.ai's product suite. You'll work on cutting-edge problems in NLU, speech synthesis, and retrieval-augmented generation.",
    responsibilities: [
      "Design and implement model training pipelines for conversational AI and speech recognition systems",
      "Optimize model inference for low-latency, high-throughput production environments",
      "Collaborate with product teams to translate customer needs into model improvements",
      "Conduct experiments, analyze results, and publish findings internally and externally",
      "Mentor junior engineers and contribute to the team's technical roadmap",
    ],
    requirements: [
      "5+ years of experience in machine learning engineering or applied research",
      "Strong proficiency in Python and deep learning frameworks (PyTorch, JAX, or TensorFlow)",
      "Experience training and fine-tuning large language models or speech models",
      "Familiarity with distributed training, model serving, and MLOps tooling",
      "MS or PhD in Computer Science, Machine Learning, or a related field",
    ],
    niceToHave: [
      "Publications at top ML venues (NeurIPS, ICML, ACL, Interspeech)",
      "Experience with RLHF, DPO, or other alignment techniques",
      "Contributions to open-source ML projects",
    ],
  },
  {
    slug: "full-stack-developer",
    title: "Full Stack Developer",
    department: "Engineering",
    location: "Remote (Global)",
    type: "Full-time",
    description:
      "Build the interfaces and APIs that bring getgofer.ai's products to life. You'll own features end-to-end — from React front-ends to Node.js services — and ship code that millions of users interact with every day.",
    responsibilities: [
      "Build and maintain web applications using React, Next.js, and TypeScript",
      "Design and implement RESTful and GraphQL APIs with Node.js",
      "Collaborate with designers and product managers to deliver polished user experiences",
      "Write comprehensive tests and participate in code reviews",
      "Contribute to shared component libraries, tooling, and developer experience improvements",
    ],
    requirements: [
      "3+ years of professional experience with React and TypeScript",
      "Strong backend skills with Node.js, Express, or similar frameworks",
      "Experience with relational and document databases (PostgreSQL, MongoDB)",
      "Comfort with cloud platforms (AWS, GCP, or Azure) and CI/CD pipelines",
      "Excellent communication skills and a collaborative mindset",
    ],
    niceToHave: [
      "Experience building real-time features with WebSockets or server-sent events",
      "Familiarity with AI/ML APIs and integrating LLM-powered features",
      "Contributions to design systems or open-source UI libraries",
    ],
  },
  {
    slug: "product-manager",
    title: "Product Manager",
    department: "Product",
    location: "San Francisco, CA / Remote (US)",
    type: "Full-time",
    description:
      "Own the roadmap for one of getgofer.ai's core products. You'll talk to customers daily, define what we build next, and work closely with engineering and design to ship features that move the needle.",
    responsibilities: [
      "Define product vision, strategy, and quarterly roadmaps based on customer research and market analysis",
      "Write clear product requirements and collaborate with engineering on technical scoping",
      "Prioritize the backlog using data-driven frameworks and customer feedback",
      "Partner with sales and customer success to understand user pain points and adoption blockers",
      "Track product metrics and report on outcomes to leadership",
    ],
    requirements: [
      "4+ years of product management experience at a B2B SaaS or AI company",
      "Strong analytical skills and comfort with SQL, analytics tools, and A/B testing",
      "Excellent written and verbal communication skills",
      "Experience working with cross-functional teams in an agile environment",
      "Bachelor's degree in a technical or business field",
    ],
    niceToHave: [
      "Experience with AI/ML products or conversational AI platforms",
      "Background in customer experience, ITSM, or edtech markets",
      "MBA or advanced degree",
    ],
  },
  {
    slug: "solutions-architect",
    title: "Solutions Architect",
    department: "Customer Engineering",
    location: "New York, NY / Remote (US)",
    type: "Full-time",
    description:
      "Be the technical bridge between getgofer.ai and our enterprise customers. You'll design integration architectures, lead proof-of-concept engagements, and ensure customers get maximum value from our platform.",
    responsibilities: [
      "Partner with sales teams during pre-sales to scope technical requirements and design solutions",
      "Lead proof-of-concept and pilot implementations for enterprise prospects",
      "Design integration architectures connecting getgofer.ai products to customer ITSM, CRM, and telephony systems",
      "Create technical documentation, reference architectures, and best-practice guides",
      "Provide feedback to product and engineering teams based on field experience",
    ],
    requirements: [
      "5+ years of experience in solutions architecture, sales engineering, or technical consulting",
      "Strong understanding of cloud architecture, APIs, and enterprise integration patterns",
      "Experience with ITSM platforms (ServiceNow, Jira) or contact center technologies",
      "Ability to communicate complex technical concepts to both engineers and executives",
      "Willingness to travel up to 25% for customer engagements",
    ],
    niceToHave: [
      "Experience with conversational AI, NLP, or voice platforms",
      "Certifications in AWS, GCP, or Azure",
      "Background in customer support or IT operations",
    ],
  },
  {
    slug: "technical-writer",
    title: "Technical Writer",
    department: "Developer Experience",
    location: "Remote (Global)",
    type: "Full-time",
    description:
      "Shape how developers and administrators experience getgofer.ai. You'll write API docs, integration guides, tutorials, and product documentation that makes our platform easy to adopt and delightful to use.",
    responsibilities: [
      "Write and maintain API reference documentation, quick-start guides, and tutorials",
      "Collaborate with engineers to document new features, SDKs, and integration patterns",
      "Create architecture diagrams, data-flow charts, and visual explainers",
      "Manage documentation site structure, search, and versioning",
      "Gather feedback from developer communities and continuously improve content quality",
    ],
    requirements: [
      "3+ years of experience writing technical documentation for developer audiences",
      "Ability to read and understand code in at least two programming languages",
      "Experience with docs-as-code workflows (Markdown, Git, CI/CD publishing)",
      "Strong attention to detail and an eye for clear, concise prose",
      "Portfolio of published technical writing samples",
    ],
    niceToHave: [
      "Experience documenting AI/ML APIs or conversational AI platforms",
      "Familiarity with OpenAPI/Swagger, GraphQL schemas, or SDK generation tools",
      "Illustration or visual design skills",
    ],
  },
];

export interface Benefit {
  title: string;
  description: string;
  icon: string;
}

export const benefits: Benefit[] = [
  {
    title: "Remote-First",
    description:
      "Work from anywhere in the world. We're a distributed team across multiple time zones with async-friendly practices.",
    icon: "Globe",
  },
  {
    title: "Health Insurance",
    description:
      "Comprehensive medical, dental, and vision coverage for you and your dependents, fully covered by getgofer.ai.",
    icon: "HeartPulse",
  },
  {
    title: "Equity",
    description:
      "Every team member receives meaningful equity so you share in the company's success as we grow.",
    icon: "TrendingUp",
  },
  {
    title: "Learning Budget",
    description:
      "$2,000 annual stipend for courses, conferences, books, and certifications to keep your skills sharp.",
    icon: "BookOpen",
  },
  {
    title: "Flexible Hours",
    description:
      "We care about outcomes, not hours logged. Structure your day around your life, not the other way around.",
    icon: "Clock",
  },
  {
    title: "Team Retreats",
    description:
      "Twice a year we bring the whole company together for a week of collaboration, workshops, and fun.",
    icon: "Users",
  },
];

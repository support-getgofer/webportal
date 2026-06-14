export interface ProductFeature {
  title: string;
  description: string;
  icon: string;
}

export interface UseCase {
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  features: ProductFeature[];
  useCases: UseCase[];
  stats: Stat[];
}

export const products: Product[] = [
  {
    slug: "voice-agents",
    name: "Voice Agents",
    tagline: "Human-like voice AI for every conversation",
    description:
      "Gofer Voice Agents deliver natural, empathetic phone interactions at scale. Powered by advanced speech models and real-time sentiment analysis, they handle complex customer conversations while knowing exactly when to bring a human into the loop.",
    icon: "Phone",
    color: "blue",
    features: [
      {
        title: "Natural Language Understanding",
        description:
          "Advanced NLU models that understand intent, context, and nuance across industries and dialects.",
        icon: "Brain",
      },
      {
        title: "Multi-Language Support",
        description:
          "Speak your customers' language with support for 30+ languages and automatic language detection.",
        icon: "Globe",
      },
      {
        title: "Real-Time Sentiment Analysis",
        description:
          "Detect caller emotion and frustration in real time to adjust tone, pace, and escalation strategy.",
        icon: "HeartPulse",
      },
      {
        title: "Seamless Handoff to Humans",
        description:
          "Intelligent escalation that transfers full context to a live agent without the caller repeating themselves.",
        icon: "ArrowRightLeft",
      },
      {
        title: "Custom Voice Personas",
        description:
          "Create branded voice personalities that reflect your company's tone, style, and values.",
        icon: "AudioWaveform",
      },
      {
        title: "Call Analytics Dashboard",
        description:
          "Deep insights into call volume, resolution rates, sentiment trends, and agent performance.",
        icon: "BarChart3",
      },
    ],
    useCases: [
      {
        title: "Customer Support Calls",
        description:
          "Automate tier-1 support calls for billing inquiries, account updates, and common troubleshooting, reducing wait times by up to 80%.",
      },
      {
        title: "Appointment Scheduling",
        description:
          "Let voice agents handle booking, rescheduling, and reminders for healthcare providers, salons, and service businesses.",
      },
      {
        title: "Order Tracking",
        description:
          "Give customers instant, conversational updates on order status, shipping details, and delivery estimates over the phone.",
      },
    ],
    stats: [
      { value: "95%", label: "Caller satisfaction rate" },
      { value: "80%", label: "Reduction in hold times" },
      { value: "3M+", label: "Calls handled monthly" },
      { value: "<400ms", label: "Average response latency" },
    ],
  },
  {
    slug: "chat-agents",
    name: "Chat Agents",
    tagline: "Intelligent chat that understands context",
    description:
      "Gofer Chat Agents go beyond scripted bots. They maintain context across long conversations, integrate with your knowledge base, and deploy seamlessly across web, mobile, Slack, Teams, and more — giving every customer a personalized, helpful experience.",
    icon: "MessageSquare",
    color: "purple",
    features: [
      {
        title: "Omnichannel Deployment",
        description:
          "Deploy a single AI agent to your website, mobile app, Slack, Microsoft Teams, WhatsApp, and SMS.",
        icon: "Layers",
      },
      {
        title: "Knowledge Base Integration",
        description:
          "Connect your docs, FAQs, and internal wikis so the agent always gives accurate, up-to-date answers.",
        icon: "BookOpen",
      },
      {
        title: "Custom AI Personas",
        description:
          "Define your agent's personality, tone, and guardrails to match your brand and compliance needs.",
        icon: "UserCircle",
      },
      {
        title: "Smart Escalation",
        description:
          "Automatically detect when a conversation needs human help and route it to the right team with full context.",
        icon: "ArrowUpCircle",
      },
      {
        title: "Conversation Memory",
        description:
          "Remember past interactions so returning customers never have to repeat themselves.",
        icon: "History",
      },
      {
        title: "Rich Media Support",
        description:
          "Share images, carousels, forms, and interactive elements directly within the chat experience.",
        icon: "Image",
      },
    ],
    useCases: [
      {
        title: "E-Commerce Support",
        description:
          "Help shoppers find products, check availability, process returns, and answer pre-purchase questions around the clock.",
      },
      {
        title: "HR Helpdesk",
        description:
          "Give employees instant answers about PTO balances, benefits enrollment, company policies, and onboarding steps.",
      },
      {
        title: "Lead Qualification",
        description:
          "Engage website visitors with intelligent conversation, qualify leads based on custom criteria, and route hot prospects to sales.",
      },
    ],
    stats: [
      { value: "70%", label: "Queries resolved without humans" },
      { value: "24/7", label: "Always-on availability" },
      { value: "12s", label: "Avg. first response time" },
      { value: "4.8/5", label: "End-user satisfaction score" },
    ],
  },
  {
    slug: "resolvemind",
    name: "ResolveMind",
    tagline: "Resolve issues before they reach your team",
    description:
      "ResolveMind is an intelligent L0 triage engine that classifies, prioritizes, and suggests resolutions for incoming tickets before they ever reach a human. Integrate it with your ITSM stack and watch your mean time to resolution drop.",
    icon: "ShieldCheck",
    color: "emerald",
    features: [
      {
        title: "Automatic Ticket Classification",
        description:
          "Categorize incoming tickets by type, urgency, and affected system using fine-tuned classification models.",
        icon: "Tag",
      },
      {
        title: "Priority Scoring",
        description:
          "Assign data-driven priority scores based on impact, urgency, SLA deadlines, and historical patterns.",
        icon: "Gauge",
      },
      {
        title: "Root Cause Detection",
        description:
          "Correlate related incidents and surface probable root causes using pattern recognition across your ticket history.",
        icon: "Search",
      },
      {
        title: "ITSM Integration",
        description:
          "Native integrations with ServiceNow, Jira Service Management, Zendesk, and Freshdesk — set up in minutes.",
        icon: "Plug",
      },
      {
        title: "SLA Monitoring",
        description:
          "Track SLA compliance in real time and auto-escalate tickets at risk of breaching response or resolution targets.",
        icon: "Clock",
      },
      {
        title: "Resolution Suggestions",
        description:
          "Surface recommended fixes, runbooks, and knowledge articles so agents can resolve tickets faster.",
        icon: "Lightbulb",
      },
    ],
    useCases: [
      {
        title: "IT Service Desk",
        description:
          "Automatically triage password resets, access requests, and hardware issues — resolving up to 40% without human intervention.",
      },
      {
        title: "DevOps Incident Management",
        description:
          "Classify production incidents by severity, correlate related alerts, and suggest runbooks to on-call engineers instantly.",
      },
      {
        title: "Customer Ticket Triage",
        description:
          "Route customer support tickets to the right team with pre-filled context, priority, and suggested responses.",
      },
    ],
    stats: [
      { value: "40%", label: "Tickets auto-resolved at L0" },
      { value: "60%", label: "Faster mean time to resolution" },
      { value: "99.5%", label: "Classification accuracy" },
      { value: "500K+", label: "Tickets triaged per month" },
    ],
  },
  {
    slug: "spark",
    name: "Spark",
    tagline: "Personalized learning powered by AI",
    description:
      "Spark adapts to every learner. Whether you're running a K-12 tutoring program, corporate training, or language courses, Spark builds personalized learning paths, provides real-time tutoring, and gives educators deep insight into student progress.",
    icon: "GraduationCap",
    color: "amber",
    features: [
      {
        title: "Adaptive Learning Paths",
        description:
          "Dynamically adjust difficulty, pacing, and content based on each learner's strengths and knowledge gaps.",
        icon: "Route",
      },
      {
        title: "Real-Time Tutoring",
        description:
          "An AI tutor that explains concepts step by step, answers follow-up questions, and never loses patience.",
        icon: "MessageCircle",
      },
      {
        title: "Curriculum Alignment",
        description:
          "Map content to Common Core, state standards, or your organization's custom competency frameworks.",
        icon: "CheckSquare",
      },
      {
        title: "Progress Analytics",
        description:
          "Dashboards for educators and managers showing mastery levels, engagement trends, and at-risk learners.",
        icon: "TrendingUp",
      },
      {
        title: "Multi-Modal Content",
        description:
          "Support for text, video, interactive simulations, quizzes, and hands-on coding exercises.",
        icon: "PlayCircle",
      },
      {
        title: "Accessibility Built-In",
        description:
          "Screen reader support, adjustable text sizes, dyslexia-friendly fonts, and multi-language interfaces.",
        icon: "Accessibility",
      },
    ],
    useCases: [
      {
        title: "K-12 Tutoring",
        description:
          "Give every student a personal AI tutor that meets them where they are and helps them master grade-level standards.",
      },
      {
        title: "Corporate Training",
        description:
          "Onboard new employees faster and upskill teams with adaptive courses that respect each person's existing knowledge.",
      },
      {
        title: "Language Learning",
        description:
          "Immersive conversational practice with real-time pronunciation feedback and culturally aware dialogue.",
      },
    ],
    stats: [
      { value: "2x", label: "Faster concept mastery" },
      { value: "85%", label: "Learner engagement rate" },
      { value: "100K+", label: "Active learners" },
      { value: "50+", label: "Curriculum standards supported" },
    ],
  },
];

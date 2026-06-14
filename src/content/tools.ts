export interface Tool {
  name: string;
  description: string;
  icon: string;
  href: string;
  comingSoon: boolean;
}

export const tools: Tool[] = [
  {
    name: "Voice Agent Playground",
    description:
      "Test drive a Gofer Voice Agent in your browser. Configure a persona, dial in, and experience human-like voice AI first-hand.",
    icon: "Phone",
    href: "/tools/voice-playground",
    comingSoon: false,
  },
  {
    name: "Chat Simulator",
    description:
      "Spin up a live chat agent connected to a sample knowledge base. See how context-aware conversations and smart escalation work in real time.",
    icon: "MessageSquare",
    href: "/tools/chat-simulator",
    comingSoon: false,
  },
  {
    name: "Triage Demo",
    description:
      "Submit a sample support ticket and watch ResolveMind classify it, assign a priority score, and suggest a resolution in seconds.",
    icon: "ShieldCheck",
    href: "/tools/triage-demo",
    comingSoon: true,
  },
];

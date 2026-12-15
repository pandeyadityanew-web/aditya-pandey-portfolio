export interface ProjectChapter {
  id: string;
  index: string;
  slug: string;
  name: string;
  title: string;
  tagline: string;
  status: string;
  problem: string;
  approach: string;
  features: string[];
  stack: string[];
  githubUrl: string;
  liveUrl: string | null;
  note?: string;
}

export const projects: ProjectChapter[] = [
  {
    id: "sahayid",
    index: "01",
    slug: "sahayid",
    name: "SahayID",
    title: "Privacy-First Medical Identity & Emergency Access System",
    tagline:
      "A QR-based medical identity system that enables authorized healthcare professionals to access patient information through controlled access workflows.",
    status: "ACTIVE BUILD",
    problem:
      "In medical emergencies, responders need critical patient context quickly without exposing raw personal health records on an unencrypted public QR code.",
    approach:
      "The QR code carries a secure routing/token mechanism rather than raw patient medical data, paired with role-based portals, admin verification, and audited emergency break-glass access.",
    features: [
      "QR-based identity routing (secure routing/token mechanism, not raw medical data)",
      "Emergency Break-Glass access with ephemeral emergency access token",
      "Role-based doctor and patient portals",
      "Audit logging and admin verification",
      "Document storage / Medical Vault (planned)",
    ],
    stack: ["Python", "Flask", "PostgreSQL", "Supabase", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/pandeyadityanew-web/SahayID",
    liveUrl: null,
    note: "Document storage / Medical Vault is planned, not yet implemented.",
  },
  {
    id: "stadiummind",
    index: "02",
    slug: "stadiummind",
    name: "StadiumMind",
    title: "AI-Powered Stadium Operations Platform",
    tagline:
      "An intelligent stadium operations concept that combines multi-agent AI, operational insights, navigation and emergency-response workflows.",
    status: "CONCEPT & SIMULATION",
    problem:
      "Large venue operations require coordinating crowd ingress, accessible routing, and incident response across fragmented operator dashboards.",
    approach:
      "Combines multi-agent AI orchestration with WebSocket-driven simulated telemetry and scenario simulation to model crowd load, step-free routing, and emergency dispatch workflows.",
    features: [
      "Multi-agent AI orchestration",
      "Fan navigation with step-free routing",
      "Simulated crowd ingress and load telemetry",
      "Emergency dispatch workflows and scenario simulation",
      "Multilingual support",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "FastAPI",
      "Python",
      "WebSockets",
      "Google Gemini",
    ],
    githubUrl: "https://github.com/pandeyadityanew-web/StadiumMind",
    liveUrl: null,
    note: "Uses simulated telemetry and demonstration scenarios; not deployed on live stadium infrastructure.",
  },
  {
    id: "carbonwise-ai",
    index: "03",
    slug: "carbonwise-ai",
    name: "CarbonWise AI",
    title: "CarbonWise AI",
    tagline:
      "A personal carbon footprint tracking application that helps users understand their environmental impact and explore ways to reduce it.",
    status: "PENDING REPO VERIFICATION",
    problem:
      "Individuals often lack clear, actionable visibility into how everyday choices contribute to their personal carbon footprint.",
    approach:
      "Detailed stack and feature claims will be verified directly against the CarbonWise AI repository in Phase 2.",
    features: [
      "Personal carbon footprint tracking",
      "Actionable reduction exploration",
    ],
    stack: ["To be verified against repository in Phase 2"],
    githubUrl: "https://github.com/pandeyadityanew-web/carbonwise-ai",
    liveUrl: null,
  },
];

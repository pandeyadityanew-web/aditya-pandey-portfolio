export interface ProjectChapter {
  id: string;
  index: string;
  slug: string;
  category: string;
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
    category: "MEDICAL IDENTITY // ACCESS CONTROL",
    name: "SahayID",
    title: "Privacy-First Medical Identity & Emergency Access System",
    tagline:
      "A QR-based medical identity system that enables authorized healthcare professionals to access patient information through controlled access workflows.",
    status: "CONTROLLED ACCESS ARCHITECTURE",
    problem:
      "During medical emergencies, responders need critical patient context rapidly—yet encoding raw health records directly into a static QR code exposes sensitive personal data to anyone with a camera.",
    approach:
      "SahayID stores only a secure routing/token mechanism in the QR code, never raw medical data. Access flows through role-based doctor and patient portals, admin verification, and an audited Emergency Break-Glass workflow using ephemeral access tokens.",
    features: [
      "Secure QR identity routing (routing/token mechanism only, no raw medical data)",
      "Emergency Break-Glass access workflow",
      "Ephemeral emergency access tokens with controlled scope",
      "Role-based doctor and patient portals with admin verification",
      "Full access audit logging (Medical Vault / document storage planned)",
    ],
    stack: [
      "Python",
      "Flask",
      "PostgreSQL",
      "Supabase",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    githubUrl: "https://github.com/pandeyadityanew-web/SahayID",
    liveUrl: "https://sahayid.vercel.app/",
    note: "QR contains a secure routing/token mechanism, not raw medical data. Document storage / Medical Vault is planned, not yet implemented.",
  },
  {
    id: "stadiummind",
    index: "02",
    slug: "stadiummind",
    category: "VENUE OPERATIONS // MULTI-AGENT AI",
    name: "StadiumMind",
    title: "AI-Powered Stadium Operations Platform",
    tagline:
      "An intelligent stadium operations concept that combines multi-agent AI, operational insights, navigation and emergency-response workflows.",
    status: "SIMULATED TELEMETRY & SCENARIOS",
    problem:
      "Large venue operations require coordinating crowd ingress, accessible fan routing, and emergency dispatch across fragmented operator tools under rapidly changing load.",
    approach:
      "Combines multi-agent AI orchestration with WebSocket-driven simulated telemetry and scenario simulation—modeling crowd ingress load, step-free routing, multilingual guidance, and emergency dispatch in one unified console.",
    features: [
      "Multi-agent AI orchestration across operations & routing",
      "Fan navigation with step-free accessibility routing",
      "Simulated crowd ingress and gate load telemetry",
      "Emergency dispatch workflows & scenario simulation",
      "Multilingual fan and operator support",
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
    liveUrl: "https://stadium-mind-ruby.vercel.app/",
    note: "Demonstration scenarios & simulated telemetry only — not deployed on live stadium infrastructure.",
  },
  {
    id: "carbonwise-ai",
    index: "03",
    slug: "carbonwise-ai",
    category: "ENVIRONMENTAL ANALYTICS // PWA",
    name: "CarbonWise AI",
    title: "Personal Carbon Footprint Tracker",
    tagline:
      "A lightweight Progressive Web App that helps individuals calculate, simulate, and track their annual carbon footprint across daily habits.",
    status: "OFFLINE-CAPABLE PWA",
    problem:
      "Individuals want to reduce their environmental impact, but daily habits across transport, electricity, diet, and shopping are difficult to translate into clear, actionable emissions metrics.",
    approach:
      "Built as a zero-dependency vanilla web PWA with pure-function emission calculators, an SVG category breakdown, an interactive What-If simulator, a rule-based Smart Coach console, and localStorage + Canvas trend tracking.",
    features: [
      "Annual carbon footprint score (t CO₂e/year) across 4 lifestyle categories",
      "Category breakdown chart & regional/global benchmarking",
      "Interactive What-If simulator for projected emissions & resource savings",
      "Rule-based Smart Coach recommendations & 30-day habit challenge",
      "Offline-capable PWA with localStorage persistence & Canvas trend graph",
    ],
    stack: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "Service Worker (PWA)",
      "SVG & HTML5 Canvas",
      "localStorage",
    ],
    githubUrl: "https://github.com/pandeyadityanew-web/carbonwise-ai",
    liveUrl: "https://carbonwise-ai-psi.vercel.app/",
    note: "Verified against repository: lightweight vanilla PWA with rule-based Smart Coach and illustrative benchmark/simulation models.",
  },
];

export interface ExperienceEntry {
  id: string;
  organization: string;
  role: string;
  period: string;
  type: "industry" | "leadership";
  summary: string;
  highlights: string[];
}

export const experienceEntries: ExperienceEntry[] = [
  {
    id: "apnoai",
    organization: "ApnoAI",
    role: "AI/ML Intern",
    period: "December 2026 – Present",
    type: "industry",
    summary:
      "Working on practical AI/ML assignments centered on exploratory data analysis, pattern identification, and Python-based analytical workflows.",
    highlights: [
      "Exploratory data analysis and dataset quality inspection",
      "Pattern identification and feature exploration in Python",
      "Structured documentation of analytical findings",
    ],
  },
  {
    id: "acm-sigai-tcet",
    organization: "ACM SIGAI Student Chapter, TCET",
    role: "Secretary",
    period: "2026 – Present",
    type: "leadership",
    summary:
      "Coordinating chapter operations, technical sessions, and student-led AI/ML initiatives at Thakur College of Engineering and Technology.",
    highlights: [
      "Technical event planning and speaker coordination",
      "Cross-team execution with student volunteers",
    ],
  },
  {
    id: "rotaract-tcet",
    organization: "Rotaract Club of TCET",
    role: "Joint Secretary",
    period: "2025 – 2026",
    type: "leadership",
    summary:
      "Supported club administration, community initiatives, and multi-team event coordination across the academic year.",
    highlights: [
      "Event coordination and operational record-keeping",
      "Nominated for Best Joint Secretary, Rotaract International District 3141",
    ],
  },
];

export interface RecognitionItem {
  id: string;
  title: string;
  context: string;
  category: "finalist" | "nomination" | "award";
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export const recognitions: RecognitionItem[] = [
  {
    id: "multicon",
    title: "Finalist — Multicon Poster Presentation",
    context: "Technical poster presentation",
    category: "finalist",
  },
  {
    id: "iit-delhi-handloom",
    title: "Finalist — National Handloom Hackathon, IIT Delhi",
    context: "National-level hackathon",
    category: "finalist",
  },
  {
    id: "rotaract-3141",
    title: "Nominated — Best Joint Secretary, Rotaract International District 3141",
    context: "District-level leadership nomination",
    category: "nomination",
  },
  {
    id: "interschool-debate",
    title: "Winner — Interschool Debate Competition",
    context: "Debate & public speaking",
    category: "award",
  },
];

export const certifications: CertificationItem[] = [
  {
    id: "gpac-2",
    title: "GPAC Cohort 2",
    issuer: "Google × H2S",
    date: "2026",
  },
  {
    id: "udacity-ai",
    title: "AI Practitioner Badge",
    issuer: "Udacity",
    date: "2026",
  },
  {
    id: "mckinsey-forward",
    title: "McKinsey Forward Program",
    issuer: "McKinsey & Company",
    date: "2026",
  },
  {
    id: "airtribe-ai",
    title: "AI Builder Masterclass",
    issuer: "Airtribe",
    date: "March 2026",
  },
  {
    id: "microsoft-skillfest",
    title: "Microsoft SkillFest",
    issuer: "Microsoft",
    date: "2026",
  },
];

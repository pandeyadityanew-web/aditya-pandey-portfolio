export interface SkillCategory {
  id: string;
  label: string;
  items: Array<{
    name: string;
    projects: string[];
  }>;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    items: [
      { name: "Python", projects: ["sahayid", "stadiummind"] },
      { name: "C", projects: [] },
      { name: "Java", projects: [] },
      { name: "SQL", projects: ["sahayid"] },
    ],
  },
  {
    id: "aiml",
    label: "AI/ML",
    items: [
      { name: "Machine Learning fundamentals", projects: [] },
      { name: "Data Analysis", projects: [] },
      { name: "Exploratory Data Analysis", projects: [] },
      { name: "Agentic AI fundamentals", projects: ["stadiummind"] },
      { name: "Prompt Engineering", projects: ["stadiummind"] },
    ],
  },
  {
    id: "libraries",
    label: "Libraries",
    items: [
      { name: "Pandas", projects: [] },
      { name: "NumPy", projects: [] },
      { name: "Matplotlib", projects: [] },
      { name: "Scikit-learn", projects: [] },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    items: [
      { name: "Git", projects: ["sahayid", "stadiummind", "carbonwise-ai"] },
      { name: "GitHub", projects: ["sahayid", "stadiummind", "carbonwise-ai"] },
      { name: "Jupyter Notebook", projects: [] },
      { name: "Supabase", projects: ["sahayid"] },
      { name: "Google AI Studio", projects: ["stadiummind"] },
      { name: "OpenAI API", projects: [] },
    ],
  },
  {
    id: "web",
    label: "Web",
    items: [
      { name: "HTML", projects: ["sahayid"] },
      { name: "CSS", projects: ["sahayid"] },
      { name: "JavaScript", projects: ["sahayid"] },
      { name: "Next.js fundamentals", projects: ["stadiummind"] },
    ],
  },
];

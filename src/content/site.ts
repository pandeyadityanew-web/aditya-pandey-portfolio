export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}

export interface SiteConfig {
  name: string;
  shortMark: string;
  monogram: string;
  roleLine: string;
  headline: string;
  supportingCopy: string;
  location: string;
  timezone: string;
  statusLabel: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappHref: string;
  githubUrl: string;
  linkedinUrl: string;
  resumeUrl: string | null;
  navItems: NavItem[];
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    pillars: Array<{
      code: string;
      title: string;
      description: string;
    }>;
  };
}

export const siteConfig: SiteConfig = {
  name: "Aditya Pandey",
  shortMark: "ADITYA / AP",
  monogram: "AP",
  roleLine: "AI/ML Developer · Builder · Community Leader",
  headline: "I build practical AI-powered systems.",
  supportingCopy:
    "From medical identity to intelligent stadium operations, I turn ideas into working technology.",
  location: "Based in Mumbai, India",
  timezone: "Asia/Kolkata",
  statusLabel: "CTRL // MUMBAI NODE ACTIVE",
  email: "pandeyaditya.work@gmail.com",
  phoneDisplay: "+91 91722 38341",
  phoneHref: "tel:+919172238341",
  whatsappHref: "https://wa.me/919172238341",
  githubUrl: "https://github.com/pandeyadityanew-web",
  linkedinUrl: "https://www.linkedin.com/in/aditya-pandey-aiml/",
  resumeUrl: null,
  navItems: [
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Work", href: "#work", sectionId: "work" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Recognition", href: "#recognition", sectionId: "recognition" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],
  about: {
    eyebrow: "01 // OPERATOR PROFILE",
    heading: "Engineering systems that hold up outside a slide deck.",
    lead: "I am a third-year B.Tech Artificial Intelligence & Machine Learning student at Thakur College of Engineering and Technology in Mumbai.",
    paragraphs: [
      "My work sits at the intersection of applied AI/ML and dependable software engineering. Rather than treating models as isolated notebooks, I focus on the surrounding architecture — identity routing, real-time telemetry, clear interfaces, and workflows people can actually operate under pressure.",
      "Outside code, I spend time leading technical and community initiatives — serving as Secretary of the ACM SIGAI Student Chapter at TCET and previously as Joint Secretary of the Rotaract Club of TCET. Coordinating teams, events, and builders shapes how I design technology: practical, legible, and built for real people.",
    ],
    pillars: [
      {
        code: "SYS-01",
        title: "Practical AI/ML",
        description:
          "Exploratory data analysis, structured experimentation, and agentic workflows grounded in clear problem constraints.",
      },
      {
        code: "SYS-02",
        title: "Product Engineering",
        description:
          "Turning concepts into usable web and backend systems with clean APIs, role-based flows, and deliberate interfaces.",
      },
      {
        code: "SYS-03",
        title: "Community & Leadership",
        description:
          "Organizing technical chapters, coordinating student teams, and building spaces where peers ship real projects.",
      },
    ],
  },
};

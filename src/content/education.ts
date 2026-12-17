export interface SemesterGpa {
  semester: string;
  gpa: string;
}

export interface EducationEntry {
  id: string;
  institution: string;
  credential: string;
  period: string;
  result?: string;
  semesters?: SemesterGpa[];
}

export const educationEntries: EducationEntry[] = [
  {
    id: "tcet",
    institution: "Thakur College of Engineering and Technology",
    credential: "B.Tech — Artificial Intelligence & Machine Learning",
    period: "2024–2028",
    semesters: [
      { semester: "Semester 1", gpa: "9.09" },
      { semester: "Semester 2", gpa: "9.48" },
      { semester: "Semester 3", gpa: "9.27" },
      { semester: "Semester 4", gpa: "9.41" },
      { semester: "Semester 5", gpa: "8.82" },
    ],
  },
  {
    id: "pace",
    institution: "PACE Junior Science College",
    credential: "HSC",
    period: "Higher Secondary",
    result: "78%",
  },
  {
    id: "carmel",
    institution: "Carmel Convent High School",
    credential: "SSC",
    period: "Secondary",
    result: "87.6%",
  },
];

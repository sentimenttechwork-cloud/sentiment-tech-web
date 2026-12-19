export interface VacancyItem {
  id: string;
  title: string;
  category: string;
  type: "Full-Time" | "Internship";
  location: string;
  summary: string;
}

export const CAREERS_CONFIG = {
  // Set to true and populate activeVacancies when specific openings are authorized & live
  recruitmentOpen: true,
  careerCategories: [
    "Software Development",
    "Frontend Development",
    "Backend Development",
    "Full Stack Development",
    "Python Development",
    "AI & Machine Learning",
    "Cloud Computing",
    "Data Analytics",
    "UI/UX Design",
    "Digital Marketing",
    "Business Development",
    "Human Resources",
  ],
  internshipOpportunities: [
    "Web Development Intern",
    "Python Developer Intern",
    "AI Research Intern",
    "Cloud Computing Intern",
    "Data Analytics Intern",
    "Digital Marketing Intern",
    "HR & Recruitment Intern",
  ],
  activeVacancies: [
    {
      id: "fullstack-dev",
      title: "[Placeholder Vacancy: Full Stack / Web Developer]",
      category: "Full Stack Development",
      type: "Full-Time",
      location: "Bharuch, Gujarat (On-Site / Hybrid)",
      summary:
        "Build scalable web applications and operational tools with Next.js, TypeScript, Node.js, and PostgreSQL.",
    },
    {
      id: "python-automation-dev",
      title: "[Placeholder Vacancy: Python & Automation Developer]",
      category: "Python Development",
      type: "Full-Time",
      location: "Bharuch, Gujarat (On-Site / Hybrid)",
      summary:
        "Develop backend APIs, data processing pipelines, and automated business workflows.",
    },
    {
      id: "web-dev-intern",
      title: "[Placeholder Internship: Web Development Intern]",
      category: "Web Development Intern",
      type: "Internship",
      location: "Bharuch, Gujarat (On-Site / Hybrid)",
      summary:
        "Collaborate with engineers on responsive React/Next.js interfaces, QA checklists, and documentation.",
    },
    {
      id: "ai-research-intern",
      title: "[Placeholder Internship: AI Research & Data Intern]",
      category: "AI Research Intern",
      type: "Internship",
      location: "Bharuch, Gujarat (On-Site / Hybrid)",
      summary:
        "Assist in prototyping document processing, NLP workflows, and structured analytics scripts.",
    },
  ] satisfies VacancyItem[],
} as const;

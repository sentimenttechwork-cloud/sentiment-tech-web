export interface VacancyItem {
  id: string;
  title: string;
  category: string;
  type: "Full-Time" | "Internship";
  location: string;
  summary: string;
}

export const CAREERS_CONFIG = {
  // Display active vacancies only when specific recruitment openings are open
  recruitmentOpen: false,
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
  activeVacancies: [] as VacancyItem[],
} as const;

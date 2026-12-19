export interface TechCategory {
  category: string;
  description: string;
  technologies: {
    name: string;
    detail: string;
  }[];
}

export const TECHNOLOGIES_DATA: TechCategory[] = [
  {
    category: "Frontend",
    description:
      "Modern, responsive web interfaces engineered for accessibility, SEO, and 60 FPS interactivity.",
    technologies: [
      { name: "React.js", detail: "Component-driven interactive UI architecture" },
      { name: "Next.js", detail: "Full-stack SSR, static optimization & App Router" },
      { name: "Angular", detail: "Structured enterprise single-page applications" },
      { name: "Vue.js", detail: "Progressive interfaces and lightweight web portals" },
    ],
  },
  {
    category: "Backend",
    description:
      "Reliable server-side services, REST APIs, and business-logic runtimes.",
    technologies: [
      { name: "Node.js", detail: "High-throughput APIs and real-time backend services" },
      { name: "Python", detail: "Automation workflows, backend APIs & data pipelines" },
      { name: "Java", detail: "Enterprise-grade backend services & integrations" },
      { name: "PHP", detail: "Web portals, CMS customizations & legacy support" },
      { name: ".NET", detail: "Enterprise Windows/cloud web & API applications" },
    ],
  },
  {
    category: "Mobile",
    description:
      "Cross-platform and native mobile engineering for Android and iOS.",
    technologies: [
      { name: "Flutter", detail: "Single-codebase Android & iOS applications" },
      { name: "React Native", detail: "JavaScript/TypeScript cross-platform mobile apps" },
      { name: "Kotlin", detail: "Native Android engineering" },
      { name: "Swift", detail: "Native iOS engineering" },
    ],
  },
  {
    category: "Database",
    description:
      "ACID-compliant relational and flexible NoSQL data persistence.",
    technologies: [
      { name: "MySQL", detail: "Structured relational web and operational databases" },
      { name: "PostgreSQL", detail: "Advanced relational modeling & analytics integrity" },
      { name: "MongoDB", detail: "Document-oriented flexible schema storage" },
      { name: "Firebase", detail: "Real-time sync, auth & mobile backend services" },
    ],
  },
  {
    category: "Cloud",
    description:
      "Scalable cloud hosting, storage, networking, and managed services.",
    technologies: [
      { name: "AWS", detail: "EC2, S3, RDS, Lambda & scalable VPC hosting" },
      { name: "Azure", detail: "Microsoft enterprise cloud & identity integration" },
      { name: "Google Cloud", detail: "Cloud Run, GKE, BigQuery & managed services" },
    ],
  },
  {
    category: "AI & ML",
    description:
      "Practical machine learning, NLP, OCR, and generative AI integrations.",
    technologies: [
      { name: "Python", detail: "Core ML engineering & data preprocessing" },
      { name: "TensorFlow", detail: "Deep learning & predictive model pipelines" },
      { name: "PyTorch", detail: "Custom NLP & computer vision models" },
      { name: "OpenAI API", detail: "Structured LLM workflows & intelligent assistants" },
    ],
  },
  {
    category: "DevOps",
    description:
      "Repeatable builds, containerization, and automated CI/CD delivery.",
    technologies: [
      { name: "Docker", detail: "Reproducible containerized application environments" },
      { name: "Kubernetes", detail: "Scalable container orchestration & resilience" },
      { name: "Jenkins", detail: "Automated build and deployment pipelines" },
      { name: "GitHub Actions", detail: "Integrated CI/CD testing and release workflows" },
    ],
  },
  {
    category: "Design",
    description:
      "Collaborative UI/UX prototyping, vector branding, and design systems.",
    technologies: [
      { name: "Figma", detail: "Wireframing, interactive prototypes & design systems" },
      { name: "Adobe Illustrator", detail: "Vector brand marks & custom iconography" },
      { name: "Photoshop", detail: "Image optimization & digital visual assets" },
    ],
  },
  {
    category: "Analytics",
    description:
      "Business intelligence dashboards, KPI reporting, and data processing.",
    technologies: [
      { name: "Power BI", detail: "Interactive corporate BI dashboards & DAX reporting" },
      { name: "Tableau", detail: "Visual data exploration & executive scorecards" },
      { name: "Pandas", detail: "Automated Python data cleaning & transformation" },
    ],
  },
];

export const MARQUEE_LOGOS = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Node.js",
  "Python",
  "Flutter",
  "PostgreSQL",
  "AWS",
  "Docker",
  "Kubernetes",
  "OpenAI API",
  "Power BI",
  "Figma",
  "GitHub Actions",
];

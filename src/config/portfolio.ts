export type PortfolioCategory =
  | "All Projects"
  | "Web Applications"
  | "Mobile Applications"
  | "AI Solutions"
  | "Enterprise Software"
  | "UI/UX Design";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All Projects">;
  isConceptWork: true;
  summary: string;
  objective: string;
  features: string[];
  techStack: string[];
  outcome: string;
}

export const PORTFOLIO_CATEGORIES: PortfolioCategory[] = [
  "All Projects",
  "Web Applications",
  "Mobile Applications",
  "AI Solutions",
  "Enterprise Software",
  "UI/UX Design",
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "ai-resume-screening-platform",
    title: "AI-Based Resume Screening Platform",
    category: "AI Solutions",
    isConceptWork: true,
    summary:
      "Concept Work: Intelligent candidate parsing and skill-matching portal built to assist HR teams with high-volume screening.",
    objective:
      "Demonstrate how structured NLP extraction and role-criteria scoring can reduce manual resume triage time while keeping human reviewers in control.",
    features: [
      "Automated PDF/DOCX text extraction and structured skill tagging",
      "Transparent match-rationale breakdown against job descriptions",
      "Shortlist export and candidate pipeline status tracking",
    ],
    techStack: ["Next.js", "TypeScript", "Python", "OpenAI API", "PostgreSQL"],
    outcome:
      "Demonstration prototype showcasing explainable AI scoring and structured candidate review workflows.",
  },
  {
    id: "document-verification-management",
    title: "Document Verification & Management System",
    category: "Enterprise Software",
    isConceptWork: true,
    summary:
      "Concept Work: Centralized OCR-enabled document intake, verification checklist, and audit-trail platform.",
    objective:
      "Model an auditable workflow for onboarding, KYC, and compliance teams handling recurring document submissions.",
    features: [
      "OCR field extraction with side-by-side human verification view",
      "Role-based approval stages and timestamped audit logs",
      "Automated expiry reminders and secure document storage",
    ],
    techStack: ["React.js", "Node.js", "Python", "PostgreSQL", "AWS S3"],
    outcome:
      "Concept architecture illustrating zero-paperwork tracking and clear verification accountability.",
  },
  {
    id: "recruitment-management-portal",
    title: "Recruitment Management Portal",
    category: "Web Applications",
    isConceptWork: true,
    summary:
      "Concept Work: End-to-end Applicant Tracking System (ATS) managing requisitions, interview panels, and candidate feedback.",
    objective:
      "Provide hiring managers and recruiters with one shared workspace replacing scattered email threads and spreadsheets.",
    features: [
      "Kanban stage tracking from application to offer release",
      "Structured interview scorecards and panel scheduling",
      "Automated candidate status updates and analytics overview",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    outcome:
      "Interactive web application concept built for structured recruitment operations.",
  },
  {
    id: "ecommerce-management-dashboard",
    title: "E-Commerce Management Dashboard",
    category: "UI/UX Design",
    isConceptWork: true,
    summary:
      "Concept Work: Unified multi-channel order, SKU inventory, and return-tracking operations console.",
    objective:
      "Design a high-clarity operational interface that minimizes clicks for catalog managers and dispatch teams.",
    features: [
      "Real-time low-stock alerts and SKU threshold management",
      "Order fulfillment queue with bulk label and status actions",
      "Clean design system tokens across light/high-contrast tables",
    ],
    techStack: ["Figma", "Next.js", "Tailwind CSS", "TypeScript"],
    outcome:
      "UI/UX system concept demonstrating dense operational data presented with crisp visual hierarchy.",
  },
  {
    id: "travel-booking-crm-platform",
    title: "Travel Booking & CRM Platform",
    category: "Mobile Applications",
    isConceptWork: true,
    summary:
      "Concept Work: Companion mobile itinerary and travel agency CRM for quotes, bookings, and traveler updates.",
    objective:
      "Bridge customer-facing trip schedules with agency back-office quote management and follow-ups.",
    features: [
      "Day-by-day mobile itinerary with offline document access",
      "Agent CRM pipeline for custom package inquiries",
      "Automated booking confirmation and reminder notifications",
    ],
    techStack: ["Flutter", "Node.js", "Firebase", "PostgreSQL"],
    outcome:
      "Cross-platform mobile & CRM concept unifying traveler experience with agency operations.",
  },
  {
    id: "employee-management-system",
    title: "Employee Management System (HRMS)",
    category: "Enterprise Software",
    isConceptWork: true,
    summary:
      "Concept Work: Modular internal HR platform covering attendance, leave approvals, and department directories.",
    objective:
      "Consolidate core HR administration into a secure, role-aware internal web application.",
    features: [
      "Self-service employee profile and leave request portal",
      "Manager approval queues and monthly attendance summaries",
      "Department org structure and policy document repository",
    ],
    techStack: ["React.js", "Node.js", "PostgreSQL", "Docker"],
    outcome:
      "Enterprise software concept demonstrating clean internal operations tooling.",
  },
  {
    id: "business-analytics-dashboard",
    title: "Business Analytics Dashboard",
    category: "Web Applications",
    isConceptWork: true,
    summary:
      "Concept Work: Executive KPI portal consolidating sales, operational throughput, and support SLA metrics.",
    objective:
      "Replace manual weekly reporting decks with live filterable charts and automated CSV/PDF exports.",
    features: [
      "Department and date-range filtering across revenue and ops KPIs",
      "Automated scheduled data aggregation pipelines",
      "Clean, print-ready executive report exports",
    ],
    techStack: ["Next.js", "Python", "Pandas", "Power BI", "PostgreSQL"],
    outcome:
      "BI portal concept highlighting clear executive decision-support visualization.",
  },
];

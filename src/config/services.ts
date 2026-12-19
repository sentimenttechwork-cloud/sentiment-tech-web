export interface ServiceDetail {
  slug: string;
  number: string;
  title: string;
  homeCardTitle: string;
  shortDescription: string;
  iconName:
    | "code"
    | "globe"
    | "smartphone"
    | "brain"
    | "cloud"
    | "palette"
    | "bar-chart"
    | "shield"
    | "workflow";
  subServices: string[];
  introduction: string;
  businessChallenges: string[];
  ourSolutions: string[];
  keyFeatures: string[];
  technologiesUsed: string[];
  businessBenefits: string[];
  faqs: { question: string; answer: string }[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    slug: "custom-software-development",
    number: "01",
    title: "Custom Software Development",
    homeCardTitle: "Custom Software Development",
    shortDescription:
      "Tailored software solutions designed around specific business requirements.",
    iconName: "code",
    subServices: [
      "Enterprise Software Development",
      "CRM Development",
      "ERP Development",
      "SaaS Product Development",
      "Inventory Management Systems",
      "HR Management Systems",
      "API Development & Integration",
      "Legacy Software Modernisation",
    ],
    introduction:
      "Off-the-shelf software rarely matches how growing organizations actually operate. Sentiment Tech engineers bespoke software applications, internal ERP/CRM platforms, and SaaS products tailored to your exact workflows, permissions, and reporting rules.",
    businessChallenges: [
      "Disconnected spreadsheets and manual data re-entry across departments.",
      "Rigid third-party SaaS tools forcing teams to work around software limitations.",
      "Legacy desktop or monolithic systems that are slow, fragile, and difficult to integrate.",
      "Lack of unified operational visibility across inventory, HR, and customer records.",
    ],
    ourSolutions: [
      "Domain-driven software architecture built around your operational processes.",
      "Custom CRM, ERP, inventory, and HRMS modules with role-based access control.",
      "Clean REST and webhook API layers connecting existing finance, logistics, or partner tools.",
      "Phased legacy modernization that migrates data safely without disrupting daily operations.",
    ],
    keyFeatures: [
      "Role-based access permissions and audit trails",
      "Modular multi-tenant or single-tenant backend architecture",
      "Automated validation, notifications, and reporting exports",
      "Comprehensive API documentation and technical handover",
    ],
    technologiesUsed: ["TypeScript", "Node.js", "Python", "PostgreSQL", "Next.js", "Docker"],
    businessBenefits: [
      "Eliminates repetitive manual entry and cross-team reconciliation errors.",
      "Full ownership of business logic, data schema, and feature roadmap.",
      "Scales smoothly as transaction volume, users, and branches grow.",
    ],
    faqs: [
      {
        question: "Can you integrate custom software with our existing accounting or billing tools?",
        answer:
          "Yes. During discovery we review available APIs, webhooks, or CSV/database interfaces so the new system synchronizes cleanly with your existing tools.",
      },
      {
        question: "How do you handle legacy system migration without downtime?",
        answer:
          "We use phased rollouts, parallel data validation scripts, and staged cutovers so teams transition module by module safely.",
      },
    ],
  },
  {
    slug: "web-development",
    number: "02",
    title: "Web Development",
    homeCardTitle: "Website Development",
    shortDescription:
      "Responsive, scalable and performance-focused websites.",
    iconName: "globe",
    subServices: [
      "Corporate Websites",
      "E-Commerce Development",
      "Custom Web Applications",
      "Business Portals",
      "Admin Dashboards",
      "CMS Development",
      "Website Maintenance",
      "Performance Optimisation",
    ],
    introduction:
      "We build fast, accessible, SEO-ready corporate websites, client portals, e-commerce platforms, and interactive admin dashboards engineered for desktop, tablet, and mobile performance.",
    businessChallenges: [
      "Slow, outdated websites with poor Core Web Vitals and low search visibility.",
      "Unresponsive layouts that lose mobile visitors and potential leads.",
      "Complex admin workflows where non-technical teams cannot easily update content.",
      "Disconnected customer portals and order-tracking interfaces.",
    ],
    ourSolutions: [
      "Modern Next.js and React web architectures with server-side rendering and static optimization.",
      "Structured headless CMS setups for effortless content publishing.",
      "Custom business portals and real-time operational dashboards.",
      "Ongoing performance audits, security patching, and uptime maintenance.",
    ],
    keyFeatures: [
      "SEO-friendly semantic HTML, metadata, and structured sitemaps",
      "Mobile-first responsive layout across all screen sizes",
      "Accessible UI controls following WCAG contrast and keyboard standards",
      "Secure forms with client + server validation and spam protection",
    ],
    technologiesUsed: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Vercel"],
    businessBenefits: [
      "Faster page loads that improve user engagement and search rankings.",
      "Credible digital presence aligned with corporate branding.",
      "Streamlined self-service portals for clients, vendors, and internal teams.",
    ],
    faqs: [
      {
        question: "Will our team be able to update text and pages without a developer?",
        answer:
          "Yes. Depending on your needs, we configure a clean CMS or structured admin interface so authorized staff can update content safely.",
      },
      {
        question: "Do you optimize websites for SEO and speed?",
        answer:
          "Every build includes semantic headings, metadata, XML sitemaps, optimized images, and clean bundle splitting.",
      },
    ],
  },
  {
    slug: "mobile-application-development",
    number: "03",
    title: "Mobile Application Development",
    homeCardTitle: "Mobile App Development",
    shortDescription:
      "Android, iOS and cross-platform mobile applications.",
    iconName: "smartphone",
    subServices: [
      "Android App Development",
      "iOS App Development",
      "Flutter Development",
      "React Native Development",
      "Enterprise Mobile Applications",
      "Application Maintenance",
      "App Store Deployment",
    ],
    introduction:
      "Sentiment Tech develops dependable Android, iOS, and cross-platform mobile applications tailored for customer engagement, field operations, and enterprise workflows.",
    businessChallenges: [
      "Managing separate Android and iOS codebases with inconsistent features and high costs.",
      "Field staff struggling with desktop-only web tools in low-connectivity environments.",
      "App store rejection delays and post-OS-update crashes.",
    ],
    ourSolutions: [
      "Cross-platform Flutter and React Native apps sharing reliable business logic.",
      "Native Kotlin and Swift integrations where hardware or OS features require it.",
      "Offline-capable enterprise mobile workflows with background sync.",
      "End-to-end Google Play Store and Apple App Store release management.",
    ],
    keyFeatures: [
      "Consistent 60 FPS native-feel UI components",
      "Secure token authentication and encrypted local storage",
      "Push notifications, camera/QR scanning, and location workflows",
      "Crash reporting and versioned maintenance support",
    ],
    technologiesUsed: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "REST APIs"],
    businessBenefits: [
      "Faster time-to-market across both Android and iOS.",
      "Empowers field teams and customers with real-time mobile access.",
      "Reduced long-term maintenance cost through unified architecture.",
    ],
    faqs: [
      {
        question: "Should we choose Flutter, React Native, or native Android/iOS?",
        answer:
          "For most business apps, Flutter or React Native delivers faster delivery and unified maintenance. We recommend native Kotlin/Swift when deep hardware or platform-specific capabilities are required.",
      },
      {
        question: "Do you handle Play Store and App Store publishing?",
        answer:
          "Yes, we assist with build signing, store listing preparation, compliance checks, and submission.",
      },
    ],
  },
  {
    slug: "artificial-intelligence-machine-learning",
    number: "04",
    title: "Artificial Intelligence & Machine Learning",
    homeCardTitle: "AI & Machine Learning",
    shortDescription:
      "Intelligent applications, predictive analytics and AI integration.",
    iconName: "brain",
    subServices: [
      "AI Chatbot Development",
      "Generative AI Integration",
      "Natural Language Processing",
      "Intelligent Document Processing",
      "OCR-Based Automation",
      "Recommendation Systems",
      "Predictive Analytics",
      "AI-Powered Business Applications",
    ],
    introduction:
      "We integrate practical AI and machine learning capabilities into business operations—helping teams automate document extraction, classify inquiries, surface predictive insights, and deploy domain-grounded AI assistants.",
    businessChallenges: [
      "High manual effort spent reading, sorting, and entering data from PDFs, invoices, and resumes.",
      "Slow internal knowledge retrieval across fragmented SOPs and documents.",
      "Overwhelming customer or candidate support queues with repetitive queries.",
    ],
    ourSolutions: [
      "OCR and Intelligent Document Processing pipelines with human-in-the-loop review.",
      "Context-aware AI assistants and chatbots grounded on verified company knowledge.",
      "NLP classification, entity extraction, and semantic search workflows.",
      "Predictive modeling and structured recommendation engines integrated into existing apps.",
    ],
    keyFeatures: [
      "Structured JSON outputs with schema validation",
      "Prompt/retrieval guardrails and audit logging",
      "Confidence scoring for automated vs. manual review routing",
      "API-first integration with CRM, ATS, or ERP systems",
    ],
    technologiesUsed: ["Python", "OpenAI API", "TensorFlow", "PyTorch", "PostgreSQL", "FastAPI"],
    businessBenefits: [
      "Reduces document processing and triage turnaround time significantly.",
      "Turns unstructured text and documents into searchable, actionable records.",
      "Keeps human oversight on edge cases while automating routine volume.",
    ],
    faqs: [
      {
        question: "How do you prevent AI hallucinations in business workflows?",
        answer:
          "We constrain outputs using retrieval-augmented generation (RAG) over verified data, strict schema validation, and confidence thresholds that route uncertain items for human approval.",
      },
      {
        question: "Can AI solutions integrate directly with our current database or portal?",
        answer:
          "Yes, we expose AI capabilities via secure APIs or background workers connected directly to your operational database.",
      },
    ],
  },
  {
    slug: "cloud-computing-devops",
    number: "05",
    title: "Cloud Computing & DevOps",
    homeCardTitle: "Cloud Computing",
    shortDescription:
      "Cloud migration, deployment and infrastructure management.",
    iconName: "cloud",
    subServices: [
      "AWS Cloud Services",
      "Microsoft Azure Solutions",
      "Google Cloud Solutions",
      "Cloud Migration",
      "Server Management",
      "CI/CD Implementation",
      "Docker & Kubernetes",
      "Cloud Monitoring",
      "Backup & Recovery",
    ],
    introduction:
      "We help organizations design, migrate, automate, and monitor resilient cloud infrastructure across AWS, Microsoft Azure, and Google Cloud with predictable deployments and automated recovery.",
    businessChallenges: [
      "Manual server deployments that cause configuration drift and release errors.",
      "Unmonitored cloud resources leading to unexpected outages or rising bills.",
      "Missing automated backups and untested disaster recovery plans.",
    ],
    ourSolutions: [
      "Zero-surprise cloud migration planning and workload containerization with Docker.",
      "Automated CI/CD pipelines using GitHub Actions or Jenkins for repeatable builds.",
      "Centralized logging, uptime alerting, and resource utilization monitoring.",
      "Scheduled database snapshots and verified backup restoration procedures.",
    ],
    keyFeatures: [
      "Containerized environments with Docker and Kubernetes orchestration",
      "Automated build, lint, test, and staging/production deployment gates",
      "Least-privilege IAM policies and VPC network isolation",
      "Automated backup retention and recovery runbooks",
    ],
    technologiesUsed: ["AWS", "Microsoft Azure", "Google Cloud", "Docker", "Kubernetes", "GitHub Actions", "Jenkins"],
    businessBenefits: [
      "Faster, safer software releases with repeatable CI/CD pipelines.",
      "Improved uptime and visibility into server health and costs.",
      "Business continuity backed by tested backup and recovery policies.",
    ],
    faqs: [
      {
        question: "Which cloud providers do you support?",
        answer:
          "We work across AWS, Microsoft Azure, and Google Cloud, as well as managed platforms like Vercel depending on workload requirements.",
      },
      {
        question: "Do you set up automated CI/CD for our internal development team?",
        answer:
          "Yes, we configure GitHub Actions or Jenkins pipelines with automated tests and staging previews.",
      },
    ],
  },
  {
    slug: "ui-ux-design",
    number: "06",
    title: "UI/UX Design",
    homeCardTitle: "UI/UX Design",
    shortDescription:
      "Research-driven interfaces and intuitive digital experiences.",
    iconName: "palette",
    subServices: [
      "User Research",
      "Wireframing",
      "Interactive Prototyping",
      "Website Interface Design",
      "Mobile Application Design",
      "Product Design",
      "Design Systems",
      "Usability Testing",
    ],
    introduction:
      "Great software is unusable if teams struggle to navigate it. Our UI/UX design practice combines user research, information architecture, interactive Figma prototypes, and scalable design systems.",
    businessChallenges: [
      "Cluttered enterprise screens that require lengthy staff training and cause input errors.",
      "Inconsistent visual components across web and mobile applications.",
      "Building engineering features without validating workflows through prototypes first.",
    ],
    ourSolutions: [
      "Task-flow mapping and low-to-high fidelity wireframing before code is written.",
      "Interactive Figma prototypes tested with stakeholders and target users.",
      "Reusable design systems with documented typography, spacing, and state tokens.",
      "Accessible color contrast and responsive breakpoints across all viewports.",
    ],
    keyFeatures: [
      "Structured component libraries in Figma mapped cleanly to Tailwind CSS",
      "Clear visual hierarchy for dense dashboards and multi-step forms",
      "Interactive click-through prototypes for early validation",
      "Usability review checklists prior to engineering handoff",
    ],
    technologiesUsed: ["Figma", "Adobe Illustrator", "Adobe Photoshop", "Tailwind CSS", "Design Tokens"],
    businessBenefits: [
      "Reduces engineering rework by validating user flows upfront.",
      "Improves employee productivity and customer conversion rates.",
      "Ensures cohesive brand consistency across every digital touchpoint.",
    ],
    faqs: [
      {
        question: "Can we engage Sentiment Tech for UI/UX design before full development?",
        answer:
          "Yes. Many clients start with wireframes, interactive Figma prototypes, and a design system before moving into engineering.",
      },
      {
        question: "Do your designs cover both desktop and mobile screens?",
        answer:
          "Every UI/UX engagement includes responsive specifications for desktop, tablet, and mobile viewports.",
      },
    ],
  },
  {
    slug: "data-analytics-business-intelligence",
    number: "07",
    title: "Data Analytics & Business Intelligence",
    homeCardTitle: "Data Analytics",
    shortDescription:
      "Business intelligence, dashboards and data-driven reporting.",
    iconName: "bar-chart",
    subServices: [
      "Data Visualisation",
      "Power BI Dashboards",
      "Business Reporting",
      "Data Processing",
      "Sales Analytics",
      "Financial Analytics",
      "Database Management",
      "Data Integration",
    ],
    introduction:
      "We turn scattered operational databases and spreadsheets into clean, reliable BI dashboards and automated reporting pipelines so leadership can make decisions with accurate, timely data.",
    businessChallenges: [
      "Hours spent every week manually merging CSV exports for management reports.",
      "Conflicting numbers across sales, finance, and operations spreadsheets.",
      "Slow database queries impacting day-to-day reporting tools.",
    ],
    ourSolutions: [
      "Automated ETL and Python data-cleaning pipelines consolidating source systems.",
      "Interactive Power BI and Tableau executive dashboards.",
      "Normalized PostgreSQL / MySQL reporting schemas and query optimization.",
      "Scheduled financial, sales, and operational KPI reporting.",
    ],
    keyFeatures: [
      "Automated data refresh schedules with validation checks",
      "Drill-down visual filters by date range, region, or department",
      "Consistent KPI definitions across business units",
      "Exportable audit-ready reports",
    ],
    technologiesUsed: ["Power BI", "Tableau", "Python", "Pandas", "PostgreSQL", "MySQL"],
    businessBenefits: [
      "Saves hours of manual spreadsheet preparation every week.",
      "Provides one consistent source of truth for operational metrics.",
      "Helps spot trends, bottlenecks, and anomalies earlier.",
    ],
    faqs: [
      {
        question: "Can you build Power BI dashboards connected to our existing SQL or ERP database?",
        answer:
          "Yes. We build clean data models and automated connectors to SQL databases, cloud storage, or REST APIs.",
      },
      {
        question: "How do you ensure report data is accurate?",
        answer:
          "We implement automated schema checks, duplicate detection, and reconciliation scripts during data ingestion.",
      },
    ],
  },
  {
    slug: "cybersecurity-services",
    number: "08",
    title: "Cybersecurity Services",
    homeCardTitle: "Cybersecurity Services",
    shortDescription:
      "Security reviews, access control, cloud protection and backup resilience.",
    iconName: "shield",
    subServices: [
      "Security Configuration Reviews",
      "Data Protection",
      "Access Management",
      "Cloud Security",
      "Security Monitoring",
      "Backup Management",
      "Security Awareness Training",
    ],
    introduction:
      "Operational reliability depends on strong security hygiene. Sentiment Tech helps organizations strengthen application and cloud security configurations, enforce least-privilege access, and establish dependable backup practices.",
    businessChallenges: [
      "Over-permissioned user accounts and shared administrative credentials.",
      "Misconfigured cloud storage buckets, open ports, or missing HTTPS headers.",
      "Lack of structured backup verification and staff security awareness.",
    ],
    ourSolutions: [
      "Comprehensive configuration reviews across web applications, servers, and cloud accounts.",
      "Role-based access management (RBAC) and multi-factor authentication enforcement.",
      "Encrypted data-at-rest and data-in-transit policies.",
      "Structured backup verification and practical team security awareness sessions.",
    ],
    keyFeatures: [
      "Application & cloud security posture checklists",
      "Principle of least privilege access reviews",
      "Automated dependency & vulnerability monitoring workflows",
      "Actionable remediation documentation for engineering and IT teams",
    ],
    technologiesUsed: ["Cloud IAM", "HTTPS / TLS", "Docker Security", "PostgreSQL Encryption", "SIEM / Log Alerts"],
    businessBenefits: [
      "Reduces exposure to common configuration and access-control risks.",
      "Improves operational readiness and data protection accountability.",
      "Builds stronger day-to-day security habits across staff.",
    ],
    faqs: [
      {
        question: "Do you provide practical remediation steps after a configuration review?",
        answer:
          "Yes. Every review delivers prioritized findings with exact configuration and code recommendations.",
      },
      {
        question: "Can you review our existing web application and cloud setup?",
        answer:
          "Yes, we inspect authentication flows, API validation, server headers, IAM policies, and backup settings.",
      },
    ],
  },
  {
    slug: "it-consulting-business-automation",
    number: "09",
    title: "IT Consulting & Business Automation",
    homeCardTitle: "IT Consulting",
    shortDescription:
      "Technology strategy, system planning and automated business workflows.",
    iconName: "workflow",
    subServices: [
      "Digital Transformation",
      "Technology Consulting",
      "Business Process Automation",
      "Workflow Management",
      "Third-Party Integrations",
      "Software Selection",
      "IT Infrastructure Planning",
      "Process Optimisation",
    ],
    introduction:
      "Technology only creates value when aligned with clear business processes. Our IT Consulting & Business Automation practice helps organizations map operational bottlenecks, choose the right software stack, and automate repetitive multi-step workflows.",
    businessChallenges: [
      "Investing in disconnected tools that add cost without improving daily execution.",
      "Manual approval chains, email handoffs, and repetitive copy-paste tasks.",
      "Unclear technical roadmaps when scaling operations or modernizing systems.",
    ],
    ourSolutions: [
      "Vendor-neutral technology assessments and build-vs-buy evaluations.",
      "End-to-end process mapping and workflow standardization.",
      "Automated system-to-system integrations linking forms, CRMs, ERPs, and notifications.",
      "Structured IT infrastructure planning and technical documentation.",
    ],
    keyFeatures: [
      "Workflow bottleneck diagnostics and SOP alignment",
      "Monitored automation jobs with error alerts and audit logs",
      "Clear architecture roadmaps and budget-aligned phasing",
      "Seamless third-party API and webhook integrations",
    ],
    technologiesUsed: ["Python", "Node.js", "REST APIs", "Webhooks", "PostgreSQL", "Cloud Functions"],
    businessBenefits: [
      "Eliminates repetitive manual tasks and speeds up turnaround times.",
      "Prevents costly wrong-turn technology investments.",
      "Aligns software architecture directly with long-term operational goals.",
    ],
    faqs: [
      {
        question: "How does a Business Automation engagement start?",
        answer:
          "We begin with an operational workflow audit to identify high-friction manual steps, then design and deploy automated pipelines with clear logging.",
      },
      {
        question: "Do you help organizations choose between custom software and off-the-shelf SaaS?",
        answer:
          "Yes. Our vendor-neutral software selection assessments evaluate cost, integration fit, and long-term flexibility before you commit.",
      },
    ],
  },
];

// Homepage 9-card mapping matching the exact 9 cards requested
export const HOME_SERVICE_CARDS = [
  {
    title: "Custom Software Development",
    description:
      "Tailored software solutions designed around specific business requirements.",
    slug: "custom-software-development",
    iconName: "code" as const,
  },
  {
    title: "Website Development",
    description:
      "Responsive, scalable and performance-focused websites.",
    slug: "web-development",
    iconName: "globe" as const,
  },
  {
    title: "Mobile App Development",
    description:
      "Android, iOS and cross-platform mobile applications.",
    slug: "mobile-application-development",
    iconName: "smartphone" as const,
  },
  {
    title: "AI & Machine Learning",
    description:
      "Intelligent applications, predictive analytics and AI integration.",
    slug: "artificial-intelligence-machine-learning",
    iconName: "brain" as const,
  },
  {
    title: "Cloud Computing",
    description:
      "Cloud migration, deployment and infrastructure management.",
    slug: "cloud-computing-devops",
    iconName: "cloud" as const,
  },
  {
    title: "UI/UX Design",
    description:
      "Research-driven interfaces and intuitive digital experiences.",
    slug: "ui-ux-design",
    iconName: "palette" as const,
  },
  {
    title: "Data Analytics",
    description:
      "Business intelligence, dashboards and data-driven reporting.",
    slug: "data-analytics-business-intelligence",
    iconName: "bar-chart" as const,
  },
  {
    title: "IT Consulting",
    description:
      "Technology strategy, system planning and digital transformation.",
    slug: "it-consulting-business-automation",
    iconName: "workflow" as const,
  },
  {
    title: "Business Automation",
    description:
      "Automated workflows that reduce repetitive manual operations.",
    slug: "it-consulting-business-automation",
    iconName: "workflow" as const,
  },
];

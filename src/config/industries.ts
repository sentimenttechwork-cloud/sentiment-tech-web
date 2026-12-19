export interface IndustryItem {
  id: string;
  name: string;
  summary: string;
  solutions: string[];
  accentTag: string;
  patternType: "grid" | "waves" | "nodes" | "bars" | "orbit";
}

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "healthcare",
    name: "Healthcare",
    summary: "Appointment systems and hospital management platforms",
    solutions: [
      "Patient appointment scheduling & queue management",
      "Electronic medical record (EMR) workflow portals",
      "Diagnostic lab & pharmacy inventory tracking",
    ],
    accentTag: "Clinical Ops",
    patternType: "nodes",
  },
  {
    id: "education",
    name: "Education",
    summary: "LMS, student portals and academic management",
    solutions: [
      "Learning Management Systems (LMS) & course portals",
      "Student admissions, attendance & fee management",
      "Online assessments and academic reporting dashboards",
    ],
    accentTag: "EdTech & LMS",
    patternType: "grid",
  },
  {
    id: "banking-finance",
    name: "Banking & Finance",
    summary: "Financial dashboards and workflow automation",
    solutions: [
      "Automated reconciliation & financial reporting dashboards",
      "Secure document verification & onboarding workflows",
      "Role-based audit trails and approval pipelines",
    ],
    accentTag: "FinOps",
    patternType: "bars",
  },
  {
    id: "e-commerce",
    name: "E-Commerce",
    summary: "Online stores and inventory management",
    solutions: [
      "High-speed storefronts with catalog & cart workflows",
      "Multi-warehouse inventory & order fulfillment sync",
      "Vendor portals and automated customer notifications",
    ],
    accentTag: "Commerce",
    patternType: "grid",
  },
  {
    id: "travel-hospitality",
    name: "Travel & Hospitality",
    summary: "Booking platforms and travel CRM",
    solutions: [
      "Custom booking engines and itinerary portals",
      "Travel CRM for inquiries, quotes, and follow-ups",
      "Partner & supplier reservation management",
    ],
    accentTag: "Bookings",
    patternType: "orbit",
  },
  {
    id: "recruitment-hr",
    name: "Recruitment & HR",
    summary: "ATS, HRMS and recruitment automation",
    solutions: [
      "Applicant Tracking Systems (ATS) & candidate pipelines",
      "AI-assisted resume screening and interview scheduling",
      "Employee onboarding, attendance & leave HRMS",
    ],
    accentTag: "HR Tech",
    patternType: "nodes",
  },
  {
    id: "real-estate",
    name: "Real Estate",
    summary: "Property portals and lead management",
    solutions: [
      "Searchable property listing portals with map/filter UX",
      "Broker & sales team lead-tracking CRM",
      "Document verification and booking milestone tracking",
    ],
    accentTag: "PropTech",
    patternType: "bars",
  },
  {
    id: "manufacturing",
    name: "Manufacturing",
    summary: "ERP, inventory and production management",
    solutions: [
      "Raw material, BOM, and finished-goods inventory ERP",
      "Production floor scheduling and quality inspection logs",
      "Supplier procurement and dispatch tracking",
    ],
    accentTag: "Industrial ERP",
    patternType: "grid",
  },
  {
    id: "logistics",
    name: "Logistics",
    summary: "Shipment tracking and delivery management",
    solutions: [
      "Real-time dispatch and shipment status portals",
      "Delivery proof capture and fleet coordination tools",
      "Automated client tracking notifications & SLA reports",
    ],
    accentTag: "Supply Chain",
    patternType: "waves",
  },
  {
    id: "retail",
    name: "Retail",
    summary: "POS systems and customer management",
    solutions: [
      "Point-of-Sale (POS) billing and stock synchronization",
      "Customer loyalty and purchase history management",
      "Multi-store sales and margin analytics dashboards",
    ],
    accentTag: "Retail Ops",
    patternType: "bars",
  },
];

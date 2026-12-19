export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: "services" | "industries";
}

export const COMPANY_CONFIG = {
  brand: {
    displayName: "Sentiment Tech",
    legalName: "Sentiment Tech",
    tagline: "IT & Business Ops.",
    domain: "https://sentiment.work",
    copyrightYear: 2026,
  },
  contact: {
    email: "sentimenttech@sentiment.work",
    phone: "[Placeholder: Verified Business Contact Number]",
    addressLine1: "410, Siddhanth Nagar, Behind Ashram Road",
    addressLine2: "Bharuch, Gujarat – 392001",
    country: "India",
    businessHours: "Monday – Friday, 9:30 AM – 6:30 PM IST",
    registrationNote: "[Placeholder: Corporate Registration / GSTIN]",
    socials: {
      linkedin: "[Placeholder: Verified LinkedIn Company URL]",
      instagram: "[Placeholder: Verified Instagram Profile URL]",
    },
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services", hasDropdown: "services" },
    { label: "Industries", href: "/industries", hasDropdown: "industries" },
    { label: "Technologies", href: "/technologies" },
    { label: "Our Work", href: "/work" },
    { label: "Careers", href: "/careers" },
    { label: "Insights", href: "/insights" },
    { label: "Contact Us", href: "/contact" },
  ] satisfies NavItem[],
  hero: {
    headline: "Building Technology That Moves Business Forward.",
    description:
      "We help businesses transform ideas into scalable digital products through custom software development, intelligent automation, cloud solutions and modern technology consulting.",
    primaryCta: { label: "Explore Our Services", href: "/services" },
    secondaryCta: { label: "Discuss Your Project", href: "/contact" },
  },
  homeAbout: {
    heading: "Technology Built Around Your Business",
    paragraphs: [
      "At Sentiment Tech, we bring together technology, creativity and business understanding to develop practical digital solutions.",
      "From initial consultation and product design to development, deployment and ongoing support, we work with businesses throughout their digital journey.",
    ],
    ctaLabel: "Discover Our Company",
  },
  whyChooseUs: {
    heading: "A Practical Approach to Technology",
    items: [
      {
        title: "Business-Focused Solutions",
        description:
          "Every architectural decision maps directly to operational efficiency, measurable workflows, and real business needs.",
      },
      {
        title: "Scalable Architecture",
        description:
          "Modular, maintainable codebases designed to support increasing user loads, integrations, and evolving business logic.",
      },
      {
        title: "Transparent Communication",
        description:
          "Clear project scopes, structured milestones, and honest technical reporting without hidden complexity.",
      },
      {
        title: "Quality-Driven Development",
        description:
          "Peer code reviews, structured QA checklists, and automated testing built into every delivery sprint.",
      },
      {
        title: "Security-Conscious Engineering",
        description:
          "Role-based access controls, input validation, encrypted transport, and secure deployment practices by default.",
      },
      {
        title: "Ongoing Technical Support",
        description:
          "Dependable post-launch monitoring, bug resolution, and iterative enhancements that keep systems reliable.",
      },
    ],
  },
  developmentProcess: [
    {
      step: "01",
      title: "Discovery",
      description: "Understanding business objectives and requirements.",
    },
    {
      step: "02",
      title: "Planning",
      description: "Defining project scope and technical architecture.",
    },
    {
      step: "03",
      title: "Design",
      description: "Creating wireframes and interactive prototypes.",
    },
    {
      step: "04",
      title: "Development",
      description: "Building functional and scalable applications.",
    },
    {
      step: "05",
      title: "Testing",
      description: "Reviewing performance, usability and functionality.",
    },
    {
      step: "06",
      title: "Deployment",
      description: "Launching the solution.",
    },
    {
      step: "07",
      title: "Support",
      description: "Providing maintenance and continuous improvements.",
    },
  ],
} as const;

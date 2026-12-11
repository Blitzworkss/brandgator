export type ProjectCategory =
  | "all"
  | "social"
  | "branding"
  | "digital"
  | "content";

export interface ProjectItem {
  slug: string;
  client: string;
  industry: string;
  category: Exclude<ProjectCategory, "all">;
  categoryLabel: string;
  logo?: string;
  logoWidth?: number;
  logoHeight?: number;
  services: string[];
  overview: string;
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "social", label: "Social Media" },
  { id: "branding", label: "Branding & Strategy" },
  { id: "digital", label: "Digital & Growth" },
  { id: "content", label: "Content & Creative" },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "colors-marathi",
    client: "Colors Marathi",
    industry: "Broadcast & Media",
    category: "social",
    categoryLabel: "Social Media Marketing",
    logo: "/assets/clients/colors-marathi-logo.png",
    logoWidth: 553,
    logoHeight: 487,
    services: ["Social Media Marketing", "Content Creation, Photo & Video"],
    overview:
      "Audience-focused social media communication and campaign support for one of Maharashtra's leading entertainment networks.",
  },
  {
    slug: "sathes-vijay-stores",
    client: "Sathe's Vijay Stores",
    industry: "Heritage Retail · Since 1932",
    category: "branding",
    categoryLabel: "Branding & Brand Strategy",
    logo: "/assets/clients/sathes-vijay-stores-logo.png",
    logoWidth: 304,
    logoHeight: 262,
    services: ["Branding & Brand Strategy", "Social Media Marketing"],
    overview:
      "Modern brand positioning and digital visibility tailored for a legacy retail business established in 1932.",
  },
  {
    slug: "holbrook-infra-power",
    client: "Holbrook Infra & Power",
    industry: "Infrastructure & Power",
    category: "digital",
    categoryLabel: "Digital & Growth",
    services: ["Branding & Brand Strategy", "Lead Generation & Email Marketing"],
    overview:
      "B2B brand communication and digital growth support for an infrastructure and power enterprise.",
  },
  {
    slug: "gensis-roleplay",
    client: "Gensis Roleplay",
    industry: "Digital Community",
    category: "social",
    categoryLabel: "Social Media Marketing",
    services: ["Social Media Marketing", "Content Creation, Photo & Video"],
    overview:
      "Community-driven visibility and engagement tailored for an online gaming and roleplay audience.",
  },
  {
    slug: "dhanashree-caterers",
    client: "Dhanashree Caterers",
    industry: "Hospitality",
    category: "content",
    categoryLabel: "Content & Creative",
    logo: "/assets/clients/dhanashree-caterers-logo.png",
    logoWidth: 575,
    logoHeight: 141,
    services: ["Social Media Marketing", "Logo & Graphic Design"],
    overview:
      "Creative brand storytelling and social presence built around celebrations and hospitality.",
  },
  {
    slug: "nirmal-corporation",
    client: "Nirmal Corporation",
    industry: "Industrial",
    category: "digital",
    categoryLabel: "Digital & Growth",
    logo: "/assets/clients/nirmal-corporation-logo.png",
    logoWidth: 240,
    logoHeight: 137,
    services: ["SEO & Link Building", "Lead Generation & Email Marketing"],
    overview:
      "Structured B2B marketing and online discoverability for an industrial manufacturing brand.",
  },
  {
    slug: "passion-family-salon",
    client: "Passion The Family Salon",
    industry: "Beauty & Wellness",
    category: "content",
    categoryLabel: "Content & Creative",
    logo: "/assets/clients/passion-family-salon-logo.png",
    logoWidth: 603,
    logoHeight: 279,
    services: ["Social Media Marketing", "Paid Advertising (PPC)"],
    overview:
      "Local audience reach and visual social campaigns for a family salon and grooming brand.",
  },
  {
    slug: "susagade",
    client: "Susagade",
    industry: "Hospitality & Lifestyle",
    category: "branding",
    categoryLabel: "Branding & Brand Strategy",
    logo: "/assets/clients/susagade-logo.png",
    logoWidth: 348,
    logoHeight: 132,
    services: ["Branding & Brand Strategy", "Social Media Marketing"],
    overview:
      "Distinctive brand identity and audience connection for a hospitality and lifestyle brand.",
  },
];

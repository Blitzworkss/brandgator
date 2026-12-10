export type ProjectCategory =
  | "all"
  | "social"
  | "brand"
  | "performance"
  | "reddit";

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
  creativeStatus: "pending" | "supplied";
  creativeNote: string;
}

export const PROJECT_CATEGORIES: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "social", label: "Social Media" },
  { id: "brand", label: "Brand Strategy" },
  { id: "performance", label: "Performance" },
  { id: "reddit", label: "Reddit Marketing" },
];

// Verified client portfolio entries. Campaign creative photography/visuals are marked pending until supplied by BrandGator.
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
    services: ["Social Media Marketing", "Customized Solutions"],
    overview:
      "Verified BrandGator client in broadcast and media. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
  {
    slug: "sathes-vijay-stores",
    client: "Sathe's Vijay Stores",
    industry: "Heritage Retail · Since 1932",
    category: "brand",
    categoryLabel: "Brand Strategy",
    logo: "/assets/clients/sathes-vijay-stores-logo.png",
    logoWidth: 304,
    logoHeight: 262,
    services: ["Customized Solutions", "Timely Implementation"],
    overview:
      "Verified BrandGator client in heritage retail. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
  {
    slug: "holbrook-infra-power",
    client: "Holbrook Infra & Power",
    industry: "Infrastructure & Power",
    category: "performance",
    categoryLabel: "Performance Marketing",
    services: ["Market Penetration", "Performance Marketing"],
    overview:
      "Verified BrandGator client in infrastructure and power. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Standalone logo & campaign creatives pending upload.",
  },
  {
    slug: "gensis-roleplay",
    client: "Gensis Roleplay",
    industry: "Digital Community",
    category: "reddit",
    categoryLabel: "Reddit Marketing",
    services: ["Reddit Marketing", "Social Media Marketing"],
    overview:
      "Verified BrandGator client in digital community & gaming. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Standalone logo & campaign creatives pending upload.",
  },
  {
    slug: "dhanashree-caterers",
    client: "Dhanashree Caterers",
    industry: "Hospitality",
    category: "social",
    categoryLabel: "Social Media Marketing",
    logo: "/assets/clients/dhanashree-caterers-logo.png",
    logoWidth: 575,
    logoHeight: 141,
    services: ["Social Media Marketing", "Market Penetration"],
    overview:
      "Verified BrandGator client in hospitality and catering. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
  {
    slug: "nirmal-corporation",
    client: "Nirmal Corporation",
    industry: "Industrial",
    category: "performance",
    categoryLabel: "Performance Marketing",
    logo: "/assets/clients/nirmal-corporation-logo.png",
    logoWidth: 240,
    logoHeight: 137,
    services: ["Market Penetration", "Customized Solutions"],
    overview:
      "Verified BrandGator client in the industrial sector. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
  {
    slug: "passion-family-salon",
    client: "Passion The Family Salon",
    industry: "Beauty & Wellness",
    category: "social",
    categoryLabel: "Social Media Marketing",
    logo: "/assets/clients/passion-family-salon-logo.png",
    logoWidth: 603,
    logoHeight: 279,
    services: ["Social Media Marketing", "Timely Implementation"],
    overview:
      "Verified BrandGator client in beauty and family wellness. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
  {
    slug: "susagade",
    client: "Susagade",
    industry: "Hospitality & Lifestyle",
    category: "brand",
    categoryLabel: "Brand Strategy",
    logo: "/assets/clients/susagade-logo.png",
    logoWidth: 348,
    logoHeight: 132,
    services: ["Customized Solutions", "Social Media Marketing"],
    overview:
      "Verified BrandGator client. Campaign creative visuals and detailed deliverables are pending client-side upload.",
    creativeStatus: "pending",
    creativeNote: "Campaign creative assets pending confirmation from BrandGator.",
  },
];

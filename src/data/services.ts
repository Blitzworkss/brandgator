export interface MainServiceItem {
  number: string;
  slug: string;
  title: string;
  summary: string;
}

export interface ServiceCategoryGroup {
  number: string;
  slug: string;
  title: string;
  items: string[];
}

export interface DifferentiatorItem {
  title: string;
  description: string;
}

// 10 Main Services supplied by BrandGator
export const MAIN_SERVICES: MainServiceItem[] = [
  {
    number: "01",
    slug: "branding-and-brand-strategy",
    title: "Branding & Brand Strategy",
    summary:
      "Shaping brand identity, positioning, awareness, and long-term audience loyalty.",
  },
  {
    number: "02",
    slug: "logo-and-graphic-design",
    title: "Logo & Graphic Design",
    summary:
      "Distinctive visual identities, brand marks, graphic systems, and print-ready media.",
  },
  {
    number: "03",
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    summary:
      "Full-funnel social strategy and management across Instagram, LinkedIn, YouTube, and viral formats.",
  },
  {
    number: "04",
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    summary:
      "Authentic creator collaborations that connect brands with engaged communities.",
  },
  {
    number: "05",
    slug: "seo-and-link-building",
    title: "SEO & Link Building",
    summary:
      "Search engine optimization, website SEO, link building, and Google Business Profile management.",
  },
  {
    number: "06",
    slug: "paid-advertising-ppc",
    title: "Paid Advertising (PPC)",
    summary:
      "Data-driven pay-per-click, shopping ads, and targeted paid campaigns built for ROI.",
  },
  {
    number: "07",
    slug: "website-design-and-development",
    title: "Website Design & Development",
    summary:
      "End-to-end website design, development, ongoing management, and technical SEO.",
  },
  {
    number: "08",
    slug: "content-creation-photo-and-video",
    title: "Content Creation, Photo & Video",
    summary:
      "Campaign content creation, photography, videography, TV, and video production.",
  },
  {
    number: "09",
    slug: "lead-generation-and-email-marketing",
    title: "Lead Generation & Email Marketing",
    summary:
      "Inbound, affiliate, and email marketing systems engineered to drive qualified sales leads.",
  },
  {
    number: "10",
    slug: "outdoor-and-print-advertising",
    title: "Outdoor & Print Advertising",
    summary:
      "Billboard design and consulting, outdoor campaigns, direct mail, and print media.",
  },
];

/**
 * Complete 7-category service breakdown supplied by BrandGator
 */
export const SERVICE_CATEGORIES: ServiceCategoryGroup[] = [
  {
    number: "01",
    slug: "branding-design",
    title: "Branding & Design",
    items: [
      "Branding and brand strategy",
      "Brand management, awareness and loyalty",
      "Logo design",
      "Graphic design",
      "Print ads and printed media",
    ],
  },
  {
    number: "02",
    slug: "digital-marketing",
    title: "Digital Marketing",
    items: [
      "Search engine optimization (SEO) and link building",
      "Pay-per-click and paid advertising",
      "Shopping ads",
      "Email marketing",
      "Inbound and affiliate marketing",
      "Lead generation",
      "Google Business Profile management",
    ],
  },
  {
    number: "03",
    slug: "social-media",
    title: "Social Media",
    items: [
      "Social media marketing and management",
      "Influencer marketing",
      "Instagram marketing",
      "LinkedIn management",
      "YouTube management",
      "Meme and viral marketing",
    ],
  },
  {
    number: "04",
    slug: "content-creative",
    title: "Content & Creative",
    items: [
      "Content creation and management",
      "Photography and videography",
      "TV and video",
    ],
  },
  {
    number: "05",
    slug: "web",
    title: "Web",
    items: [
      "Website design, development and management",
      "Website SEO",
    ],
  },
  {
    number: "06",
    slug: "offline-outdoor",
    title: "Offline & Outdoor",
    items: [
      "Outdoor advertising",
      "Billboard design and consulting",
      "Direct mail",
      "Print advertising",
    ],
  },
  {
    number: "07",
    slug: "strategy-growth",
    title: "Strategy & Growth",
    items: [
      "Marketing strategy and campaigns",
      "Business-to-business marketing",
      "Product promotion",
      "Customized marketing solutions for every business",
    ],
  },
];

// Verified differentiators from Brandgator Business Profile
export const WHY_BRANDGATOR: DifferentiatorItem[] = [
  {
    title: "Innovative Approach",
    description:
      "Improvise. Adapt. Overcome. We view obstacles as opportunities for growth.",
  },
  {
    title: "Client Focus",
    description:
      "We analyze and improvise constantly to provide the best solutions for our clients.",
  },
  {
    title: "Regular Support",
    description:
      "We are always available on Call and WhatsApp to address your needs.",
  },
];

export const FOUNDER_PROFILE = {
  name: "Atharv Joshi",
  role: "Co-Founder, BrandGator",
  location: "Mumbai, India",
  paragraphs: [
    "Atharv Joshi is the co-founder of BrandGator, a Mumbai-based marketing, advertising and branding agency. He helped build the company around a clear vision: effective marketing should be within reach of every business, from a neighbourhood venture to an ambitious startup, and not only large corporations.",
    "His work brings together creativity and strategy. Through BrandGator, he helps businesses shape their identity, strengthen their online presence and connect with the right audience through social media, influencer marketing, advertising campaigns, branding, websites and SEO.",
    "Joshi believes in fresh thinking that breaks stereotypes without compromising the dignity and integrity of an industry. For him, a strong brand is more than a logo. It is the trust a business earns and the story people remember.",
  ],
};

export const AGENCY_PROFILE = {
  experienceSummary:
    "Mumbai-based Marketing, Advertising & Branding Agency (7 to 8 years of experience)",
  aboutLead:
    "BrandGator is a Mumbai-based marketing, advertising and branding agency dedicated to helping brands grow and excel through effective marketing strategies.",
  aboutBody:
    "Combining traditional and new-age marketing across branding, websites, social media, influencer marketing, advertising and SEO, we ensure that your business meets its goals in a timely and efficient manner, growing our relationship beyond just a Client and a Brand Manager.",
  vision:
    "We believe great marketing is a win for everyone. When a brand creates content that speaks to what its audience truly desires, both the brand and its audience grow together.",
  visionParagraphs: [
    "We believe great marketing is a win for everyone. When a brand creates content that speaks to what its audience truly desires, the brand grows, the audience feels understood, and a lasting bond is built between the two. That belief is the foundation of everything we do at BrandGator, because effective marketing should never be a privilege of large corporations alone. Every business, from a neighbourhood venture to an ambitious startup, deserves a story worth telling and the tools to tell it well.",
    "In a world full of noise, we choose to be unique. Every idea we create is shaped around real human desires and crafted to feel perfectly right for the people it is meant to reach. We bring creativity and strategy together, across branding, websites, social media, influencer marketing, advertising and SEO, so that every campaign looks great and works even harder. For us, a strong brand is more than a logo. It is the trust a business earns and the story people remember.",
    "We envision a future where every brand, regardless of size, can grow and excel in its industry with the magic of effective marketing. A future where fresh thinking breaks stereotypes without compromising integrity, and where brands and their audiences grow together, each winning because of the other. That is our vision, and we are only getting started.",
  ],
  mission:
    "To make it simple for brands to grow in their respective industries and excel with the magic of effective marketing.",
  nextSteps:
    "We will draft a detailed proposal outlining our suggested strategies and timelines, then schedule a follow-up meeting to review and refine the plan, growing our relationship beyond just a Client and a Brand Manager.",
};

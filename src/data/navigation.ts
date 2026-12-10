export interface NavItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
];

export const BRAND_CONTACT = {
  brandName: "BrandGator",
  siteUrl: "https://brandgator.in",
  tagline: "Empowering causes with creativity that connects.",
  heroTagline: "Your Partner in Effective Marketing.",
  phoneDisplay: "+91 96196 66075",
  phoneHref: "tel:+919619666075",
  whatsappHref: "https://wa.me/919619666075",
  instagramHandle: "@brandgator",
  instagramHref: "https://instagram.com/brandgator",
  // Official email not provided in Brandgator Business Profile.pdf
  email: null as string | null,
  logoPath: "/assets/brand/brandgator-primary-logo.png",
};

export const BLITZWORK_ATTRIBUTION = {
  // Optional verified Blitzwork URL; renders as plain text when unset
  url: process.env.NEXT_PUBLIC_BLITZWORK_URL || null,
};

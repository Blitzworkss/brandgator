export interface ClientLogo {
  id: string;
  name: string;
  sector: string;
  logo: string;
  width: number;
  height: number;
  needsConfirmation?: boolean;
}

export interface ClientTextEntry {
  id: string;
  name: string;
  sector: string;
}

// Verified client logos present in public/assets/clients/
export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "colors-marathi",
    name: "Colors Marathi",
    sector: "Broadcast & Media",
    logo: "/assets/clients/colors-marathi-logo.png",
    width: 553,
    height: 487,
  },
  {
    id: "sathes-vijay-stores",
    name: "Sathe's Vijay Stores",
    sector: "Retail · Since 1932",
    logo: "/assets/clients/sathes-vijay-stores-logo.png",
    width: 304,
    height: 262,
  },
  {
    id: "dhanashree-caterers",
    name: "Dhanashree Caterers",
    sector: "Hospitality",
    logo: "/assets/clients/dhanashree-caterers-logo.png",
    width: 575,
    height: 141,
  },
  {
    id: "nirmal-corporation",
    name: "Nirmal Corporation",
    sector: "Industrial",
    logo: "/assets/clients/nirmal-corporation-logo.png",
    width: 240,
    height: 137,
  },
  {
    id: "susagade",
    name: "Susagade",
    sector: "Hospitality & Lifestyle",
    logo: "/assets/clients/susagade-logo.png",
    width: 348,
    height: 132,
  },
  {
    id: "margadarshak",
    name: "Margadarshak",
    sector: "Advisory & Guidance",
    logo: "/assets/clients/margadarshak-logo.png",
    width: 717,
    height: 129,
  },
  {
    id: "passion-family-salon",
    name: "Passion The Family Salon",
    sector: "Beauty & Wellness",
    logo: "/assets/clients/passion-family-salon-logo.png",
    width: 603,
    height: 279,
  },
  {
    id: "furever-friends-by-egnip",
    name: "FurEverFriends by Egnip",
    sector: "Pet Care",
    logo: "/assets/clients/furever-friends-by-egnip-logo.png",
    width: 463,
    height: 164,
  },
  {
    id: "utsavi-curations",
    name: "Utsavi Curations",
    sector: "Curated Gifting",
    logo: "/assets/clients/utsavi-curations-logo.png",
    width: 132,
    height: 101,
  },
  {
    id: "client-w-n-arrow",
    name: "Featured Brand Partner",
    sector: "Client Logo (Pending Name Confirmation)",
    logo: "/assets/clients/client-w-n-arrow-logo.png",
    width: 211,
    height: 225,
    needsConfirmation: true,
  },
];

// Additional verified clients from Brandgator Business Profile.pdf awaiting standalone logo files.
export const ADDITIONAL_VERIFIED_CLIENTS: ClientTextEntry[] = [
  { id: "holbrook-infra", name: "Holbrook Infra & Power Pvt. Ltd.", sector: "Infrastructure & Power" },
  { id: "agastya-urja", name: "Agastya Urja", sector: "Energy" },
  { id: "global-academia", name: "The Institute of Global Academia", sector: "Education" },
  { id: "karma-holidays", name: "Karma Holidays & Travels", sector: "Travel & Tourism" },
  { id: "dr-meghana-rane", name: "Dr. Meghana Rane", sector: "Healthcare" },
  { id: "lokmanya-seva-sangh", name: "Lokmanya Seva Sangh, Parle", sector: "Community" },
  { id: "gensis-roleplay", name: "Gensis Roleplay", sector: "Digital Community" },
  { id: "voavam", name: "Voavam — A Stop For Hope", sector: "Social Impact" },
  { id: "jaiet-aircon", name: "Jaiet Aircon", sector: "HVAC & Engineering" },
  { id: "tanus-food-stop", name: "Tanu's Food Stop", sector: "Food & Beverage" },
  { id: "kitchen-kravings", name: "Kitchen Kravings", sector: "Food & Beverage" },
  { id: "the-asian-flavors", name: "The Asian Flavors", sector: "Food & Beverage" },
  { id: "pm-refrigeration", name: "PM Refrigeration", sector: "Industrial" },
  { id: "automation-concepts", name: "Automation Concepts", sector: "Industrial Automation" },
  { id: "s-sangelkar", name: "S Sangelkar", sector: "Enterprise" },
  { id: "eeda", name: "ईडा (Eeda)", sector: "Brand Partner" },
];

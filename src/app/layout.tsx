import type { Metadata } from "next";
import { Poppins, Staatliches } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";
import "../styles/responsive.css";

const staatliches = Staatliches({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://brandgator.in"
  ),
  title: {
    default: "BrandGator | Your Partner in Effective Marketing",
    template: "%s | BrandGator",
  },
  description:
    "BrandGator is an established Brand Management Agency combining traditional and new-age marketing to help brands grow, connect, and make an impact.",
  icons: {
    icon: "/assets/brand/brandgator-primary-logo.png",
    apple: "/assets/brand/brandgator-primary-logo.png",
  },
  openGraph: {
    title: "BrandGator | Your Partner in Effective Marketing",
    description:
      "Combining traditional and new-age marketing to help brands grow, connect, and make an impact.",
    url: "https://brandgator.in/",
    type: "website",
    siteName: "BrandGator",
    images: [
      {
        url: "/assets/brand/brandgator-primary-logo.png",
        width: 1080,
        height: 1080,
        alt: "BrandGator Logo",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${staatliches.variable} ${poppins.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

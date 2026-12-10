import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ClientShowcase } from "@/components/home/ClientShowcase";
import { AboutPreview } from "@/components/home/AboutPreview";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { WhyBrandGator } from "@/components/home/WhyBrandGator";
import { ContactCTA } from "@/components/home/ContactCTA";

export const metadata: Metadata = {
  title: "BrandGator — Your Partner in Effective Marketing",
  description:
    "Established Brand Management Agency combining traditional and new-age marketing to help brands grow, connect, and make an impact.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientShowcase />
      <AboutPreview />
      <FeaturedWork />
      <ServicesPreview />
      <WhyBrandGator />
      <ContactCTA />
    </>
  );
}

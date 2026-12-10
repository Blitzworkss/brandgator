import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { ServiceList } from "@/components/services/ServiceList";
import { WhyBrandGator } from "@/components/home/WhyBrandGator";
import { ContactCTA } from "@/components/home/ContactCTA";
import "@/components/home/HomeSections.css";
import "@/components/pages/Subpages.css";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore BrandGator's full suite of branding, digital marketing, social media, web, content creation, outdoor advertising, and growth strategy services.",
  alternates: {
    canonical: "/services/",
  },
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <div className="hero-stagger">
            <span className="eyebrow">Our Services</span>
            <h1 className="display page-hero-title">
              Full-Spectrum <span>Brand Capabilities</span>
            </h1>
            <p className="page-hero-copy">
              Bringing creativity and strategy together across branding,
              websites, social media, influencer marketing, advertising, SEO, and
              outdoor media.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-light">
        <Container>
          <ServiceList />
        </Container>
      </section>

      <WhyBrandGator />
      <ContactCTA />
    </>
  );
}

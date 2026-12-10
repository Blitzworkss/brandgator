import type { Metadata } from "next";
import Image from "next/image";
import { ADDITIONAL_VERIFIED_CLIENTS, CLIENT_LOGOS } from "@/data/clients";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProjectGrid } from "@/components/portfolio/ProjectGrid";
import { ContactCTA } from "@/components/home/ContactCTA";
import "@/components/home/HomeSections.css";
import "@/components/pages/Subpages.css";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore BrandGator's verified client portfolio across broadcast media, retail, hospitality, infrastructure, healthcare, and digital communities.",
  alternates: {
    canonical: "/work/",
  },
};

export default function WorkPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <div className="hero-stagger">
            <span className="eyebrow">Our Work</span>
            <h1 className="display page-hero-title">
              Brands We&apos;ve <span>Partnered With</span>
            </h1>
            <p className="page-hero-copy">
              A verified overview of BrandGator&apos;s client engagements across
              social media, brand strategy, performance marketing, and Reddit
              community growth.
            </p>
          </div>
        </Container>
      </section>

      <section className="work-section">
        <Container>
          <ProjectGrid />
        </Container>
      </section>

      <section className="trusted-section" aria-label="Client Logo Showcase">
        <Container>
          <div className="trusted-top">
            <span className="eyebrow">Supplied Client Logos</span>
            <span className="trusted-note">
              {CLIENT_LOGOS.length} Brand Marks On File
            </span>
          </div>

          <div className="logo-grid">
            {CLIENT_LOGOS.map((client) => (
              <div className="logo-cell" key={client.id}>
                <div className="logo-tile">
                  <Image
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={client.width}
                    height={client.height}
                  />
                </div>
                <div className="logo-meta">
                  <strong>{client.name}</strong>
                  <span>{client.sector}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-light">
        <Container>
          <SectionHeading
            eyebrow="Extended Client Roster"
            title="Additional Verified Clients"
            tone="light"
          />
          <p
            style={{
              marginTop: "14px",
              maxWidth: "660px",
              color: "var(--ink-muted-light)",
              fontSize: "0.96rem",
            }}
          >
            Additional client brands featured in the official BrandGator
            Business Profile whose standalone logo files are awaiting upload.
          </p>

          <div className="roster-grid">
            {ADDITIONAL_VERIFIED_CLIENTS.map((client) => (
              <div className="roster-cell" key={client.id}>
                <strong>{client.name}</strong>
                <span>{client.sector}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}

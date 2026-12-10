import type { Metadata } from "next";
import { AGENCY_PROFILE, FOUNDER_PROFILE } from "@/data/services";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";
import { WhyBrandGator } from "@/components/home/WhyBrandGator";
import { ContactCTA } from "@/components/home/ContactCTA";
import "@/components/home/HomeSections.css";
import "@/components/pages/Subpages.css";

export const metadata: Metadata = {
  title: "About BrandGator",
  description:
    "Learn about BrandGator, a Mumbai-based marketing, advertising and branding agency co-founded by Atharv Joshi.",
  alternates: {
    canonical: "/about/",
  },
};

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <div className="hero-stagger">
            <span className="eyebrow">About BrandGator</span>
            <h1 className="display page-hero-title">
              Built For Brands <span>Ready To Grow</span>
            </h1>
            <p className="page-hero-copy">
              {AGENCY_PROFILE.experienceSummary} — helping businesses from
              neighbourhood ventures to ambitious startups tell a story worth
              remembering.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-light surface-light">
        <Container className="editorial-split">
          <Reveal>
            <SectionHeading
              eyebrow="Who We Are"
              title="Creativity Meets Strategy."
              tone="light"
            />
          </Reveal>

          <Reveal delayMs={80}>
            <p className="editorial-lead">
              BrandGator is a <strong>Mumbai-based Marketing, Advertising &amp; Branding Agency</strong>{" "}
              dedicated to helping brands grow and excel through effective
              marketing strategies.
            </p>
            <p className="editorial-body">{AGENCY_PROFILE.aboutBody}</p>
            <Button href="/services" variant="dark-outline">
              Explore Our Services
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="section-dark surface-dark">
        <Container className="editorial-split">
          <Reveal>
            <SectionHeading
              eyebrow={FOUNDER_PROFILE.role}
              title={`About ${FOUNDER_PROFILE.name}`}
            />
            <p
              style={{
                marginTop: "14px",
                fontSize: "0.78rem",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--pink)",
                fontWeight: 600,
              }}
            >
              {FOUNDER_PROFILE.location}
            </p>
          </Reveal>

          <Reveal delayMs={80}>
            {FOUNDER_PROFILE.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="editorial-body"
                style={{
                  color: index === 0 ? "var(--ink-light)" : "var(--ink-muted-dark)",
                  fontSize: index === 0 ? "1.12rem" : "0.98rem",
                }}
              >
                {paragraph}
              </p>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="section-white surface-light">
        <Container>
          <SectionHeading
            eyebrow="Vision & Mission"
            title="Our Vision"
            tone="light"
            accent="pink"
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px",
              marginTop: "36px",
            }}
          >
            <Reveal>
              <div className="editorial-card-light">
                <h3>Our Vision</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  {AGENCY_PROFILE.visionParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="editorial-card-light">
                <h3>Our Mission</h3>
                <p>{AGENCY_PROFILE.mission}</p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <WhyBrandGator />
      <ContactCTA />
    </>
  );
}

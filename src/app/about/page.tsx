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
              {AGENCY_PROFILE.experienceSummary}. Helping businesses from
              neighbourhood ventures to ambitious startups tell a story worth
              remembering.
            </p>
          </div>
        </Container>
      </section>

      <section className="section-light surface-light">
        <Container>
          <div className="editorial-split">
            <Reveal>
              <SectionHeading
                eyebrow="Who We Are"
                title="Creativity Meets Strategy."
                tone="light"
              />
            </Reveal>

            <Reveal delayMs={80}>
              <p className="editorial-lead">
                BrandGator is a{" "}
                <strong>
                  Mumbai-based Marketing, Advertising &amp; Branding Agency
                </strong>{" "}
                dedicated to helping brands grow and excel through effective
                marketing strategies.
              </p>
              <p className="editorial-body">{AGENCY_PROFILE.aboutBody}</p>
              <Button href="/services" variant="dark-outline">
                Explore Our Services
              </Button>
            </Reveal>
          </div>

          <div className="why-grid" style={{ marginTop: "56px" }}>
            <Reveal>
              <div className="why-card">
                <h3>7 to 8 Years</h3>
                <p>
                  Hands-on experience across traditional brand management and
                  new-age digital marketing.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={60}>
              <div className="why-card">
                <h3>Mumbai, India</h3>
                <p>
                  Partnering with neighbourhood ventures, growing startups, and
                  established category brands.
                </p>
              </div>
            </Reveal>
            <Reveal delayMs={120}>
              <div className="why-card">
                <h3>10 Core Services</h3>
                <p>
                  Integrated capabilities spanning branding, social media,
                  websites, SEO, paid media, and outdoor.
                </p>
              </div>
            </Reveal>
          </div>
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
                  color:
                    index === 0 ? "var(--ink-light)" : "var(--ink-muted-dark)",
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
            title="What Guides Our Work"
            tone="light"
            accent="pink"
          />

          <div className="two-col-cards" style={{ marginTop: "36px" }}>
            <Reveal>
              <div className="editorial-card-light">
                <h3>Our Vision</h3>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {AGENCY_PROFILE.visionParagraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="editorial-card-light">
                <h3>Our Mission</h3>
                <p style={{ marginBottom: "18px" }}>{AGENCY_PROFILE.mission}</p>
                <p
                  style={{
                    paddingTop: "16px",
                    borderTop: "1px solid var(--hairline-light)",
                    color: "var(--pink)",
                    fontWeight: 600,
                  }}
                >
                  &ldquo;A strong brand is more than a logo. It is the trust a
                  business earns and the story people remember.&rdquo;
                </p>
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

import { AGENCY_PROFILE } from "@/data/services";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

export function AboutPreview() {
  return (
    <section className="about-section">
      <Container className="about-grid">
        <Reveal>
          <span className="eyebrow eyebrow--dark">About BrandGator</span>
          <h2 className="display about-title">
            Built For Brands Ready To Grow
          </h2>
        </Reveal>

        <Reveal delayMs={90}>
          <p className="about-lead">
            BrandGator is a <strong>Brand Management Agency</strong> dedicated to
            helping brands grow and excel through effective marketing strategies.
          </p>
          <p className="about-text">{AGENCY_PROFILE.aboutBody}</p>

          <div className="philosophy-grid">
            <div>
              <h3>Our Vision</h3>
              <p>{AGENCY_PROFILE.vision}</p>
            </div>
            <div>
              <h3>Our Mission</h3>
              <p>{AGENCY_PROFILE.mission}</p>
            </div>
          </div>

          <Button href="/about" variant="dark-outline">
            More About BrandGator
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}

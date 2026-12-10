import { MAIN_SERVICES } from "@/data/services";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

export function ServicesPreview() {
  return (
    <section className="services-section" aria-label="Our Services">
      <Container>
        <div className="section-head" style={{ marginBottom: "16px" }}>
          <SectionHeading
            eyebrow="Our Services"
            title="Ten Core Capabilities"
            tone="light"
          />
          <Button href="/services" variant="dark-outline">
            Explore All Services
          </Button>
        </div>

        <div className="services-list">
          {MAIN_SERVICES.map((service, index) => (
            <Reveal key={service.slug} delayMs={(index % 4) * 50}>
              <div className="service-row">
                <span className="service-num">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

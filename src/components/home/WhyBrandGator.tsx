import { WHY_BRANDGATOR } from "@/data/services";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { Reveal } from "@/components/common/Reveal";

export function WhyBrandGator() {
  return (
    <section className="why-section" aria-label="Why Choose BrandGator">
      <Container>
        <SectionHeading
          eyebrow="Why Choose Us?"
          title="Improvise. Adapt. Overcome."
          tone="light"
        />

        <div className="why-grid">
          {WHY_BRANDGATOR.map((item, index) => (
            <Reveal key={item.title} delayMs={index * 70}>
              <div className="why-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

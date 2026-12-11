import Image from "next/image";
import { BRAND_CONTACT } from "@/data/navigation";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import "./HomeSections.css";

export function Hero() {
  return (
    <section className="hero">
      <Container className="hero-grid">
        <div className="hero-stagger">
          <span className="eyebrow">Mumbai · Brand Management Agency</span>
          <h1 className="display hero-title">
            Your Partner in <span>Effective</span> Marketing.
          </h1>
          <p className="hero-copy">
            Bringing creativity and strategy together across branding, social
            media, websites, SEO and campaigns, so every business tells a story
            worth remembering.
          </p>
          <div className="hero-actions">
            <Button href="/work" variant="primary">
              Explore Our Work
            </Button>
            <Button href="/services" variant="outline">
              Our Services
            </Button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame">
            <Image
              src={BRAND_CONTACT.logoPath}
              alt="BrandGator primary brand emblem"
              width={1080}
              height={1080}
              className="hero-emblem"
              priority
            />
            <span className="hero-caption">
              {BRAND_CONTACT.tagline}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}

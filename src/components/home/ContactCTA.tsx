import { BRAND_CONTACT } from "@/data/navigation";
import { AGENCY_PROFILE } from "@/data/services";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { Reveal } from "@/components/common/Reveal";

export function ContactCTA() {
  return (
    <section className="contact-section" aria-label="Contact BrandGator">
      <Container className="contact-grid">
        <Reveal>
          <span className="eyebrow">Next Steps</span>
          <h2 className="display contact-title">
            Feel Free To <span>Ask Us!</span>
          </h2>
          <p className="contact-copy">{AGENCY_PROFILE.nextSteps}</p>
          <Button href="/contact" variant="outline">
            Send a Project Enquiry
          </Button>
        </Reveal>

        <Reveal delayMs={90}>
          <div className="contact-card">
            <div className="contact-item">
              <small>Call &amp; WhatsApp</small>
              <a href={BRAND_CONTACT.phoneHref}>{BRAND_CONTACT.phoneDisplay}</a>
            </div>
            <div className="contact-item">
              <small>Instagram DM</small>
              <a
                href={BRAND_CONTACT.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BRAND_CONTACT.instagramHandle}
              </a>
            </div>
            <div className="contact-item">
              <small>Enquiry Form</small>
              <span>Detailed project brief on our Contact page</span>
            </div>
            <WhatsAppButton />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

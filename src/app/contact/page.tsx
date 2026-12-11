import type { Metadata } from "next";
import { BRAND_CONTACT } from "@/data/navigation";
import { AGENCY_PROFILE } from "@/data/services";
import { Container } from "@/components/common/Container";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ContactForm } from "@/components/contact/ContactForm";
import "@/components/home/HomeSections.css";
import "@/components/pages/Subpages.css";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with BrandGator via WhatsApp, phone, Instagram, or our project enquiry form.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <Container>
          <div className="hero-stagger">
            <span className="eyebrow">Contact Us</span>
            <h1 className="display page-hero-title">
              Feel Free To <span>Ask Us!</span>
            </h1>
            <p className="page-hero-copy">{AGENCY_PROFILE.nextSteps}</p>
          </div>
        </Container>
      </section>

      <section className="section-surface-dark">
        <Container className="contact-page-grid">
          <div className="contact-info-stack">
            <div className="contact-card">
              <div className="contact-item">
                <small>Direct WhatsApp Enquiry</small>
                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--ink-muted-dark)",
                    marginBottom: "14px",
                  }}
                >
                  Reach us directly on WhatsApp for quick project discussions
                  and proposals.
                </p>
                <WhatsAppButton
                  variant="whatsapp"
                  label="Message Us on WhatsApp"
                />
              </div>

              <div className="contact-item">
                <small>Call &amp; WhatsApp</small>
                <a href={BRAND_CONTACT.phoneHref}>
                  {BRAND_CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="contact-item">
                <small>Instagram</small>
                <a
                  href={BRAND_CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {BRAND_CONTACT.instagramHandle}
                </a>
              </div>

              <div className="contact-item" style={{ borderBottom: "none", paddingBottom: 0 }}>
                <small>Agency Base</small>
                <span>Mumbai, India</span>
              </div>
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}

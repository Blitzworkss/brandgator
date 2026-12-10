import Image from "next/image";
import Link from "next/link";
import {
  BLITZWORK_ATTRIBUTION,
  BRAND_CONTACT,
  NAV_LINKS,
} from "@/data/navigation";
import { Container } from "@/components/common/Container";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="BrandGator Home">
              <Image
                src={BRAND_CONTACT.logoPath}
                alt="BrandGator Logo"
                width={56}
                height={56}
              />
            </Link>
            <p className="footer-tagline">
              {BRAND_CONTACT.tagline} Mumbai-based marketing, advertising and
              branding agency combining creativity and strategy.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-nav-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Connect</h2>
            <ul className="footer-contact-list">
              <li>
                <a href={BRAND_CONTACT.phoneHref}>
                  Call: {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp: {BRAND_CONTACT.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={BRAND_CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram: {BRAND_CONTACT.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>
              &copy; {new Date().getFullYear()} {BRAND_CONTACT.brandName}. All
              rights reserved.
            </span>
            <span className="footer-attribution">
              Made by{" "}
              {BLITZWORK_ATTRIBUTION.url ? (
                <a
                  href={BLITZWORK_ATTRIBUTION.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Blitzwork
                </a>
              ) : (
                "Blitzwork"
              )}
              .
            </span>
          </div>
          <span>{BRAND_CONTACT.tagline}</span>
        </div>
      </Container>
    </footer>
  );
}

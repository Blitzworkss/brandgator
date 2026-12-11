import Image from "next/image";
import Link from "next/link";
import { CLIENT_LOGOS } from "@/data/clients";
import { Container } from "@/components/common/Container";

export function ClientShowcase() {
  return (
    <section
      className="trusted-section"
      aria-label="Our Esteemed Clients"
    >
      <Container>
        <div className="trusted-top">
          <span className="eyebrow">Our Esteemed Clients</span>
          <Link href="/work" className="trusted-note">
            View Full Client Roster &rarr;
          </Link>
        </div>

        <div className="carousel-viewport">
          <div className="carousel-track">
            <div className="carousel-group">
              {CLIENT_LOGOS.map((client) => (
                <div className="carousel-slide" key={client.id}>
                  <div className="carousel-tile">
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

            <div className="carousel-group" aria-hidden="true">
              {CLIENT_LOGOS.map((client) => (
                <div className="carousel-slide" key={`${client.id}-clone`}>
                  <div className="carousel-tile">
                    <Image
                      src={client.logo}
                      alt=""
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
          </div>
        </div>
      </Container>
    </section>
  );
}

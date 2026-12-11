import { MAIN_SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

export function ServiceList() {
  return (
    <>
      <div style={{ marginBottom: "56px" }}>
        <div style={{ marginBottom: "24px" }}>
          <span className="eyebrow eyebrow--dark">Core Services</span>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
              color: "var(--ink-dark)",
              marginTop: "10px",
            }}
          >
            Ten Main Offerings
          </h2>
        </div>

        <div className="services-list" style={{ marginTop: "12px" }}>
          {MAIN_SERVICES.map((service, index) => (
            <Reveal key={service.slug} delayMs={(index % 4) * 50}>
              <div className="service-row" id={service.slug}>
                <span className="service-num">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.summary}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div>
        <div style={{ marginBottom: "28px" }}>
          <span className="eyebrow eyebrow--dark">Full Capabilities</span>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.2rem, 4vw, 3.4rem)",
              color: "var(--ink-dark)",
              marginTop: "10px",
            }}
          >
            Services By Discipline
          </h2>
        </div>

        <div className="service-detail-grid">
          {SERVICE_CATEGORIES.map((category, index) => (
            <Reveal key={category.slug} delayMs={(index % 2) * 60}>
              <article className="service-detail-card" id={category.slug}>
                <div>
                  <div className="service-detail-top">
                    <span className="service-detail-num">{category.number}</span>
                    <span className="service-detail-focus">Discipline</span>
                  </div>
                  <h2>{category.title}</h2>
                  <ul className="service-points">
                    {category.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                  <Button
                    href={`/contact?service=${encodeURIComponent(category.title)}`}
                    variant="primary"
                  >
                    Enquire Now
                  </Button>
                  <Button
                    href={buildWhatsAppUrl(
                      `Hi BrandGator, I would like to discuss ${category.title} for our brand.`
                    )}
                    external
                    variant="dark-outline"
                  >
                    WhatsApp Us
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </>
  );
}

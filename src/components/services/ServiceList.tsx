import { MAIN_SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { buildWhatsAppUrl } from "@/lib/utils";
import { Button } from "@/components/common/Button";
import { Reveal } from "@/components/common/Reveal";

export function ServiceList() {
  return (
    <>
      <div className="service-detail-grid">
        {MAIN_SERVICES.map((service, index) => (
          <Reveal key={service.slug} delayMs={(index % 2) * 60}>
            <article className="service-detail-card" id={service.slug}>
              <div>
                <div className="service-detail-top">
                  <span className="service-detail-num">{service.number}</span>
                  <span className="service-detail-focus">Core Service</span>
                </div>
                <h2>{service.title}</h2>
                <p className="service-detail-desc">{service.summary}</p>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Button
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  variant="primary"
                >
                  Enquire About This Service
                </Button>
                <Button
                  href={buildWhatsAppUrl(
                    `Hi BrandGator, I would like to discuss ${service.title} for our brand.`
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

      <div style={{ marginTop: "72px" }}>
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

                <div>
                  <Button
                    href={`/contact?service=${encodeURIComponent(category.title)}`}
                    variant="dark-outline"
                  >
                    Discuss {category.title}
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

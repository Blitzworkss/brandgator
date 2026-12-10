import { Container } from "@/components/common/Container";
import { Button } from "@/components/common/Button";
import "@/components/pages/Subpages.css";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <Container>
        <span className="eyebrow">404 — Page Not Found</span>
        <h1 className="display page-hero-title">
          This Page Does Not <span>Exist</span>
        </h1>
        <p className="page-hero-copy" style={{ marginBottom: "28px" }}>
          The page you are looking for may have moved or is unavailable. Return
          to the homepage or explore BrandGator&apos;s work.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
          <Button href="/" variant="primary">
            Back to Home
          </Button>
          <Button href="/work" variant="outline">
            Explore Our Work
          </Button>
        </div>
      </Container>
    </section>
  );
}

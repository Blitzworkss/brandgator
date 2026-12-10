import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  tone?: "dark" | "light";
  as?: "h1" | "h2";
  accent?: "orange" | "pink";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  tone = "dark",
  as = "h2",
  accent = "orange",
  className,
}: SectionHeadingProps) {
  const HeadingTag = as;
  const eyebrowClass = cn(
    "eyebrow",
    tone === "light" && "eyebrow--dark",
    accent === "pink" && "eyebrow--pink"
  );

  return (
    <div className={className}>
      <span className={eyebrowClass}>{eyebrow}</span>
      <HeadingTag
        className="display"
        style={{
          fontSize: "clamp(2.4rem, 4.6vw, 4rem)",
          marginTop: "12px",
          color: tone === "light" ? "var(--ink-dark)" : "var(--ink-light)",
        }}
      >
        {title}
      </HeadingTag>
    </div>
  );
}

export function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  description,
  titleId,
  centered = false,
  tone = "default",
}: {
  as?: "h1" | "h2";
  eyebrow: string;
  title: string;
  description?: string;
  titleId?: string;
  centered?: boolean;
  tone?: "default" | "light";
}) {
  return (
    <div className={`section-heading ${centered ? "is-centered" : ""} ${tone === "light" ? "is-light" : ""}`}>
      <p className="eyebrow">{eyebrow}</p>
      <Heading id={titleId}>{title}</Heading>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

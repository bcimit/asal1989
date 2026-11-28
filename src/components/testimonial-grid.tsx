import { Quote } from "lucide-react";
import { site } from "@/content/site";

export function TestimonialGrid() {
  if (!site.testimonials.length) return null;
  return (
    <div className="card-grid-3">
      {site.testimonials.map((t) => (
        <figure className="info-card testimonial-card" key={t.name + t.company}>
          <Quote size={22} aria-hidden style={{ color: "var(--gold)", marginBottom: "0.75rem" }} />
          <blockquote style={{ margin: 0, color: "var(--ink)", fontSize: "0.95rem" }}>&ldquo;{t.quote}&rdquo;</blockquote>
          <figcaption style={{ marginTop: "1rem", fontSize: "0.85rem", color: "var(--muted)" }}>
            <strong style={{ color: "var(--navy-900)" }}>{t.name}</strong>, {t.company} · {t.city}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

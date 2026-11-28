import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

const description = "Contact Blue & White about HR outsourcing, payroll, recruitment and statutory compliance support in Maharashtra and Karnataka.";

export const metadata: Metadata = {
  title: "Contact us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Blue & White", description, url: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service: slug } = await searchParams;
  const service = typeof slug === "string" ? getService(slug) : undefined;
  const subject = service ? `?subject=${encodeURIComponent(`Enquiry about ${service.title}`)}` : "";

  return <>
    <PageIntro title="Contact us" description="Tell us about your workforce and sites. A consultant will get back to you within one business day." parent={{ href: "/", label: "Home" }} />

    <section className="section shell contact-layout">
      <div>
        {service && (
          <p className="service-select-note">Enquiring about: {service.title}</p>
        )}
        <div className="contact-cards">
          <article className="contact-card">
            <span className="service-icon"><Phone size={20} aria-hidden /></span>
            <div>
              <h3>Call us</h3>
              <a href={site.phone.href}>{site.phone.label}</a>
              <p>{site.hours}</p>
            </div>
          </article>
          <article className="contact-card">
            <span className="service-icon"><Mail size={20} aria-hidden /></span>
            <div>
              <h3>Email us</h3>
              <a href={`mailto:${site.email}${subject}`}>{site.email}</a>
              <p>We reply within one business day.</p>
            </div>
          </article>
          <article className="contact-card">
            <span className="service-icon"><MessageCircle size={20} aria-hidden /></span>
            <div>
              <h3>WhatsApp</h3>
              <a href={site.whatsapp.href}>{site.whatsapp.label}</a>
              <p>Fastest way to reach us during business hours.</p>
            </div>
          </article>
          <article className="contact-card">
            <span className="service-icon"><MapPin size={20} aria-hidden /></span>
            <div>
              <h3>Service areas</h3>
              <p style={{ margin: 0, color: "var(--ink)", fontWeight: 600 }}>{site.cities.join(" · ")}</p>
              <p>Office addresses will be published here once confirmed.</p>
            </div>
          </article>
        </div>
      </div>

      <aside className="contact-side">
        <h3>What happens next</h3>
        <p>A consultant reviews your enquiry and gets back to you with questions or a proposed scope.</p>
        <ul>
          <li><Clock size={16} aria-hidden /><span>Replies within one business day, {site.hours}</span></li>
          <li><MessageCircle size={16} aria-hidden /><span>WhatsApp for the fastest response</span></li>
        </ul>
        <div style={{ marginTop: "1.5rem" }}>
          <h4 style={{ marginBottom: "0.6rem" }}>Popular services</h4>
          <ul style={{ marginTop: 0 }}>
            {services.slice(0, 4).map((item) => (
              <li key={item.slug}><a href={`/services/${item.slug}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{item.title}</a></li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  </>;
}

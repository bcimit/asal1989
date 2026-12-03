import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Clock, Mail, MessageCircle, Phone } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/page-intro";
import { ContactLocationMap } from "@/components/contact-location-map";
import { EmailCard, ServiceSelectNote } from "@/components/contact-service";
import { services } from "@/content/services";
import { site } from "@/content/site";

const description = "Contact Blue & White about HR outsourcing, payroll, recruitment and statutory compliance support in Maharashtra and Karnataka.";

export const metadata: Metadata = {
  title: "Contact us",
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Blue & White", description, url: "/contact" },
};

export default function ContactPage() {
  return <>
    <PageIntro title="Contact us" description="We reply within one business day." parent={{ href: "/", label: "Home" }} />

    <section className="section shell contact-layout">
      <div>
        <Suspense fallback={null}>
          <ServiceSelectNote />
        </Suspense>
        <div className="contact-cards">
          <article className="contact-card">
            <span className="service-icon"><Phone size={20} aria-hidden /></span>
            <div>
              <h3>Call us</h3>
              <a href={site.phone.href}>{site.phone.label}</a>
              <p>{site.hours}</p>
            </div>
          </article>
          <Suspense fallback={
            <article className="contact-card">
              <span className="service-icon"><Mail size={20} aria-hidden /></span>
              <div><h3>Email us</h3><a href={`mailto:${site.email}`}>{site.email}</a></div>
            </article>
          }>
            <EmailCard />
          </Suspense>
          <article className="contact-card">
            <span className="service-icon"><MessageCircle size={20} aria-hidden /></span>
            <div>
              <h3>WhatsApp</h3>
              <a href={site.whatsapp.href}>{site.whatsapp.label}</a>
            </div>
          </article>
        </div>
      </div>

      <aside className="contact-side">
        <h3>What happens next</h3>
        <ul>
          <li><Clock size={16} aria-hidden /><span>Reply within one business day</span></li>
          <li><MessageCircle size={16} aria-hidden /><span>WhatsApp for fastest response</span></li>
        </ul>
        <div style={{ marginTop: "1.5rem" }}>
          <h4 style={{ marginBottom: "0.6rem" }}>Popular services</h4>
          <ul style={{ marginTop: 0 }}>
            {services.slice(0, 4).map((item) => (
              <li key={item.slug}><Link href={`/services/${item.slug}`} style={{ color: "var(--blue)", fontWeight: 600 }}>{item.title}</Link></li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
    <section className="section section-tint" id="locations">
      <div className="shell">
        <SectionHeading title="Service area maps" />
        <ContactLocationMap />
      </div>
    </section>
  </>;
}

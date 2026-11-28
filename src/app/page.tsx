import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Building2, HardHat, MapPin, MessageCircle, Utensils } from "lucide-react";
import { SectionHeading } from "@/components/page-intro";
import { ServiceGrid } from "@/components/service-grid";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description: site.description, url: "/" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: new URL("/images/logo.webp", site.url).href,
  email: site.email,
  telephone: site.phone.href.slice(4),
  areaServed: site.cities,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <section className="hero">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <h1>HR, <span>handled.</span></h1>
            <p>Hiring, payroll and compliance for growing businesses.</p>
            <div className="actions">
              <Link href="/contact" className="button button-primary">Request a consultation</Link>
              <a className="button button-secondary" href={site.whatsapp.href}><MessageCircle size={19} aria-hidden />WhatsApp us</a>
            </div>
          </div>
          <div className="hero-visual">
            <Image src="/images/hr-advisory-hero.webp" alt="Colleagues meeting in a modern office" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="location-strip" aria-label="Service areas">
        <div className="shell location-inner">
          <p><MapPin size={20} aria-hidden />Service areas</p>
          <ul>{site.cities.map((city) => <li key={city}>{city}</li>)}</ul>
        </div>
      </section>

      <section className="section shell" id="services">
        <div className="section-top"><SectionHeading title="HR services" /><Link className="button button-secondary" href="/services">View all services</Link></div>
        <ServiceGrid compact />
      </section>

      <section className="section section-tint">
        <div className="shell feature-grid">
          <Image className="feature-image" src="/images/team.webp" alt="" width={539} height={360} sizes="(max-width: 900px) 100vw, 45vw" />
          <div>
            <SectionHeading title="Industries we serve" />
            <ul className="industry-list">
              <li><HardHat size={22} aria-hidden />Construction</li>
              <li><Building2 size={22} aria-hidden />Infrastructure</li>
              <li><Utensils size={22} aria-hidden />Hospitality</li>
            </ul>
            <Link className="button button-secondary" href="/about">About us</Link>
          </div>
        </div>
      </section>

      <section className="section shell" id="enquire">
        <div className="contact-banner">
          <h2>Need HR support?</h2>
          <Link className="button button-light" href="/contact">Contact us</Link>
        </div>
      </section>
    </>
  );
}

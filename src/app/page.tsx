import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircle } from "lucide-react";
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
            <p className="eyebrow">HR outsourcing and advisory</p>
            <h1>Practical HR support for growing businesses</h1>
            <p>From hiring and payroll to statutory compliance, Blue &amp; White helps businesses manage their workforce across Maharashtra and Karnataka.</p>
            <div className="actions">
              <Link href="/contact" className="button button-primary">Request a consultation</Link>
              <a className="button button-secondary" href={site.whatsapp.href}><MessageCircle size={19} aria-hidden />WhatsApp us</a>
            </div>
          </div>
          <div className="hero-visual">
            <Image src="/images/hero.webp" alt="Construction and business professionals at a worksite" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="location-strip" aria-label="Service areas">
        <div className="shell location-inner">
          <p><MapPin size={20} aria-hidden />Serving businesses in</p>
          <ul>{site.cities.map((city) => <li key={city}>{city}</li>)}</ul>
        </div>
      </section>

      <section className="section shell" id="services">
        <SectionHeading eyebrow="Our services" title="From recruitment to ongoing HR operations">Choose the support your team needs, from a specific compliance task to ongoing HR outsourcing.</SectionHeading>
        <ServiceGrid />
      </section>

      <section className="section section-tint">
        <div className="shell feature-grid">
          <Image className="feature-image" src="/images/team.webp" alt="" width={539} height={360} sizes="(max-width: 900px) 100vw, 45vw" />
          <div>
            <SectionHeading eyebrow="About Blue & White" title="HR support grounded in your industry">We work with businesses in construction, infrastructure and hospitality. Our team helps organise workforce records, manage payroll and statutory obligations, and put practical HR processes in place.</SectionHeading>
            <Link className="button button-secondary" href="/about">Meet Blue &amp; White</Link>
          </div>
        </div>
      </section>

      <section className="section shell" id="enquire">
        <div className="contact-banner">
          <div><h2>Let’s discuss your HR needs</h2><p>Tell us where you need support and which locations you operate in.</p></div>
          <Link className="button button-light" href="/contact">Contact Blue &amp; White</Link>
        </div>
      </section>
    </>
  );
}

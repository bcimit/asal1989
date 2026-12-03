import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, HardHat, MapPin, MessageCircle, ShieldCheck, Utensils } from "lucide-react";
import { HeroSceneLoader, ProcessPathLoader } from "@/components/hero-scene-loader";
import { SectionHeading } from "@/components/page-intro";
import { ServiceGrid } from "@/components/service-grid";
import { engagementSteps, industries, locations, reasons, site, valueProps } from "@/content/site";
import { withBasePath } from "@/lib/base-path";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { title: site.name, description: site.description, url: "/" },
};

const industryIcons = { Construction: HardHat, Infrastructure: Building2, Hospitality: Utensils } as const;

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: new URL("/images/logo.webp", site.url).href,
  email: site.email,
  telephone: site.phone.href.slice(4),
  areaServed: site.cities,
  description: site.description,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />

      <section className="hero">
        <HeroSceneLoader />
        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="hero-kicker"><span><ShieldCheck size={13} aria-hidden /></span>HR outsourcing for site-based workforces</span>
            <h1>HR and compliance support you can <span className="accent">hand over</span></h1>
            <p>Payroll, recruitment and compliance for construction, infrastructure and hospitality businesses.</p>
            <div className="actions">
              <Link href="/contact" className="button button-primary">Request a consultation <ArrowRight size={17} aria-hidden /></Link>
              <a className="button button-secondary" href={site.whatsapp.href}><MessageCircle size={19} aria-hidden />WhatsApp us</a>
            </div>
            <dl className="hero-stats">
              <div><dt>8</dt><dd>HR services</dd></div>
              <div><dt>4</dt><dd>Cities covered</dd></div>
              <div><dt>10+</dt><dd>Statutory acts handled</dd></div>
            </dl>
          </div>
          <div className="hero-visual">
            <div className="hero-visual-frame">
              <Image src={withBasePath("/images/hr-advisory-hero.webp")} alt="Blue & White consultants meeting with a site team" fill priority sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="hero-badge">
              <span className="hero-badge-icon"><ShieldCheck size={22} aria-hidden /></span>
              <div><strong>Audit-ready</strong><span>Registers and filings kept current</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="location-strip" aria-label="Service areas">
        <div className="shell location-inner">
          <span className="location-label"><MapPin size={18} aria-hidden />Where we work</span>
          <div className="location-chips">{site.cities.map((city) => <span key={city}>{city}</span>)}</div>
        </div>
      </section>

      <section className="section shell" id="services">
        <div className="section-top">
          <SectionHeading eyebrow="What we do" title="HR services built for site-based teams" />
          <Link className="button button-secondary" href="/services">View all services <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <ServiceGrid compact />
      </section>

      <section className="section section-tint">
        <div className="shell feature-grid">
          <div className="feature-image-wrap">
            <Image className="feature-image" src={withBasePath("/images/team.webp")} alt="" width={539} height={360} sizes="(max-width: 900px) 100vw, 45vw" />
            <div className="feature-tag">30+ years combined HR leadership</div>
          </div>
          <div>
            <h4>Who we serve</h4>
            <SectionHeading title="Built for site-based industries" />
            <div className="card-grid-3" style={{ marginBottom: "1.75rem" }}>
              {industries.map(({ name, note }) => {
                const Icon = industryIcons[name];
                return (
                  <div className="info-card" key={name}>
                    <span className="service-icon"><Icon size={22} aria-hidden /></span>
                    <h3>{name}</h3>
                    <p>{note}</p>
                  </div>
                );
              })}
            </div>
            <Link className="button button-secondary" href="/about">More about us <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading eyebrow="How it works" title="A fixed process, run every month" />
        <ProcessPathLoader />
        <div className="process-grid">
          {engagementSteps.map(({ title, note }) => (
            <div className="process-step" key={title}>
              <h3>{title}</h3>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell feature-grid reverse">
          <div>
            <h4>Why Blue &amp; White</h4>
            <SectionHeading title="A partner that knows your sector, not just HR software" />
            <div className="reason-list">
              {reasons.map(({ title, note }) => (
                <div className="reason-row" key={title}>
                  <ShieldCheck size={20} aria-hidden />
                  <div>
                    <h3>{title}</h3>
                    <p>{note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="feature-image-wrap">
            <Image className="feature-image feature-image-portrait" src={withBasePath("/images/service-6.webp")} alt="Three site workers in hard hats and hi-vis vests" width={400} height={500} sizes="(max-width: 900px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="section shell">
        <SectionHeading eyebrow="Where we operate" title="Local teams across four cities" />
        <div className="card-grid-2">
          {locations.map(({ city, note }) => (
            <div className="location-card" key={city}>
              <h3><MapPin size={18} aria-hidden />{city}</h3>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-tint">
        <div className="shell">
          <SectionHeading eyebrow="Talk to us today" title="Get in touch, and we can" />
          <ul className="value-prop-list">
            {valueProps.map((item) => (
              <li key={item}><CheckCircle2 size={18} aria-hidden />{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section shell" id="enquire">
        <div className="contact-banner">
          <div>
            <h2>Ready to hand over your HR workload?</h2>
            <p>Tell us about your workforce. We&apos;ll come back with a clear scope.</p>
          </div>
          <div className="actions">
            <Link className="button button-light" href="/contact">Request a consultation</Link>
            <a className="button button-outline-light" href={site.whatsapp.href}><MessageCircle size={18} aria-hidden />WhatsApp</a>
          </div>
        </div>
      </section>
    </>
  );
}

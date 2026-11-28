import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Target, Users } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/page-intro";
import { engagementSteps, industries, reasons } from "@/content/site";

const description = "Meet Blue & White, an HR management partner for construction, infrastructure and hospitality businesses across Maharashtra and Karnataka.";

export const metadata: Metadata = {
  title: "About us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Blue & White", description, url: "/about" },
};

export default function About() {
  return <>
    <PageIntro title="About Blue & White" description="Senior HR professionals building practical, audit-ready people systems for site-based industries." parent={{ href: "/", label: "Home" }} />

    <section className="section shell feature-grid" id="mission">
      <div className="feature-image-wrap">
        <Image className="feature-image" src="/images/team.webp" alt="" width={539} height={360} sizes="(max-width: 900px) 100vw, 45vw" />
        <div className="feature-tag">Founded by HR practitioners</div>
      </div>
      <div>
        <h4>Who we are</h4>
        <SectionHeading title="A dedicated HR partner, not a software subscription" />
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Blue &amp; White was founded by HR professionals who spent their careers inside the construction, infrastructure and hospitality sectors. We saw the same problems repeat at every business we worked with: compliance filings tracked in spreadsheets, payroll run manually each month, and contractor paperwork scattered across sites. We built Blue &amp; White to fix that, with one accountable team running the whole HR function.
        </p>
        <div className="card-grid-2">
          <div className="info-card">
            <span className="service-icon"><Target size={22} aria-hidden /></span>
            <h3>Our mission</h3>
            <p>Provide reliable, professional HR solutions that let businesses manage people effectively, ethically and in full compliance with the law.</p>
          </div>
          <div className="info-card">
            <span className="service-icon"><Award size={22} aria-hidden /></span>
            <h3>Our vision</h3>
            <p>Be the preferred HR partner for site-based businesses across India, known for integrity, reliability and people-centric values.</p>
          </div>
        </div>
      </div>
    </section>

    <section className="section section-tint">
      <div className="shell">
        <SectionHeading eyebrow="Sectors" title="Industries we specialise in" />
        <div className="card-grid-3">
          {industries.map(({ name, note }) => (
            <div className="info-card" key={name}>
              <h3>{name}</h3>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section shell">
      <SectionHeading eyebrow="How we work" title="A fixed process, run every month" />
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
          <h4>Why choose us</h4>
          <SectionHeading title="What sets Blue & White apart" />
          <div className="reason-list">
            {reasons.map(({ title, note }) => (
              <div className="reason-row" key={title}>
                <Award size={20} aria-hidden />
                <div>
                  <h3>{title}</h3>
                  <p>{note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="feature-image-wrap">
          <Image className="feature-image" src="/images/hr-advisory-hero.webp" alt="" width={720} height={496} sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </div>
    </section>

    <section className="section shell" id="team">
      <div className="shell-narrow" style={{ textAlign: "center", width: "100%" }}>
        <span className="eyebrow" style={{ justifyContent: "center" }}>Our team</span>
        <h2>A small team, directly accountable to you</h2>
        <p style={{ color: "var(--muted)", margin: "0.75rem auto 2rem", maxWidth: "56ch" }}>
          Every client works with a named HR consultant backed by payroll and compliance specialists, not a rotating support queue. Team profiles are being finalised and will appear here shortly.
        </p>
        <div className="card-grid-3">
          <div className="info-card"><span className="service-icon"><Users size={22} aria-hidden /></span><h3>HR Consultants</h3><p>Lead each client relationship and workforce strategy.</p></div>
          <div className="info-card"><span className="service-icon"><Users size={22} aria-hidden /></span><h3>Payroll &amp; Compliance</h3><p>Run monthly payroll, filings and statutory registers.</p></div>
          <div className="info-card"><span className="service-icon"><Users size={22} aria-hidden /></span><h3>Recruitment</h3><p>Source and verify skilled and semi-skilled workforce.</p></div>
        </div>
      </div>
    </section>

    <section className="section shell">
      <div className="contact-banner">
        <div>
          <h2>Want to work with our team?</h2>
          <p>Tell us about your business and we&apos;ll set up a time to talk.</p>
        </div>
        <div className="actions">
          <Link className="button button-light" href="/contact">Talk to our team <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  </>;
}

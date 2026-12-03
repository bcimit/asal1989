import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Award, Target, Users } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/page-intro";
import { TestimonialGrid } from "@/components/testimonial-grid";
import { TiltCard } from "@/components/tilt-card";
import { engagementSteps, industries, reasons, team } from "@/content/site";
import { withBasePath } from "@/lib/base-path";

const description = "Meet Blue & White, an HR management partner for construction, infrastructure and hospitality businesses across Maharashtra and Karnataka.";

export const metadata: Metadata = {
  title: "About us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Blue & White", description, url: "/about" },
};

export default function About() {
  return <>
    <PageIntro title="About Blue & White" description="An HR partner for site-based industries." parent={{ href: "/", label: "Home" }} />

    <section className="section shell feature-grid" id="mission">
      <div className="feature-image-wrap">
        <TiltCard>
          <Image src={withBasePath("/images/office-reception.webp")} alt="Blue & White HR Management Services logo on the office reception wall" width={1000} height={1000} sizes="(max-width: 900px) 100vw, 45vw" priority />
          <div className="feature-tag tilt-layer">Founded by HR practitioners</div>
        </TiltCard>
      </div>
      <div>
        <h4>Who we are</h4>
        <SectionHeading title="A dedicated HR partner, not a software subscription" />
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>
          Founded by HR professionals from construction, infrastructure and hospitality. One accountable team, instead of spreadsheets and scattered paperwork.
        </p>
        <div className="card-grid-2">
          <div className="info-card">
            <span className="service-icon"><Target size={22} aria-hidden /></span>
            <h3>Our mission</h3>
            <p>Reliable, compliant HR solutions for every business we serve.</p>
          </div>
          <div className="info-card">
            <span className="service-icon"><Award size={22} aria-hidden /></span>
            <h3>Our vision</h3>
            <p>India&apos;s preferred HR partner for site-based businesses.</p>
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
          <Image className="feature-image" src={withBasePath("/images/hr-advisory-hero.webp")} alt="" width={720} height={496} sizes="(max-width: 900px) 100vw, 45vw" />
        </div>
      </div>
    </section>

    <section className="section shell" id="team">
      <div className="shell-narrow" style={{ textAlign: "center", width: "100%" }}>
        <span className="eyebrow" style={{ justifyContent: "center" }}>Our team</span>
        <h2>A small team, directly accountable to you</h2>
        <p style={{ color: "var(--muted)", margin: "0.75rem auto 2rem", maxWidth: "56ch" }}>
          One named consultant per client. Full profiles coming soon.
        </p>
        <div className="card-grid-3" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))" }}>
          {team.map(({ role, note }) => (
            <div className="info-card" key={role}>
              <span className="service-icon"><Users size={22} aria-hidden /></span>
              <h3>{role}</h3>
              <p>{note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section section-tint" id="testimonials">
      <div className="shell">
        <SectionHeading eyebrow="Client feedback" title="What clients say" />
        <TestimonialGrid />
      </div>
    </section>

    <section className="section shell">
      <div className="contact-banner">
        <div>
          <h2>Want to work with our team?</h2>
          <p>Tell us about your business.</p>
        </div>
        <div className="actions">
          <Link className="button button-light" href="/contact">Talk to our team <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  </>;
}

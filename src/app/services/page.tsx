import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro, SectionHeading } from "@/components/page-intro";
import { ServiceGrid } from "@/components/service-grid";
import { statutoryCoverage } from "@/content/site";

const description = "Explore Blue & White's eight HR management services, from statutory compliance and payroll to recruitment, training, HRMS and outsourcing.";

export const metadata: Metadata = {
  title: "HR services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Blue & White HR services", description, url: "/services" },
};

export default function ServicesPage() {
  return <>
    <PageIntro title="HR services" description="Eight services that cover the full employee lifecycle, available individually or as one outsourced HR function." parent={{ href: "/", label: "Home" }} />

    <section className="section shell" aria-label="All HR services">
      <ServiceGrid legacyLinks />
    </section>

    <section className="section section-tint">
      <div className="shell">
        <SectionHeading eyebrow="Statutory coverage" title="Acts and schemes we manage compliance for" />
        <div className="location-chips" style={{ gap: "0.6rem" }}>
          {statutoryCoverage.map((item) => <span key={item} style={{ fontSize: "0.92rem", padding: "0.5rem 1rem" }}>{item}</span>)}
        </div>
      </div>
    </section>

    <section className="section shell">
      <div className="contact-banner">
        <div>
          <h2>Not sure which service you need?</h2>
          <p>Describe your workforce and sites, and we&apos;ll recommend the right combination of services.</p>
        </div>
        <div className="actions">
          <Link className="button button-light" href="/contact">Get a recommendation <ArrowRight size={16} aria-hidden /></Link>
        </div>
      </div>
    </section>
  </>;
}

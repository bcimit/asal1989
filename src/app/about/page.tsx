import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageIntro, SectionHeading } from "@/components/page-intro";

const description = "Meet the Blue & White team and learn how we support construction, infrastructure and hospitality businesses with practical HR services.";

export const metadata: Metadata = {
  title: "About us",
  description,
  alternates: { canonical: "/about" },
  openGraph: { title: "About Blue & White", description, url: "/about" },
};

export default function About() {
  return <>
    <PageIntro title="About Blue & White" description={description} parent={{ href: "/", label: "Home" }} />
    <section className="section shell feature-grid">
      <Image className="feature-image" src="/images/team.webp" alt="" width={539} height={360} sizes="(max-width: 900px) 100vw, 45vw" />
      <div id="mission">
        <SectionHeading title="Our mission">We help organisations manage people with reliable, scalable and ethical HR services. Our work covers recruitment, statutory compliance, workforce administration and HR systems.</SectionHeading>
        <h2>Our vision</h2>
        <p>We aim to become a trusted HR partner for businesses across India by providing practical, people-focused support.</p>
      </div>
    </section>
    <section className="section section-tint" id="team">
      <div className="shell">
        <SectionHeading title="Our team">Our work brings together HR, payroll, compliance and accounts professionals who understand the needs of employers in Maharashtra and Karnataka.</SectionHeading>
        <Link className="button button-primary" href="/contact">Talk to our team</Link>
      </div>
    </section>
  </>;
}

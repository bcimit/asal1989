import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { getService } from "@/content/services";
import { site } from "@/content/site";

const description = "Contact Blue & White about HR outsourcing, payroll, recruitment and compliance support in Maharashtra and Karnataka.";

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
    <PageIntro title="Contact Blue & White" description={service ? `Talk to our team about ${service.title.toLowerCase()} and the support your organisation needs.` : description} parent={{ href: "/", label: "Home" }} />
    <section className="section shell contact-grid" aria-label="Contact details">
      <article className="contact-card"><Phone aria-hidden /><h2>Call us</h2><a href={site.phone.href}>{site.phone.label}</a><p>{site.hours}</p></article>
      <article className="contact-card"><Mail aria-hidden /><h2>Email us</h2><a href={`mailto:${site.email}${subject}`}>{site.email}</a></article>
      <article className="contact-card"><MessageCircle aria-hidden /><h2>WhatsApp</h2><a href={site.whatsapp.href}>{site.whatsapp.label}</a></article>
      <article className="contact-card"><MapPin aria-hidden /><h2>Service areas</h2><p>{site.cities.join(" · ")}</p></article>
    </section>
  </>;
}

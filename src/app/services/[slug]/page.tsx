import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";
import { withBasePath } from "@/lib/base-path";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) notFound();
  const url = `/services/${service.slug}`;
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: url },
    openGraph: { title: service.title, description: service.summary, url, images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug).slice(0, 4);
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: site.cities,
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <PageIntro title={service.title} description={service.summary} parent={{ href: "/services", label: "Services" }} />

    <section className="section shell feature-grid">
      <div className="feature-image-wrap">
        <Image className="feature-image" src={withBasePath(service.image)} alt="" width={736} height={490} sizes="(max-width: 900px) 100vw, 45vw" />
      </div>
      <div>
        <h4>Overview</h4>
        <h2 style={{ marginBottom: "0.9rem" }}>What&apos;s included</h2>
        <p style={{ color: "var(--muted)", marginBottom: "1.5rem" }}>{service.intro}</p>
        <ul className="detail-list">{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <Link href={`/contact?service=${service.slug}`} className="button button-primary">Enquire about this service <ArrowRight size={17} aria-hidden /></Link>
      </div>
    </section>

    <section className="section section-tint">
      <div className="shell">
        <h4 style={{ marginBottom: "1rem" }}>Explore more</h4>
        <div className="related-services">
          {related.map((item) => (
            <Link key={item.slug} href={`/services/${item.slug}`} className="related-card">{item.title}</Link>
          ))}
        </div>
      </div>
    </section>
  </>;
}

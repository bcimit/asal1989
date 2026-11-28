import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/page-intro";
import { getService, services } from "@/content/services";
import { site } from "@/content/site";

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
      <Image className="feature-image" src={service.image} alt="" width={736} height={490} sizes="(max-width: 900px) 100vw, 45vw" />
      <div>
        <h2>What’s included</h2>
        <ul className="detail-list">{service.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
        <Link href={`/contact?service=${service.slug}`} className="button button-primary">Enquire about this service</Link>
      </div>
    </section>
  </>;
}

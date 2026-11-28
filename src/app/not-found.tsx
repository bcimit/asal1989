import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageIntro } from "@/components/page-intro";
import { services } from "@/content/services";

export default function NotFound() {
  return <>
    <PageIntro title="Page not found" description="The page you're looking for may have moved. Try one of the links below, or head back to the homepage." />
    <section className="section shell">
      <div className="actions" style={{ marginBottom: "2.5rem" }}>
        <Link className="button button-primary" href="/">Go to homepage <ArrowRight size={16} aria-hidden /></Link>
        <Link className="button button-secondary" href="/contact">Contact us</Link>
      </div>
      <h4 style={{ marginBottom: "1rem" }}>Popular pages</h4>
      <div className="related-services">
        <Link className="related-card" href="/about">About us</Link>
        <Link className="related-card" href="/services">All services</Link>
        {services.slice(0, 2).map((service) => (
          <Link className="related-card" href={`/services/${service.slug}`} key={service.slug}>{service.title}</Link>
        ))}
      </div>
    </section>
  </>;
}

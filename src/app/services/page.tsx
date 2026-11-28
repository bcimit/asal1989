import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { ServiceGrid } from "@/components/service-grid";

const description = "Explore Blue & White’s eight HR management services, from statutory compliance and payroll to recruitment, HR software and outsourcing.";

export const metadata: Metadata = {
  title: "HR services",
  description,
  alternates: { canonical: "/services" },
  openGraph: { title: "Blue & White HR services", description, url: "/services" },
};

export default function ServicesPage() {
  return <>
    <PageIntro title="HR services" description={description} parent={{ href: "/", label: "Home" }} />
    <section className="section shell" aria-label="All HR services"><ServiceGrid legacyLinks /></section>
  </>;
}

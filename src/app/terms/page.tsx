import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = { title: "Website terms draft", robots: { index: false, follow: true }, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <>
    <PageIntro title="Website terms draft" description="For review before this website goes live." />
    <section className="section shell prose">
      <h2>Information on this website</h2>
      <p>These pages describe Blue &amp; White’s HR services. Please contact the team to discuss the scope, availability and terms of a specific service.</p>
    </section>
  </>;
}

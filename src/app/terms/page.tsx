import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Website terms draft", robots: { index: false, follow: true }, alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return <>
    <PageIntro title="Website terms" description="Draft — pending legal review before launch." />
    <section className="section shell prose">
      <span className="draft-notice">Draft for internal review. Not yet published for visitors.</span>

      <h2>About this website</h2>
      <p>This website describes the HR services offered by {site.name}. Information on these pages is for general guidance only and does not constitute a binding offer. The scope, pricing and terms of any engagement are agreed separately in writing.</p>

      <h2>Acceptable use</h2>
      <p>You may browse this site and use its forms to make genuine enquiries. You must not attempt to disrupt the site, submit false information, or use it to transmit unlawful content.</p>

      <h2>Intellectual property</h2>
      <p>All text, images and branding on this site belong to {site.name} or its licensors and may not be reproduced without permission.</p>

      <h2>Liability</h2>
      <p>This section will set out limitation of liability once reviewed by the business&apos;s legal counsel.</p>

      <h2>Contact</h2>
      <p>Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </section>
  </>;
}

import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy notice draft", robots: { index: false, follow: true }, alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return <>
    <PageIntro title="Privacy notice draft" description="For review before this website goes live." />
    <section className="section shell prose">
      <h2>Contacting Blue &amp; White</h2>
      <p>The public preview provides links to email, phone and WhatsApp. If you contact us using those channels, share only the information needed for us to respond.</p>
      <h2>Privacy enquiries</h2>
      <p>For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </section>
  </>;
}

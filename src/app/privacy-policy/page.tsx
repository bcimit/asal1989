import type { Metadata } from "next";
import { PageIntro } from "@/components/page-intro";
import { site } from "@/content/site";

export const metadata: Metadata = { title: "Privacy notice draft", robots: { index: false, follow: true }, alternates: { canonical: "/privacy-policy" } };

export default function PrivacyPage() {
  return <>
    <PageIntro title="Privacy notice" description="Draft — pending legal review before launch." />
    <section className="section shell prose">
      <span className="draft-notice">Draft for internal review. Not yet published for visitors.</span>

      <h2>Who we are</h2>
      <p>This notice will explain how {site.name} collects, uses and protects personal data submitted through this website, in line with India&apos;s Digital Personal Data Protection Act, 2023.</p>

      <h2>What we collect</h2>
      <p>When the enquiry and job application forms go live, this section will list exactly what each form collects (for example name, email, phone, company and CV file), why it is collected, and how long it is kept.</p>

      <h2>How we use it</h2>
      <p>To respond to enquiries, assess job applications, and where applicable, deliver the HR services you request from us. We do not sell personal data.</p>

      <h2>Who it is shared with</h2>
      <p>This section will name every processor used to run the website and forms (for example the hosting, database, email and spam-protection providers) once those services are finalised.</p>

      <h2>Your rights</h2>
      <p>Under the DPDP Act you can ask to access, correct or delete your data, or withdraw consent. Requests can be sent to the email below.</p>

      <h2>Contact</h2>
      <p>For privacy questions, email <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </section>
  </>;
}

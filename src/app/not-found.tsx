import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function NotFound() {
  return <>
    <PageIntro title="Page not found" />
    <div className="section shell actions">
      <Link className="button button-primary" href="/">Home</Link>
      <Link className="button button-secondary" href="/contact">Contact us</Link>
    </div>
  </>;
}

import Link from "next/link";
import { PageIntro } from "@/components/page-intro";

export default function NotFound() {
  return <>
    <PageIntro title="Page not found" description="The page may have moved as part of the Blue & White website update." />
    <div className="section shell actions">
      <Link className="button button-primary" href="/">Go to the homepage</Link>
      <Link className="button button-secondary" href="/contact">Contact us</Link>
    </div>
  </>;
}

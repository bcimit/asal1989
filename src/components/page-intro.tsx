import Link from "next/link";
import type { ReactNode } from "react";

export function PageIntro({ title, description, parent }: {
  title: string;
  description?: string;
  parent?: { href: string; label: string };
}) {
  return <section className="page-intro">
    <div className="shell">
      {parent && <nav className="breadcrumb" aria-label="Breadcrumb"><Link href={parent.href}>{parent.label}</Link><span aria-hidden> / </span><span aria-current="page">{title}</span></nav>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  </section>;
}

export function SectionHeading({ title, children }: { title: string; children?: ReactNode }) {
  return <div className="section-heading">
    <h2>{title}</h2>
    {children && <p>{children}</p>}
  </div>;
}

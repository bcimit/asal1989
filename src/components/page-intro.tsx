import Link from "next/link";
import type { ReactNode } from "react";

export function PageIntro({ title, description, parent }: {
  title: string;
  description?: string;
  parent?: { href: string; label: string };
}) {
  return <section className="page-intro">
    <div className="shell page-intro-inner">
      {parent && <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link><span aria-hidden>/</span>
        {parent.href !== "/" && <><Link href={parent.href}>{parent.label}</Link><span aria-hidden>/</span></>}
        <span aria-current="page">{title}</span>
      </nav>}
      <h1>{title}</h1>
      {description && <p>{description}</p>}
    </div>
  </section>;
}

export function SectionHeading({ eyebrow, title, children, dark = false }: { eyebrow?: string; title: string; children?: ReactNode; dark?: boolean }) {
  return <div className="section-heading">
    {eyebrow && <span className="eyebrow">{eyebrow}</span>}
    <h2>{title}</h2>
    {children && <p style={dark ? { color: "#9fb0cb" } : undefined}>{children}</p>}
  </div>;
}

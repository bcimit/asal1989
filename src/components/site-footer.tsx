import { Mail, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";

export function SiteFooter() {
  return <>
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link href="/" className="footer-brand">{site.shortName}</Link>
          <p>HR Management Services</p>
          <p>Supporting businesses across Maharashtra and Karnataka.</p>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>{navigation.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>{services.slice(0, 4).map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><a href={site.phone.href}>{site.phone.label}</a></li>
            <li><a href={site.whatsapp.href}>WhatsApp {site.whatsapp.label}</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>
      <div className="shell footer-base">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div><Link href="/privacy-policy">Privacy</Link><Link href="/terms">Terms</Link></div>
      </div>
    </footer>
    <nav className="mobile-contact" aria-label="Contact shortcuts">
      <a href={site.phone.href}><Phone size={18} aria-hidden />Call</a>
      <a href={site.whatsapp.href}><MessageCircle size={18} aria-hidden />WhatsApp</a>
      <Link href="/contact"><Mail size={18} aria-hidden />Enquire</Link>
    </nav>
  </>;
}

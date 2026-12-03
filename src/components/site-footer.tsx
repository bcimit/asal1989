import { Clock, Globe, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { withBasePath } from "@/lib/base-path";

export function SiteFooter() {
  const socials = site.socialProfiles as readonly { platform: string; url: string }[];
  return <>
    <footer className="site-footer">
      <div className="footer-top">
        <div className="shell footer-grid">
          <div>
            <Link href="/" className="footer-brand">
              <Image src={withBasePath("/images/logo.webp")} alt="" width={32} height={17} unoptimized />
              {site.shortName}
            </Link>
            <p>HR outsourcing for site-based industries.</p>
            {socials.length > 0 && (
              <div className="footer-social">
                {socials.map(({ platform, url }) => (
                  <a key={platform} href={url} target="_blank" rel="noopener noreferrer" aria-label={`Blue & White on ${platform}`}><Globe size={17} aria-hidden /></a>
                ))}
              </div>
            )}
          </div>
          <div>
            <h2>Explore</h2>
            <ul>{navigation.map(({ label, href }) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Services</h2>
            <ul>{services.slice(0, 5).map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.title}</Link></li>)}</ul>
          </div>
          <div>
            <h2>Contact</h2>
            <ul>
              <li><a href={site.phone.href}><Phone size={13} aria-hidden style={{ display: "inline", marginRight: "0.4rem" }} />{site.phone.label}</a></li>
              <li><a href={site.whatsapp.href}><MessageCircle size={13} aria-hidden style={{ display: "inline", marginRight: "0.4rem" }} />WhatsApp {site.whatsapp.label}</a></li>
              <li><a href={`mailto:${site.email}`}><Mail size={13} aria-hidden style={{ display: "inline", marginRight: "0.4rem" }} />{site.email}</a></li>
              <li><MapPin size={13} aria-hidden style={{ display: "inline", marginRight: "0.4rem" }} />{site.cities.join(" · ")}</li>
              <li><Clock size={13} aria-hidden style={{ display: "inline", marginRight: "0.4rem" }} />{site.hours}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="shell footer-base">
        <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div><Link href="/privacy-policy">Privacy policy</Link><Link href="/terms">Terms</Link></div>
      </div>
    </footer>
    <nav className="mobile-contact" aria-label="Contact shortcuts">
      <a href={site.phone.href}><Phone size={18} aria-hidden />Call</a>
      <a href={site.whatsapp.href}><MessageCircle size={18} aria-hidden />WhatsApp</a>
      <Link href="/contact"><Mail size={18} aria-hidden />Enquire</Link>
    </nav>
    <a
      className="whatsapp-float"
      href={`${site.whatsapp.href}?text=${encodeURIComponent("Hi Blue & White, I'd like to know about your HR services.")}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp, ${site.whatsapp.label}`}
    >
      <MessageCircle size={26} aria-hidden />
      <span className="whatsapp-float-label">Chat on WhatsApp</span>
    </a>
  </>;
}

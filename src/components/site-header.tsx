"use client";

import { ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { withBasePath } from "@/lib/base-path";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const servicesButton = useRef<HTMLButtonElement>(null);

  function closeMenus() {
    setOpen(false);
    setServicesOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (event.key !== "Escape") return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButton.current?.focus();
      } else if (open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <div className="header-top">
        <div className="shell">
          <div className="header-top-left">
            <a href={site.phone.href}><Phone size={13} aria-hidden />{site.phone.label}</a>
            <a href={`mailto:${site.email}`}><Mail size={13} aria-hidden />{site.email}</a>
          </div>
          <div className="header-top-right">Serving {site.cities.join(" · ")}</div>
        </div>
      </div>
      <div className="shell navigation">
        <Link href="/" className="brand" onClick={closeMenus}>
          <Image src={withBasePath("/images/logo.webp")} alt={site.name} width={168} height={84} unoptimized />
        </Link>
        <button ref={menuButton} className="nav-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="site-navigation" onClick={() => {
          setOpen(!open);
          setServicesOpen(false);
        }}>{open ? <X aria-hidden /> : <Menu aria-hidden />}</button>
        <nav id="site-navigation" className={open ? "site-nav is-open" : "site-nav"} aria-label="Main navigation">
          {navigation.map(({ label, href }) => (
            <div key={href} className="nav-item" onBlur={href === "/services" ? (event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            } : undefined}>
              <Link href={href} aria-current={pathname === href ? "page" : undefined} className={href !== "/" && pathname.startsWith(href) ? "nav-active" : undefined} onClick={closeMenus}>{label}</Link>
              {href === "/services" && <>
                <button type="button" ref={servicesButton} aria-label={servicesOpen ? "Hide service links" : "Show service links"} aria-expanded={servicesOpen} aria-controls="service-navigation" className="submenu-toggle" onClick={() => setServicesOpen(!servicesOpen)}>
                  <ChevronDown size={16} aria-hidden />
                </button>
                <ul className="service-menu" id="service-navigation" hidden={!servicesOpen}>
                  {services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`} onClick={closeMenus}>{service.title}</Link></li>)}
                </ul>
              </>}
            </div>
          ))}
        </nav>
        <Link href="/contact" className="button button-primary header-cta">Request a consultation</Link>
      </div>
    </header>
  );
}

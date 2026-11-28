"use client";

import { BriefcaseBusiness, ChevronDown, House, Mail, Menu, MessageSquare, Phone, UsersRound, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation, site } from "@/content/site";
import { services } from "@/content/services";
import { withBasePath } from "@/lib/base-path";

const navigationIcons = {
  "/": House,
  "/about": UsersRound,
  "/services": BriefcaseBusiness,
  "/contact": MessageSquare,
} satisfies Record<(typeof navigation)[number]["href"], typeof House>;

export function SiteHeader() {
  const pathname = usePathname();
  const currentPath = pathname.replace(/\/$/, "") || "/";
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
          {navigation.map(({ label, href }) => {
            const Icon = navigationIcons[href];
            const hasSubmenu = href === "/services";
            const isCurrentPage = currentPath === href;
            const isCurrentSection = isCurrentPage || (hasSubmenu && currentPath.startsWith("/services/"));

            return (
              <div key={href} className="nav-item" data-current={isCurrentSection || undefined} onBlur={hasSubmenu ? (event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
              } : undefined}>
                <Link className="nav-link" href={href} aria-current={isCurrentPage ? "page" : undefined} onClick={closeMenus}>
                  <span className="nav-icon"><Icon size={17} strokeWidth={1.8} aria-hidden /></span>
                  {label}
                </Link>
                {hasSubmenu && <>
                  <button type="button" ref={servicesButton} aria-label={servicesOpen ? "Hide service links" : "Show service links"} aria-expanded={servicesOpen} aria-controls="service-navigation" className="submenu-toggle" onClick={() => setServicesOpen(!servicesOpen)}>
                    <ChevronDown size={15} strokeWidth={2} aria-hidden />
                  </button>
                  <ul className="service-menu" id="service-navigation" hidden={!servicesOpen}>
                    {services.map(({ slug, title }) => {
                      const serviceHref = `/services/${slug}`;
                      return <li key={slug}><Link href={serviceHref} aria-current={currentPath === serviceHref ? "page" : undefined} onClick={closeMenus}>{title}</Link></li>;
                    })}
                  </ul>
                </>}
              </div>
            );
          })}
        </nav>
        <Link href="/contact" className="button button-primary header-cta">Request a consultation</Link>
      </div>
    </header>
  );
}

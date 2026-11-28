import {
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  Handshake,
  MonitorCog,
  Network,
  ReceiptText,
  UsersRound,
  ArrowRight,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";
import { withBasePath } from "@/lib/base-path";

const serviceIcons = {
  "hr-compliance": ClipboardCheck,
  "payroll-management": ReceiptText,
  "recruitment-staffing": UsersRound,
  "training-development": BookOpenCheck,
  "hrms-software": MonitorCog,
  "contract-labour-management": BriefcaseBusiness,
  "hr-consultancy": Handshake,
  "hr-outsourcing": Network,
};

export function ServiceGrid({ legacyLinks = false, compact = false, exclude }: { legacyLinks?: boolean; compact?: boolean; exclude?: string }) {
  const list = exclude ? services.filter((service) => service.slug !== exclude) : services;
  return <div className={compact ? "service-grid service-grid-compact" : "service-grid"}>
    {list.map((service, i) => {
      const Icon = serviceIcons[service.slug];
      return (
        <article className="service-card" key={service.slug} id={legacyLinks ? service.legacyId : undefined}>
          <Link href={`/services/${service.slug}`} className="service-card-link">
            {!compact && <Image src={withBasePath(service.image)} alt="" width={736} height={460} sizes="(max-width: 600px) 95vw, (max-width: 980px) 46vw, 25vw" />}
            <div className="service-card-copy">
              {compact ? (
                <span className="service-icon"><Icon size={23} strokeWidth={1.75} aria-hidden /></span>
              ) : (
                <span className="index">{String(i + 1).padStart(2, "0")}</span>
              )}
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              {!compact && <span className="service-card-cta">Learn more <ArrowRight size={15} aria-hidden /></span>}
            </div>
          </Link>
        </article>
      );
    })}
  </div>;
}

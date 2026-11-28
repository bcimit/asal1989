import {
  BookOpenCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  Handshake,
  MonitorCog,
  Network,
  ReceiptText,
  UsersRound,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";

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

export function ServiceGrid({ legacyLinks = false, compact = false }: { legacyLinks?: boolean; compact?: boolean }) {
  return <div className={compact ? "service-grid service-grid-compact" : "service-grid"}>
    {services.map((service) => {
      const Icon = serviceIcons[service.slug];
      return (
        <article className="service-card" key={service.slug} id={legacyLinks ? service.legacyId : undefined}>
          <Link href={`/services/${service.slug}`} className="service-card-link">
            {!compact && <Image src={service.image} alt="" width={736} height={460} sizes="(max-width: 600px) 95vw, (max-width: 980px) 46vw, 25vw" />}
            <div className="service-card-copy">
              {compact && <span className="service-icon"><Icon size={23} strokeWidth={1.75} aria-hidden /></span>}
              {legacyLinks ? <h2>{service.title}</h2> : <h3>{service.title}</h3>}
              {!compact && <p>{service.summary}</p>}
            </div>
          </Link>
        </article>
      );
    })}
  </div>;
}

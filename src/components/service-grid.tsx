import Image from "next/image";
import Link from "next/link";
import { services } from "@/content/services";

export function ServiceGrid({ legacyLinks = false }: { legacyLinks?: boolean }) {
  return <div className="service-grid">
    {services.map((service) => (
      <article className="service-card" key={service.slug} id={legacyLinks ? service.legacyId : undefined}>
        <Link href={`/services/${service.slug}`} className="service-card-link">
          <Image src={service.image} alt="" width={736} height={460} sizes="(max-width: 600px) 95vw, (max-width: 980px) 46vw, 25vw" />
          <div className="service-card-copy">
            {legacyLinks ? <h2>{service.title}</h2> : <h3>{service.title}</h3>}
            <p>{service.summary}</p>
          </div>
        </Link>
      </article>
    ))}
  </div>;
}

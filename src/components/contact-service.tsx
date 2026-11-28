"use client";

import { Mail } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { getService } from "@/content/services";
import { site } from "@/content/site";

function useEnquiryService() {
  const params = useSearchParams();
  const slug = params.get("service");
  return slug ? getService(slug) : undefined;
}

export function ServiceSelectNote() {
  const service = useEnquiryService();
  if (!service) return null;
  return <p className="service-select-note">Enquiring about: {service.title}</p>;
}

export function EmailCard() {
  const service = useEnquiryService();
  const subject = service ? `?subject=${encodeURIComponent(`Enquiry about ${service.title}`)}` : "";
  return (
    <article className="contact-card">
      <span className="service-icon"><Mail size={20} aria-hidden /></span>
      <div>
        <h3>Email us</h3>
        <a href={`mailto:${site.email}${subject}`}>{site.email}</a>
      </div>
    </article>
  );
}

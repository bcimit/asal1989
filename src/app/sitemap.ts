import type { MetadataRoute } from "next";
import { services } from "@/content/services";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/services", "/contact", ...services.map(({ slug }) => `/services/${slug}`)];
  return paths.map((path) => ({ url: new URL(path, site.url).href }));
}

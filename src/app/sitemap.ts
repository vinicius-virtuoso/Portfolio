import type { MetadataRoute } from "next";
import { getProjetos } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE_URL }, ...getProjetos().map((p) => ({ url: `${SITE_URL}/projetos/${p.slug}` }))];
}

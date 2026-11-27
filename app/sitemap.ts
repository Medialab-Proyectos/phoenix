import type { MetadataRoute } from "next"
import { siteConfig } from "@/lib/site-config"

// /gracias queda fuera a propósito (noindex).
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return [
    { url: `${siteConfig.url}/`, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${siteConfig.url}/politica-de-datos`, lastModified, changeFrequency: "yearly", priority: 0.2 },
  ]
}

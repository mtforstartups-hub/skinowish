import type { MetadataRoute } from "next";
import { CLINIC } from "@/lib/clinic";
import { CONCERNS } from "@/lib/concerns";
import { TREATMENTS } from "@/lib/treatments";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/treatments",
    "/concerns",
    "/about",
    "/book",
    "/contact",
  ].map((route) => ({
    url: `${CLINIC.siteUrl}${route}`,
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const concernRoutes = CONCERNS.map((concern) => ({
    url: `${CLINIC.siteUrl}/concerns/${concern.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const treatmentRoutes = TREATMENTS.map((treatment) => ({
    url: `${CLINIC.siteUrl}/treatments/${treatment.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...concernRoutes, ...treatmentRoutes];
}

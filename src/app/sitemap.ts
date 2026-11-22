import type { MetadataRoute } from "next";
import { pieces } from "@/lib/catalog";
import { abs } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-11-22");
  const pages = ["/", "/flores", "/bodas", "/bautizos", "/eventos", "/sobre", "/contacto"];
  return [
    ...pages.map((path) => ({
      url: abs(path),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: path === "/" ? 1 : 0.8,
    })),
    ...pieces.map((piece) => ({
      url: abs(`/flores/${piece.slug}`),
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}

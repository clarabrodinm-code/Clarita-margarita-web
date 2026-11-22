export const site = {
  name: "Clarita Margarita Flores",
  shortName: "Clarita Margarita",
  tagline: "Flores que cuentan historias.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3011").replace(/\/$/, ""),
  locale: "es_ES",
  description:
    "Floristería en Valencia para bodas, bautizos, comuniones y eventos. Ramos, centros y flores de ceremonia, con flor natural y de temporada.",
  title: "Clarita Margarita Flores | Floristería en Valencia",
  instagram: "https://www.instagram.com/clarita.margarita/",
};

export function abs(path: string) {
  return new URL(path, site.url).toString();
}

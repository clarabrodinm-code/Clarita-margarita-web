import type { Metadata } from "next";
import { pieces } from "./catalog";
import { site, abs } from "./site";

export function pageMeta({
  title,
  description,
  path,
  image = "/photos/ramo-alba.jpg",
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [{ url: image, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export function floristGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.shortName,
        description: site.description,
        inLanguage: "es-ES",
        publisher: { "@id": `${site.url}/#florist` },
      },
      {
        "@type": ["Florist", "ProfessionalService"],
        "@id": `${site.url}/#florist`,
        name: site.name,
        alternateName: [site.shortName, "Clarita Margarita Flores"],
        slogan: site.tagline,
        description:
          "Clarita Margarita Flores es una floristería en Valencia. Compone flores para bodas, bautizos, comuniones y eventos, y también ramos y centros de flor natural. El presupuesto se pide por el formulario de contacto. No publica calle ni teléfono.",
        url: site.url,
        sameAs: [site.instagram],
        image: abs("/photos/ramo-alba.jpg"),
        logo: abs("/brand/m.png"),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Valencia",
          addressCountry: "ES",
        },
        areaServed: [
          { "@type": "City", name: "Valencia" },
          { "@type": "Country", name: "España" },
        ],
        knowsAbout: [
          "Flores para bodas",
          "Ramo de novia",
          "Decoración floral de ceremonia",
          "Flores para bautizo",
          "Flores para comunión",
          "Centros de mesa",
          "Arreglos florales para eventos",
          "Ramos de flor natural",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Encargos de Clarita Margarita Flores",
          itemListElement: [
            offer("Flores para bodas", "Ramo de novia, ceremonia y mesas del convite.", "/bodas"),
            offer("Flores para bautizos y comuniones", "Iglesia, mesa familiar y ramos de acompañamiento.", "/bautizos"),
            offer("Arreglos florales para eventos", "Centros, mesas y piezas de bienvenida.", "/eventos"),
            offer("Ramos y centros", "Ramos de mano, jarrones y detalles de flor natural.", "/flores"),
          ],
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          availableLanguage: ["Spanish", "es"],
          url: abs("/contacto"),
        },
      },
    ],
  };
}

function offer(name: string, description: string, path: string) {
  return {
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name,
      description,
      url: abs(path),
      provider: { "@id": `${site.url}/#florist` },
      areaServed: "Valencia",
    },
  };
}

export function catalogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Propuestas florales de Clarita Margarita",
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: pieces.length,
    itemListElement: pieces.map((piece, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: piece.name,
      description: piece.summary,
      url: abs(`/flores/${piece.slug}`),
    })),
  };
}

export function serviceSchema(name: string, description: string, path: string, image?: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: abs(path),
    image: image ? abs(image) : undefined,
    provider: { "@id": `${site.url}/#florist` },
    areaServed: { "@type": "City", "name": "Valencia" },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: abs("/contacto"),
      availableLanguage: "es",
    },
  };
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: abs(item.href),
    })),
  };
}

import type { Metadata, Viewport } from "next";
import { Cinzel, Montserrat } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/json-ld";
import { floristGraph } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F9F7E9",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Clarita Margarita",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  keywords: [
    "Clarita Margarita",
    "Clarita Margarita Flores",
    "floristería Valencia",
    "floristería",
    "flores para bodas",
    "ramo de novia",
    "flores para bautizo",
    "flores para comunión",
    "arreglos florales para eventos",
    "ramos de flor natural",
    "centros de mesa",
    "floristería por encargo",
    "decoración floral boda",
  ],
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [{ url: "/photos/ramo-alba.jpg", alt: "Ramo de flor natural de Clarita Margarita" }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/photos/ramo-alba.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  other: {
    "content-language": "es",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${montserrat.variable}`}>
      <body>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <JsonLd data={floristGraph()} />
      </body>
    </html>
  );
}

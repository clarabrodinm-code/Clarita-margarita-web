import Image from "next/image";
import Link from "next/link";
import { CloseBand } from "@/components/close-band";
import { HeroVideo } from "@/components/hero-video";
import { ContactButton } from "@/components/contact-button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { MethodSteps } from "@/components/method-steps";
import { PieceCarousel } from "@/components/piece-carousel";
import { ValuesBand } from "@/components/values-band";
import { faqs } from "@/lib/content";
import { getPiece, homeSlugs } from "@/lib/catalog";
import { faqSchema, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMeta({
    title: site.title,
    description: site.description,
    path: "/",
  }),
  title: { absolute: site.title },
};

const paths = [
  {
    kicker: "Bodas",
    title: "Flores para bodas",
    href: "/bodas",
    text: "El ramo de novia, la ceremonia y las mesas donde se sienta la gente. Un criterio de flor para todo el día, no un ramo de catálogo y el resto improvisado.",
    image: "/photos/mesa-banquete.jpg",
    alt: "Mesa de banquete con centros bajos de rosa y verde",
    tipo: "boda",
    pieza: "Boda",
  },
  {
    kicker: "Bautizos y comuniones",
    title: "Flores para bautizos y comuniones",
    href: "/bautizos",
    text: "Blanco, blush y verde. Una pieza para la iglesia o la sala, el centro de la comida familiar y un ramo pequeño para quien acompaña.",
    image: "/photos/ramo-lazo.jpg",
    alt: "Ramo suave de peonía, rosa y eucalipto con cinta de seda",
    tipo: "bautizo",
    pieza: "Bautizo o comunión",
  },
  {
    kicker: "La floristería",
    title: "Ramos para llevar a casa",
    href: "/flores",
    text: "También vendemos flores sin evento. Un ramo envuelto, un jarrón de la semana, tulipanes. Se piden igual: por escrito y con fecha.",
    image: "/photos/ramo-clarita.jpg",
    alt: "Ramo envuelto de rosas y lisianthus para regalar",
    tipo: "ramo",
    pieza: "Ramo",
  },
];

export default function HomePage() {
  const featured = homeSlugs.map((slug) => getPiece(slug)).filter((piece) => piece !== undefined);

  return (
    <>
      <section className="hero" aria-label="Apertura">
        <HeroVideo />
        <div className="hero-scrim" aria-hidden="true" />
        <div className="wrap hero-copy">
          <p className="kicker">Atelier floral · Valencia</p>
          <h1>Flores que cuentan historias.</h1>
          <p className="lede">
            Componemos ramos, centros y flores de ceremonia para bodas, bautizos y comuniones. Y el ramo de entre
            semana, cuando apetece llevarse algo vivo a casa.
          </p>
          <div className="hero-actions">
            <ContactButton />
            <Link className="text-link" href="/flores">
              Ver las propuestas
            </Link>
          </div>
          <p className="fine">Todo se encarga por escrito. El presupuesto llega después de leer tu nota.</p>
        </div>
      </section>

      <ValuesBand />

      <section className="section wrap split">
        <div className="prose">
          <p className="kicker">El atelier</p>
          <h2>La flor manda, no la foto de archivo.</h2>
          <p>
            Clarita Margarita no trabaja con un catálogo cerrado. La rosa de mayo no es la de octubre, y un ramo tiene
            que parecerse al día, no a una imagen guardada. Nos escribes, cuentas la fecha, el lugar y lo que te gusta.
            También lo que no quieres ver. A partir de ahí componemos.
          </p>
          <p>
            Hay dos maneras de entrar. Una es el evento: <Link href="/bodas">flores para bodas</Link>,{" "}
            <Link href="/bautizos">bautizos y comuniones</Link>, una comida que merece una mesa arreglada. La otra es
            la floristería de siempre: un ramo para llevar, sin discurso.
          </p>
          <p className="note">
            Las fotografías de esta página son de ambiente. Enseñan el pulso —verde mate, rosa antigua, crema— y no un
            trabajo ya entregado.
          </p>
        </div>
        <figure className="frame ratio-45">
          <Image
            src="/photos/jarron.jpg"
            alt="Jarrón con rosas garden color melocotón y flor menuda"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="kicker">Para qué día</p>
        <h2>Tres caminos, el mismo taller.</h2>
        {paths.map((path) => (
          <article className="path" key={path.href}>
            <div>
              <p className="kicker">{path.kicker}</p>
              <h2>
                <Link href={path.href}>{path.title}</Link>
              </h2>
              <p>{path.text}</p>
              <ContactButton tipo={path.tipo} pieza={path.pieza} />
            </div>
            <figure className="frame ratio-54">
              <Image src={path.image} alt={path.alt} fill sizes="(max-width: 800px) 100vw, 46vw" />
            </figure>
          </article>
        ))}
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="kicker">La floristería</p>
        <h2>Propuestas para encargar.</h2>
        <p className="lede">
          No son un stock con precio colgado. Son el tipo de pieza que hacemos. Eliges una, nos escribes, y la
          cerramos con la flor de esa semana.
        </p>
        <PieceCarousel pieces={featured} />
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="kicker">Cómo se encarga</p>
        <h2>De la nota a la flor.</h2>
        <MethodSteps />
      </section>

      <section className="wrap section" style={{ paddingTop: 0 }}>
        <p className="kicker">Preguntas</p>
        <h2>Antes de escribir.</h2>
        <FaqList items={faqs} />
        <JsonLd data={faqSchema(faqs)} />
      </section>

      <CloseBand />
    </>
  );
}

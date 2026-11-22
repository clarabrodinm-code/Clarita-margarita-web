import Image from "next/image";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactButton } from "@/components/contact-button";
import { JsonLd } from "@/components/json-ld";
import { PieceCarousel } from "@/components/piece-carousel";
import { getPiece, pieces } from "@/lib/catalog";
import { pageMeta, serviceSchema } from "@/lib/seo";

export function generateStaticParams() {
  return pieces.map((piece) => ({ slug: piece.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) return { title: "Propuesta" };
  return pageMeta({
    title: piece.name,
    description: `${piece.summary} Encargo de flor natural con Clarita Margarita Flores.`,
    path: `/flores/${piece.slug}`,
    image: piece.image,
  });
}

export default async function PiecePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const piece = getPiece(slug);
  if (!piece) notFound();
  const related = pieces.filter((item) => item.slug !== piece.slug).slice(0, 3);

  return (
    <>
      <article className="wrap intro">
        <Breadcrumbs
          items={[
            { name: "Inicio", href: "/" },
            { name: "Flores", href: "/flores" },
            { name: piece.name, href: `/flores/${piece.slug}` },
          ]}
        />
        <div className="split">
          <figure className="frame ratio-45">
            <Image src={piece.image} alt={piece.alt} fill priority sizes="(max-width: 800px) 100vw, 48vw" />
          </figure>
          <div>
            <p className="kicker">{piece.group}</p>
            <h1>{piece.name}</h1>
            <p className="lede">{piece.summary}</p>
            <div className="hero-actions">
              <ContactButton tipo={piece.tipo} pieza={piece.slug} />
            </div>
            {piece.story.split("\n\n").map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p className="subhead">Flor de referencia</p>
            <ul className="stems">
              {piece.stems.map((stem) => (
                <li key={stem}>{stem}</li>
              ))}
            </ul>
            <p className="subhead">Para qué suele pedirse</p>
            <p>{piece.occasion}</p>
            <p className="note">
              Presupuesto a medida. Esta foto es de ambiente: la pieza se compone con la flor natural de la semana en
              que la necesitas.
            </p>
          </div>
        </div>
      </article>
      <section className="wrap related">
        <div className="group-head">
          <h2>Otras propuestas</h2>
        </div>
        <PieceCarousel pieces={related} label="Otras propuestas" />
      </section>
      <JsonLd
        data={serviceSchema(piece.name, piece.summary, `/flores/${piece.slug}`, piece.image)}
      />
    </>
  );
}

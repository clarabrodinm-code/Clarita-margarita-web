import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CloseBand } from "@/components/close-band";
import { ContactButton } from "@/components/contact-button";
import { FaqList } from "@/components/faq-list";
import { JsonLd } from "@/components/json-ld";
import { bodaFaqs } from "@/lib/content";
import { faqSchema, pageMeta, serviceSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Flores para bodas y ramo de novia",
  description:
    "Flores para bodas: ramo de novia, ceremonia y centros de mesa. Clarita Margarita compone la flor del día a medida, con flor natural y presupuesto por escrito.",
  path: "/bodas",
  image: "/photos/boda-ramo.jpg",
});

const ways = [
  {
    title: "Ramo y detalles",
    text: "El ramo de novia, las solapas y los ramilletes de quien acompaña. Misma paleta, en tres tamaños.",
    pieza: "Ramo y detalles de boda",
  },
  {
    title: "La ceremonia",
    text: "Una pieza en el altar o en el civil, contenida, para que el lugar se vea arreglado sin tapar la arquitectura.",
    pieza: "Ceremonia de boda",
  },
  {
    title: "El día completo",
    text: "Ramo, ceremonia y mesas del convite. Un solo criterio de flor, de la entrada al brindis.",
    pieza: "Día completo de boda",
  },
];

export default function BodasPage() {
  return (
    <>
      <header className="wrap intro">
        <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Bodas", href: "/bodas" }]} />
        <p className="kicker">Bodas</p>
        <h1>Flores para bodas.</h1>
        <p className="lede">
          Ramo de novia, ceremonia y banquete, pensados juntos. No vendemos un pack con nombre de estación: escuchamos
          la fecha, el lugar y el traje, y componemos con la flor que de verdad hay ese mes.
        </p>
      </header>

      <div className="wrap page-photo">
        <figure className="frame ratio-169">
          <Image
            src="/photos/boda-ramo.jpg"
            alt="Ramo de novia con rosa, magnolia y verde oscuro, entre el traje y el vestido"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 1100px"
          />
        </figure>
      </div>

      <section className="section wrap split">
        <div>
          <p className="kicker">El ramo</p>
          <h2>Un ramo de novia que se puede llevar.</h2>
          <p>
            Tiene que aguantar la ceremonia, las fotos y un abrazo sin deshacerse, y sin convertirse en una esfera
            rígida. Trabajamos el peso, el punto por donde se coge y el color contra el vestido. El{" "}
            <a href="/flores/ramo-alba">Ramo Alba</a> es la referencia: melocotón, crema y verde mate.
          </p>
          <p>
            Si ya tienes una foto, mándanosla en el mensaje. Nos sirve para el pulso, no para copiarla tallo a tallo.
          </p>
          <ContactButton tipo="boda" pieza="Ramo de novia" />
        </div>
        <figure className="frame ratio-45">
          <Image
            src="/photos/ramo-alba.jpg"
            alt="Ramo de novia en tonos melocotón y crema con eucalipto"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="wrap split">
        <div>
          <p className="kicker">La ceremonia y la mesa</p>
          <h2>Lo justo para que el lugar respire.</h2>
          <p>
            En la ceremonia preferimos una pieza clara antes que un arco que tape la puerta. En el convite, centros
            bajos: la gente tiene que verse. La <a href="/flores/mesa-banquete">mesa de banquete</a> se repite con la
            misma flor del ramo, a otra escala.
          </p>
          <p>
            Los detalles de solapa salen del mismo manojo, no de un verde distinto comprado a última hora. Si el
            encargo es solo el ramo, también está bien. Dilo en la nota.
          </p>
        </div>
        <figure className="frame ratio-54">
          <Image
            src="/photos/mesa-banquete.jpg"
            alt="Centros bajos de rosa y verde en una mesa de banquete vestida de blanco"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="section wrap">
        <p className="kicker">Maneras de encargarlo</p>
        <h2>Tres maneras de pedir la boda.</h2>
        <div className="commissions">
          {ways.map((way) => (
            <article key={way.title}>
              <h3>{way.title}</h3>
              <p>{way.text}</p>
              <ContactButton tipo="boda" pieza={way.pieza} />
            </article>
          ))}
        </div>
      </section>

      <section className="wrap" style={{ paddingBottom: "3.5rem" }}>
        <figure className="frame ratio-32" style={{ marginBottom: "1.4rem" }}>
          <Image
            src="/photos/boda-manos.jpg"
            alt="Manos de los novios sobre un ramo de rosas melocotón y paniculata"
            fill
            sizes="(max-width: 800px) 100vw, 1100px"
          />
        </figure>
        <p className="kicker">Preguntas de boda</p>
        <FaqList items={bodaFaqs} />
      </section>

      <JsonLd
        data={serviceSchema(
          "Flores para bodas",
          "Ramo de novia, flores de ceremonia y centros de mesa para bodas, compuestos a medida por Clarita Margarita Flores.",
          "/bodas",
          "/photos/boda-ramo.jpg",
        )}
      />
      <JsonLd data={faqSchema(bodaFaqs)} />
      <CloseBand title="Cuéntanos la fecha de la boda." tipo="boda" pieza="Boda" />
    </>
  );
}

import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CloseBand } from "@/components/close-band";
import { ContactButton } from "@/components/contact-button";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, serviceSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Arreglos florales para eventos",
  description:
    "Arreglos florales para eventos, comidas y cenas. Centros de mesa y piezas de bienvenida con flor natural, por encargo, con Clarita Margarita Flores.",
  path: "/eventos",
  image: "/photos/mesa-banquete.jpg",
});

const ways = [
  {
    title: "Un centro",
    text: "Para una comida, un aniversario o la mesa en la que se firma algo. Bajo, para que se pueda hablar.",
    pieza: "Centro para un evento",
  },
  {
    title: "La mesa larga",
    text: "La misma pieza repetida. Verde y una flor, sin cambiar de estilo a mitad del mantel.",
    pieza: "Mesa larga de evento",
  },
  {
    title: "La bienvenida",
    text: "Una sola composición donde llega la gente. Mejor una pieza clara que diez ramitos perdidos.",
    pieza: "Pieza de bienvenida",
  },
];

export default function EventosPage() {
  return (
    <>
      <header className="wrap intro">
        <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Eventos", href: "/eventos" }]} />
        <p className="kicker">Eventos</p>
        <h1>Arreglos florales para eventos.</h1>
        <p className="lede">
          Una comida de empresa, una cena, un aniversario, una marca que recibe a alguien. La flor hace de anfitriona:
          se ve al entrar y no estorba cuando la gente se sienta.
        </p>
      </header>

      <section className="section wrap split">
        <figure className="frame ratio-32">
          <Image
            src="/photos/mesa-banquete.jpg"
            alt="Mesa larga de evento con centros bajos de flor y verde entre la cristalería"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 50vw"
          />
        </figure>
        <div>
          <p className="kicker">La mesa</p>
          <h2>Que se note que alguien lo ha pensado.</h2>
          <p>
            No hace falta llenar el techo. En la mayoría de eventos basta un centro repetido y, si el sitio lo pide,
            una pieza en la entrada. El <a href="/flores/centro-rosas">centro de rosas</a> y la{" "}
            <a href="/flores/mesa-banquete">mesa de banquete</a> son el punto de partida.
          </p>
          <p>
            Cuéntanos el tipo de acto, si es de día o de noche, y si hay un color de marca que haya que respetar o
            evitar. Un verde mate aguanta casi cualquier sala. Un fucsia, no.
          </p>
          <ContactButton tipo="evento" pieza="Evento" />
        </div>
      </section>

      <section className="wrap split">
        <div>
          <p className="kicker">Lo que no hacemos</p>
          <h2>Ni photocall de plástico ni flor teñida.</h2>
          <p>
            Si el evento necesita un fondo para fotos, lo hablamos como una pieza de flor de verdad, con estructura y
            con hora de montaje. Si lo que buscas es un logo de espuma y flor pintada, no somos esa casa.
          </p>
          <p>
            El ramo suelto —para la anfitriona, para un ponente, para quien cumple años en medio de la cena— se pide
            en el mismo mensaje. No hace falta un segundo proveedor para doce tallos.
          </p>
        </div>
        <figure className="frame ratio-45">
          <Image
            src="/photos/jarron.jpg"
            alt="Jarrón con rosas garden y flor menuda, para una mesa de evento"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="section wrap">
        <p className="kicker">Cómo encargarlo</p>
        <h2>Dinos la sala, no el estilo Pinterest.</h2>
        <div className="commissions">
          {ways.map((way) => (
            <article key={way.title}>
              <h3>{way.title}</h3>
              <p>{way.text}</p>
              <ContactButton tipo="evento" pieza={way.pieza} />
            </article>
          ))}
        </div>
      </section>

      <JsonLd
        data={serviceSchema(
          "Arreglos florales para eventos",
          "Centros de mesa, mesas largas y piezas de bienvenida para comidas, cenas y celebraciones.",
          "/eventos",
          "/photos/mesa-banquete.jpg",
        )}
      />
      <CloseBand title="Cuéntanos el evento y la fecha." tipo="evento" pieza="Evento" />
    </>
  );
}

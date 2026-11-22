import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CloseBand } from "@/components/close-band";
import { ContactButton } from "@/components/contact-button";
import { JsonLd } from "@/components/json-ld";
import { pageMeta, serviceSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Flores para bautizos y comuniones",
  description:
    "Flores para bautizos y comuniones: iglesia, mesa familiar y ramos de acompañamiento. Flor natural en blanco, blush y verde, por encargo.",
  path: "/bautizos",
  image: "/photos/ramo-lazo.jpg",
});

const ways = [
  {
    title: "La iglesia o la sala",
    text: "Una pieza contenida en la entrada o junto a la pila. Blanca, blush o verde, según la luz del sitio.",
    tipo: "bautizo" as const,
    pieza: "Flores de iglesia",
  },
  {
    title: "La mesa familiar",
    text: "Un centro bajo para la comida de casa. La gente se ve, y la flor no compite con el mantel de la abuela.",
    tipo: "bautizo" as const,
    pieza: "Mesa de bautizo o comunión",
  },
  {
    title: "El ramo pequeño",
    text: "Para la madrina, la madre o la niña de la comunión. El mismo color, en un tamaño que quepa en la mano.",
    tipo: "comunion" as const,
    pieza: "Ramo de comunión",
  },
];

export default function BautizosPage() {
  return (
    <>
      <header className="wrap intro">
        <Breadcrumbs
          items={[
            { name: "Inicio", href: "/" },
            { name: "Bautizos y comuniones", href: "/bautizos" },
          ]}
        />
        <p className="kicker">Bautizos y comuniones</p>
        <h1>Flores para bautizos y comuniones.</h1>
        <p className="lede">
          Son días de casa, aunque haya una iglesia de por medio. La flor va en blanco roto, blush, crema y verde: lo
          bastante alegre para una fiesta familiar, sin globos ni colores de plástico.
        </p>
      </header>

      <section className="section wrap split">
        <figure className="frame ratio-45">
          <Image
            src="/photos/ramo-lazo.jpg"
            alt="Ramo suave de peonías y rosas con cinta, propio de un bautizo"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
        <div>
          <p className="kicker">La escala</p>
          <h2>Menos que una boda. Con el mismo cuidado.</h2>
          <p>
            En un bautizo suele bastar una pieza en la iglesia, el centro de la mesa donde se come y, si apetece, un
            ramo para quien lleva al niño. En una comunión se repite la idea: algo en la sala, algo en la mesa, y un
            ramo pequeño para la foto.
          </p>
          <p>
            Los <a href="/flores/tulipanes">tulipanes atados</a> y el <a href="/flores/jarron-semana">jarrón de la semana</a>{" "}
            encajan cuando la comida es en casa y no quieres una decoración de salón. Si la celebración es más grande,
            lo decimos y subimos el número de centros, no el tamaño de uno solo.
          </p>
          <ContactButton tipo="bautizo" pieza="Bautizo o comunión" />
        </div>
      </section>

      <section className="wrap split" id="comunion">
        <div>
          <p className="kicker">Comunión</p>
          <h2>Blanco, pero no de hospital.</h2>
          <p>
            El blanco de una comunión se sostiene con verde y con un poco de crema. Un ramo todo clavel blanco, apretado,
            envejece mal en las fotos. Preferimos flor de jardín, hoja mate y una cinta de tela.
          </p>
          <p>
            Cuéntanos si hay iglesia, salón o jardín, y a qué hora es la comida. La flor de mañana no se corta igual que
            la de las seis de la tarde.
          </p>
        </div>
        <figure className="frame ratio-45">
          <Image
            src="/photos/tulipanes.jpg"
            alt="Tulipanes rosas en un tarro, con cinta clara"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="section wrap">
        <p className="kicker">Qué se suele pedir</p>
        <h2>Tres piezas, no un escenario.</h2>
        <div className="commissions">
          {ways.map((way) => (
            <article key={way.title}>
              <h3>{way.title}</h3>
              <p>{way.text}</p>
              <ContactButton tipo={way.tipo} pieza={way.pieza} />
            </article>
          ))}
        </div>
      </section>

      <JsonLd
        data={serviceSchema(
          "Flores para bautizos y comuniones",
          "Arreglos para iglesia, mesa familiar y ramos de acompañamiento en bautizos y comuniones.",
          "/bautizos",
          "/photos/ramo-lazo.jpg",
        )}
      />
      <CloseBand title="Escríbenos el día del bautizo o de la comunión." tipo="bautizo" pieza="Bautizo o comunión" />
    </>
  );
}

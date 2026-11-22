import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CloseBand } from "@/components/close-band";
import { values } from "@/lib/content";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Quiénes somos",
  description:
    "Clarita Margarita Flores es un atelier floral en Valencia. Flor natural para bodas, bautizos, comuniones, eventos y ramos.",
  path: "/sobre",
  image: "/photos/rosa-tallo.jpg",
});

export default function SobrePage() {
  return (
    <>
      <header className="wrap intro">
        <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Quiénes somos", href: "/sobre" }]} />
        <p className="kicker">La casa</p>
        <h1>El atelier Clarita Margarita.</h1>
        <p className="lede">
          Una casa de flores. El nombre cabe en un sello: una m en el centro, y alrededor las palabras de la marca. El
          lema es corto y es el que usamos: flores que cuentan historias.
        </p>
      </header>

      <section className="section wrap split">
        <div className="prose">
          <p>
            No hace falta inventar una saga familiar para trabajar bien. Componemos flores para bodas, bautizos,
            comuniones y otras mesas, y también el ramo que se compra porque sí. La flor es natural y de temporada. El
            diseño no sale de un molde: se escucha primero y se ata después.
          </p>
          <p>
            Cada detalle importa de una forma muy concreta. El tallo que se ve, el agua del vaso, la altura de un
            centro, la hora a la que hay que estar en una iglesia. El alma, si hay que llamarla así, está en no
            entregar un ramo cansado ni un verde de plástico.
          </p>
          <p>
            Trabajamos por encargo en Valencia. No publicamos calle ni teléfono: el pedido entra por
            escrito, y la entrega se acuerda cuando ya sabemos la fecha y el lugar. Si tienes el día, escríbenos. Si
            solo tienes una idea, también.
          </p>
        </div>
        <figure className="frame ratio-45">
          <Image
            src="/photos/rosa-tallo.jpg"
            alt="Una rosa de tallo en un vaso, con la luz de la tarde"
            fill
            priority
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
      </section>

      <section className="wrap" style={{ paddingBottom: "3.5rem" }}>
        <p className="kicker">La marca, en cuatro frases</p>
        <h2>Cómo trabajamos.</h2>
        <dl className="values">
          {values.map((value) => (
            <div key={value.title}>
              <dt>{value.title}</dt>
              <dd>{value.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap split" style={{ paddingBottom: "4rem" }}>
        <figure className="frame ratio-45">
          <Image
            src="/photos/iris.jpg"
            alt="Iris de color rosa sobre un fondo gris claro"
            fill
            sizes="(max-width: 800px) 100vw, 46vw"
          />
        </figure>
        <div className="prose">
          <p className="kicker">El sello</p>
          <h2>Una m, y el nombre alrededor.</h2>
          <p>
            El sello es la firma de la casa: Clarita Margarita Flores, con la m en el centro. En el ramo no hace falta
            estamparlo. Sirve para la nota, para el papel y para reconocer la casa cuando la flor ya se ha ido.
          </p>
          <p>
            Si buscas precios de mostrador, una dirección o un horario de apertura, no están porque no trabajamos así.
            El siguiente paso es siempre el mismo: escribir, con la fecha por delante.
          </p>
        </div>
      </section>

      <CloseBand title="Escribe al atelier." />
    </>
  );
}

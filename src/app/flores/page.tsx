import { Breadcrumbs } from "@/components/breadcrumbs";
import { CloseBand } from "@/components/close-band";
import { JsonLd } from "@/components/json-ld";
import { PieceCarousel } from "@/components/piece-carousel";
import { groups, piecesIn } from "@/lib/catalog";
import { catalogSchema, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Ramos y flores a medida",
  description:
    "Ramos de novia, ramos para llevar, jarrones y centros de flor natural en Valencia. Clarita Margarita Flores compone cada pieza por encargo.",
  path: "/flores",
  image: "/photos/ramo-clarita.jpg",
});

export default function FloresPage() {
  return (
    <>
      <header className="wrap intro">
        <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Flores", href: "/flores" }]} />
        <p className="kicker">La floristería</p>
        <h1>Ramos y flores a medida.</h1>
        <p className="lede">
          Aquí está lo que se puede encargar: el ramo de novia, el ramo para llevar a casa, el jarrón de la semana y la
          mesa de una celebración. No hay cesta de la compra. Se elige una propuesta y se escribe la fecha.
        </p>
        <p className="note">
          Las fotos marcan el estilo. La composición final usa la flor natural que haya esa semana, y te la contamos
          antes de cerrar el presupuesto.
        </p>
      </header>

      <div className="wrap" style={{ paddingBottom: "3.5rem" }}>
        {groups.map((group) => {
          const id = group
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-");
          return (
          <section key={group} aria-labelledby={id}>
            <div className="group-head">
              <h2 id={id}>{group}</h2>
            </div>
            <PieceCarousel pieces={piecesIn(group)} label={group} />
          </section>
          );
        })}
      </div>
      <JsonLd data={catalogSchema()} />
      <CloseBand title="¿Quieres un ramo o un centro? Escríbenos la fecha." tipo="ramo" pieza="Ramo" />
    </>
  );
}

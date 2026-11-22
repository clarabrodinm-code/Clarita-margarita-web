import { ContactButton } from "./contact-button";

export function CloseBand({
  title = "Cuéntanos el día y preparamos las flores.",
  tipo,
  pieza,
}: {
  title?: string;
  tipo?: string;
  pieza?: string;
}) {
  return (
    <section className="close">
      <div className="wrap">
        <p className="kicker">El siguiente paso</p>
        <h2>{title}</h2>
        <ContactButton tipo={tipo} pieza={pieza} className="btn btn-line" />
      </div>
    </section>
  );
}

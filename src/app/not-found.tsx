import { ContactButton } from "@/components/contact-button";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap intro" style={{ paddingBottom: "4rem" }}>
      <p className="kicker">404</p>
      <h1>Esta página no está en el taller.</h1>
      <p className="lede">El enlace no lleva a ninguna propuesta. Puedes volver al inicio o escribirnos el encargo.</p>
      <div className="hero-actions">
        <ContactButton />
        <Link className="text-link" href="/">
          Volver al inicio
        </Link>
      </div>
    </section>
  );
}

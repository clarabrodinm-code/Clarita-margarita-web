import Link from "next/link";
import { site } from "@/lib/site";
import { ContactButton } from "./contact-button";

const links = [
  { href: "/flores", label: "Ramos y centros" },
  { href: "/bodas", label: "Flores para bodas" },
  { href: "/bautizos", label: "Bautizos y comuniones" },
  { href: "/eventos", label: "Eventos" },
  { href: "/sobre", label: "Quiénes somos" },
  { href: "/contacto", label: "Contacto" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap foot-grid">
        <div>
          <div className="seal-pad">
            <img src="/brand/sello.png" alt="Sello de Clarita Margarita Flores" />
          </div>
          <p className="foot-title">Clarita Margarita</p>
          <p className="foot-tag">Flores que cuentan historias.</p>
          <p>Valencia, España</p>
          <p>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </p>
        </div>
        <div className="col">
          <p className="foot-label">La casa</p>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col">
          <p className="foot-label">Encargos</p>
          <p>
            Floristería en Valencia. Cuéntanos la fecha y el día; preparamos las flores y el presupuesto.
          </p>
          <ContactButton className="btn btn-light" />
        </div>
      </div>
      <div className="wrap credits">
        <p>
          © {new Date().getFullYear()} Clarita Margarita Flores. Floristería en Valencia para bodas, bautizos, comuniones,
          eventos y ramos.
        </p>
        <p>
          Las fotografías son de ambiente (Unsplash) y marcan el estilo del atelier. No son un archivo de encargos ya
          entregados: la pieza se compone con la flor de esa semana.
        </p>
      </div>
    </footer>
  );
}

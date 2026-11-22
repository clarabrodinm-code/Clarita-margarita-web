"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const ceremonies = [
  { href: "/bodas", label: "Bodas" },
  { href: "/bautizos", label: "Bautizos" },
  { href: "/bautizos#comunion", label: "Comuniones" },
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [eventsOpen, setEventsOpen] = useState(false);
  const inEvents = path === "/bodas" || path === "/bautizos" || path === "/eventos";

  useEffect(() => {
    setOpen(false);
    setEventsOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.classList.toggle("has-dock", path !== "/contacto");
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, path]);

  return (
    <>
      <header className="site-header">
        <div className="wrap bar">
          <Link href="/" className="brand" aria-label="Clarita Margarita Flores, inicio">
            <img className="brand-mark" src="/brand/m.png" alt="" />
            <span className="brand-bar" aria-hidden="true" />
            <span className="brand-text">
              <span className="brand-name">Clarita Margarita</span>
              <span className="brand-sub">Flores</span>
            </span>
          </Link>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-lines" aria-hidden="true" />
            {open ? "Cerrar" : "Menú"}
          </button>
          <nav id="menu" className={open ? "nav open" : "nav"} aria-label="Principal">
            <Link className="navlink" href="/" aria-current={path === "/" ? "page" : undefined}>
              Inicio
            </Link>
            <Link className="navlink" href="/sobre" aria-current={path === "/sobre" ? "page" : undefined}>
              Quiénes somos
            </Link>
            <Link className="navlink" href="/flores" aria-current={path.startsWith("/flores") ? "page" : undefined}>
              Flores
            </Link>
            <div className={eventsOpen ? "drop open" : "drop"}>
              <button
                className="drop-btn"
                type="button"
                aria-expanded={eventsOpen}
                aria-haspopup="true"
                aria-current={inEvents ? "page" : undefined}
                onClick={() => setEventsOpen((value) => !value)}
              >
                Eventos
              </button>
              <div className="drop-panel" role="menu">
                {ceremonies.map((item) => (
                  <Link key={item.label} href={item.href} role="menuitem">
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link className="btn btn-small" href="/contacto" aria-current={path === "/contacto" ? "page" : undefined}>
              Contacta con nosotros
            </Link>
          </nav>
        </div>
      </header>
      {path !== "/contacto" ? (
        <Link className="dock" href="/contacto">
          Contacta con nosotros
        </Link>
      ) : null}
    </>
  );
}

import Link from "next/link";

export function contactHref(tipo?: string, pieza?: string) {
  const query = new URLSearchParams();
  if (tipo) query.set("tipo", tipo);
  if (pieza) query.set("pieza", pieza);
  const value = query.toString();
  return value ? `/contacto?${value}` : "/contacto";
}

export function ContactButton({
  tipo,
  pieza,
  label = "Contacta con nosotros",
  className = "btn",
}: {
  tipo?: string;
  pieza?: string;
  label?: string;
  className?: string;
}) {
  return (
    <Link className={className} href={contactHref(tipo, pieza)}>
      {label}
    </Link>
  );
}

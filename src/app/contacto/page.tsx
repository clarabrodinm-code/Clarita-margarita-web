import { Breadcrumbs } from "@/components/breadcrumbs";
import { ContactForm } from "@/components/contact-form";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contacta con nosotros",
  description:
    "Contacta con Clarita Margarita Flores, floristería en Valencia, para encargar flores de boda, bautizo, comunión, un evento o un ramo.",
  path: "/contacto",
});

export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const tipo = one(params.tipo);
  const pieza = one(params.pieza);
  const enviado = one(params.enviado) === "1";
  const errorCode = one(params.error);

  return (
    <div className="wrap intro contact-layout">
      <div>
        <Breadcrumbs items={[{ name: "Inicio", href: "/" }, { name: "Contacto", href: "/contacto" }]} />
        <p className="kicker">El taller</p>
        <h1>Contacta con nosotros.</h1>
        <p className="lede">
          Cuéntanos la fecha, el tipo de encargo y cómo imaginas las flores. Si vienes de una propuesta, ya queda
          indicada. Respondemos con lo que se puede hacer esa semana y un presupuesto.
        </p>
        <p>
          Hace falta el nombre, un teléfono, un correo, el tipo de encargo —boda, bautizo, comunión, evento o ramo— y
          la fecha. En el mensaje, el lugar y el tamaño: un ramo, diez mesas, una iglesia.
        </p>
        <p className="note">
          El taller está en Valencia, España. No publicamos calle ni teléfono: el pedido entra por aquí.
        </p>
      </div>
      <div className="form-card">
        <ContactForm tipo={tipo} pieza={pieza} sent={enviado} errorCode={errorCode} />
      </div>
    </div>
  );
}

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] || "" : value || "";
}

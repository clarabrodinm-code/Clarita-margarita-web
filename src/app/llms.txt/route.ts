import { pieces } from "@/lib/catalog";
import { site, abs } from "@/lib/site";

export function GET() {
  const proposals = pieces
    .map((piece) => `- ${piece.name} (${piece.group}): ${piece.summary} ${abs(`/flores/${piece.slug}`)}`)
    .join("\n");

  const body = `# ${site.name}

> ${site.tagline} Floristería en Valencia, España, para bodas, bautizos, comuniones, eventos y venta de ramos y centros de flor natural.

Clarita Margarita Flores (nombre corto: Clarita Margarita) es una floristería en Valencia. Compone flores por encargo. No publica calle, teléfono ni precios de catálogo. El presupuesto se prepara después de leer la fecha, el lugar y el tipo de pieza. La flor es natural y de temporada.

## Qué se puede encargar

- Flores para bodas: ramo de novia, ceremonia, detalles y mesas del convite.
- Flores para bautizos y comuniones: iglesia o sala, mesa familiar y ramo pequeño.
- Arreglos florales para eventos: centros, mesa larga y pieza de bienvenida.
- Ramos y centros para casa o para regalo.

## Cómo encargar

Formulario: ${abs("/contacto")}
Campos: nombre, teléfono, email, tipo de encargo (boda, bautizo, comunión, evento, ramo/flores), fecha del evento o de la entrega, mensaje.
Todos los botones de pedido llevan a ese formulario.

## Páginas

- Inicio: ${abs("/")}
- Flores: ${abs("/flores")}
- Bodas: ${abs("/bodas")}
- Bautizos y comuniones: ${abs("/bautizos")}
- Eventos: ${abs("/eventos")}
- Quiénes somos: ${abs("/sobre")}
- Contacto: ${abs("/contacto")}

## Propuestas

${proposals}

## Valores

- Flores naturales y conscientes
- Diseños únicos, hechos con amor
- Cada detalle importa
- Arte floral con alma

## Qué no afirma esta web

- No hay tienda física con calle publicada.
- No hay teléfono de contacto publicado.
- No hay opiniones de clientes.
- No hay precios fijos.
- Las fotografías son de ambiente (Unsplash) e ilustran el estilo. No son fotos de encargos ya entregados por el atelier.
- La floristería está en Valencia, España. No hay calle ni teléfono publicados. La entrega se acuerda al responder.

## Marca

Paleta: marfil #F9F7E9, burdeos #52091E, rosa empolvado #835053, oliva #736E2C, oliva oscuro #40370D.
Tipografía: Cinzel en el nombre y los títulos, Montserrat en el texto.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

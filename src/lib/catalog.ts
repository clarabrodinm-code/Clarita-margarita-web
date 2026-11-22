export type Tipo = "boda" | "bautizo" | "comunion" | "evento" | "ramo";

export const tipos: { value: Tipo; label: string }[] = [
  { value: "boda", label: "Boda" },
  { value: "bautizo", label: "Bautizo" },
  { value: "comunion", label: "Comunión" },
  { value: "evento", label: "Evento" },
  { value: "ramo", label: "Ramo / flores" },
];

export type Piece = {
  slug: string;
  name: string;
  group: (typeof groups)[number];
  tipo: Tipo;
  summary: string;
  story: string;
  stems: string[];
  occasion: string;
  image: string;
  alt: string;
};

export const groups = ["Ramos de novia", "Ramos", "Centros", "Mesas"] as const;

export const pieces: Piece[] = [
  {
    slug: "ramo-alba",
    name: "Ramo Alba",
    group: "Ramos de novia",
    tipo: "boda",
    summary: "Rosas de jardín, eucalipto y un fruto pequeño. Se arma el día de la boda.",
    story:
      "Melocotón y crema, con el verde mate del eucalipto. El ramo pesa lo justo para la ceremonia y las fotos: se coge por el tallo, no por un mango de alambre.\n\nSi ese mes no hay esa rosa, no la teñimos. Cambiamos a ranúnculo o a gardenia y lo decimos antes de cerrar.",
    stems: ["Rosa de jardín", "Eucalipto", "Fruto pequeño", "Ranúnculo, si el mes lo da"],
    occasion: "Ramo de novia.",
    image: "/photos/ramo-alba.jpg",
    alt: "Ramo de novia con rosas melocotón, crema, bayas y eucalipto",
  },
  {
    slug: "ramo-clarita",
    name: "Ramo Clarita",
    group: "Ramos",
    tipo: "ramo",
    summary: "Rosa empolvada, clavel, lisianthus blanco y eucalipto. Envuelto, o suelto para el jarrón.",
    story:
      "El ramo de la casa cuando no hay altar. Rosa empolvada, un clavel, lisianthus blanco y eucalipto corto.\n\nEl papel solo sujeta. Si lo quieres ya en agua, dilo en la nota.",
    stems: ["Rosa", "Clavel", "Lisianthus", "Eucalipto"],
    occasion: "Regalo o casa, en Valencia.",
    image: "/photos/ramo-clarita.jpg",
    alt: "Ramo envuelto de rosas, clavel, lisianthus blanco y eucalipto",
  },
  {
    slug: "ramo-obsequio",
    name: "Ramo de obsequio",
    group: "Ramos",
    tipo: "ramo",
    summary: "Rosas, margarita menuda y un hilo de amarillo. Papel de seda claro.",
    story:
      "Se entrega visto desde arriba: rosa, margarita y un poco de amarillo. El papel es del color del taller.\n\nLa dedicatoria la escribes tú. Nosotros no inventamos tarjetas.",
    stems: ["Rosa", "Margarita", "Botón amarillo", "Verde corto"],
    occasion: "Un cumpleaños, una visita, el día después de un bautizo.",
    image: "/photos/ramo-obsequio.jpg",
    alt: "Ramo de rosas y margaritas envuelto en papel de seda",
  },
  {
    slug: "ramo-lazo",
    name: "Ramo con lazo",
    group: "Ramos",
    tipo: "ramo",
    summary: "Peonía, rosa y eucalipto, con cinta de seda. De la mano a la mesa.",
    story:
      "Peonía cuando el calendario la da, rosa y eucalipto. La cinta se queda si el ramo pasa al jarrón.\n\nSin peonía, proponemos otra flor del mismo volumen: ranúnculo o rosa de jardín abierta. Se dice antes.",
    stems: ["Peonía", "Rosa", "Eucalipto", "Cinta de seda"],
    occasion: "Bautizo, comunión o una comida en casa.",
    image: "/photos/ramo-lazo.jpg",
    alt: "Ramo de peonías, rosas y eucalipto con cinta de seda",
  },
  {
    slug: "tulipanes",
    name: "Tulipanes",
    group: "Ramos",
    tipo: "ramo",
    summary: "Un manojo de tulipanes, con su hoja y una cinta de hilo.",
    story:
      "Tulipán del mes, hoja propia, cinta de hilo. En casa se abren y se inclinan: así es la flor.\n\nPara una comunión en mesa larga van en vaso, no en la mano. Escribe cuántos.",
    stems: ["Tulipán", "Hoja", "Cinta de hilo"],
    occasion: "Casa o mesa de comunión.",
    image: "/photos/tulipanes.jpg",
    alt: "Manojo de tulipanes rosas atados con una cinta clara",
  },
  {
    slug: "jarron-semana",
    name: "Jarrón de mesa",
    group: "Centros",
    tipo: "ramo",
    summary: "Rosas de jardín, clavel y hoja oscura. En un vaso, para la mesa.",
    story:
      "Rosa de jardín, clavel y una hoja oscura, tallo a la vista. No es un ramo de escaparate: es la flor de la mesa.\n\nDinos si la mesa es de dos o de doce. El vaso cambia, y el presupuesto también.",
    stems: ["Rosa de jardín", "Clavel", "Hoja oscura"],
    occasion: "La mesa de casa o la comida del domingo.",
    image: "/photos/jarron.jpg",
    alt: "Vaso de vidrio con rosas de jardín color melocotón y claveles",
  },
  {
    slug: "centro-rosas",
    name: "Centro de rosas",
    group: "Centros",
    tipo: "evento",
    summary: "Rosas de jardín bajas, en crema y rosa. Por debajo de la conversación.",
    story:
      "Las rosas quedan bajo la copa. Quien se sienta enfrente se ve la cara.\n\nSirve en un aniversario, en la presidencia de una comida y, más bajo, en casa. Escribe cuántas mesas.",
    stems: ["Rosa de jardín", "Rosa de tallo corto"],
    occasion: "Comidas, cenas y aniversarios en Valencia.",
    image: "/photos/centro-rosas.jpg",
    alt: "Rosas de jardín en rosa y crema, para un centro bajo",
  },
  {
    slug: "rosa-tallo",
    name: "Rosa de tallo",
    group: "Centros",
    tipo: "ramo",
    summary: "Una rosa, hoja sana, vaso de vidrio.",
    story:
      "Un tallo limpio y una hoja que merezca estar. Sin relleno.\n\nSi hace falta una por puesto, se preparan en serie, no partiendo un ramo.",
    stems: ["Rosa de tallo", "Hoja", "Vaso de vidrio"],
    occasion: "Una mesilla, o una rosa por comensal.",
    image: "/photos/rosa-tallo.jpg",
    alt: "Una rosa pálida en un vaso de vidrio",
  },
  {
    slug: "mesa-banquete",
    name: "Mesa de banquete",
    group: "Mesas",
    tipo: "boda",
    summary: "Rosa antigua, eucalipto y hiedra, a la altura de las copas.",
    story:
      "La misma pieza a lo largo de la mesa: rosa antigua, eucalipto, hiedra. Nadie come detrás de un centro de hotel.\n\nPara el presupuesto: número de mesas, largo del mantel y si es claro u oscuro. El montaje, si lo hay, se escribe aparte.",
    stems: ["Rosa antigua", "Eucalipto", "Hiedra"],
    occasion: "Convite de boda o comida de bautizo.",
    image: "/photos/mesa-banquete.jpg",
    alt: "Mesa de banquete con centros bajos de rosa y verde entre las copas",
  },
];

export const homeSlugs = ["ramo-alba", "ramo-clarita", "ramo-lazo", "jarron-semana"];

export function getPiece(slug: string) {
  return pieces.find((piece) => piece.slug === slug);
}

export function piecesIn(group: (typeof groups)[number]) {
  return pieces.filter((piece) => piece.group === group);
}

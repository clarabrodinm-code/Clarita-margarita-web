import Image from "next/image";
import Link from "next/link";
import type { Piece } from "@/lib/catalog";
import { ContactButton } from "./contact-button";

export function PieceCard({ piece, featured = false }: { piece: Piece; featured?: boolean }) {
  return (
    <article className={featured ? "piece piece-featured" : "piece"}>
      <Link href={`/flores/${piece.slug}`} className={featured ? "frame ratio-32" : "frame ratio-45"}>
        <Image
          src={piece.image}
          alt={piece.alt}
          fill
          sizes={featured ? "(max-width: 800px) 100vw, 60vw" : "(max-width: 800px) 100vw, 30vw"}
        />
      </Link>
      <p className="piece-group">{piece.group}</p>
      <h3>
        <Link href={`/flores/${piece.slug}`}>{piece.name}</Link>
      </h3>
      <p>{piece.summary}</p>
      <ContactButton tipo={piece.tipo} pieza={piece.slug} />
    </article>
  );
}

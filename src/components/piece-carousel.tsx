"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { Piece } from "@/lib/catalog";
import { ContactButton } from "./contact-button";

export function PieceCarousel({
  pieces,
  label = "Propuestas para encargar",
}: {
  pieces: Piece[];
  label?: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const paused = useRef(false);
  const dragging = useRef(false);
  const moved = useRef(false);
  const startX = useRef(0);
  const startScroll = useRef(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      const el = track.current;
      if (!el || paused.current || dragging.current) return;
      const card = el.querySelector<HTMLElement>(".slide");
      if (!card) return;
      const gap = Number.parseFloat(getComputedStyle(el).columnGap || getComputedStyle(el).gap) || 16;
      const step = card.offsetWidth + gap;
      const max = el.scrollWidth - el.clientWidth;
      if (max < 8) return;
      const next = Math.min(el.scrollLeft + step, max);
      el.scrollTo({ left: next >= max - 2 ? 0 : next, behavior: "smooth" });
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  function hold() {
    paused.current = true;
  }

  function release() {
    window.setTimeout(() => {
      if (!dragging.current) paused.current = false;
    }, 1400);
  }

  return (
    <div
      className="reel"
      ref={track}
      tabIndex={0}
      aria-label={label}
      onMouseEnter={hold}
      onMouseLeave={release}
      onFocus={hold}
      onBlur={release}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        const el = track.current;
        if (!el) return;
        dragging.current = true;
        moved.current = false;
        paused.current = true;
        startX.current = event.clientX;
        startScroll.current = el.scrollLeft;
        el.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        const el = track.current;
        if (!dragging.current || !el) return;
        const dx = event.clientX - startX.current;
        if (Math.abs(dx) > 6) moved.current = true;
        el.scrollLeft = startScroll.current - dx;
      }}
      onPointerUp={() => {
        dragging.current = false;
        release();
      }}
      onPointerCancel={() => {
        dragging.current = false;
        release();
      }}
      onClickCapture={(event) => {
        if (!moved.current) return;
        event.preventDefault();
        event.stopPropagation();
        moved.current = false;
      }}
    >
      {pieces.map((piece) => (
        <article className="slide" key={piece.slug}>
          <Link href={`/flores/${piece.slug}`} className="slide-photo">
            <Image src={piece.image} alt={piece.alt} fill sizes="(max-width: 760px) 86vw, 30vw" />
          </Link>
          <div className="slide-body">
            <p className="piece-group">{piece.group}</p>
            <h3>
              <Link href={`/flores/${piece.slug}`}>{piece.name}</Link>
            </h3>
            <p className="slide-summary">{piece.summary}</p>
            <ContactButton tipo={piece.tipo} pieza={piece.slug} />
          </div>
        </article>
      ))}
    </div>
  );
}

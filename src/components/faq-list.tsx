"use client";

import { useState } from "react";

const previewCount = 3;

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const more = items.length > previewCount;
  const visible = expanded || !more ? items : items.slice(0, previewCount);

  return (
    <div className="faq-list">
      {visible.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={isOpen ? "faq-item open" : "faq-item"} key={item.q}>
            <button
              type="button"
              className="faq-q"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : index)}
            >
              <span>{item.q}</span>
              <span aria-hidden="true">{isOpen ? "–" : "+"}</span>
            </button>
            <div className="faq-panel">
              <div>
                <p>{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
      {more && !expanded ? (
        <button type="button" className="faq-more" onClick={() => setExpanded(true)}>
          Ver más
        </button>
      ) : null}
    </div>
  );
}

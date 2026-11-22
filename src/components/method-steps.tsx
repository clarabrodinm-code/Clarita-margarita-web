"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    num: "01",
    title: "Escuchamos",
    text: "Fecha, lugar, paleta y lo que no quieres. Con una nota basta para empezar.",
    scene: <Listen />,
  },
  {
    num: "02",
    title: "Proponemos",
    text: "Te decimos qué flor tiene sentido esa semana y te pasamos el presupuesto.",
    scene: <Design />,
  },
  {
    num: "03",
    title: "Componemos",
    text: "En el taller, con flor natural. El ramo tiene que estar vivo, no calcado.",
    scene: <Compose />,
  },
  {
    num: "04",
    title: "Entregamos",
    text: "Acordamos cómo llega. En una boda, también la hora de montaje si la pides.",
    scene: <Deliver />,
  },
];

export function MethodSteps() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setOn(true);
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={on ? "method is-on" : "method"} ref={ref}>
      {steps.map((step) => (
        <article key={step.num}>
          <div className="scene" aria-hidden="true">
            {step.scene}
          </div>
          <span className="num">{step.num}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </article>
      ))}
    </div>
  );
}

function Listen() {
  return (
    <svg viewBox="0 0 200 160">
      <path d="M58 62c-2-28 22-44 46-36 10 4 14 8 12 18" />
      <path d="M64 40c16-14 40-8 46 10 3 8 1 14 10 18-8 6-8 12-14 18-10 10-28 10-36-2-6-8-8-20-6-30 1-6 0-14 0-14z" />
      <path d="M78 86l-6 22M92 88l8 22" />
      <path d="M46 152c8-30 22-42 40-42 8 0 16 4 22 12" />
      <path d="M108 112c16 4 28 18 36 40" />
      <g className="arm">
        <path d="M104 114c16-10 28-28 18-48" />
        <path d="M122 70c-2 8-10 12-16 8" />
        <rect x="112" y="36" width="16" height="30" rx="3" />
        <path d="M116 44h8M120 58h.1" />
      </g>
      <path className="wave w1" d="M138 42c7 7 7 18 0 25" />
      <path className="wave w2" d="M150 34c12 12 12 32 0 44" />
    </svg>
  );
}

function Design() {
  return (
    <svg viewBox="0 0 200 160">
      <path d="M22 58c6-18 24-22 32-8 4 6 2 12 8 16-6 6-8 12-12 16-8 6-20 4-24-4-3-6-4-14-4-20z" />
      <path d="M36 80l-2 18M48 82l6 18" />
      <path d="M18 150c6-26 16-36 32-36" />
      <path d="M52 100c22-8 40-4 54 2" />
      <path d="M16 132h168" />
      <path d="M36 132v20M164 132v20" />
      <rect x="112" y="36" width="64" height="88" rx="2" />
      <g className="sketch">
        <path d="M144 112V74" />
        <path d="M144 96c-12-2-16-12-8-16" />
        <path d="M144 90c12-2 16-12 8-16" />
        <circle cx="144" cy="62" r="9" />
        <circle cx="135" cy="56" r="6" />
        <circle cx="153" cy="56" r="6" />
        <circle cx="144" cy="50" r="6" />
        <circle className="wine" cx="144" cy="60" r="3" />
      </g>
      <g className="pencil">
        <path d="M96 108l40-40" />
        <path className="rose" d="M132 64l10 4-8 7z" />
      </g>
    </svg>
  );
}

function Compose() {
  return (
    <svg viewBox="0 0 200 160">
      <g className="hand-l">
        <path d="M4 150c22-8 34-22 40-34" />
        <path d="M22 154c16-12 30-28 38-40" />
        <path d="M44 116c6-8 18-12 28-4 4 4 6 12 2 16" />
        <path d="M52 108c-1-16 4-28 10-30 4 6 2 18 2 28" />
        <path d="M66 104c0-18 6-30 12-32 4 6 2 18 1 30" />
        <path d="M80 108c1-14 6-24 11-24 4 5 2 14 1 22" />
        <path d="M90 118c8-2 14 4 12 12" />
      </g>
      <g className="hand-r">
        <path d="M196 150c-22-8-34-22-40-34" />
        <path d="M178 154c-16-12-30-28-38-40" />
        <path d="M156 116c-6-8-18-12-28-4-4 4-6 12-2 16" />
        <path d="M148 108c1-16-4-28-10-30-4 6-2 18-2 28" />
        <path d="M134 104c0-18-6-30-12-32-4 6-2 18-1 30" />
        <path d="M120 108c-1-14-6-24-11-24-4 5-2 14-1 22" />
        <path d="M110 118c-8-2-14 4-12 12" />
      </g>
      <g className="stem-l">
        <path d="M86 126l6-36" />
        <path className="leaf" d="M90 104c-10 0-12-10-4-12" />
        <circle className="rose" cx="88" cy="78" r="8" />
      </g>
      <g className="stem-c">
        <path d="M100 130V70" />
        <path className="leaf" d="M100 96c12-1 14-12 5-14" />
        <circle className="wine" cx="100" cy="56" r="10" />
        <circle className="ink" cx="100" cy="56" r="3" />
      </g>
      <g className="stem-r">
        <path d="M114 126l-6-34" />
        <path className="leaf" d="M110 102c10 0 12-10 4-12" />
        <circle className="rose" cx="112" cy="80" r="7" />
      </g>
    </svg>
  );
}

function Deliver() {
  return (
    <svg viewBox="0 0 280 150">
      <path className="road" d="M6 122h268" />
      <g className="van">
        <path d="M62 34h108v60H62z" />
        <path d="M170 46h32l28 22v26h-60z" />
        <path d="M178 54h22l16 14v4h-38z" />
        <path d="M196 78v16" />
        <path d="M204 90h7" />
        <path d="M222 86h6" />
        <path d="M220 58c8-2 12 4 8 10" />
        <image
          href="/brand/m.png"
          x="74"
          y="46"
          width="42"
          height="25"
          style={{ filter: "brightness(0) invert(1)" }}
        />
        <path d="M132 84v-20" />
        <path className="leaf" d="M132 74c-10-1-12-10-4-12" />
        <path className="leaf" d="M132 72c10-1 12-10 4-12" />
        <circle className="rose" cx="122" cy="58" r="7" />
        <circle className="wine" cx="132" cy="50" r="8" />
        <circle className="ink" cx="132" cy="50" r="2.4" />
        <circle className="rose" cx="143" cy="60" r="6" />
        <g className="wheel">
          <circle cx="98" cy="102" r="14" />
          <circle className="ink" cx="98" cy="102" r="3.5" />
          <path d="M98 89v26M85 102h26M89 93l18 18M89 111l18-18" />
        </g>
        <g className="wheel">
          <circle cx="196" cy="102" r="14" />
          <circle className="ink" cx="196" cy="102" r="3.5" />
          <path d="M196 89v26M183 102h26M187 93l18 18M187 111l18-18" />
        </g>
      </g>
    </svg>
  );
}

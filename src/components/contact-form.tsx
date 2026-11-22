"use client";

import { FormEvent, useState } from "react";
import { getPiece, tipos, type Tipo } from "@/lib/catalog";

const messages: Record<string, string> = {
  nombre: "Escribe tu nombre.",
  telefono: "Escribe un teléfono con el que podamos llamarte.",
  correo: "Escribe un correo válido.",
  tipo: "Elige el tipo de encargo.",
  fecha: "Indica la fecha del evento o de la entrega.",
  mensaje: "Cuéntanos el encargo en unas líneas.",
  guardar: "No se ha podido guardar la nota. Prueba otra vez.",
};

const allowed = new Set(tipos.map((item) => item.value));

export function ContactForm({
  tipo = "",
  pieza = "",
  sent = false,
  errorCode = "",
}: {
  tipo?: string;
  pieza?: string;
  sent?: boolean;
  errorCode?: string;
}) {
  const known = pieza ? getPiece(pieza) : undefined;
  const piezaLabel = known?.name || pieza;
  const initialTipo = allowed.has(tipo as Tipo) ? tipo : "";
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "err">(sent ? "ok" : "idle");
  const [error, setError] = useState(messages[errorCode] || "");
  const [nombre, setNombre] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setNombre(String(data.nombre || "").trim());
    setStatus("sending");
    setError("");
    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!response.ok || !json.ok) {
        setStatus("err");
        setError(messages[json.error || ""] || "No se ha podido enviar. Prueba otra vez.");
        return;
      }
      setStatus("ok");
    } catch {
      setStatus("err");
      setError("No se ha podido enviar. Revisa la conexión y prueba otra vez.");
    }
  }

  if (status === "ok") {
    return (
      <div className="success" role="status">
        <p className="kicker">Nota recibida</p>
        <h2>{nombre ? `Gracias, ${nombre}.` : "Gracias."} Ya está en el taller.</h2>
        <p>
          Hemos registrado tu mensaje. Te respondemos en el teléfono o el correo que has dejado para concretar flores,
          fecha y entrega.
        </p>
      </div>
    );
  }

  return (
    <form className="order-form" method="post" action="/api/contacto" onSubmit={onSubmit}>
      {piezaLabel ? (
        <p className="proposal">
          Propuesta: <strong>{piezaLabel}</strong>
          <input type="hidden" name="pieza" value={known?.slug || piezaLabel} />
        </p>
      ) : null}
      <div className="hp" aria-hidden="true">
        <label htmlFor="company">Empresa</label>
        <input id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-grid">
        <label className="field">
          Nombre
          <input name="nombre" autoComplete="name" required maxLength={80} />
        </label>
        <label className="field">
          Teléfono
          <input name="telefono" type="tel" autoComplete="tel" required maxLength={30} inputMode="tel" />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={120} />
        </label>
        <label className="field">
          Tipo de encargo
          <select name="tipo" required defaultValue={initialTipo}>
            <option value="">Elige un tipo</option>
            {tipos.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          Fecha del evento o de la entrega
          <input name="fecha" type="date" required />
        </label>
        <label className="field wide">
          Mensaje
          <textarea
            name="mensaje"
            required
            minLength={10}
            maxLength={2000}
            placeholder="Lugar, cuántas mesas o ramos, colores que te gustan y los que no."
          />
        </label>
      </div>
      {error ? (
        <p className="form-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="btn" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Enviando…" : "Contacta con nosotros"}
      </button>
    </form>
  );
}

import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getPiece, tipos, type Tipo } from "@/lib/catalog";
import { notifyEnquiry } from "@/lib/mail";

export const runtime = "nodejs";

const file = path.join(process.cwd(), "data", "mensajes.json");
const allowed = new Set<string>(tipos.map((item) => item.value));

function line(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function text(value: unknown, max: number) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/[^\S\n]+/g, " ")
    .trim()
    .slice(0, max);
}

function validDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

async function readList() {
  try {
    const raw = await readFile(file, "utf8");
    const data = JSON.parse(raw) as unknown;
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  const asJson = contentType.includes("application/json");
  let raw: Record<string, string> = {};

  try {
    if (asJson) {
      const body = (await request.json()) as Record<string, unknown>;
      raw = Object.fromEntries(Object.entries(body).map(([key, value]) => [key, String(value ?? "")]));
    } else {
      const form = await request.formData();
      raw = Object.fromEntries(Array.from(form.entries()).map(([key, value]) => [key, String(value)]));
    }
  } catch {
    return reply(request, asJson, false, "guardar");
  }

  if (line(raw.company, 80)) {
    return reply(request, asJson, true);
  }

  const nombre = line(raw.nombre, 80);
  const telefono = line(raw.telefono, 30);
  const email = line(raw.email, 120).toLowerCase();
  const tipo = line(raw.tipo, 20);
  const fecha = line(raw.fecha, 10);
  const mensaje = text(raw.mensaje, 2000);
  const piezaRaw = line(raw.pieza, 80);
  const digits = telefono.replace(/\D/g, "");

  if (nombre.length < 2) return reply(request, asJson, false, "nombre");
  if (digits.length < 9 || digits.length > 15) return reply(request, asJson, false, "telefono");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return reply(request, asJson, false, "correo");
  if (!allowed.has(tipo)) return reply(request, asJson, false, "tipo");
  if (!validDate(fecha)) return reply(request, asJson, false, "fecha");
  if (mensaje.length < 10) return reply(request, asJson, false, "mensaje");

  const known = getPiece(piezaRaw);
  const entry = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    nombre,
    telefono,
    email,
    tipo: tipo as Tipo,
    fecha,
    mensaje,
    pieza: piezaRaw,
    piezaNombre: known?.name || "",
  };

  let saved = false;
  try {
    await mkdir(path.dirname(file), { recursive: true });
    const list = await readList();
    list.push(entry);
    await writeFile(file, JSON.stringify(list, null, 2), "utf8");
    saved = true;
  } catch {
    saved = false;
  }

  const tipoLabel = tipos.find((item) => item.value === entry.tipo)?.label || entry.tipo;
  let mailed = false;
  try {
    mailed = await notifyEnquiry({ ...entry, tipo: tipoLabel });
  } catch {
    console.error("contact mail failed");
  }

  if (!saved && !mailed) return reply(request, asJson, false, "guardar");
  return reply(request, asJson, true);
}

function reply(request: Request, asJson: boolean, ok: boolean, error?: string) {
  if (!asJson) {
    const back = new URL("/contacto", request.url);
    if (ok) back.searchParams.set("enviado", "1");
    else back.searchParams.set("error", error || "guardar");
    return NextResponse.redirect(back, 303);
  }
  if (!ok) return NextResponse.json({ ok: false, error: error || "guardar" }, { status: 400 });
  return NextResponse.json({ ok: true });
}

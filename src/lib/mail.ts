import nodemailer from "nodemailer";

type Enquiry = {
  nombre: string;
  telefono: string;
  email: string;
  tipo: string;
  fecha: string;
  mensaje: string;
  piezaNombre: string;
};

export function mailReady() {
  return Boolean(
    process.env.CONTACT_TO &&
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS,
  );
}

export async function notifyEnquiry(entry: Enquiry) {
  const to = process.env.CONTACT_TO?.trim();
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!to || !host || !user || !pass) return false;

  const fromName = process.env.CONTACT_FROM_NAME?.trim() || "Clarita";
  const lines = [
    "Ha llegado una consulta nueva para Clarita Margarita.",
    "",
    `Nombre: ${entry.nombre}`,
    `Teléfono: ${entry.telefono}`,
    `Email: ${entry.email}`,
    `Tipo de encargo: ${entry.tipo}`,
    `Fecha: ${entry.fecha}`,
  ];
  if (entry.piezaNombre) lines.push(`Propuesta: ${entry.piezaNombre}`);
  lines.push("", "Mensaje:", entry.mensaje);

  const transporter = nodemailer.createTransport({
    host,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user, pass },
  });

  await transporter.sendMail({
    from: { name: fromName, address: user },
    to,
    replyTo: entry.email,
    subject: `Nueva consulta para Clarita Margarita — ${entry.nombre}`,
    text: lines.join("\n"),
  });

  return true;
}

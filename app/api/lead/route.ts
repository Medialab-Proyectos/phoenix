import { NextResponse } from "next/server"
import { Redis } from "@upstash/redis"
import { Resend } from "resend"

export const runtime = "nodejs"

// Cliente de Vercel KV / Upstash. Acepta las variables de cualquiera de las
// dos integraciones (Vercel KV usa el prefijo KV_, Upstash directo usa UPSTASH_).
const redisUrl = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL
const redisToken = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN

const redis =
  redisUrl && redisToken ? new Redis({ url: redisUrl, token: redisToken }) : null

// Clave donde se acumulan los leads (lista de más nuevo a más viejo).
const LEADS_KEY = "leads"

// --- Correo (best-effort, opcional) ---
const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null
const LEAD_TO = process.env.LEAD_EMAIL_TO ?? "cbenavides@megalogic-phoenix.com"
const LEAD_FROM = process.env.LEAD_EMAIL_FROM ?? "Phoenix Leads <onboarding@resend.dev>"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

type Lead = {
  id: string
  createdAt: string
  nombre: string
  empresa: string
  correo: string
  telefono: string
  pais: string
  cargo: string
  tecnicos: string
  mensaje: string
}

async function sendEmail(lead: Lead) {
  if (!resend) return
  const rows: [string, string][] = [
    ["Nombre", lead.nombre],
    ["Empresa", lead.empresa],
    ["Correo", lead.correo],
    ["Teléfono", lead.telefono],
    ["País", lead.pais],
    ["Cargo", lead.cargo],
    ["Técnicos en campo", lead.tecnicos],
    ["Mensaje", lead.mensaje],
  ]
  const html = `
    <h2>Nuevo lead desde el sitio Phoenix</h2>
    <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 12px;font-weight:bold">${label}</td><td style="padding:4px 12px">${
              escapeHtml(value) || "—"
            }</td></tr>`,
        )
        .join("")}
    </table>
  `
  try {
    const { error } = await resend.emails.send({
      from: LEAD_FROM,
      to: LEAD_TO,
      replyTo: lead.correo,
      subject: `Nuevo lead: ${lead.nombre}${lead.empresa ? ` (${lead.empresa})` : ""}`,
      html,
    })
    if (error) console.error("Resend error (ignorado):", error)
  } catch (err) {
    console.error("Envío de correo falló (ignorado):", err)
  }
}

export async function POST(request: Request) {
  if (!redis) {
    return NextResponse.json(
      { error: "Falta configurar la base de datos (KV_REST_API_URL / KV_REST_API_TOKEN)" },
      { status: 500 },
    )
  }

  let data: Record<string, string>
  try {
    const body = await request.json()
    // Solo strings y con largo acotado
    data = Object.fromEntries(
      Object.entries(body ?? {})
        .filter(([, v]) => typeof v === "string")
        .map(([k, v]) => [k, (v as string).slice(0, 2000)]),
    )
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 })
  }

  const lead: Lead = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    nombre: (data.nombre ?? "").trim(),
    empresa: (data.empresa ?? "").trim(),
    correo: (data.correo ?? "").trim(),
    telefono: (data.telefono ?? "").trim(),
    pais: (data.pais ?? "").trim(),
    cargo: (data.cargo ?? data.puesto ?? "").trim(),
    tecnicos: (data.tecnicos ?? "").trim(),
    mensaje: (data.mensaje ?? "").trim(),
  }

  if (!lead.nombre || !lead.correo) {
    return NextResponse.json(
      { error: "Nombre y correo son obligatorios" },
      { status: 400 },
    )
  }

  try {
    // Guarda el lead al inicio de la lista (más reciente primero).
    await redis.lpush(LEADS_KEY, JSON.stringify(lead))
  } catch (err) {
    console.error("No se pudo guardar el lead en KV:", err)
    return NextResponse.json({ error: "No se pudo guardar tu registro" }, { status: 502 })
  }

  // El correo es un extra: si falla, el lead ya quedó guardado.
  await sendEmail(lead)

  return NextResponse.json({ ok: true })
}

// GET /api/lead?token=XXX  → lista los leads guardados (protegido).
export async function GET(request: Request) {
  const adminToken = process.env.LEADS_ADMIN_TOKEN
  const token = new URL(request.url).searchParams.get("token")

  if (!adminToken || token !== adminToken) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 })
  }
  if (!redis) {
    return NextResponse.json({ error: "Base de datos no configurada" }, { status: 500 })
  }

  const raw = await redis.lrange<Lead | string>(LEADS_KEY, 0, -1)
  const leads = raw.map((item) => (typeof item === "string" ? JSON.parse(item) : item))

  return NextResponse.json({ count: leads.length, leads })
}

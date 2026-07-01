import { NextResponse } from "next/server"
import { Resend } from "resend"

export const runtime = "nodejs"

const resend = new Resend(process.env.RESEND_API_KEY)

// A donde llegan los leads. Configurable por env; por defecto el correo del negocio.
const LEAD_TO = process.env.LEAD_EMAIL_TO ?? "hlacava@megalogic-phoenix.com"
// Remitente. Debe pertenecer a un dominio verificado en Resend.
// Mientras no verifiques megalogic-phoenix.com usa el sandbox de Resend.
const LEAD_FROM = process.env.LEAD_EMAIL_FROM ?? "Phoenix Leads <onboarding@resend.dev>"

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

export async function POST(request: Request) {
  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json(
      { error: "Falta configurar RESEND_API_KEY" },
      { status: 500 },
    )
  }

  let data: Record<string, string>
  try {
    data = await request.json()
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 })
  }

  const nombre = (data.nombre ?? "").trim()
  const empresa = (data.empresa ?? "").trim()
  const correo = (data.correo ?? "").trim()
  const telefono = (data.telefono ?? "").trim()
  const pais = (data.pais ?? "").trim()
  const puesto = (data.puesto ?? "").trim()
  const mensaje = (data.mensaje ?? "").trim()

  if (!nombre || !correo) {
    return NextResponse.json(
      { error: "Nombre y correo son obligatorios" },
      { status: 400 },
    )
  }

  const rows: [string, string][] = [
    ["Nombre", nombre],
    ["Empresa", empresa],
    ["Correo", correo],
    ["Teléfono", telefono],
    ["País", pais],
    ["Puesto", puesto],
    ["Mensaje", mensaje],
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
      replyTo: correo,
      subject: `Nuevo lead: ${nombre}${empresa ? ` (${empresa})` : ""}`,
      html,
    })

    if (error) {
      console.error("Resend error:", error)
      return NextResponse.json(
        { error: error.message ?? "No se pudo enviar" },
        { status: 502 },
      )
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Lead send failed:", err)
    const message = err instanceof Error ? err.message : "No se pudo enviar"
    return NextResponse.json({ error: message }, { status: 502 })
  }
}

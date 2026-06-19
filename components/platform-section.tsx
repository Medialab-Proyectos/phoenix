import {
  Workflow,
  Map,
  QrCode,
  Boxes,
  ShieldCheck,
  BarChart3,
  Bot,
  PenTool,
  Camera,
  Plug,
} from "lucide-react"
import { Reveal } from "@/components/reveal"

const modules = [
  {
    icon: Map,
    title: "Monitor de cuadrillas en tiempo real",
    text: "Mapa interactivo con la última posición de cada técnico y órdenes pendientes, en curso, finalizadas y vencidas. Alertas visuales y sonoras, ideal para videowalls.",
    span: "lg:col-span-2 lg:row-span-2",
    accent: true,
  },
  {
    icon: Workflow,
    title: "Órdenes de trabajo",
    text: "Instalaciones, reparaciones, relevamientos y traslados con historial de estados auditable.",
  },
  {
    icon: Bot,
    title: "Asignación automática",
    text: "Distribuye órdenes por zona, cupos y tipo de trabajo generando rutas diarias optimizadas.",
  },
  {
    icon: QrCode,
    title: "Lectura QR y series",
    text: "Validación rápida de QR y números de serie con la cámara para trazar cada equipo.",
  },
  {
    icon: Camera,
    title: "Evidencia con GPS",
    text: "Fotos del antes y después con marca de agua de fecha, hora y coordenadas.",
  },
  {
    icon: PenTool,
    title: "Firma digital del cliente",
    text: "Aceptación del usuario receptor firmada directamente sobre la pantalla del dispositivo.",
  },
  {
    icon: Boxes,
    title: "Inventarios y bodegas",
    text: "Stock en tiempo real, bodega virtual por cuadrilla, pedidos con aprobación y reservas.",
  },
  {
    icon: BarChart3,
    title: "KPIs y estadísticas",
    text: "Rankings, tiempos promedio, reincidencias y reportes automáticos por correo.",
  },
  {
    icon: ShieldCheck,
    title: "Seguridad y auditoría",
    text: "Roles y perfiles, cifrado SSL/TLS, bloqueo por intentos y rastro de auditoría.",
  },
  {
    icon: Plug,
    title: "Integración (API)",
    text: "Web Services con tokens para conectar con el CRM y ERP de la operadora.",
  },
]

export function PlatformSection() {
  return (
    <section id="plataforma" className="relative overflow-hidden bg-[#0b0a10] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="ember-glow animate-aurora absolute -top-20 right-0 h-[420px] w-[420px] opacity-60" />
        <div className="ember-glow animate-aurora absolute bottom-0 left-[-8%] h-[360px] w-[360px] opacity-40 [animation-delay:-7s]" />
      </div>

      <div className="section-shell relative">
        <Reveal className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#ffb15c]">La plataforma</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl">
            Una sola plataforma para todo el ciclo de campo.
          </h2>
          <p className="mt-4 leading-7 text-white/65">
            Multiempresa, multimoneda y multiárea. Portal web responsive para supervisión y backoffice, más una app
            móvil nativa para los instaladores.
          </p>
        </Reveal>

        <div className="mt-12 grid auto-rows-[1fr] gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map((m, i) => (
            <Reveal
              key={m.title}
              delay={(i % 4) * 70}
              className={cnBento(m.span)}
            >
              <div
                className={`card-lift group flex h-full flex-col rounded-3xl border p-6 ${
                  m.accent
                    ? "border-[#f25a1d]/30 bg-gradient-to-br from-[#1a1118] to-[#120f17]"
                    : "border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/[0.07]"
                }`}
              >
                <div
                  className={`flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:-translate-y-0.5 ${
                    m.accent ? "bg-gradient-to-br from-[#ff8a3d] to-[#e0410d] text-white" : "bg-white/8 text-[#ffb15c]"
                  }`}
                >
                  <m.icon className={m.accent ? "size-6" : "size-5"} />
                </div>
                <h3 className={`mt-5 font-bold leading-tight ${m.accent ? "text-2xl" : "text-lg"}`}>{m.title}</h3>
                <p className={`mt-2 leading-7 text-white/60 ${m.accent ? "text-base" : "text-sm"}`}>{m.text}</p>
                {m.accent && (
                  <div className="mt-auto flex items-center gap-2 pt-6 text-sm text-white/50">
                    <span className="live-dot size-2 rounded-full bg-emerald-400" />
                    Refresco automático para centros de monitoreo
                  </div>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function cnBento(span?: string) {
  return span ? span : ""
}

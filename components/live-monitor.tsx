"use client"

import { useEffect, useRef, useState } from "react"
import { CheckCircle2, Camera, PenTool, MapPin, Signal } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * Simulación del monitor de cuadrillas de Phoenix: mapa vivo, cuadrillas en
 * ruta, órdenes que se cierran y KPIs que se actualizan. Datos de ejemplo.
 */

type Status = "pendiente" | "curso" | "cerrada" | "vencida"

type Order = { id: number; x: number; y: number; status: Status }

const statusColor: Record<Status, string> = {
  pendiente: "#ffb800",
  curso: "#38bdf8",
  cerrada: "#3e9479",
  vencida: "#ff2b01",
}

const initialOrders: Order[] = [
  { id: 4521, x: 92, y: 70, status: "curso" },
  { id: 4522, x: 238, y: 46, status: "pendiente" },
  { id: 4523, x: 330, y: 130, status: "curso" },
  { id: 4524, x: 160, y: 182, status: "pendiente" },
  { id: 4525, x: 64, y: 214, status: "vencida" },
  { id: 4526, x: 286, y: 226, status: "pendiente" },
  { id: 4527, x: 372, y: 52, status: "cerrada" },
  { id: 4528, x: 200, y: 112, status: "cerrada" },
]

// Rutas de las cuadrillas (coordenadas del viewBox 420x270)
const routes = [
  { id: "C-04", d: "M20 70 H150 V182 H250", dur: "14s", color: "#ff6f01" },
  { id: "C-07", d: "M400 130 H330 V46 H200", dur: "17s", color: "#ff8a00" },
  { id: "C-11", d: "M40 250 V214 H200 V112 H300", dur: "19s", color: "#ffb800" },
  { id: "C-02", d: "M260 260 V226 H380 V130", dur: "13s", color: "#ff2b01" },
]

const techs = ["Daniel R.", "Laura G.", "Andrés P.", "María C.", "Jorge L.", "Paola V."]
const jobs = ["Instalación de fibra", "Reparación", "Traslado", "Relevamiento", "Instalación 10 MEGAS"]

type FeedItem = { key: number; order: number; tech: string; job: string; time: string }

function nowLabel() {
  return new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
}

export function LiveMonitor() {
  const reduce = useReducedMotion()
  const [orders, setOrders] = useState(initialOrders)
  const [closedToday, setClosedToday] = useState(128)
  const [flash, setFlash] = useState<number | null>(null)
  const [feed, setFeed] = useState<FeedItem[]>([
    { key: 0, order: 4528, tech: "Laura G.", job: "Instalación de fibra", time: "" },
  ])
  const [clock, setClock] = useState("")
  const tick = useRef(0)
  const ordersRef = useRef(initialOrders)

  useEffect(() => {
    setClock(nowLabel())
    setFeed((f) => f.map((i) => ({ ...i, time: nowLabel() })))
    if (reduce) return

    const id = window.setInterval(() => {
      tick.current += 1
      const n = tick.current
      setClock(nowLabel())

      const next = ordersRef.current.map((o) => ({ ...o }))
      // Una orden "en curso" se cierra
      const open = next.filter((o) => o.status === "curso")
      const target = open[n % Math.max(open.length, 1)]
      if (target) {
        target.status = "cerrada"
        setFlash(target.id)
        setClosedToday((c) => c + 1)
        setFeed((f) =>
          [
            { key: n, order: target.id, tech: techs[n % techs.length], job: jobs[n % jobs.length], time: nowLabel() },
            ...f,
          ].slice(0, 3),
        )
      }
      // Una pendiente pasa a "en curso" y una cerrada vuelve a entrar como orden nueva
      const pending = next.find((o) => o.status === "pendiente")
      if (pending) pending.status = "curso"
      const recycled = next.filter((o) => o.status === "cerrada" && o.id !== target?.id)
      if (recycled.length > 3) {
        recycled[0].status = "pendiente"
        recycled[0].id += 10
      }
      ordersRef.current = next
      setOrders(next)
    }, 3200)

    return () => window.clearInterval(id)
  }, [reduce])

  useEffect(() => {
    if (flash === null) return
    const t = window.setTimeout(() => setFlash(null), 1800)
    return () => window.clearTimeout(t)
  }, [flash])

  const counts = orders.reduce(
    (acc, o) => ({ ...acc, [o.status]: acc[o.status] + 1 }),
    { pendiente: 0, curso: 0, cerrada: 0, vencida: 0 } as Record<Status, number>,
  )

  return (
    <div className="relative overflow-hidden rounded-[26px] border border-white/10 bg-ink-2/90 shadow-[0_40px_120px_-30px_rgba(255,111,1,0.45)] backdrop-blur">
      {/* Barra superior */}
      <div className="flex items-center justify-between border-b border-white/8 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </span>
          <p className="ml-2 text-xs font-bold text-white/85">Monitor de cuadrillas</p>
        </div>
        <div className="flex items-center gap-2 text-[11px] font-semibold text-white/60">
          <span className="live-dot size-2 rounded-full bg-emerald" />
          En vivo
          <span className="tabular-nums text-white/40" suppressHydrationWarning>
            {clock}
          </span>
        </div>
      </div>

      {/* Mapa */}
      <div className="relative">
        <svg viewBox="0 0 420 270" className="block h-auto w-full" role="img" aria-label="Mapa de ejemplo con cuadrillas en ruta y órdenes de trabajo">
          <defs>
            <pattern id="lm-grid" width="14" height="14" patternUnits="userSpaceOnUse">
              <path d="M14 0H0V14" fill="none" stroke="rgba(255,255,255,0.035)" strokeWidth="1" />
            </pattern>
            <radialGradient id="lm-glow">
              <stop offset="0%" stopColor="#3e9479" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#3e9479" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="420" height="270" fill="#191a1d" />
          <rect width="420" height="270" fill="url(#lm-grid)" />
          {/* Manzanas */}
          {[
            [30, 18, 100, 38],
            [170, 14, 50, 22],
            [250, 66, 66, 46],
            [30, 88, 100, 76],
            [170, 130, 60, 36],
            [222, 140, 50, 70],
            [320, 160, 80, 48],
            [100, 228, 140, 30],
            [340, 76, 64, 34],
          ].map(([x, y, w, h], i) => (
            <rect key={i} x={x} y={y} width={w} height={h} rx="6" fill="rgba(255,255,255,0.035)" />
          ))}
          {/* Río */}
          <path d="M0 160 C 60 150, 90 175, 140 168 S 200 150, 230 120" fill="none" stroke="rgba(56,189,248,0.12)" strokeWidth="10" strokeLinecap="round" />
          {/* Calles */}
          <g stroke="rgba(255,255,255,0.09)" strokeWidth="7" strokeLinecap="round" fill="none">
            <path d="M0 70 H420" />
            <path d="M0 214 H420" />
            <path d="M150 0 V270" />
            <path d="M330 0 V270" />
            <path d="M200 46 V214" />
            <path d="M200 112 H330" />
            <path d="M250 182 V270" />
            <path d="M0 250 H420" />
          </g>

          {/* Rutas de cuadrillas */}
          {routes.map((r) => (
            <path key={r.id} d={r.d} fill="none" stroke={r.color} strokeOpacity="0.35" strokeWidth="2" className="data-flow" />
          ))}

          {/* Órdenes */}
          {orders.map((o) => (
            <g key={`${o.id}-${o.x}`} transform={`translate(${o.x} ${o.y})`}>
              {flash === o.id && <circle r="26" fill="url(#lm-glow)" />}
              {(o.status === "vencida" || flash === o.id) && (
                <circle r="7" fill="none" stroke={statusColor[o.status]} strokeWidth="2" className="ping-ring" style={{ transformOrigin: "center", transformBox: "fill-box" }} />
              )}
              <circle r="6.5" fill={statusColor[o.status]} style={{ transition: "fill 0.5s ease" }} />
              <circle r="2.4" fill="#191a1d" />
            </g>
          ))}

          {/* Cuadrillas en movimiento */}
          {routes.map((r, i) => (
            <g key={`crew-${r.id}`}>
              <g>
                <circle r="9" fill={r.color} fillOpacity="0.22" />
                <circle r="5" fill={r.color} stroke="#fff" strokeWidth="1.6" />
                {!reduce && (
                  <animateMotion dur={r.dur} repeatCount="indefinite" path={r.d} keyPoints="0;1;0" keyTimes="0;0.5;1" calcMode="linear" begin={`-${i * 2}s`} />
                )}
              </g>
            </g>
          ))}
        </svg>

        {/* Leyenda */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          {(
            [
              ["pendiente", "Pendientes"],
              ["curso", "En curso"],
              ["cerrada", "Cerradas"],
              ["vencida", "Vencidas"],
            ] as const
          ).map(([k, label]) => (
            <span key={k} className="glass-dark inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-[10px] font-semibold text-white/80">
              <span className="size-1.5 rounded-full" style={{ background: statusColor[k] }} />
              {label}
              <span className="tabular-nums text-white/50">{counts[k]}</span>
            </span>
          ))}
        </div>

        {/* Toast de cierre */}
        <div className="pointer-events-none absolute right-3 bottom-3 left-3 sm:right-auto sm:w-[270px]">
          {feed[0] && (
            <div key={feed[0].key} className="pop-in glass-dark rounded-2xl p-3 shadow-2xl">
              <div className="flex items-start gap-2.5">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-emerald/20 text-emerald-light">
                  <CheckCircle2 className="size-4.5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-white">Orden {feed[0].order} cerrada</p>
                  <p className="truncate text-[11px] text-white/60">
                    {feed[0].job} · {feed[0].tech}
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1 text-[10px] font-semibold text-white/70">
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-0.5">
                      <Camera className="size-3" /> Evidencia
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-0.5">
                      <PenTool className="size-3" /> Firma
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-white/8 px-1.5 py-0.5">
                      <MapPin className="size-3" /> GPS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-3 divide-x divide-white/8 border-t border-white/8">
        <Kpi label="Cerradas hoy" value={closedToday.toString()} accent />
        <Kpi label="Sin señal, sincronizando" value="3" icon />
        <Kpi label="Cuadrillas activas" value="24" />
      </div>
      <p className="border-t border-white/5 px-4 py-2 text-[10px] text-white/35">Vista de ejemplo con datos de muestra</p>
    </div>
  )
}

function Kpi({ label, value, accent, icon }: { label: string; value: string; accent?: boolean; icon?: boolean }) {
  return (
    <div className="px-3 py-3 sm:px-4">
      <p className={`flex items-center gap-1.5 text-lg font-extrabold tabular-nums sm:text-xl ${accent ? "text-fire" : "text-white"}`}>
        {icon && <Signal className="size-4 text-fire-yellow" />}
        <span key={value} className={accent ? "pop-in inline-block" : undefined}>
          {value}
        </span>
      </p>
      <p className="mt-0.5 text-[10px] leading-tight text-white/50 sm:text-[11px]">{label}</p>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import { Camera, CheckCircle2, CircleCheck, Clock4, Filter, MapPin, PenTool, Play, TriangleAlert } from "lucide-react"
import { BackofficeFrame } from "@/components/backoffice-frame"
import { MonitorMap, statusColor, type MonitorOrder, type OrderStatus } from "@/components/monitor-map"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * Monitor de cuadrillas como en el backoffice real de Phoenix: mapa real,
 * cuadrillas en ruta, órdenes que se cierran y contadores por estado. Datos de ejemplo.
 */

const initialOrders: MonitorOrder[] = [
  { id: 4521, status: "curso" },
  { id: 4522, status: "pendiente" },
  { id: 4523, status: "curso" },
  { id: 4524, status: "pendiente" },
  { id: 4525, status: "vencida" },
  { id: 4526, status: "pendiente" },
  { id: 4527, status: "cerrada" },
  { id: 4528, status: "cerrada" },
  { id: 4529, status: "pendiente" },
  { id: 4530, status: "curso" },
]

// Totales del día (el mapa muestra solo una zona)
const base: Record<OrderStatus, number> = { pendiente: 42, curso: 15, cerrada: 120, vencida: 2 }

const techs = ["Daniel R.", "Laura G.", "Andrés P.", "María C.", "Jorge L.", "Paola V."]
const jobs = ["Instalación de fibra", "Reparación", "Traslado", "Relevamiento", "Instalación 10 MEGAS"]

type FeedItem = { key: number; order: number; tech: string; job: string }

export function LiveMonitor() {
  const reduce = useReducedMotion()
  const [orders, setOrders] = useState(initialOrders)
  const [flash, setFlash] = useState<number | null>(null)
  const [feed, setFeed] = useState<FeedItem | null>({ key: 0, order: 4528, tech: "Laura G.", job: "Instalación de fibra" })
  const [clock, setClock] = useState("")
  const tick = useRef(0)
  const ordersRef = useRef(initialOrders)

  useEffect(() => {
    const now = () => new Date().toLocaleTimeString("es-MX", { hour: "2-digit", minute: "2-digit" })
    setClock(now())
    if (reduce) return

    const id = window.setInterval(() => {
      tick.current += 1
      const n = tick.current
      setClock(now())

      const next = ordersRef.current.map((o) => ({ ...o }))
      const open = next.filter((o) => o.status === "curso")
      const target = open[n % Math.max(open.length, 1)]
      if (target) {
        target.status = "cerrada"
        setFlash(target.id)
        setFeed({ key: n, order: target.id, tech: techs[n % techs.length], job: jobs[n % jobs.length] })
      }
      const pending = next.find((o) => o.status === "pendiente")
      if (pending) pending.status = "curso"
      const recycled = next.filter((o) => o.status === "cerrada" && o.id !== target?.id)
      if (recycled.length > 3) {
        recycled[0].status = "pendiente"
        recycled[0].id += 10
      }
      ordersRef.current = next
      setOrders(next)
    }, 3400)

    return () => window.clearInterval(id)
  }, [reduce])

  useEffect(() => {
    if (flash === null) return
    const t = window.setTimeout(() => setFlash(null), 1800)
    return () => window.clearTimeout(t)
  }, [flash])

  const closedLive = tick.current
  const counts: Record<OrderStatus, number> = {
    pendiente: base.pendiente + orders.filter((o) => o.status === "pendiente").length,
    curso: base.curso + orders.filter((o) => o.status === "curso").length,
    cerrada: base.cerrada + closedLive,
    vencida: base.vencida + orders.filter((o) => o.status === "vencida").length,
  }

  const tiles: { key: OrderStatus; label: string; icon: typeof Play }[] = [
    { key: "pendiente", label: "Pendientes", icon: Clock4 },
    { key: "curso", label: "En curso", icon: Play },
    { key: "cerrada", label: "Finalizadas", icon: CircleCheck },
    { key: "vencida", label: "Vencidas", icon: TriangleAlert },
  ]

  return (
    <div className="relative rounded-[22px] bg-[#1b1c1e] p-2.5 shadow-[0_40px_120px_-30px_rgba(255,111,1,0.5)] ring-1 ring-white/10">
      <div className="overflow-hidden rounded-[14px]">
      <BackofficeFrame
        title="Monitor de cuadrillas"
        right={
          <span className="hidden items-center gap-1 text-[8px] font-medium sm:flex">
            <span className="size-1.5 rounded-full bg-white" />
            <span className="tabular-nums" suppressHydrationWarning>
              {clock}
            </span>
          </span>
        }
      >
        <div className="relative">
          <MonitorMap orders={orders} flash={flash} animate={!reduce} />

          {/* Controles del mapa, como en el producto */}
          <div className="absolute top-3.5 left-3.5 flex overflow-hidden rounded-md bg-white text-[10px] font-semibold text-black/70 shadow-md">
            <span className="px-2.5 py-1.5 text-black">Mapa</span>
            <span className="border-l border-black/10 px-2.5 py-1.5">Satélite</span>
            <span className="flex items-center gap-1 border-l border-black/10 px-2.5 py-1.5">
              <Filter className="size-3" /> Filtros
            </span>
          </div>

          {/* Aviso de cierre */}
          {feed && (
            <div key={feed.key} className="pop-in pointer-events-none absolute bottom-3.5 left-3.5 w-[min(260px,calc(100%-28px))] rounded-xl bg-white/95 p-3 shadow-xl ring-1 ring-black/5">
              <div className="flex items-start gap-2">
                <span className="flex size-7 shrink-0 items-center justify-center rounded-lg text-white" style={{ background: statusColor.cerrada }}>
                  <CheckCircle2 className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold">Orden {feed.order} finalizada</p>
                  <p className="truncate text-[10px] text-black/55">
                    {feed.job} · {feed.tech}
                  </p>
                  <div className="mt-1 flex gap-1 text-[9px] font-semibold text-black/60">
                    <span className="inline-flex items-center gap-0.5 rounded bg-black/5 px-1 py-0.5">
                      <Camera className="size-2.5" /> Fotos
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded bg-black/5 px-1 py-0.5">
                      <PenTool className="size-2.5" /> Firma
                    </span>
                    <span className="inline-flex items-center gap-0.5 rounded bg-black/5 px-1 py-0.5">
                      <MapPin className="size-2.5" /> GPS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Contadores por estado (barra inferior del monitor real) */}
        <div className="grid grid-cols-4">
          {tiles.map((t) => (
            <div key={t.key} className="flex items-center gap-2.5 px-3 py-3 text-white sm:px-4" style={{ background: statusColor[t.key] }}>
              <t.icon className="hidden size-4 shrink-0 opacity-90 sm:block" />
              <span className="min-w-0">
                <span className="block truncate text-[8.5px] font-bold tracking-wide uppercase opacity-90 sm:text-[9px]">{t.label}</span>
                <span key={counts[t.key]} className="pop-in block text-base leading-tight font-bold tabular-nums sm:text-lg">
                  {counts[t.key]}
                </span>
              </span>
            </div>
          ))}
        </div>
      </BackofficeFrame>
      </div>
      <p className="px-2 pt-2.5 pb-0.5 text-[10px] text-white/40">Vista de ejemplo con datos de muestra · mapa real de Quito</p>
    </div>
  )
}

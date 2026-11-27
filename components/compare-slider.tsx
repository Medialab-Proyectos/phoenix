"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  CheckCircle2,
  ChevronsLeftRight,
  FileQuestion,
  MapPin,
  PenTool,
  PhoneCall,
  PhoneMissed,
  QrCode,
  StickyNote,
} from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/**
 * Comparador arrastrable: la misma orden de trabajo "antes" (papel, llamadas,
 * datos que faltan) y "con Phoenix" (todo en la misma orden, verificado).
 */
export function CompareSlider() {
  const [pos, setPos] = useState(50)
  const [touched, setTouched] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const reduce = useReducedMotion()

  // Pequeña "pista" animada hasta que la persona interactúa
  useEffect(() => {
    if (touched || reduce) return
    const el = wrap.current
    if (!el) return
    let raf = 0
    let start = 0
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const step = (t: number) => {
        if (!start) start = t
        const p = (t - start) / 1800
        if (p >= 1) {
          setPos(50)
          return
        }
        setPos(50 + Math.sin(p * Math.PI * 2) * 16)
        raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [touched, reduce])

  const setFromClientX = useCallback((x: number) => {
    const r = wrap.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.min(100, Math.max(0, ((x - r.left) / r.width) * 100)))
  }, [])

  return (
    <div
      ref={wrap}
      className="relative aspect-[3/4] w-full cursor-ew-resize touch-pan-y overflow-hidden rounded-[28px] border border-border bg-white shadow-[0_30px_80px_-40px_rgba(0,0,0,0.35)] select-none sm:aspect-[16/10]"
      onPointerDown={(e) => {
        dragging.current = true
        setTouched(true)
        ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
        setFromClientX(e.clientX)
      }}
      onPointerMove={(e) => dragging.current && setFromClientX(e.clientX)}
      onPointerUp={() => (dragging.current = false)}
      onPointerCancel={() => (dragging.current = false)}
    >
      {/* Control accesible por teclado (las flechas mueven el divisor) */}
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(pos)}
        onChange={(e) => {
          setTouched(true)
          setPos(Number(e.target.value))
        }}
        aria-label="Comparar antes y con Phoenix"
        className="peer sr-only"
      />

      {/* Con Phoenix (capa de fondo, a la derecha) */}
      <AfterPanel />

      {/* Antes (capa recortada, a la izquierda) */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <BeforePanel />
      </div>

      {/* Divisor */}
      <div className="pointer-events-none absolute inset-y-0 cursor-ew-resize peer-focus-visible:[&>div:last-child]:ring-fire" style={{ left: `${pos}%` }}>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06),0_0_24px_rgba(255,111,1,0.6)]" />
        <div className="absolute top-1/2 left-0 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-fire shadow-xl ring-4 ring-fire/20 transition-[box-shadow]">
          <ChevronsLeftRight className="size-5" />
        </div>
      </div>

      {/* Etiquetas */}
      <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-xs font-bold text-white backdrop-blur">Antes</span>
      <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-fire px-3 py-1 text-xs font-bold text-white">Con Phoenix</span>

    </div>
  )
}

function BeforePanel() {
  return (
    <div className="absolute inset-0 bg-[#efeae2] p-5 pt-14 sm:p-8 sm:pt-16">
      <div className="absolute inset-0 opacity-50 [background-image:radial-gradient(rgba(0,0,0,0.08)_1px,transparent_1px)] [background-size:14px_14px]" />
      <div className="relative grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
        {/* Planilla en papel */}
        <div className="relative rotate-[-2deg] rounded-md bg-[#fffdf6] p-4 shadow-md">
          <p className="font-mono text-[11px] font-bold tracking-wide text-black/60">PLANILLA DE TRABAJO</p>
          <div className="mt-3 space-y-2.5 font-mono text-[11px] text-black/50">
            <p>Orden: 45__ ?</p>
            <p>Técnico: ____________</p>
            <p>Cliente: <span className="line-through">D. Fernández</span> ¿?</p>
            <p>Materiales: ver foto</p>
            <p>Firma: ____________</p>
          </div>
          <div className="absolute -right-2 -bottom-3 flex size-16 rotate-12 items-center justify-center rounded-full bg-[#c9a36a]/25 text-[10px] font-bold text-black/40">café</div>
        </div>
        <div className="flex flex-col gap-3">
          <div className="rotate-[2deg] rounded-sm bg-[#fde68a] p-3 text-[12px] font-semibold text-black/70 shadow-md">
            <StickyNote className="mb-1 size-4" />
            Llamar a la cuadrilla 07 — no contesta
          </div>
          <div className="flex items-center gap-2 rounded-xl bg-white/80 p-3 text-[12px] text-black/60 shadow-sm">
            <PhoneMissed className="size-4 text-fire-red" /> 4 llamadas perdidas
          </div>
          <div className="hidden items-center gap-2 rounded-xl bg-white/80 p-3 text-[12px] text-black/60 shadow-sm sm:flex">
            <FileQuestion className="size-4 text-black/40" /> ¿La foto del empalme?
          </div>
          <div className="hidden items-center gap-2 rounded-xl bg-white/80 p-3 text-[12px] text-black/60 shadow-sm sm:flex">
            <PhoneCall className="size-4 text-black/40" /> Reporte llega en 3 días
          </div>
        </div>
      </div>
      <p className="absolute bottom-5 left-5 hidden max-w-[60%] text-sm font-bold text-black/70 sm:block sm:bottom-8 sm:left-8">
        La oficina tiene que pedir cada actualización.
      </p>
    </div>
  )
}

function AfterPanel() {
  return (
    <div className="absolute inset-0 bg-gradient-to-br from-white to-fire-soft p-5 pt-14 sm:p-8 sm:pt-16">
      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-border bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Orden de trabajo</p>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald/12 px-2 py-0.5 text-[10px] font-bold text-emerald">
              <span className="size-1.5 rounded-full bg-emerald" /> Cerrada
            </span>
          </div>
          <p className="mt-1 text-lg font-extrabold">Orden 4521</p>
          <p className="text-xs text-muted-foreground">Instalación de fibra · Daniel R. · Cuadrilla 04</p>
          <div className="relative mt-3 aspect-[16/9] overflow-hidden rounded-xl">
            <Image src="/media/evidencia-fibra.png" alt="Evidencia fotográfica de instalación de fibra" fill sizes="320px" className="object-cover" />
            <span className="absolute bottom-1.5 left-1.5 rounded-md bg-black/60 px-1.5 py-0.5 font-mono text-[9px] text-white">
              Hoy 10:42 · -0.1807, -78.4678
            </span>
          </div>
        </div>
        <div className="flex flex-col gap-2.5">
          {[
            { icon: MapPin, t: "Ubicación GPS verificada" },
            { icon: PenTool, t: "Firma del cliente registrada" },
            { icon: QrCode, t: "Serie del equipo escaneada" },
            { icon: CheckCircle2, t: "Informe enviado al cliente" },
          ].map((r, i) => (
            <div key={r.t} className={`${i > 1 ? "hidden sm:flex" : "flex"} items-center gap-2.5 rounded-xl border border-border bg-white p-3 text-[13px] font-semibold shadow-sm`}>
              <span className="flex size-7 items-center justify-center rounded-lg bg-fire-soft text-fire">
                <r.icon className="size-4" />
              </span>
              {r.t}
              <CheckCircle2 className="ml-auto size-4 text-emerald" />
            </div>
          ))}
        </div>
      </div>
      <p className="absolute right-5 bottom-5 hidden max-w-[60%] text-right sm:block text-sm font-bold text-foreground sm:right-8 sm:bottom-8">
        El avance y las fotos quedan en la misma orden.
      </p>
    </div>
  )
}

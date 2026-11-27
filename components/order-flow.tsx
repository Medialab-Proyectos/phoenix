"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Camera, Check, CheckCircle2, ClipboardList, Navigation, RefreshCw } from "lucide-react"
import { BackofficeFrame } from "@/components/backoffice-frame"
import { PinMap } from "@/components/pin-map"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * "Así se cierra una orden con Phoenix": los pasos avanzan solos (o al tocarlos)
 * y la vista de escritorio se actualiza a la vez que el celular.
 */

const steps = [
  // Estados y colores de la leyenda real del backoffice Phoenix
  { icon: ClipboardList, title: "Orden asignada", text: "La oficina asigna la orden y llega al celular del técnico.", status: "Pendiente", color: "#22a06b" },
  { icon: Navigation, title: "En camino", text: "Ves en el mapa dónde está la cuadrilla y cuándo llega.", status: "En camino", color: "#7c3aed" },
  { icon: Camera, title: "Evidencia y firma", text: "Fotos con GPS, serie por QR y firma del cliente, incluso sin señal.", status: "Iniciada", color: "#65a30d" },
  { icon: CheckCircle2, title: "Cerrada y sincronizada", text: "La orden se cierra y el informe sale solo al cliente.", status: "Finalizada", color: "#2f80ed" },
]

const STEP_MS = 3400

export function OrderFlow() {
  const [step, setStep] = useState(0)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView || reduce) return
    const id = window.setTimeout(() => setStep((s) => (s + 1) % steps.length), STEP_MS)
    return () => window.clearTimeout(id)
  }, [step, paused, inView, reduce])

  const s = steps[step]

  return (
    <div ref={ref} className="grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
      {/* Pasos */}
      <ol className="order-2 grid gap-2 lg:order-1" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        {steps.map((st, i) => {
          const active = i === step
          const done = i < step
          return (
            <li key={st.title}>
              <button
                type="button"
                onClick={() => setStep(i)}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "relative flex w-full items-start gap-4 overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300",
                  active ? "border-fire/30 bg-white shadow-[0_20px_50px_-30px_rgba(255,111,1,0.7)]" : "border-transparent hover:bg-white/70",
                )}
              >
                <span
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300",
                    active ? "bg-fire text-white" : done ? "bg-emerald/15 text-emerald" : "bg-white text-steel",
                  )}
                >
                  {done ? <Check className="size-5" /> : <st.icon className="size-5" />}
                </span>
                <span>
                  <span className="block text-xs font-bold text-muted-foreground">Paso {i + 1}</span>
                  <span className={cn("block font-bold", active ? "text-foreground" : "text-foreground/70")}>{st.title}</span>
                  <span
                    className={cn(
                      "grid text-sm leading-6 text-muted-foreground transition-all duration-500",
                      active ? "mt-1 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">{st.text}</span>
                  </span>
                </span>
                {active && !reduce && !paused && inView && (
                  <span
                    key={`bar-${step}`}
                    className="absolute bottom-0 left-0 h-0.5 bg-fire"
                    style={{ animation: `step-bar ${STEP_MS}ms linear forwards` }}
                  />
                )}
              </button>
            </li>
          )
        })}
      </ol>

      {/* Escritorio + celular */}
      <div className="relative order-1 pb-10 lg:order-2 lg:pb-0">
        <div className="relative ml-auto w-full max-w-[600px]">
          {/* Laptop con el backoffice real */}
          <div className="rounded-t-[22px] bg-[#1b1c1e] px-2.5 pt-2.5 shadow-2xl ring-1 ring-black/10">
            <BackofficeFrame title="Órdenes de trabajo" activeIcon={1} compact className="rounded-t-[12px]">
              {/* Cabecera de la orden */}
              <div className="border-b border-black/5 px-3 pt-2 pb-1.5">
                <p className="text-[8px] font-bold tracking-wider text-black/45 uppercase">Orden de trabajo</p>
                <div className="mt-1 grid grid-cols-[auto_1fr_1fr_auto] items-end gap-x-3 text-[8px] text-black/45">
                  <span className="font-semibold uppercase">Nº orden</span>
                  <span className="font-semibold uppercase">Trabajo</span>
                  <span className="hidden font-semibold uppercase sm:block">Cuadrilla</span>
                  <span className="font-semibold uppercase">Estado</span>
                  <span className="text-[12px] font-bold text-black/85">0000004521</span>
                  <span className="truncate text-[9px] text-black/70">Instalación fibra</span>
                  <span className="hidden truncate text-[9px] text-black/70 sm:block">Norte 04</span>
                  <span
                    key={s.status}
                    className="pop-in inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[9px] font-bold text-white"
                    style={{ background: s.color }}
                  >
                    {s.status}
                  </span>
                </div>
              </div>
              {/* Pestañas */}
              <div className="flex gap-3 border-b border-black/5 bg-[#f6f7f8] px-3 pt-1.5 text-[8.5px] text-black/45">
                <span className="-mb-px border-b-2 border-[#ff6f01] pb-1 font-bold text-black/80">General</span>
                <span className="pb-1">Datos técnicos</span>
                <span className="pb-1">Visitas (1)</span>
                <span className="hidden pb-1 sm:inline">Estados</span>
              </div>
              <div className="grid grid-cols-[1fr_1.15fr]">
                {/* Datos y evidencia */}
                <div className="p-2.5">
                  <p className="text-[8px] font-bold text-black/45 uppercase">Cliente</p>
                  <p className="text-[10px] font-semibold text-black/80">Daniel Fernández</p>
                  <p className="text-[9px] text-black/50">Residencial · Av. Amazonas</p>
                  <div className="relative mt-2 aspect-[16/10] overflow-hidden rounded bg-[#eef1f4]">
                    {step >= 2 ? (
                      <Image key="ev" src="/media/evidencia-fibra.png" alt="" fill sizes="240px" className="pop-in object-cover" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] text-black/35">Sin evidencia aún</span>
                    )}
                  </div>
                  <p className="mt-1 text-[8.5px] text-black/45">{step >= 2 ? "Hoy, 10:42 · GPS verificado" : "Esperando evidencia"}</p>
                  <div
                    className={cn(
                      "mt-1.5 flex items-center gap-1 rounded px-1.5 py-1 text-[8.5px] font-semibold transition-colors duration-500",
                      step === 3 ? "bg-[#2f80ed]/10 text-[#2f80ed]" : "bg-black/5 text-black/45",
                    )}
                  >
                    {step === 3 ? <CheckCircle2 className="size-3" /> : <RefreshCw className="size-3" />}
                    {step === 3 ? "Informe enviado al cliente" : "Actualizando en tiempo real"}
                  </div>
                </div>
                {/* Mapa real */}
                <div className="relative min-h-[190px] border-l border-black/5">
                  <PinMap color={s.color} crewMoving={step === 1} animate={!reduce} />
                </div>
              </div>
            </BackofficeFrame>
          </div>
          <div className="mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-xl bg-gradient-to-b from-[#d4d7db] to-[#9ea3a8]" />

          {/* Conexión celular → escritorio: el dato viaja en tiempo real */}
          <svg
            className="pointer-events-none absolute inset-0 z-10 size-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M77 86 C 69 97, 56 97, 47 84"
              fill="none"
              stroke="#3e9479"
              strokeWidth="2.5"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="data-flow"
            />
          </svg>
          <span className="pointer-events-none absolute top-[84%] left-[47%] z-10 -translate-x-1/2 -translate-y-1/2" aria-hidden="true">
            <span className="ping-ring absolute inset-0 rounded-full bg-emerald/50" />
            <span className="relative block size-2.5 rounded-full border-2 border-white bg-emerald shadow" />
          </span>
          <span key={`sync-${step}`} className="pop-in pointer-events-none absolute top-[89%] left-[62%] z-10 hidden -translate-x-1/2 items-center gap-1 rounded-full bg-ink px-2 py-1 text-[9px] font-bold whitespace-nowrap text-white shadow-lg sm:flex" aria-hidden="true">
            <span className="live-dot size-1.5 rounded-full bg-emerald" />
            Sincronizado
          </span>

          {/* Celular */}
          <div className="absolute -right-2 -bottom-12 z-20 w-[26%] max-w-[150px] rotate-[4deg] sm:-right-8">
            <div className="relative rounded-[22px] border-[5px] border-[#0d0d0f] bg-[#0d0d0f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <Image src="/media/app-orden.png" alt="Orden de trabajo en la app móvil Phoenix" width={900} height={1600} sizes="170px" className="h-auto w-full rounded-[17px]" />
              <div key={step} className="pop-in absolute inset-x-1.5 bottom-6 flex items-center gap-1.5 rounded-xl bg-ink/90 px-2 py-1.5 text-[9px] font-bold text-white shadow-lg sm:text-[10px]">
                <s.icon className="size-3 shrink-0" style={{ color: s.color }} />
                <span className="truncate">{s.title}</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      <style>{`@keyframes step-bar { from { width: 0 } to { width: 100% } }`}</style>
    </div>
  )
}

"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Camera, Check, CheckCircle2, ClipboardList, Navigation, RefreshCw } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/**
 * "Así se cierra una orden con Phoenix": los pasos avanzan solos (o al tocarlos)
 * y la vista de escritorio se actualiza a la vez que el celular.
 */

const steps = [
  { icon: ClipboardList, title: "Orden asignada", text: "La oficina asigna la orden y llega al celular del técnico.", status: "Asignada", color: "#ffb800" },
  { icon: Navigation, title: "En camino", text: "Ves en el mapa dónde está la cuadrilla y cuándo llega.", status: "En camino", color: "#38bdf8" },
  { icon: Camera, title: "Evidencia y firma", text: "Fotos con GPS, serie por QR y firma del cliente, incluso sin señal.", status: "En campo", color: "#ff6f01" },
  { icon: CheckCircle2, title: "Cerrada y sincronizada", text: "La orden se cierra y el informe sale solo al cliente.", status: "Cerrada", color: "#3e9479" },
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
          {/* Laptop */}
          <div className="rounded-t-2xl border-[7px] border-b-0 border-[#1b1c1e] bg-[#1b1c1e] shadow-2xl">
            <div className="overflow-hidden rounded-t-lg bg-white">
              <div className="flex items-center justify-between bg-[#1565c0] px-3 py-2 text-white">
                <span className="flex items-center gap-2 text-[11px] font-bold">
                  <span className="flex size-5 items-center justify-center rounded bg-white text-[10px] font-extrabold text-[#1565c0]">P</span>
                  Phoenix
                </span>
                <span className="hidden gap-4 text-[10px] text-white/80 sm:flex">
                  <span>Órdenes</span>
                  <span>Cuadrillas</span>
                  <span>Reportes</span>
                </span>
              </div>
              <div className="grid grid-cols-[1fr_1.05fr]">
                {/* Mapa */}
                <div className="relative aspect-[4/5] bg-[#eef1f4]">
                  <svg viewBox="0 0 200 250" className="absolute inset-0 size-full" aria-hidden="true">
                    <g stroke="#fff" strokeWidth="9" fill="none" strokeLinecap="round">
                      <path d="M0 60 L200 120" />
                      <path d="M60 0 L120 250" />
                      <path d="M0 190 H200" />
                      <path d="M160 0 V250" />
                    </g>
                    <path d="M30 230 C 70 190, 80 130, 112 108" stroke="#1565c0" strokeOpacity="0.5" strokeWidth="2.5" fill="none" className="data-flow" />
                    <g transform="translate(112 108)">
                      <circle r="12" fill={s.color} fillOpacity="0.2" className="ping-ring" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
                      <circle r="6" fill={s.color} stroke="#fff" strokeWidth="2" style={{ transition: "fill .5s" }} />
                    </g>
                  </svg>
                  <span className="absolute bottom-2 left-2 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-semibold text-black/60">Sector norte</span>
                </div>
                {/* Panel de la orden */}
                <div className="border-l border-black/5 p-3">
                  <p className="text-[8px] font-bold tracking-wider text-black/40 uppercase">Orden de trabajo</p>
                  <p className="text-[13px] font-extrabold text-black/85">Orden 4521</p>
                  <span
                    key={s.status}
                    className="pop-in mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold"
                    style={{ background: `${s.color}22`, color: s.color === "#ffb800" ? "#a26b00" : s.color }}
                  >
                    <span className="size-1.5 rounded-full" style={{ background: s.color }} />
                    {s.status}
                  </span>
                  <p className="mt-2 text-[10px] text-black/60">Instalación de fibra</p>
                  <p className="text-[10px] text-black/60">Daniel R. · Cuadrilla 04</p>
                  <div className="relative mt-2 aspect-[16/10] overflow-hidden rounded-md bg-[#eef1f4]">
                    {step >= 2 ? (
                      <Image key="ev" src="/media/evidencia-fibra.png" alt="" fill sizes="240px" className="pop-in object-cover" />
                    ) : (
                      <span className="absolute inset-0 flex items-center justify-center text-[9px] text-black/35">Sin evidencia aún</span>
                    )}
                  </div>
                  <p className="mt-1 text-[9px] text-black/45">{step >= 2 ? "Hoy, 10:42 · GPS verificado" : "Esperando evidencia"}</p>
                  <div
                    className={cn(
                      "mt-2 flex items-center gap-1 rounded-md px-1.5 py-1 text-[9px] font-semibold transition-colors duration-500",
                      step === 3 ? "bg-emerald/12 text-emerald" : "bg-black/5 text-black/45",
                    )}
                  >
                    {step === 3 ? <CheckCircle2 className="size-3" /> : <RefreshCw className="size-3" />}
                    {step === 3 ? "Evidencia sincronizada hace 1 min" : "Actualizando en tiempo real"}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto h-3 w-[112%] -translate-x-[5.4%] rounded-b-xl bg-gradient-to-b from-[#d4d7db] to-[#9ea3a8]" />

          {/* Celular */}
          <div className="absolute -bottom-10 -left-2 w-[30%] max-w-[170px] sm:-left-10">
            <div className="relative rounded-[22px] border-[5px] border-[#0d0d0f] bg-[#0d0d0f] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)]">
              <Image src="/media/app-orden.png" alt="Orden de trabajo en la app móvil Phoenix" width={900} height={1600} sizes="170px" className="h-auto w-full rounded-[17px]" />
              <div key={step} className="pop-in absolute inset-x-1.5 bottom-6 flex items-center gap-1.5 rounded-xl bg-ink/90 px-2 py-1.5 text-[9px] font-bold text-white shadow-lg sm:text-[10px]">
                <s.icon className="size-3 shrink-0" style={{ color: s.color }} />
                <span className="truncate">{s.title}</span>
              </div>
            </div>
          </div>

          {/* Flujo de datos campo → oficina */}
          <svg className="pointer-events-none absolute -bottom-6 left-[16%] h-24 w-[40%] overflow-visible" viewBox="0 0 200 100" aria-hidden="true">
            <path d="M0 90 C 60 90, 120 60, 200 10" stroke="#ff6f01" strokeWidth="2.5" fill="none" strokeLinecap="round" className="data-flow" />
          </svg>
        </div>
      </div>

      <style>{`@keyframes step-bar { from { width: 0 } to { width: 100% } }`}</style>
    </div>
  )
}

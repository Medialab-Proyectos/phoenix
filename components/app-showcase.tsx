"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { FileText, LayoutDashboard, Sparkles } from "lucide-react"
import { DemoCta } from "@/components/demo-cta"
import { useReducedMotion } from "@/hooks/use-reduced-motion"
import { cn } from "@/lib/utils"

/** Pantallas reales de la nueva app Phoenix (presentación comercial v2). */
const screens = [
  {
    src: "/media/app-v2-documentos.webp",
    alt: "Pantalla de documentos de la app Phoenix con manuales de instalación y reportes",
    icon: FileText,
    title: "Documentación técnica en sitio",
    text: "Manuales, firmas y reportes a mano, sin volver a la oficina.",
  },
  {
    src: "/media/app-v2-inicio.webp",
    alt: "Pantalla de inicio de la app Phoenix con actividad actual y estado de la cuadrilla",
    icon: LayoutDashboard,
    title: "Todo el día en una pantalla",
    text: "Actividad actual, estado de la cuadrilla e inventario de herramientas y materiales.",
  },
  {
    src: "/media/app-v2-ia.webp",
    alt: "Asistente con inteligencia artificial de la app Phoenix escuchando una consulta del técnico",
    icon: Sparkles,
    title: "Asistente con IA",
    text: "El técnico pregunta por voz desde la instalación y recibe recomendaciones.",
  },
]

const pose = [
  "-rotate-[7deg] translate-y-8 translate-x-6",
  "z-10 -translate-y-2",
  "rotate-[7deg] translate-y-8 -translate-x-6",
]

export function AppShowcase() {
  const [active, setActive] = useState(1)
  const [paused, setPaused] = useState(false)
  const [inView, setInView] = useState(false)
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (paused || !inView || reduce) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % screens.length), 3200)
    return () => window.clearTimeout(id)
  }, [active, paused, inView, reduce])

  return (
    <section aria-labelledby="app-titulo" className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="ember-glow absolute top-1/3 left-1/2 h-[520px] w-[520px] -translate-x-1/2 opacity-60" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle_at_50%_50%,black,transparent_70%)]" />
      </div>

      <div ref={ref} className="section-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-fire-yellow">La nueva app</p>
          <h2 id="app-titulo" className="mt-3 text-balance text-3xl font-bold md:text-5xl">
            Una app que tu equipo de campo <span className="text-gradient-fire">sí quiere usar</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/65">
            Diseñada para el técnico en campo y lista para trabajar sin señal. Disponible para Android 9.0 o superior e
            iOS.
          </p>
        </div>

        {/* Teléfonos en abanico */}
        <div
          className="relative mx-auto mt-14 flex max-w-3xl items-end justify-center"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {screens.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={s.title}
              aria-pressed={active === i}
              className={cn(
                "relative w-[30%] max-w-[230px] shrink-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fire",
                pose[i],
                active === i ? "z-20 scale-[1.08] opacity-100" : "scale-95 opacity-55 hover:opacity-85",
              )}
            >
              <Image
                src={s.src}
                alt={s.alt}
                width={537}
                height={1100}
                sizes="(min-width: 768px) 230px, 30vw"
                className={cn(
                  "h-auto w-full transition-[filter] duration-700",
                  active === i
                    ? "drop-shadow-[0_30px_60px_rgba(255,111,1,0.45)]"
                    : "drop-shadow-[0_20px_40px_rgba(0,0,0,0.6)]",
                )}
              />
            </button>
          ))}
        </div>

        {/* Funciones */}
        <div className="mx-auto mt-14 grid max-w-4xl gap-3 md:grid-cols-3">
          {screens.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => {
                setPaused(true)
                setActive(i)
              }}
              onMouseLeave={() => setPaused(false)}
              className={cn(
                "flex items-start gap-3 rounded-2xl border p-4 text-left transition-all duration-300",
                active === i ? "border-fire/50 bg-white/[0.07]" : "border-white/10 bg-white/[0.03] hover:bg-white/[0.05]",
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-xl transition-colors",
                  active === i ? "bg-fire text-white" : "bg-white/10 text-fire-yellow",
                )}
              >
                <s.icon className="size-4.5" />
              </span>
              <span>
                <span className="block font-bold">{s.title}</span>
                <span className="mt-1 block text-sm leading-6 text-white/60">{s.text}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <DemoCta tone="dark" note="Pruébala con tu operación." />
        </div>
      </div>
    </section>
  )
}

"use client"

import { useEffect, useState } from "react"
import { CalendarDays, Check } from "lucide-react"
import { LossCalculator } from "@/components/loss-calculator"
import { VideoButton } from "@/components/video-button"
import { siteConfig } from "@/lib/site-config"

type Lead = { nombre?: string; correo?: string; tecnicos?: string }

const techsByRange: Record<string, number> = {
  "1 a 20": 12,
  "21 a 100": 50,
  "101 a 500": 200,
  "Más de 500": 500,
}

export function ThanksContent() {
  const [lead, setLead] = useState<Lead | null>(null)

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("phoenix-lead")
      setLead(raw ? (JSON.parse(raw) as Lead) : {})
    } catch {
      setLead({})
    }
  }, [])

  const firstName = lead?.nombre?.trim().split(/\s+/)[0]
  const techs = lead?.tecnicos ? techsByRange[lead.tecnicos] : undefined

  const steps = [
    "Revisamos tu solicitud",
    siteConfig.calendarUrl ? "Agendas tu demo (o te escribimos)" : "Te escribimos para agendar",
    "Demo con tu operación + diagnóstico gratis",
  ]

  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pt-32 pb-40 text-white">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="ember-glow animate-aurora absolute -top-32 left-1/3 h-[480px] w-[480px]" />
          <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle_at_40%_30%,black,transparent_70%)]" />
        </div>
        <div className="section-shell max-w-3xl">
          <span className="pop-in flex size-14 items-center justify-center rounded-full bg-gradient-to-br from-emerald-light to-emerald shadow-[0_0_40px_-6px_rgba(62,148,121,0.9)]">
            <Check className="size-7" strokeWidth={3} />
          </span>
          <h1 className="mt-6 text-balance text-4xl font-extrabold md:text-6xl">
            ¡Gracias{firstName ? `, ${firstName}` : ""}! Recibimos tu solicitud.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
            En {siteConfig.responseTime} te escribimos
            {lead?.correo ? (
              <>
                {" "}a <span className="font-semibold text-white">{lead.correo}</span>
              </>
            ) : null}{" "}
            para confirmar el día y la hora de tu demo de {siteConfig.demoLength}. Mientras tanto, tu regalo ya está
            listo: calcula cuánto te cuestan las visitas que se repiten.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {siteConfig.calendarUrl && (
              <a
                href={siteConfig.calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fire inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 font-bold text-white"
              >
                <CalendarDays className="size-5" /> Elegir día y hora
              </a>
            )}
            {siteConfig.videoUrl && <VideoButton label="Mira Phoenix en 30 segundos" />}
          </div>
        </div>
      </section>

      <section className="section-shell relative -mt-28 grid gap-6 pb-20 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[28px] border border-border bg-white p-6 sm:p-8 lg:self-start">
          <h2 className="text-lg font-extrabold">Qué sigue</h2>
          <ol className="mt-5 grid gap-5">
            {steps.map((s, i) => (
              <li key={s} className="flex items-start gap-4">
                <span
                  className={`flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold ${
                    i === 0 ? "bg-fire text-white" : "bg-paper text-steel"
                  }`}
                >
                  {i + 1}
                </span>
                <p className="pt-1.5 font-semibold">{s}</p>
              </li>
            ))}
          </ol>
          <div className="mt-7 rounded-2xl bg-paper p-4 text-sm leading-6 text-muted-foreground">
            <p className="font-bold text-foreground">Para aprovechar la demo, ten a mano:</p>
            <ul className="mt-2 grid gap-1">
              <li>✓ Cuántas cuadrillas manejas</li>
              <li>✓ Cómo reportan hoy los avances</li>
              <li>✓ Tu resultado de la calculadora: lo revisamos juntos</li>
            </ul>
          </div>
        </div>

        {lead !== null && <LossCalculator key={techs ?? 0} initialTechs={techs ?? 25} />}
      </section>
    </>
  )
}

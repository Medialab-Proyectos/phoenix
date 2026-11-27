"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { ArrowUpRight, Calculator, Check, ChevronDown, Gift, Loader2 } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const countries = [
  "Argentina",
  "Bolivia",
  "Chile",
  "Colombia",
  "Costa Rica",
  "Ecuador",
  "El Salvador",
  "España",
  "Estados Unidos",
  "Guatemala",
  "Honduras",
  "México",
  "Nicaragua",
  "Panamá",
  "Paraguay",
  "Perú",
  "Puerto Rico",
  "República Dominicana",
  "Uruguay",
  "Venezuela",
  "Otro",
]

const teamSizes = ["1 a 20", "21 a 100", "101 a 500", "Más de 500"]

const required = ["nombre", "correo", "empresa", "cargo", "telefono", "pais", "tecnicos"] as const

export function DemoSection() {
  const router = useRouter()
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [filled, setFilled] = useState(0)

  function updateProgress(form: HTMLFormElement) {
    const data = new FormData(form)
    setFilled(required.filter((k) => String(data.get(k) ?? "").trim()).length)
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSending(true)
    const payload = Object.fromEntries(new FormData(e.currentTarget).entries()) as Record<string, string>

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "No se pudo enviar tu solicitud")
      }
      try {
        sessionStorage.setItem(
          "phoenix-lead",
          JSON.stringify({ nombre: payload.nombre, correo: payload.correo, tecnicos: payload.tecnicos }),
        )
      } catch {
        // sin almacenamiento: la página de gracias usa textos genéricos
      }
      router.push("/gracias")
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar tu solicitud")
      setSending(false)
    }
  }

  const pct = Math.round((filled / required.length) * 100)

  return (
    <section id="demo" aria-labelledby="demo-titulo" className="relative isolate overflow-hidden bg-ink py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="ember-glow animate-aurora absolute -top-24 left-[10%] h-[460px] w-[460px] opacity-70" />
        <div className="ember-glow animate-aurora absolute right-[-8%] bottom-[-10%] h-[380px] w-[380px] opacity-50 [animation-delay:-6s]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle_at_30%_40%,black,transparent_70%)]" />
      </div>

      <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        {/* El porqué */}
        <div>
          <p className="eyebrow text-fire-yellow">Agenda tu demo</p>
          <h2 id="demo-titulo" className="mt-3 text-balance text-3xl font-extrabold md:text-5xl">
            Agenda tu demo de <span className="text-gradient-fire">{siteConfig.demoLength}</span>
          </h2>
          <p className="mt-4 text-lg leading-8 text-white/65">
            Te mostramos Phoenix con tu operación: tus cuadrillas, tus órdenes y tus reportes.
          </p>

          <div className="relative mt-8 overflow-hidden rounded-3xl border border-fire/40 bg-gradient-to-br from-fire/20 to-fire-red/5 p-6">
            <div className="flex gap-4">
              <span className="animate-glow-pulse flex size-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-fire-yellow to-fire text-white">
                <Gift className="size-6" />
              </span>
              <div>
                <p className="font-extrabold">Incluye regalos al instante</p>
                <ul className="mt-2 grid gap-2 text-sm leading-6 text-white/70">
                  <li className="flex gap-2">
                    <Calculator className="mt-0.5 size-4 shrink-0 text-fire-yellow" />
                    Al enviar, se desbloquea la calculadora de pérdidas en campo.
                  </li>
                  <li className="flex gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-fire-yellow" />
                    Con la demo: diagnóstico gratis de tu operación de campo.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <ul className="mt-8 grid gap-3 text-white/75">
            {[
              `Respuesta en ${siteConfig.responseTime}`,
              "Demo por Google Meet, sin costo",
              "App móvil + aplicación de escritorio",
            ].map((t) => (
              <li key={t} className="flex items-center gap-3">
                <span className="flex size-6 items-center justify-center rounded-full bg-emerald/20 text-emerald-light">
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Formulario */}
        <div className="rounded-[28px] border border-white/10 bg-white p-6 text-foreground shadow-[0_40px_100px_-30px_rgba(255,111,1,0.45)] sm:p-8">
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-muted-foreground">Tu solicitud</span>
              <span className={cn("tabular-nums transition-colors", pct === 100 ? "text-emerald" : "text-fire")}>
                {pct === 100 ? "¡Lista para enviar!" : `${pct}% completa`}
              </span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-paper">
              <div
                className={cn("h-full rounded-full transition-[width] duration-500 ease-out", pct === 100 ? "bg-emerald" : "bg-gradient-to-r from-fire-yellow to-fire")}
                style={{ width: `${Math.max(pct, 4)}%` }}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} onInput={(e) => updateProgress(e.currentTarget)} onChange={(e) => updateProgress(e.currentTarget)} className="grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="nombre" label="Nombre y apellido" autoComplete="name" placeholder="Laura Gómez" />
              <Field id="correo" label="Correo de trabajo" type="email" autoComplete="email" placeholder="laura@empresa.com" />
              <Field id="empresa" label="Empresa" autoComplete="organization" placeholder="Fibranet" />
              <Field id="cargo" label="Cargo" autoComplete="organization-title" placeholder="Jefe de operaciones" />
              <Field id="telefono" label="Teléfono" type="tel" autoComplete="tel" placeholder="+57 300 000 0000" />
              <SelectField id="pais" label="País" options={countries} />
            </div>
            <SelectField id="tecnicos" label="¿Cuántos técnicos tienes en campo?" options={teamSizes} />
            <div className="grid gap-1.5">
              <label htmlFor="mensaje" className="text-sm font-semibold">
                ¿Qué te gustaría resolver? <span className="font-normal text-muted-foreground">(opcional)</span>
              </label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={2}
                placeholder="Saber dónde está cada cuadrilla…"
                className="w-full resize-none rounded-xl border border-input bg-paper px-3.5 py-3 text-base transition-colors outline-none placeholder:text-steel-light focus:border-fire focus:bg-white focus:ring-4 focus:ring-fire/15"
              />
            </div>

            <button
              type="submit"
              disabled={sending}
              className="btn-fire mt-1 inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-6 text-base font-bold text-white disabled:cursor-not-allowed disabled:opacity-70"
            >
              {sending ? (
                <>
                  <Loader2 className="size-5 animate-spin" /> Enviando…
                </>
              ) : (
                <>
                  Agendar mi demo <ArrowUpRight className="size-5" />
                </>
              )}
            </button>
            {error && (
              <p role="alert" className="rounded-xl bg-fire-red/10 px-3 py-2 text-sm font-semibold text-fire-red">
                {error}
              </p>
            )}
            <p className="text-xs leading-5 text-muted-foreground">
              Usamos tus datos solo para contactarte sobre Phoenix.{" "}
              <a href="/politica-de-datos" className="underline underline-offset-2 hover:text-foreground">
                Política de datos
              </a>
              .
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}

const inputCls =
  "h-12 w-full rounded-xl border border-input bg-paper px-3.5 text-base transition-colors outline-none placeholder:text-steel-light focus:border-fire focus:bg-white focus:ring-4 focus:ring-fire/15"

function Field({
  id,
  label,
  type = "text",
  placeholder,
  autoComplete,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
  autoComplete?: string
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <input id={id} name={id} type={type} placeholder={placeholder} autoComplete={autoComplete} required className={inputCls} />
    </div>
  )
}

function SelectField({ id, label, options }: { id: string; label: string; options: string[] }) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          name={id}
          required
          defaultValue=""
          className={cn(inputCls, "appearance-none pr-10 invalid:text-steel")}
        >
          <option value="" disabled>
            Selecciona
          </option>
          {options.map((o) => (
            <option key={o} value={o} className="text-foreground">
              {o}
            </option>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-steel" />
      </div>
    </div>
  )
}

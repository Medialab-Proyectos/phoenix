"use client"

import type React from "react"
import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, CheckCircle2, Smartphone, ScanLine, ShieldCheck } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export function RegisterSection() {
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError(null)
    setSending(true)

    const formData = new FormData(e.currentTarget)
    const payload = Object.fromEntries(formData.entries())

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error ?? "No se pudo enviar tu registro")
      }

      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "No se pudo enviar tu registro")
    } finally {
      setSending(false)
    }
  }

  return (
    <section id="registro" className="relative overflow-hidden bg-[#0b0a10] py-20 text-white md:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="ember-glow animate-aurora absolute -top-24 left-1/2 h-[480px] w-[480px] -translate-x-1/2 opacity-70" />
        <div className="ember-glow animate-aurora absolute bottom-[-10%] right-[-6%] h-[360px] w-[360px] opacity-50 [animation-delay:-6s]" />
      </div>

      <div className="section-shell relative">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80">
            <ScanLine className="size-3.5 text-[#ffb15c]" />
            Registro en 30 segundos
          </span>
          <h2 className="mt-5 text-balance text-3xl font-black leading-tight md:text-5xl">
            Comienza a hacer <span className="text-gradient-fire">renacer</span> tu operación.
          </h2>
          <p className="mt-4 leading-7 text-white/65">
            Escanea el código con tu celular o déjanos tus datos. Te contactamos para mostrarte Phoenix en tu propia
            operación.
          </p>
        </div>

        <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          {/* QR path */}
          <div className="glass-dark flex flex-col items-center rounded-[28px] p-8 text-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#ffb15c]">
              <Smartphone className="size-4" /> Regístrate desde tu celular
            </p>
            <div className="mt-6 rounded-3xl bg-white p-5 shadow-[0_20px_60px_-20px_rgba(242,90,29,0.7)]">
              <Image
                src="/qr-registro.png"
                alt="Código QR para registrarse en Phoenix"
                width={180}
                height={180}
                className="size-[180px]"
              />
            </div>
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/60">
              Apunta la cámara al código para abrir el formulario en tu teléfono.
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs text-white/45">
              <ShieldCheck className="size-4 text-[#ffb15c]" />
              Conexión segura SSL/TLS
            </div>
          </div>

          {/* Form path */}
          <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-8">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                <div className="animate-glow-pulse flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#e0410d]">
                  <CheckCircle2 className="size-8 text-white" />
                </div>
                <h3 className="mt-5 text-2xl font-bold">¡Recibimos tu registro!</h3>
                <p className="mt-2 max-w-md leading-7 text-white/60">
                  Nuestro equipo revisará tu información y se pondrá en contacto contigo muy pronto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-4">
                <p className="text-sm font-semibold text-white/70">O completa el formulario</p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="nombre" label="Nombre" placeholder="Tu nombre" />
                  <Field id="empresa" label="Empresa" placeholder="Nombre de la empresa" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="correo" label="Correo" type="email" placeholder="nombre@empresa.com" />
                  <Field id="telefono" label="Teléfono" type="tel" placeholder="+52 55 0000 0000" />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field id="pais" label="Pais" placeholder="Mexico" />
                  <Field id="puesto" label="Puesto" placeholder="Coordinador de operaciones" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="mensaje" className="text-sm text-white/70">
                    ¿Qué necesitas registrar o controlar?
                  </Label>
                  <Textarea
                    id="mensaje"
                    name="mensaje"
                    rows={3}
                    placeholder="Órdenes, materiales, evidencias, ubicación, KPIs…"
                    className="border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f25a1d]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn-fire mt-1 inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-semibold text-white disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {sending ? "Enviando…" : "Enviar mi registro"}
                  <ArrowUpRight className="size-5" />
                </button>
                {error && (
                  <p className="text-xs leading-5 text-red-400">{error}</p>
                )}
                <p className="text-xs leading-5 text-white/40">
                  Al enviar aceptas que MegaLogic Phoenix te contacte sobre la plataforma.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  type = "text",
  placeholder,
}: {
  id: string
  label: string
  type?: string
  placeholder?: string
}) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id} className="text-sm text-white/70">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        type={type}
        placeholder={placeholder}
        required
        className="h-11 border-white/15 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#f25a1d]"
      />
    </div>
  )
}

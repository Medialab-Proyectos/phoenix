"use client"

import type React from "react"
import { useState } from "react"
import { QRCodeSVG } from "qrcode.react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CheckCircle2, ScanLine, Send } from "lucide-react"

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [crews, setCrews] = useState("")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  // URL que codifica el QR para agendamiento en el evento.
  const scheduleUrl = "https://megalogic-phoenix.com/agendar"

  return (
    <section id="contacto" className="relative border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:px-6">
        {/* Form */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Contáctanos</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            ¿Listo para transformar tu operación?
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Déjanos tus datos y un especialista te contactará para agendar una demo personalizada de Phoenix.
          </p>

          {submitted ? (
            <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-primary/40 bg-primary/10 p-6">
              <CheckCircle2 className="size-8 text-primary" />
              <h3 className="text-xl font-semibold">¡Gracias! Recibimos tu solicitud</h3>
              <p className="text-muted-foreground">
                Nuestro equipo se pondrá en contacto contigo a la brevedad para coordinar tu demo.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="nombre">Nombre</Label>
                <Input id="nombre" name="nombre" placeholder="Nombre completo" required />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="correo">Correo</Label>
                  <Input id="correo" name="correo" type="email" placeholder="ejemplo@correo.com" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="telefono">Teléfono</Label>
                  <Input id="telefono" name="telefono" type="tel" placeholder="+593 999 999 999" required />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label htmlFor="empresa">Empresa</Label>
                  <Input id="empresa" name="empresa" placeholder="Nombre de la empresa" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cuadrillas">N° de cuadrillas</Label>
                  <Select value={crews} onValueChange={setCrews}>
                    <SelectTrigger id="cuadrillas">
                      <SelectValue placeholder="Selecciona…" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-5">1 a 5</SelectItem>
                      <SelectItem value="6-20">6 a 20</SelectItem>
                      <SelectItem value="21-50">21 a 50</SelectItem>
                      <SelectItem value="50+">Más de 50</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="mensaje">Mensaje</Label>
                <Textarea id="mensaje" name="mensaje" placeholder="Cuéntanos sobre tu operación…" rows={3} />
              </div>
              <Button type="submit" size="lg" className="mt-2 font-semibold">
                Enviar solicitud
                <Send className="size-4" />
              </Button>
            </form>
          )}
        </div>

        {/* QR para agendamiento */}
        <div className="flex">
          <div className="flex w-full flex-col items-center justify-center gap-6 rounded-3xl border border-border/60 bg-card/60 p-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
              <ScanLine className="size-4" />
              Agendamiento rápido
            </div>
            <h3 className="text-xl font-semibold text-balance">Escanea el código para agendar tu demo</h3>
            <div className="rounded-2xl bg-white p-4">
              <QRCodeSVG
                value={scheduleUrl}
                size={180}
                bgColor="#ffffff"
                fgColor="#1a1715"
                level="M"
              />
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              Ideal para el evento: apunta la cámara de tu celular al código y reserva tu espacio en segundos.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

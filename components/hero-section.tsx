import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, Clock, MapPin } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      {/* Glow accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[480px] w-[480px] rounded-full bg-primary/20 blur-[120px]"
      />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:px-6 md:py-24">
        <div className="flex flex-col gap-6">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
            <span className="size-2 rounded-full bg-primary" />
            Gestión de cuadrillas en tiempo real
          </span>
          <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Logra una gestión <span className="text-primary">más eficiente</span> de tu operación
          </h1>
          <p className="max-w-md text-pretty text-lg leading-relaxed text-muted-foreground">
            Phoenix centraliza la instalación, reparación y mantenimiento de tus cuadrillas. Supervisa, asigna y
            optimiza cada jornada desde un solo lugar.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="font-semibold">
              <a href="#contacto">
                Solicitar demo
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="font-semibold bg-transparent">
              <a href="#como-funciona">Cómo funciona</a>
            </Button>
          </div>
        </div>

        <div className="relative flex justify-center">
          <div className="relative w-full max-w-sm rounded-3xl border border-border/60 bg-card/60 p-4 shadow-2xl">
            <Image
              src="/phoenix-app.png"
              alt="Aplicación móvil Phoenix mostrando el panel de gestión de cuadrillas"
              width={520}
              height={620}
              className="h-auto w-full rounded-2xl object-cover"
              priority
            />
            <div className="absolute -left-4 top-8 flex items-center gap-2 rounded-xl border border-border/60 bg-card px-3 py-2 text-sm font-medium shadow-lg">
              <Clock className="size-4 text-primary" />
              Jornada 07:00 → 17:00
            </div>
            <div className="absolute -right-4 bottom-12 flex items-center gap-2 rounded-xl border border-border/60 bg-card px-3 py-2 text-sm font-medium shadow-lg">
              <MapPin className="size-4 text-primary" />
              Geolocalización activa
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

const steps = [
  {
    number: "01",
    title: "Agenda tu demo",
    description:
      "Déjanos tus datos o escanea el QR. Un especialista te contacta para conocer tu operación.",
  },
  {
    number: "02",
    title: "Configuramos Phoenix a tu medida",
    description:
      "Adaptamos rubros, cuadrillas y flujos de trabajo a la realidad de tu empresa, sin instalar nada.",
  },
  {
    number: "03",
    title: "Lanzas y optimizas",
    description:
      "Tu equipo gestiona jornadas en tiempo real y empiezas a reducir costos desde el primer mes.",
  },
]

export function StepsSection() {
  return (
    <section id="como-funciona" className="border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Cómo funciona</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            De tu primera demo a una operación optimizada
          </h2>
          <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
            Un proceso simple y guiado. En tres pasos pones a trabajar a Phoenix por ti.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-border/60">
            <Image
              src="/field-team.png"
              alt="Técnico de campo usando la aplicación Phoenix en una orden de trabajo"
              width={720}
              height={680}
              className="h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent"
            />
          </div>

          <ol className="flex flex-col gap-6">
            {steps.map((step) => (
              <li
                key={step.number}
                className="flex gap-5 rounded-2xl border border-border/60 bg-card/60 p-6"
              >
                <span className="font-mono text-2xl font-bold text-primary">{step.number}</span>
                <div>
                  <h3 className="text-lg font-semibold">{step.title}</h3>
                  <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">{step.description}</p>
                </div>
              </li>
            ))}
            <Button asChild size="lg" className="mt-2 w-fit font-semibold">
              <a href="#contacto">
                Empezar ahora
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </ol>
        </div>
      </div>
    </section>
  )
}

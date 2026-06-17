import Image from "next/image"
import { Fuel, Package, AlertTriangle } from "lucide-react"

const benefits = [
  {
    icon: Fuel,
    title: "Ahorro de combustible",
    stat: "-15%",
    desc: "Ahorra hasta un 15% en combustible con recorridos optimizados.",
  },
  {
    icon: Package,
    title: "Gestión de inventario",
    stat: "-20%",
    desc: "Reduce un 20% los costos con gestión eficiente de equipos y materiales.",
  },
  {
    icon: AlertTriangle,
    title: "Reducción de errores",
    stat: "+ Calidad",
    desc: "Mejora los tiempos de respuesta y reduce los errores operativos.",
  },
]

export function BenefitsSection() {
  return (
    <section id="beneficios" className="relative overflow-hidden border-t border-border/60 py-16 md:py-24">
      <Image
        src="/phoenix-art.png"
        alt=""
        aria-hidden="true"
        width={600}
        height={600}
        className="pointer-events-none absolute -right-20 -top-10 h-[420px] w-auto opacity-25"
      />
      <div className="relative mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Beneficios y resultados</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Diseñado para resolver los desafíos reales de tu operación
          </h2>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="rounded-2xl border border-border/60 bg-card/70 p-6 backdrop-blur-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <b.icon className="size-5" />
                </div>
                <span className="text-2xl font-bold text-primary">{b.stat}</span>
              </div>
              <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

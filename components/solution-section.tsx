import { ShieldCheck, Snowflake, Wifi, Plug, MonitorSmartphone, RefreshCw } from "lucide-react"

const services = [
  {
    icon: ShieldCheck,
    title: "Alarmas y seguridad",
    desc: "Cámaras, matafuegos y sistemas de seguridad bajo control.",
  },
  {
    icon: Snowflake,
    title: "Aires y ascensores",
    desc: "Mantenimientos preventivos y correctivos programados.",
  },
  {
    icon: Wifi,
    title: "Internet y fibra óptica",
    desc: "Instalaciones de internet, televisión y fibra óptica.",
  },
  {
    icon: Plug,
    title: "Instalaciones eléctricas",
    desc: "Trabajos eléctricos con trazabilidad completa.",
  },
]

const features = [
  {
    icon: MonitorSmartphone,
    title: "Plataforma web + app móvil",
    desc: "Portal de BackOffice para gestión centralizada y app para las cuadrillas en campo.",
  },
  {
    icon: RefreshCw,
    title: "Sincronización automática",
    desc: "La información se carga en tiempo real desde los sitios de trabajo.",
  },
  {
    icon: ShieldCheck,
    title: "Asignación inteligente",
    desc: "Las cuadrillas se asignan según recorridos más eficientes y geolocalización.",
  },
]

export function SolutionSection() {
  return (
    <section id="solucion" className="relative border-t border-border/60 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-primary">Una solución integral</p>
          <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Automatiza y resuelve todas tus necesidades operativas
          </h2>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted-foreground">
            Phoenix se adapta a cualquier rubro de servicios de campo, de forma ágil, configurable e intuitiva.
          </p>
        </div>

        {/* Rubros */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <div
              key={s.title}
              className="group rounded-2xl border border-border/60 bg-card/60 p-5 transition-colors hover:border-primary/50"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <s.icon className="size-5" />
              </div>
              <h3 className="mt-4 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>

        {/* Capacidades clave */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl border border-border/60 bg-card/40 p-6">
              <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

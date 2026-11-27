import { Award, Earth, Puzzle, WifiOff } from "lucide-react"
import { CountUp } from "@/components/count-up"
import { DemoCta } from "@/components/demo-cta"
import { Reveal } from "@/components/reveal"
import { siteConfig } from "@/lib/site-config"

// Datos de la presentación comercial de Phoenix
const metrics = [
  { icon: Award, value: <CountUp to={siteConfig.yearsInMarket} prefix="+" />, label: "Años gestionando cuadrillas técnicas" },
  { icon: Puzzle, value: <CountUp to={20} suffix="+" />, label: "Módulos en una sola plataforma" },
  { icon: WifiOff, value: <CountUp to={24} suffix="/7" />, label: "Funciona online y offline" },
  { icon: Earth, value: "LATAM", label: "Operadores de México a Argentina" },
]

const capabilities = [
  "Órdenes de trabajo",
  "Asistente con IA",
  "Lectura de QR y series",
  "Firma digital",
  "Fotos con GPS",
  "Mapa en tiempo real",
  "Control de jornadas",
  "Inventarios y bodegas",
  "Asignación inteligente",
  "Rutas optimizadas",
  "Documentación técnica en sitio",
  "Relevamiento de infraestructura",
  "Tickets con procesos configurables",
  "Gestión de proveedores",
  "Informes automáticos",
  "Encuestas de satisfacción",
  "Mensajes push",
  "Integración por API",
]

export function MetricsSection() {
  return (
    <section aria-labelledby="metricas-titulo" className="relative bg-white pt-20 pb-16 md:pt-28">
      <div className="section-shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Por qué confiar</p>
          <h2 id="metricas-titulo" className="mt-3 text-balance text-3xl font-bold md:text-5xl">
            Lo que Phoenix te garantiza
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((m, i) => (
            <Reveal
              key={m.label}
              delay={i * 80}
              className="card-lift group relative overflow-hidden rounded-3xl border border-border bg-paper p-6 hover:border-fire/30 hover:shadow-[0_24px_60px_-36px_rgba(255,111,1,0.6)]"
            >
              <div className="absolute -top-10 -right-10 size-32 rounded-full bg-fire/0 blur-2xl transition-colors duration-500 group-hover:bg-fire/15" />
              <m.icon className="size-5 text-steel transition-colors group-hover:text-fire" />
              <p className="mt-5 text-4xl font-bold tracking-tight text-fire md:text-[2.75rem]">{m.value}</p>
              <p className="mt-1.5 text-sm font-medium text-muted-foreground">{m.label}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={150} className="mt-8">
          <DemoCta size="md" note="Mira cómo se verían con tu operación." />
        </Reveal>
      </div>

      <div className="marquee-pause relative mt-14 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex shrink-0 items-center gap-3 pr-3">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span
              key={`${c}-${i}`}
              aria-hidden={i >= capabilities.length}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-foreground"
            >
              <span className="size-1.5 rounded-full bg-fire" />
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

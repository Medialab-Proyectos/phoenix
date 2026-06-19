import { CountUp } from "@/components/count-up"
import { Reveal } from "@/components/reveal"

const stats = [
  { to: 18, suffix: "+", label: "Módulos operativos integrados" },
  { to: 100, suffix: "%", label: "Trabajos con evidencia y trazabilidad" },
  { to: 60, suffix: "%", label: "Menos tiempo armando reportes" },
  { to: 24, suffix: "/7", label: "Operación online y offline" },
]

const capabilities = [
  "Órdenes de trabajo",
  "Lectura QR",
  "Firma digital",
  "Registro fotográfico",
  "Geolocalización",
  "Inventarios",
  "Patrullaje",
  "Asignación automática",
  "KPIs y rankings",
  "Encuestas de satisfacción",
  "Auditoría",
  "API / Web Services",
]

export function StatsSection() {
  return (
    <section className="relative bg-[#fffaf4] pt-16 md:pt-20">
      <div className="section-shell">
        <div className="grid gap-4 rounded-[28px] border border-black/8 bg-white/70 p-6 backdrop-blur sm:grid-cols-2 lg:grid-cols-4 lg:p-8">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 90} className="text-center sm:text-left">
              <p className="text-4xl font-black text-[#f25a1d] md:text-5xl">
                <CountUp to={s.to} suffix={s.suffix} />
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>

      {/* capability marquee */}
      <div className="marquee-pause relative mt-12 flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee-track flex shrink-0 items-center gap-3 pr-3">
          {[...capabilities, ...capabilities].map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-[#f25a1d]/15 bg-white px-4 py-2 text-sm font-medium text-foreground shadow-sm"
            >
              <span className="size-1.5 rounded-full bg-[#f25a1d]" />
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

import { Clock3, TrendingDown, BadgeCheck, Leaf, Bell, Gauge } from "lucide-react"
import { Reveal } from "@/components/reveal"

const benefits = [
  {
    icon: Clock3,
    title: "Menos persecución de información",
    text: "Estados, evidencias y responsables visibles al instante: menos llamadas, menos retrabajo.",
  },
  {
    icon: TrendingDown,
    title: "Menos fugas operativas",
    text: "Materiales, rutas y cierres quedan registrados con trazabilidad de extremo a extremo.",
  },
  {
    icon: BadgeCheck,
    title: "Más confianza en cada cierre",
    text: "Informes, historial y evidencia validan el servicio realizado ante el cliente.",
  },
  {
    icon: Bell,
    title: "Cumplimiento de ANS",
    text: "Alertas preventivas y seguimiento de SLA para mitigar retrasos antes de que ocurran.",
  },
  {
    icon: Gauge,
    title: "Decisiones con datos",
    text: "KPIs automáticos y rankings de desempeño listos para supervisión y dirección.",
  },
  {
    icon: Leaf,
    title: "Operación más sustentable",
    text: "Menos papel y procesos digitales auditables entre todas las áreas de la empresa.",
  },
]

export function BenefitsSection() {
  return (
    <section id="resultados" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f25a1d]">Resultados</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl">
            Lo que cambia cuando el dato ordena la operación.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal
              key={b.title}
              delay={(i % 3) * 90}
              className="card-lift group rounded-2xl border border-black/8 bg-[#fffaf4] p-6 hover:border-[#f25a1d]/30 hover:shadow-[0_24px_60px_-40px_rgba(242,90,29,0.6)]"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#152f37] text-[#ffb15c] transition-transform duration-300 group-hover:-translate-y-0.5">
                <b.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 leading-7 text-muted-foreground">{b.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

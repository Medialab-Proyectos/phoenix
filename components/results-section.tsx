import { BadgeCheck, Bell, Check, Clock3, Gauge, Leaf, Star, TrendingDown } from "lucide-react"
import { DemoCta } from "@/components/demo-cta"
import { Reveal } from "@/components/reveal"
import { testimonials } from "@/lib/testimonials"

const highlights = [
  "Menos llamadas y retrabajo",
  "Evidencia de cada trabajo con GPS y firma",
  "Mapa de tus cuadrillas en tiempo real",
]

const benefits = [
  { icon: Clock3, title: "Menos persecución de información", text: "Estados, evidencias y responsables visibles al instante." },
  { icon: TrendingDown, title: "Menos fugas operativas", text: "Materiales, rutas y cierres registrados de punta a punta." },
  { icon: BadgeCheck, title: "Más confianza en cada cierre", text: "Informes y evidencia que respaldan el servicio ante el cliente." },
  { icon: Bell, title: "Cumplimiento de ANS", text: "Alertas preventivas para actuar antes de que haya retrasos." },
  { icon: Gauge, title: "Decisiones con datos", text: "KPIs y rankings de desempeño listos para tu equipo de dirección." },
  { icon: Leaf, title: "Menos papel", text: "Procesos digitales y auditables entre todas las áreas." },
]

export function ResultsSection() {
  const hasTestimonials = testimonials.length > 0

  return (
    <section id="resultados" aria-labelledby="resultados-titulo" className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="section-shell">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Resultados</p>
          <h2 id="resultados-titulo" className="mt-3 text-balance text-3xl font-extrabold md:text-5xl">
            {hasTestimonials ? "Lo que dicen otros operadores" : "Lo que cambia en tu operación"}
          </h2>
        </Reveal>

        {hasTestimonials ? (
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {testimonials.map((t, i) => (
              <Reveal as="figure" key={t.name} delay={i * 100} className="rounded-3xl border border-border bg-white p-7">
                <div className="flex gap-0.5 text-fire-yellow" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-lg leading-8 font-semibold">“{t.quote}”</blockquote>
                <figcaption className="mt-5 text-sm">
                  <span className="font-bold">{t.name}</span>
                  <span className="block text-muted-foreground">
                    {t.role} · {t.company}
                  </span>
                </figcaption>
              </Reveal>
            ))}
          </div>
        ) : (
          <>
            {/* Plan B: beneficios clave */}
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {highlights.map((h, i) => (
                <Reveal
                  key={h}
                  delay={i * 100}
                  className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white"
                >
                  <div className="ember-glow absolute -right-16 -bottom-16 size-48 opacity-60" />
                  <span className="relative flex size-11 items-center justify-center rounded-full bg-gradient-to-br from-fire-yellow to-fire text-white shadow-[0_8px_24px_-6px_rgba(255,111,1,0.8)]">
                    <Check className="size-5" strokeWidth={3} />
                  </span>
                  <p className="relative mt-6 text-xl leading-snug font-extrabold">{h}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b, i) => (
                <Reveal
                  key={b.title}
                  delay={(i % 3) * 80}
                  className="card-lift group flex gap-4 rounded-3xl border border-border bg-white p-6 hover:border-fire/30"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-fire-soft text-fire transition-transform duration-300 group-hover:scale-110">
                    <b.icon className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold">{b.title}</span>
                    <span className="mt-1 block text-sm leading-6 text-muted-foreground">{b.text}</span>
                  </span>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal className="mt-10 flex justify-center">
          <DemoCta note={hasTestimonials ? "Únete a ellos." : "Míralo con tu operación."} />
        </Reveal>
      </div>
    </section>
  )
}

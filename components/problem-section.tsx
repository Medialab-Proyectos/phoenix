import { FileWarning, MapPinOff, MessagesSquare, TriangleAlert } from "lucide-react"
import { ChaosPhone } from "@/components/chaos-phone"
import { DemoCta } from "@/components/demo-cta"
import { Reveal } from "@/components/reveal"

const pains = [
  { icon: MessagesSquare, text: "Los avances llegan por llamadas y chats sueltos" },
  { icon: FileWarning, text: "Planillas en papel y fotos que se pierden" },
  { icon: MapPinOff, text: "No sabes dónde está cada cuadrilla ahora" },
]

export function ProblemSection() {
  return (
    <section id="problema" aria-labelledby="problema-titulo" className="relative overflow-hidden bg-paper py-20 md:py-28">
      <div className="section-shell grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <Reveal>
            <p className="eyebrow">El reto en campo</p>
            <h2 id="problema-titulo" className="mt-3 text-balance text-3xl font-extrabold md:text-5xl">
              ¿Te suena familiar?
            </h2>
          </Reveal>

          <ul className="mt-9 grid gap-3">
            {pains.map((p, i) => (
              <Reveal
                as="li"
                key={p.text}
                delay={i * 110}
                className="card-lift group flex items-center gap-4 rounded-2xl border border-border bg-white p-5 hover:border-fire-red/30"
              >
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-paper text-steel transition-colors duration-300 group-hover:bg-fire-red/10 group-hover:text-fire-red">
                  <p.icon className="size-5" />
                </span>
                <p className="text-lg font-bold leading-snug">{p.text}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={360} className="mt-4 flex items-start gap-3 rounded-2xl border border-fire-red/20 bg-fire-red/[0.06] p-5">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-fire-red" />
            <p className="font-semibold text-foreground">
              Lo que provoca: reportes que tardan días, retrabajo y clientes esperando.
            </p>
          </Reveal>

          <Reveal delay={420} className="mt-8">
            <DemoCta label="Quiero resolverlo · Agenda una demo" />
          </Reveal>
        </div>

        <Reveal delay={150} className="relative">
          <div className="absolute inset-x-10 top-10 bottom-0 -z-0 rounded-full bg-fire-red/10 blur-3xl" />
          <p className="relative mb-5 text-center text-sm font-semibold text-muted-foreground">Así se ve hoy en muchas operaciones</p>
          <ChaosPhone />
        </Reveal>
      </div>
    </section>
  )
}

import { Monitor, Smartphone } from "lucide-react"
import { CompareSlider } from "@/components/compare-slider"
import { DemoCta } from "@/components/demo-cta"
import { OrderFlow } from "@/components/order-flow"
import { Reveal } from "@/components/reveal"

const apps = [
  {
    icon: Smartphone,
    title: "App móvil",
    who: "Para el técnico en campo",
    text: "Consulta tus órdenes y registra fotos con GPS, firmas y códigos QR. Puedes trabajar incluso sin señal.",
  },
  {
    icon: Monitor,
    title: "Aplicación de escritorio",
    who: "Para el equipo en oficina",
    text: "Asigna órdenes, ubica a tus cuadrillas en el mapa, revisa las evidencias de cada visita y obtén reportes automáticos.",
  },
]

export function SolutionSection() {
  return (
    <section id="solucion" aria-labelledby="solucion-titulo" className="relative overflow-hidden bg-white py-20 md:py-28">
      <div className="section-shell">
        {/* Antes / Con Phoenix */}
        <Reveal className="max-w-2xl">
          <p className="eyebrow">La solución</p>
          <h2 id="solucion-titulo" className="mt-3 text-balance text-3xl font-extrabold md:text-5xl">
            Con Phoenix, todo en un solo sistema
          </h2>
          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            Arrastra el divisor y mira la misma orden de trabajo antes y con Phoenix.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-10">
          <CompareSlider />
        </Reveal>

        {/* Del campo a la oficina */}
        <div className="mt-24 rounded-[32px] bg-paper p-6 sm:p-10 lg:p-12">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Así se cierra una orden</p>
            <h3 className="mt-3 text-balance text-2xl font-extrabold md:text-4xl">Del campo a la oficina, en tiempo real</h3>
            <p className="mt-3 leading-7 text-muted-foreground">
              El técnico registra el avance desde su celular y la oficina lo ve en la misma orden.
            </p>
          </Reveal>
          <div className="mt-10">
            <OrderFlow />
          </div>
        </div>

        {/* Dos aplicaciones */}
        <Reveal className="mt-24 text-center">
          <h3 className="text-balance text-2xl font-extrabold md:text-4xl">Dos aplicaciones, una misma orden</h3>
        </Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {apps.map((a, i) => (
            <Reveal
              key={a.title}
              delay={i * 100}
              className="card-lift group rounded-3xl border border-border bg-white p-7 hover:border-fire/30 hover:shadow-[0_24px_60px_-36px_rgba(255,111,1,0.6)]"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-fire-soft text-fire transition-transform duration-300 group-hover:-rotate-6">
                <a.icon className="size-6" />
              </span>
              <h4 className="mt-5 text-xl font-extrabold">{a.title}</h4>
              <p className="text-sm font-bold text-fire">{a.who}</p>
              <p className="mt-3 leading-7 text-muted-foreground">{a.text}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 flex justify-center">
          <DemoCta note="Te lo mostramos con tus datos." />
        </Reveal>
      </div>
    </section>
  )
}

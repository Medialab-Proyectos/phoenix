import { Flame, PhoneCall, FileWarning, MapPinOff, ArrowRight, Radio, FileCheck2, Satellite } from "lucide-react"
import { Reveal } from "@/components/reveal"

const before = [
  { icon: PhoneCall, text: "Avances que viven en llamadas, chats y mensajes sueltos." },
  { icon: FileWarning, text: "Planillas en papel, fotos perdidas y reportes que tardan días." },
  { icon: MapPinOff, text: "Cero visibilidad de dónde está cada cuadrilla ahora mismo." },
]

const after = [
  { icon: Radio, text: "Cada avance se reporta en vivo desde la app, con o sin señal." },
  { icon: FileCheck2, text: "Evidencia, firma, QR y coordenadas en cada cierre, auditables." },
  { icon: Satellite, text: "Mapa en tiempo real de cuadrillas, rutas y órdenes vencidas." },
]

export function SolutionSection() {
  return (
    <section id="problema" className="relative overflow-hidden bg-[#fffaf4] py-20 md:py-28">
      <div className="section-shell relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f25a1d]">El reto en campo</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl">
            De las cenizas operativas a una operación que vuela.
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            La operación de cuadrillas se apaga entre datos dispersos y validaciones lentas. Phoenix la enciende de
            nuevo: ordena el dato en su origen y lo vuelve control en tiempo real.
          </p>
        </Reveal>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          {/* Antes */}
          <Reveal className="rounded-[28px] border border-black/8 bg-white p-7 shadow-sm">
            <div className="inline-flex items-center gap-2 rounded-full bg-black/5 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Antes
            </div>
            <div className="mt-6 grid gap-4">
              {before.map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-black/5 text-muted-foreground">
                    <item.icon className="size-4.5" />
                  </span>
                  <p className="leading-7 text-muted-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Arrow / flame */}
          <Reveal delay={120} className="hidden items-center justify-center lg:flex">
            <div className="animate-glow-pulse flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-[#ff8a3d] to-[#e0410d] text-white shadow-[0_0_40px_-6px_rgba(242,90,29,0.8)]">
              <Flame className="size-7" />
            </div>
          </Reveal>

          {/* Después */}
          <Reveal delay={200} className="card-lift rounded-[28px] border border-[#f25a1d]/25 bg-gradient-to-br from-white to-[#fff1e8] p-7 shadow-[0_24px_70px_-40px_rgba(242,90,29,0.6)]">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#f25a1d]/12 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[#f25a1d]">
              Con Phoenix
            </div>
            <div className="mt-6 grid gap-4">
              {after.map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-[#152f37] text-[#ffb15c]">
                    <item.icon className="size-4.5" />
                  </span>
                  <p className="font-medium leading-7 text-foreground">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="mt-10 flex justify-center lg:hidden">
          <a href="#plataforma" className="inline-flex items-center gap-2 text-sm font-semibold text-[#f25a1d]">
            Ver la plataforma <ArrowRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}

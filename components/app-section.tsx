import Image from "next/image"
import { WifiOff, PenTool, Camera, Receipt, Clock, QrCode } from "lucide-react"
import { Reveal } from "@/components/reveal"

const features = [
  { icon: WifiOff, title: "Online / Offline", text: "Guarda en el dispositivo sin señal y sincroniza solo al recuperar conexión." },
  { icon: QrCode, title: "QR y series", text: "Relevamiento y validación con la cámara en segundos." },
  { icon: Camera, title: "Evidencia GPS", text: "Antes y después con fecha, hora y coordenadas." },
  { icon: PenTool, title: "Firma digital", text: "Aceptación del cliente directo en pantalla." },
  { icon: Receipt, title: "Viáticos y materiales", text: "Gastos con comprobante e insumos consumidos." },
  { icon: Clock, title: "Jornada laboral", text: "Control de asistencia y horas extras del equipo." },
]

export function AppSection() {
  return (
    <section id="app" className="relative overflow-hidden bg-[#fffaf4] py-20 md:py-28">
      <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[0.95fr_1.05fr]">
        {/* Visuals */}
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-6 -z-10 rounded-[40px] bg-gradient-to-br from-[#ff8a3d]/30 to-[#e0410d]/10 blur-2xl" />
            <div className="overflow-hidden rounded-[28px] border border-black/8 shadow-2xl">
              <Image
                src="/field-team.png"
                alt="Técnico de campo registrando trabajo desde la app Phoenix"
                width={512}
                height={512}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="animate-float absolute -right-4 -bottom-10 w-40 drop-shadow-2xl sm:-right-10 sm:w-48">
              <Image
                src="/phoenix-app.png"
                alt="Pantalla de la aplicación móvil Phoenix"
                width={300}
                height={620}
                className="h-auto w-full"
              />
            </div>
            <div className="glass absolute -left-3 top-6 flex items-center gap-2 rounded-2xl px-3 py-2 shadow-lg sm:-left-8">
              <span className="live-dot size-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-semibold text-foreground">Sincronizado</span>
            </div>
          </div>
        </Reveal>

        {/* Copy + features */}
        <div className="order-1 lg:order-2">
          <Reveal>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f25a1d]">App móvil nativa</p>
            <h2 className="mt-3 text-balance text-3xl font-black leading-tight md:text-5xl">
              El campo, en la palma de la mano.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-muted-foreground">
              Android e iOS con agenda técnica en tiempo real, captura de métricas y fiscalización electrónica del
              trabajo. Diseñada para funcionar incluso donde no hay señal.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {features.map((f, i) => (
              <Reveal
                key={f.title}
                delay={(i % 2) * 80}
                className="card-lift rounded-2xl border border-black/8 bg-white p-5 shadow-sm hover:border-[#f25a1d]/30"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-[#fff1e8] text-[#f25a1d]">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-4 font-semibold">{f.title}</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

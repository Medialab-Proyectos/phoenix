import { Clock3, ShieldCheck, WifiOff } from "lucide-react"
import { DemoCta } from "@/components/demo-cta"
import { LiveMonitor } from "@/components/live-monitor"
import { Spotlight } from "@/components/spotlight"
import { VideoButton } from "@/components/video-button"
import { siteConfig } from "@/lib/site-config"

export function HeroSection() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-ink text-white">
      {/* Luz ambiente */}
      <div className="pointer-events-none absolute inset-0 -z-20">
        <div className="ember-glow absolute -top-40 right-[8%] h-[520px] w-[520px] opacity-80" />
        <div className="ember-glow animate-aurora absolute top-1/3 right-[-12%] h-[460px] w-[460px] opacity-70 [animation-delay:-6s]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle_at_50%_30%,black,transparent_75%)]" />
      </div>
      <Spotlight />


      <div className="section-shell relative grid min-h-svh items-center gap-12 pt-28 pb-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-32">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
            <span className="live-dot size-2 rounded-full bg-emerald" />
            Software de gestión de cuadrillas para ISP y operadores
          </span>

          <h1 className="mt-6 text-balance text-[2.75rem] leading-[1.02] font-bold sm:text-6xl lg:text-[4.25rem]">
            Haz <span className="text-gradient-fire">renacer</span> tu operación de campo.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            App móvil para tus técnicos y aplicación de escritorio para tu oficina: órdenes, evidencia y cuadrillas{" "}
            <span className="font-semibold text-white">en tiempo real, con o sin señal.</span>
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <DemoCta />
            <VideoButton />
          </div>
          <p className="mt-4 text-sm text-white/50">
            Toma 30 segundos. Te respondemos en {siteConfig.responseTime}.
          </p>

          <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-3 text-sm text-white/60 sm:flex-nowrap">
            <li className="inline-flex items-center gap-2 whitespace-nowrap">
              <WifiOff className="size-4 shrink-0 text-fire-yellow" /> Funciona sin señal
            </li>
            <li className="inline-flex items-center gap-2 whitespace-nowrap">
              <ShieldCheck className="size-4 shrink-0 text-fire-yellow" /> Cifrado y auditoría
            </li>
            <li className="inline-flex items-center gap-2 whitespace-nowrap">
              <Clock3 className="size-4 shrink-0 text-fire-yellow" /> Demo de {siteConfig.demoLength}
            </li>
          </ul>
        </div>

        {/* Producto en acción */}
        <div className="relative lg:-mr-6">
          <div className="ember-glow animate-glow-pulse absolute inset-6 -z-10" />
          <LiveMonitor />
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink" />
    </section>
  )
}

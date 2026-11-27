import Image from "next/image"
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
        <div className="ember-glow animate-aurora absolute -top-40 left-[20%] h-[560px] w-[560px]" />
        <div className="ember-glow animate-aurora absolute top-1/3 right-[-12%] h-[460px] w-[460px] opacity-70 [animation-delay:-6s]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(circle_at_50%_30%,black,transparent_75%)]" />
      </div>
      <Spotlight />

      <Image
        src="/media/phoenix-mark.png"
        alt=""
        aria-hidden="true"
        width={1400}
        height={1025}
        className="animate-float-slow pointer-events-none absolute top-24 -left-52 -z-10 hidden w-[680px] max-w-none opacity-[0.06] lg:block"
        sizes="680px"
        loading="eager"
      />

      <div className="section-shell relative grid min-h-svh items-center gap-12 pt-28 pb-16 lg:grid-cols-[1fr_1.05fr] lg:gap-10 lg:pt-32">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold text-white/80 backdrop-blur">
            <span className="live-dot size-2 rounded-full bg-emerald" />
            Software de gestión de cuadrillas para ISP y operadores
          </span>

          <h1 className="mt-6 text-balance text-[2.75rem] leading-[1.02] font-extrabold sm:text-6xl lg:text-[4.25rem]">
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

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/60">
            <li className="inline-flex items-center gap-2">
              <WifiOff className="size-4 text-fire-yellow" /> Funciona sin señal
            </li>
            <li className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-fire-yellow" /> Cifrado SSL/TLS y auditoría
            </li>
            <li className="inline-flex items-center gap-2">
              <Clock3 className="size-4 text-fire-yellow" /> Demo de {siteConfig.demoLength}
            </li>
          </ul>
        </div>

        {/* Producto en acción */}
        <div className="relative lg:-mr-6">
          <div className="ember-glow animate-glow-pulse absolute inset-6 -z-10" />
          <LiveMonitor />
          <div className="animate-float pointer-events-none absolute -right-4 -bottom-20 hidden w-32 rotate-[5deg] drop-shadow-[0_30px_50px_rgba(0,0,0,0.6)] sm:block xl:-right-16 xl:w-40">
            <Image
              src="/media/app-orden.png"
              alt="Orden de trabajo en la app móvil Phoenix"
              width={900}
              height={1600}
              sizes="176px"
              className="h-auto w-full rounded-[22px] border-[5px] border-[#0d0d0f]"
            />
          </div>
        </div>
      </div>

      {/* Indicador de scroll */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-ink" />
    </section>
  )
}

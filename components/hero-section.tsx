import Image from "next/image"
import { ArrowUpRight, Activity, MapPin, ShieldCheck, Sparkles, QrCode } from "lucide-react"

export function HeroSection() {
  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-[#0b0a10] text-white">
      {/* Ambient fire light */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="ember-glow animate-aurora absolute -top-32 left-1/2 h-[520px] w-[520px] -translate-x-1/2" />
        <div className="ember-glow animate-aurora absolute right-[-10%] top-1/3 h-[420px] w-[420px] [animation-delay:-6s]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(255,122,47,0.22),transparent_55%)]" />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "46px 46px",
            maskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 30%, black, transparent 75%)",
          }}
        />
      </div>

      {/* Phoenix watermark */}
      <Image
        src="/phoenix-art.png"
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        className="animate-float-slow pointer-events-none absolute -right-24 top-24 hidden w-[640px] max-w-none opacity-20 mix-blend-screen lg:block"
        priority
      />

      <div className="section-shell relative grid min-h-[calc(100svh-0px)] items-center gap-12 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:pt-36">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur">
            <Sparkles className="size-3.5 text-[#ffb15c]" />
            Gestión inteligente de cuadrillas · Propuesta para América Móvil
          </span>

          <h1 className="mt-6 text-balance text-5xl font-black leading-[0.98] tracking-tight md:text-7xl">
            Haz <span className="text-gradient-fire">renacer</span> tu operación de campo.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70 md:text-xl">
            Phoenix convierte el caos de llamadas, fotos y planillas en una sola plataforma viva: cuadrillas,
            órdenes, materiales y evidencia <span className="font-semibold text-white">en tiempo real</span>,
            online y offline.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#registro"
              className="btn-fire inline-flex h-[52px] items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold text-white"
            >
              Quiero registrarme
              <ArrowUpRight className="size-5" />
            </a>
            <a
              href="#plataforma"
              className="inline-flex h-[52px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-4 text-base font-semibold text-white backdrop-blur transition-all hover:border-white/40 hover:bg-white/10"
            >
              <QrCode className="size-5 text-[#ffb15c]" />
              Ver cómo funciona
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-white/60">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#ffb15c]" /> SSL/TLS y auditoría
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-[#ffb15c]" /> Geolocalización en tiempo real
            </span>
            <span className="inline-flex items-center gap-2">
              <Activity className="size-4 text-[#ffb15c]" /> Online / Offline
            </span>
          </div>
        </div>

        {/* App showcase */}
        <div className="relative">
          <div className="relative mx-auto max-w-[560px]">
            <div className="ember-glow animate-glow-pulse absolute inset-0 -z-10 scale-110" />
            <Image
              src="/pho.fw.png"
              alt="Aplicación móvil Phoenix: agenda técnica, monitor y chat en el celular"
              width={1100}
              height={900}
              className="animate-float h-auto w-full drop-shadow-[0_40px_80px_rgba(242,90,29,0.35)]"
              priority
            />

          </div>
        </div>
      </div>
    </section>
  )
}

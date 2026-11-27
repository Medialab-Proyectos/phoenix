import Image from "next/image"
import { ArrowUpRight, Mail, Phone } from "lucide-react"
import { demoCta, siteConfig } from "@/lib/site-config"

export function SiteFooter({ showCta = true }: { showCta?: boolean }) {
  return (
    <footer className="relative bg-ink text-white">
      {showCta && (
        <div className="section-shell relative pt-24">
          {/* Banda CTA (UI Kit · footer) */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-[#2c2e30] via-[#3a2420] to-[#4a2418] px-6 py-12 shadow-2xl sm:px-12 md:py-14">
            <div className="ember-glow absolute -bottom-24 -left-16 size-80 opacity-70" />
            <Image
              src="/media/phoenix-mark.png"
              alt=""
              aria-hidden="true"
              width={1400}
              height={1025}
              sizes="(min-width: 768px) 420px, 300px"
              className="animate-float-slow pointer-events-none absolute top-1/2 -left-24 w-[300px] max-w-none -translate-y-1/2 opacity-25 drop-shadow-[0_20px_60px_rgba(255,111,1,0.45)] lg:left-6 lg:w-[400px] lg:opacity-100"
            />
            <div className="relative ml-auto max-w-lg text-center md:text-right">
              <p className="text-3xl leading-tight font-bold text-balance md:text-4xl">
                Tu operación de campo, <span className="text-gradient-fire">bajo control</span> desde hoy.
              </p>
              <p className="mt-3 text-white/65">Una demo de {siteConfig.demoLength} con tus cuadrillas y tus órdenes.</p>
              <a
                href="/#demo"
                className="btn-fire mt-7 inline-flex h-[52px] items-center gap-2 rounded-full px-7 text-base font-bold text-white"
              >
                {demoCta}
                <ArrowUpRight className="size-5" />
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="section-shell flex flex-col gap-6 py-10 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Image src="/phoenix-logo.png" alt="MegaLogic Phoenix" width={396} height={96} className="h-7 w-auto brightness-0 invert" />
          <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {siteConfig.linkedinUrl && (
            <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-white">
              <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
              </svg>
              LinkedIn
            </a>
          )}
          <a href={`mailto:${siteConfig.contactEmail}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            <Mail className="size-4" /> {siteConfig.contactEmail}
          </a>
          <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex items-center gap-2 transition-colors hover:text-white">
            <Phone className="size-4" /> {siteConfig.phone}
          </a>
          <a href="/politica-de-datos" className="transition-colors hover:text-white">
            Política de datos
          </a>
        </div>
      </div>
    </footer>
  )
}

"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"
import { demoCta } from "@/lib/site-config"

const links = [
  { href: "/#solucion", label: "Solución" },
  { href: "/#resultados", label: "Resultados" },
  { href: "/#preguntas", label: "Preguntas" },
]

export function SiteHeader() {
  // Arranca "con fondo" para que el logo blanco sea legible aunque la página
  // cargue a mitad de scroll; el efecto lo corrige al hidratar.
  const [scrolled, setScrolled] = useState(true)
  const [open, setOpen] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 24)
        const max = document.documentElement.scrollHeight - window.innerHeight
        setProgress(max > 0 ? Math.min(y / max, 1) : 0)
      })
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("scroll", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-500",
        scrolled || open
          ? "border-b border-white/8 bg-ink/85 py-2 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-4",
      )}
    >
      <div className="section-shell flex items-center justify-between">
        <a href="/#inicio" aria-label="Ir al inicio" className="transition-opacity hover:opacity-80">
          <Image
            src="/phoenix-logo.png"
            alt="MegaLogic Phoenix"
            width={396}
            height={96}
            className="h-8 w-auto brightness-0 invert md:h-9"
            priority
          />
        </a>

        <nav aria-label="Principal" className="hidden items-center gap-8 text-sm font-semibold md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="group relative text-white/70 transition-colors hover:text-white">
              {l.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-fire transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="/#demo"
            className="btn-fire hidden h-10 items-center gap-1.5 rounded-full px-5 text-sm font-bold text-white sm:inline-flex"
          >
            {demoCta}
            <ArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex size-10 items-center justify-center rounded-full text-white md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden">
          <div className="section-shell grid gap-1 pt-3 pb-2">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-semibold text-white/85 transition-colors hover:bg-white/5"
              >
                {l.label}
              </a>
            ))}
            <a
              href="/#demo"
              onClick={() => setOpen(false)}
              className="btn-fire mt-1 inline-flex h-12 items-center justify-center gap-1.5 rounded-full px-5 text-base font-bold text-white"
            >
              {demoCta}
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}

      {/* Progreso de lectura */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-fire-yellow via-fire to-fire-red"
        style={{ transform: `scaleX(${progress})`, opacity: scrolled ? 1 : 0 }}
      />
    </header>
  )
}

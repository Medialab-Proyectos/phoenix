"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

const links = [
  { href: "#problema", label: "El reto" },
  { href: "#plataforma", label: "Plataforma" },
  { href: "#app", label: "App móvil" },
  { href: "#resultados", label: "Resultados" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-black/5 bg-[#fffaf4]/85 py-2 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent py-3",
      )}
    >
      <div className="section-shell flex items-center justify-between">
        <a href="#inicio" aria-label="Ir al inicio" className="transition-opacity hover:opacity-80">
          <Image
            src="/phoenix-logo.png"
            alt="MegaLogic Phoenix"
            width={396}
            height={96}
            className={cn("w-auto transition-all duration-500", scrolled ? "h-8 md:h-9" : "h-9 brightness-0 invert md:h-10")}
            priority
          />
        </a>

        <nav className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "group relative transition-colors",
                scrolled ? "text-muted-foreground hover:text-foreground" : "text-white/75 hover:text-white",
              )}
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 h-px w-0 bg-[#f25a1d] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#registro"
            className={cn(
              "btn-fire hidden h-10 items-center gap-1.5 rounded-full px-5 text-sm font-semibold text-white sm:inline-flex",
            )}
          >
            Registrarme
            <ArrowUpRight className="size-4" />
          </a>
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full lg:hidden",
              scrolled ? "text-foreground" : "text-white",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden">
          <div className="section-shell mt-2 grid gap-1 rounded-2xl border border-black/8 bg-[#fffaf4]/95 p-3 shadow-xl backdrop-blur-xl">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-[#fff1e8]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#registro"
              onClick={() => setOpen(false)}
              className="btn-fire mt-1 inline-flex h-11 items-center justify-center gap-1.5 rounded-xl px-5 text-sm font-semibold text-white"
            >
              Registrarme
              <ArrowUpRight className="size-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

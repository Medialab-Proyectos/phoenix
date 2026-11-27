"use client"

import { useEffect, useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { demoCta } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/**
 * Barra fija inferior en celular: aparece al dejar el inicio y se oculta
 * cuando el formulario está a la vista. No tapa contenido (no es emergente).
 */
export function MobileCtaBar() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const hero = document.getElementById("inicio")
    const demo = document.getElementById("demo")
    if (!hero || !demo) return
    let pastHero = false
    let demoVisible = false
    const update = () => setShow(pastHero && !demoVisible)
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.target === hero) pastHero = !e.isIntersecting
        if (e.target === demo) demoVisible = e.isIntersecting
      }
      update()
    })
    io.observe(hero)
    io.observe(demo)
    return () => io.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!show}
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/90 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] backdrop-blur-xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden",
        show ? "translate-y-0" : "pointer-events-none translate-y-full",
      )}
    >
      <a
        href="#demo"
        tabIndex={show ? 0 : -1}
        className="btn-fire flex h-12 items-center justify-center gap-2 rounded-full text-base font-bold text-white"
      >
        {demoCta} · gratis
        <ArrowUpRight className="size-5" />
      </a>
    </div>
  )
}

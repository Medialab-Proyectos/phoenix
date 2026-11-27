"use client"

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react"
import { cn } from "@/lib/utils"

type RevealProps = {
  children: ReactNode
  className?: string
  /** Stagger delay in ms */
  delay?: number
  as?: ElementType
}

/**
 * Animación de entrada al hacer scroll.
 * El contenido es visible por defecto (sin JS, mientras hidrata, o para Google);
 * solo los elementos que están fuera de pantalla se ocultan y luego aparecen.
 */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<"static" | "hidden" | "shown">("static")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const rect = el.getBoundingClientRect()
    // Ya está a la vista (o por encima): no se anima, queda tal cual.
    if (rect.top < window.innerHeight * 0.92) return

    setPhase("hidden")
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setPhase("shown")
          io.disconnect()
        }
      },
      { threshold: 0, rootMargin: "0px 0px -40px 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn(phase !== "static" && "reveal", phase === "shown" && "is-visible", className)}
      style={delay && phase !== "static" ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}

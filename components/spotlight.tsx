"use client"

import { useEffect, useRef } from "react"

/** Luz cálida que sigue al cursor dentro de su sección (solo con puntero fino). */
export function Spotlight({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    if (!window.matchMedia("(pointer: fine)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    let raf = 0
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const r = parent.getBoundingClientRect()
        el.style.setProperty("--x", `${e.clientX - r.left}px`)
        el.style.setProperty("--y", `${e.clientY - r.top}px`)
        el.style.opacity = "1"
      })
    }
    const onLeave = () => {
      el.style.opacity = "0"
    }
    parent.addEventListener("pointermove", onMove)
    parent.addEventListener("pointerleave", onLeave)
    return () => {
      parent.removeEventListener("pointermove", onMove)
      parent.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 ${className}`}
      style={{
        background:
          "radial-gradient(520px circle at var(--x, 50%) var(--y, 30%), rgba(255,111,1,0.16), transparent 60%)",
      }}
    />
  )
}

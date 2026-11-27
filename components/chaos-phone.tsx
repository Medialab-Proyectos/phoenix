"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ImageOff, PhoneMissed } from "lucide-react"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

/** El "antes": un chat de supervisión caótico que se llena solo. */

type Msg = { from: "sup" | "tec"; text?: string; photo?: boolean; missed?: boolean }

const script: Msg[] = [
  { from: "sup", text: "¿Ya llegaste a la orden 4521?" },
  { from: "tec", text: "Sin señal aquí 😓" },
  { from: "sup", text: "Mándame la foto del empalme" },
  { from: "tec", photo: true },
  { from: "sup", missed: true },
  { from: "sup", text: "¿Cuál cliente era? No encuentro la planilla" },
  { from: "tec", text: "Te la paso en la tarde" },
  { from: "sup", missed: true },
  { from: "sup", text: "¿¿Dónde está la cuadrilla 07??" },
]

export function ChaosPhone() {
  const reduce = useReducedMotion()
  const [count, setCount] = useState(reduce ? script.length : 2)
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (reduce) {
      setCount(script.length)
      return
    }
    if (!visible) return
    const id = window.setInterval(() => {
      setCount((c) => (c >= script.length + 2 ? 2 : c + 1))
    }, 1300)
    return () => window.clearInterval(id)
  }, [visible, reduce])

  useEffect(() => {
    const l = listRef.current
    if (l) l.scrollTo({ top: l.scrollHeight, behavior: reduce ? "auto" : "smooth" })
  }, [count, reduce])

  const shown = script.slice(0, Math.min(count, script.length))
  const missed = shown.filter((m) => m.missed).length
  const lastIsMissed = shown[shown.length - 1]?.missed

  return (
    <div ref={ref} className="relative mx-auto w-[270px]">
      <div
        className={`relative rounded-[42px] border-[9px] border-[#0d0d0f] bg-[#0d0d0f] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.45)] ${lastIsMissed ? "shake" : ""}`}
      >
        <div className="absolute top-2 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
        <div className="overflow-hidden rounded-[33px] bg-[#ece5dd]">
          {/* Encabezado del chat */}
          <div className="flex items-center gap-2 bg-[#2c2e30] px-3 pt-8 pb-3 text-white">
            <ChevronLeft className="size-4 text-white/70" />
            <div className="flex size-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold">CZ</div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold">Cuadrillas zona norte</p>
              <p className="truncate text-[10px] text-white/55">12 participantes</p>
            </div>
            <span className="rounded-full bg-fire-red px-1.5 py-0.5 text-[10px] font-bold tabular-nums">
              {47 + count * 3}
            </span>
          </div>

          <div ref={listRef} className="flex h-[360px] flex-col gap-2 overflow-hidden px-3 py-3" aria-live="off">
            {shown.map((m, i) =>
              m.missed ? (
                <div key={i} className="pop-in mx-auto flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[10px] font-bold text-fire-red">
                  <PhoneMissed className="size-3" /> Llamada perdida
                </div>
              ) : (
                <div
                  key={i}
                  className={`pop-in max-w-[82%] rounded-2xl px-3 py-2 text-[12px] leading-snug shadow-sm ${
                    m.from === "sup" ? "self-start rounded-tl-sm bg-white text-[#1b1c1e]" : "self-end rounded-tr-sm bg-[#dcf8c6] text-[#1b1c1e]"
                  }`}
                >
                  {m.from === "sup" && <p className="mb-0.5 text-[10px] font-bold text-fire">Supervisor</p>}
                  {m.photo ? (
                    <div className="flex h-20 w-36 flex-col items-center justify-center gap-1 rounded-lg bg-[#9aa5a0] text-[10px] text-white/90 blur-[0.6px]">
                      <ImageOff className="size-4" />
                      Foto borrosa · sin ubicación
                    </div>
                  ) : (
                    m.text
                  )}
                </div>
              ),
            )}
          </div>

          <div className="flex items-center justify-center gap-1.5 border-t border-black/5 bg-white/70 py-2 text-[11px] font-bold text-fire-red">
            <PhoneMissed className="size-3.5" />
            <span className="tabular-nums">{missed + 1}</span> llamadas perdidas
          </div>
        </div>
      </div>
    </div>
  )
}

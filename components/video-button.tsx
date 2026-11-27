"use client"

import { useEffect, useRef, useState } from "react"
import { Play, X } from "lucide-react"
import { siteConfig } from "@/lib/site-config"
import { cn } from "@/lib/utils"

/**
 * Botón "Ver el video (30 s)". Si no hay video configurado, enlaza a la
 * sección de solución para que el botón nunca quede roto.
 */
export function VideoButton({ className, label = "Ver el video (30 s)" }: { className?: string; label?: string }) {
  const [open, setOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const url = siteConfig.videoUrl

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const base = cn(
    "group inline-flex h-[52px] items-center justify-center gap-3 rounded-full border border-white/20 bg-white/5 pr-6 pl-2 text-base font-bold text-white backdrop-blur transition-all hover:border-white/40 hover:bg-white/10",
    className,
  )
  const icon = (
    <span className="flex size-9 items-center justify-center rounded-full bg-white text-ink transition-transform duration-300 group-hover:scale-110">
      <Play className="ml-0.5 size-4 fill-current" />
    </span>
  )

  if (!url) {
    return (
      <a href="#solucion" className={base}>
        {icon}
        Ver cómo funciona
      </a>
    )
  }

  const isMp4 = url.endsWith(".mp4")

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={base}>
        {icon}
        {label}
      </button>
      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialogRef.current && setOpen(false)}
        className="m-auto w-[min(960px,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-black/80 backdrop:backdrop-blur-sm"
      >
        <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
          {open &&
            (isMp4 ? (
              <video src={url} controls autoPlay playsInline className="size-full" />
            ) : (
              <iframe
                src={`${url}${url.includes("?") ? "&" : "?"}autoplay=1`}
                title="Video de Phoenix"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
                className="size-full"
              />
            ))}
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar video"
          className="absolute -top-12 right-0 flex size-10 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <X className="size-5" />
        </button>
      </dialog>
    </>
  )
}

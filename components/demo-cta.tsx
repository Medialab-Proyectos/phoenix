import { ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { demoCta } from "@/lib/site-config"

type DemoCtaProps = {
  /** Frase pequeña que cambia según el panel (Figma: "Botón en cada panel"). */
  note?: string
  label?: string
  className?: string
  size?: "md" | "lg"
  tone?: "dark" | "light"
}

export function DemoCta({ note, label = demoCta, className, size = "lg", tone = "light" }: DemoCtaProps) {
  return (
    <div className={cn("flex flex-col gap-3 sm:flex-row sm:items-center", className)}>
      <a
        href="#demo"
        className={cn(
          "btn-fire inline-flex items-center justify-center gap-2 rounded-full font-bold text-white",
          size === "lg" ? "h-[52px] px-7 text-base" : "h-11 px-5 text-sm",
        )}
      >
        {label}
        <ArrowUpRight className={size === "lg" ? "size-5" : "size-4"} />
      </a>
      {note && (
        <span className={cn("text-sm", tone === "dark" ? "text-white/55" : "text-muted-foreground")}>{note}</span>
      )}
    </div>
  )
}

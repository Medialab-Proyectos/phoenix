import Image from "next/image"
import type { ReactNode } from "react"
import {
  BarChart3,
  Bell,
  Boxes,
  CalendarDays,
  ClipboardList,
  FileText,
  Map as MapIcon,
  Menu,
  Settings,
  Users,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"

const sideIcons = [CalendarDays, ClipboardList, Wrench, Users, MapIcon, Boxes, BarChart3, FileText, Settings]

/**
 * Marco del backoffice real de Phoenix (presentación comercial):
 * barra superior naranja con el logo, menú lateral oscuro y área de trabajo clara.
 */
export function BackofficeFrame({
  title,
  activeIcon = 4,
  right,
  children,
  className,
  compact,
}: {
  title: string
  activeIcon?: number
  right?: ReactNode
  children: ReactNode
  className?: string
  compact?: boolean
}) {
  return (
    <div className={cn("overflow-hidden bg-white text-[#1b1c1e]", className)}>
      {/* Barra superior */}
      <div className={cn("flex items-stretch", compact ? "h-8" : "h-10")}>
        <div className={cn("flex shrink-0 items-center bg-[#1f2023]", compact ? "w-[96px] px-3" : "w-[128px] px-4")}>
          <Image
            src="/media/phoenix-logo-white.png"
            alt="MegaLogic Phoenix"
            width={396}
            height={96}
            sizes="100px"
            className="h-auto w-full"
          />
        </div>
        <div className="flex w-9 items-center justify-center bg-[#ff5a00] text-white/90">
          <Menu className="size-3.5" />
        </div>
        <div className="relative flex flex-1 items-center justify-start bg-gradient-to-r from-[#ff5a00] to-[#ff6f01] pr-4 pl-1.5">
          <span className="text-[8px] font-medium tracking-[0.12em] text-white/90 uppercase">{title}</span>
          <div className="absolute right-4 flex items-center gap-2.5 text-white">
            {right}
            <Bell className="size-3 opacity-90" />
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Menú lateral */}
        <div className={cn("flex shrink-0 flex-col items-center bg-[#26272b]", compact ? "w-8 gap-3 py-4" : "w-10 gap-3.5 py-5")} aria-hidden="true">
          {sideIcons.map((Icon, i) => (
            <Icon key={i} className={cn(compact ? "size-3" : "size-3.5", i === activeIcon ? "text-[#ff6f01]" : "text-white/40")} />
          ))}
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  )
}

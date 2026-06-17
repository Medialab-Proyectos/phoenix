import Image from "next/image"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-6">
        <Image
          src="/phoenix-logo.png"
          alt="MegaLogic Phoenix"
          width={180}
          height={40}
          className="h-8 w-auto md:h-9"
          priority
        />
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          <a href="#como-funciona" className="transition-colors hover:text-foreground">
            Cómo funciona
          </a>
          <a href="#solucion" className="transition-colors hover:text-foreground">
            Solución
          </a>
          <a href="#beneficios" className="transition-colors hover:text-foreground">
            Beneficios
          </a>
          <a href="#contacto" className="transition-colors hover:text-foreground">
            Contacto
          </a>
        </nav>
        <Button asChild className="shrink-0 whitespace-nowrap px-6 font-semibold">
          <a href="#contacto">Agendar demo</a>
        </Button>
      </div>
    </header>
  )
}

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      {/* CTA final */}
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/60 p-8 md:p-12">
          <Image
            src="/phoenix-art.png"
            alt=""
            aria-hidden="true"
            width={400}
            height={400}
            className="pointer-events-none absolute -right-8 -top-8 h-[280px] w-auto opacity-30"
          />
          <div className="relative flex flex-col items-start gap-5">
            <Image
              src="/phoenix-logo.png"
              alt="MegaLogic Phoenix"
              width={200}
              height={44}
              className="h-9 w-auto"
            />
            <h2 className="max-w-lg text-balance text-2xl font-bold tracking-tight md:text-3xl">
              Únete a las empresas que ya gestionan todas sus necesidades operativas con Phoenix
            </h2>
            <Button asChild size="lg" className="font-semibold">
              <a href="#contacto">
                Solicitar demo
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-muted-foreground md:flex-row md:px-6">
          <p>© {new Date().getFullYear()} MegaLogic Phoenix. Todos los derechos reservados.</p>
          <nav className="flex gap-6">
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
        </div>
      </div>
    </footer>
  )
}

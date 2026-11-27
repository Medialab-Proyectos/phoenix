import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = {
  title: "Política de datos | Phoenix",
  description: "Cómo usa MegaLogic Phoenix los datos que nos envías en el formulario de demo.",
  alternates: { canonical: "/politica-de-datos" },
}

export default function PoliticaDatosPage() {
  return (
    <div className="min-h-screen bg-white text-foreground">
      <SiteHeader />
      <div className="bg-ink pt-32 pb-14 text-white">
        <div className="section-shell max-w-3xl">
          <h1 className="text-4xl font-extrabold md:text-5xl">Política de datos</h1>
        </div>
      </div>
      <main className="section-shell max-w-3xl py-14">
        <div className="grid gap-6 leading-7 text-muted-foreground">
          <p>
            Usamos los datos que nos envías en el formulario (nombre, correo, empresa, cargo, teléfono, país y tamaño de
            tu equipo) solo para contactarte sobre Phoenix y preparar tu demo.
          </p>
          <p>No vendemos ni compartimos tus datos con terceros para fines comerciales.</p>
          <p>
            Puedes pedir que actualicemos o eliminemos tus datos en cualquier momento escribiendo a{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="font-semibold text-fire underline underline-offset-2">
              {siteConfig.contactEmail}
            </a>
            .
          </p>
        </div>
      </main>
      <SiteFooter showCta={false} />
    </div>
  )
}

import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ThanksContent } from "@/components/thanks-content"

// Figma: /gracias tiene URL propia para medir conversiones y no se indexa.
export const metadata: Metadata = {
  title: "Gracias por tu solicitud | Phoenix",
  description: "Recibimos tu solicitud de demo de Phoenix.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/gracias" },
}

export default function GraciasPage() {
  return (
    <div className="min-h-screen bg-paper text-foreground">
      <SiteHeader />
      <main>
        <ThanksContent />
      </main>
      <SiteFooter showCta={false} />
    </div>
  )
}

import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { MetricsSection } from "@/components/metrics-section"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { AppShowcase } from "@/components/app-showcase"
import { ResultsSection } from "@/components/results-section"
import { DemoSection } from "@/components/demo-section"
import { FaqSection } from "@/components/faq-section"
import { SiteFooter } from "@/components/site-footer"
import { MobileCtaBar } from "@/components/mobile-cta-bar"

// Recorrido del Figma: Atención → Interés → Deseo → Acción
export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <MetricsSection />
        <ProblemSection />
        <SolutionSection />
        <AppShowcase />
        <ResultsSection />
        <DemoSection />
        <FaqSection />
      </main>
      <SiteFooter />
      <MobileCtaBar />
    </div>
  )
}

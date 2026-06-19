import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { SolutionSection } from "@/components/solution-section"
import { PlatformSection } from "@/components/platform-section"
import { AppSection } from "@/components/app-section"
import { BenefitsSection } from "@/components/benefits-section"
import { RegisterSection } from "@/components/register-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsSection />
        <SolutionSection />
        <PlatformSection />
        <AppSection />
        <BenefitsSection />
        <RegisterSection />
      </main>
      <SiteFooter />
    </div>
  )
}

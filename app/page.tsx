import { SiteHeader } from "@/components/site-header"
import { HeroSection } from "@/components/hero-section"
import { StepsSection } from "@/components/steps-section"
import { SolutionSection } from "@/components/solution-section"
import { BenefitsSection } from "@/components/benefits-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Page() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <StepsSection />
        <SolutionSection />
        <BenefitsSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}

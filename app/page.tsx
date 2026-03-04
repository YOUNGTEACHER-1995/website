import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { BrandStory } from "@/components/brand-story"
import { ValuesSection } from "@/components/values-section"
import { CollectionSection } from "@/components/collection-section"
import { StatsSection } from "@/components/stats-section"
import { TeamSection } from "@/components/team-section"
import { ContactSection } from "@/components/contact-section"
import { SiteFooter } from "@/components/site-footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <BrandStory />
      <StatsSection />
      <ValuesSection />
      <CollectionSection />
      <TeamSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}

import { HeroSection } from "@/sections/hero"
import { SkillsSection } from "@/sections/skills"
import { ProjectsSection } from "@/sections/projects"
import { StatsSection } from "@/sections/stats"
import { CTASection } from "@/sections/cta"

export default function Home() {
  return (
    <div className="relative">
      <HeroSection />
      <StatsSection />
      <SkillsSection />
      <ProjectsSection />
      <CTASection />
    </div>
  )
}

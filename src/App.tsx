import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { CurrentStatusSection } from './components/sections/CurrentStatusSection'
import { HeroSection } from './components/sections/HeroSection'
import { InterestsSection } from './components/sections/InterestsSection'
import { ProjectsSection } from './components/sections/ProjectsSection'
import { SkillsSection } from './components/sections/SkillsSection'
import { TechnologiesSection } from './components/sections/TechnologiesSection'
import { TimelineSection } from './components/sections/TimelineSection'
import { AppLayout } from './components/layout/AppLayout'

export default function App() {
  return (
    <AppLayout>
      <HeroSection />
      <AboutSection />
      <CurrentStatusSection />
      <TechnologiesSection />
      <TimelineSection />
      <ProjectsSection />
      <SkillsSection />
      <InterestsSection />
      <ContactSection />
    </AppLayout>
  )
}

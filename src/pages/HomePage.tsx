import { AboutSection } from '../components/sections/AboutSection';
import { ContactSection } from '../components/sections/ContactSection';
import { CurrentlyWorkingOnSection } from '../components/sections/CurrentlyWorkingOnSection';
import { EducationSection } from '../components/sections/EducationSection';
import { HeroSection } from '../components/sections/HeroSection';
import { OpenSourcePreviewSection } from '../components/sections/OpenSourcePreviewSection';
import { ProjectsSection } from '../components/sections/ProjectsSection';
import { SkillsSection } from '../components/sections/SkillsSection';

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CurrentlyWorkingOnSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <OpenSourcePreviewSection />
      <ContactSection />
    </>
  );
}

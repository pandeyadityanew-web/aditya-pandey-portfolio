import { HeroSection } from "@/components/sections/HeroSection";
import { BuilderJourney } from "@/components/sections/BuilderJourney";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";
import { RecognitionSkillsSection } from "@/components/sections/RecognitionSkillsSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BuilderJourney />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <EducationSection />
      <RecognitionSkillsSection />
    </>
  );
}

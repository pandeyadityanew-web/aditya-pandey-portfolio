import { HeroSection } from "@/components/sections/HeroSection";
import { FiveThingsMotif } from "@/components/sections/FiveThingsMotif";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { EducationSection } from "@/components/sections/EducationSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FiveThingsMotif />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <EducationSection />
    </>
  );
}

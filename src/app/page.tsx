import { HeroSection } from "@/components/sections/HeroSection";
import { ScrollGradientReveal } from "@/components/ui/scroll-gradient-reveal";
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
      <ScrollGradientReveal
        beforeColor="#F7F5EF"
        gradient={["#F0E8C9", "#FF4B1F", "#9E2E14", "#2B2B25"]}
        afterColor="#171713"
        scrollLength={2.2}
        waveHeight={0.55}
        waveWidth={0.28}
        wavePosition={0.5}
        softness={0.36}
        grain={4}
        smoothness={0.12}
        beforeText="Not every answer"
        beforeText2="is written down yet."
        beforeTextColor="#171713"
        beforeTextColor2="rgba(23, 23, 19, 0.5)"
        beforePosition="center"
        afterText="So here is how"
        afterText2="I keep building."
        afterTextColor="#F7F5EF"
        afterTextColor2="#F0E8C9"
        afterPosition="center"
        fontSize={64}
        tabletFontSize={48}
        phoneFontSize={34}
        fontWeight={700}
        fontFamily="var(--font-inter-tight), ui-sans-serif, system-ui, sans-serif"
        letterSpacing="-0.04em"
        lineHeight={1.04}
        label="Transition from hero to builder journey"
      />
      <BuilderJourney />
      <AboutSection />
      <WorkSection />
      <ExperienceSection />
      <EducationSection />
      <RecognitionSkillsSection />
    </>
  );
}

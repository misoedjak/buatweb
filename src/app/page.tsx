import HeroSection from "@/components/sections/HeroSection";
import EducationSection from "@/components/sections/EducationSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import AchievementSection from "@/components/sections/AchievementSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="relative z-10 bg-white">
      <HeroSection />
      <EducationSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <SelectedWorkSection />
      <AchievementSection />
      <ContactSection />
    </main>
  );
}

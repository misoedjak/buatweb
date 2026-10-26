import HeroSection from "@/components/sections/HeroSection";
import IntroSection from "@/components/sections/IntroSection";
import SelectedWorkSection from "@/components/sections/SelectedWorkSection";
import CapabilitiesSection from "@/components/sections/CapabilitiesSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import ToolkitSection from "@/components/sections/ToolkitSection";
import LabSection from "@/components/sections/LabSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <main className="relative z-10">
      <HeroSection />
      <IntroSection />
      <SelectedWorkSection />
      <CapabilitiesSection />
      <ExperienceSection />
      <ToolkitSection />
      <LabSection />
      <ContactSection />
    </main>
  );
}

import DynamicScrollScene from "@/components/three/DynamicScrollScene";
import ScrollProgressRail from "@/components/ui/ScrollProgressRail";
import CarriedSubjectLayer from "@/components/ui/CarriedSubjectLayer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProductionWorkSection from "@/components/sections/ProductionWorkSection";
import JourneySection from "@/components/sections/JourneySection";
import SkillsSection from "@/components/sections/SkillsSection";
import AwardsSection from "@/components/sections/AwardsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <DynamicScrollScene mode="home" />
      <ScrollProgressRail />
      <CarriedSubjectLayer />
      <main className="relative">
        <HeroSection />
        <AboutSection />
        <ProductionWorkSection />
        <JourneySection />
        <SkillsSection />
        <AwardsSection />
        <ContactSection />
      </main>
    </>
  );
}

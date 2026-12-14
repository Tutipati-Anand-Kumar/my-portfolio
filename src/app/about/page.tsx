import type { Metadata } from "next";
import DynamicScrollScene from "@/components/three/DynamicScrollScene";
import JourneySection from "@/components/sections/JourneySection";
import SkillsSection from "@/components/sections/SkillsSection";
import ResumeSheet from "@/components/sections/ResumeSheet";

export const metadata: Metadata = {
  title: "About & Resume — Tutipati Anand Kumar",
  description:
    "Background, training, education, achievements, skills, and updated printable resume of Tutipati Anand Kumar.",
};

export default function AboutPage() {
  return (
    <>
      <div className="no-print">
        <DynamicScrollScene mode="about" />
      </div>
      <main className="relative z-10 pt-20 pb-12 print:pt-0 print:pb-0">
        <div className="no-print">
          <JourneySection standalone />
          <SkillsSection standalone />
        </div>
        <ResumeSheet />
      </main>
    </>
  );
}

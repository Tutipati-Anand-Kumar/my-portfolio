import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Monitor, ShieldCheck, Smartphone } from "lucide-react";
import DynamicScrollScene from "@/components/three/DynamicScrollScene";
import ProductionWorkSection from "@/components/sections/ProductionWorkSection";
import TiltCard3D from "@/components/ui/TiltCard3D";

export const metadata: Metadata = {
  title: "Production Work — Tutipati Anand Kumar",
  description:
    "Overview of user-focused web, mobile, and desktop business solutions built by Tutipati Anand Kumar.",
};

export default function WorkPage() {
  const pillars = [
    {
      icon: <Monitor size={20} className="text-[#C81E2B]" />,
      title: "Web & Desktop Applications",
      desc: "Designed cohesive workspaces built for reception desks, restaurant counters, and back-office managers.",
    },
    {
      icon: <Smartphone size={20} className="text-[#0B0D12]" />,
      title: "Mobile Companion Apps",
      desc: "Built everyday mobile experiences for patients, captains, and store owners needing quick access on the go.",
    },
    {
      icon: <ShieldCheck size={20} className="text-[#C81E2B]" />,
      title: "Reliable Daily Workflows",
      desc: "Focused on clarity, speed, and intuitive user journeys—keeping sensitive operational details protected.",
    },
  ];

  return (
    <>
      <DynamicScrollScene mode="work" />
      <main className="relative z-10 pt-24 pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-4">
          <div className="max-w-3xl space-y-4">
            <span className="section-eyebrow">PRODUCTION EXPERIENCE</span>
            <h1 className="font-poster text-4xl sm:text-5xl lg:text-6xl uppercase tracking-wide text-[#0B0D12] leading-[0.95]">
              CROSS-PLATFORM SOFTWARE BUILT FOR{" "}
              <span className="text-[#C81E2B]">EVERYDAY PEOPLE.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#0B0D12]/70 leading-relaxed">
              During my year as a Full Stack Developer at MS Tech Hive, I built production applications serving hospitals, patients, restaurants, and local retail stores across web, mobile, and desktop.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5 mt-10">
            {pillars.map((pillar) => (
              <TiltCard3D
                key={pillar.title}
                maxTilt={6}
                className="rounded-2xl bg-white border border-black/10 p-6 shadow-studio-card"
              >
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-[#F7F7F5] border border-black/10 w-fit">
                    {pillar.icon}
                  </div>
                  <h2 className="font-display text-lg font-extrabold text-[#0B0D12]">
                    {pillar.title}
                  </h2>
                  <p className="text-sm text-[#0B0D12]/65 leading-relaxed">{pillar.desc}</p>
                </div>
              </TiltCard3D>
            ))}
          </div>
        </section>

        <ProductionWorkSection standalone />

        <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
          <div className="studio-surface rounded-3xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B0D12]">
                Want to explore technical engineering builds?
              </h2>
              <p className="text-sm text-[#0B0D12]/65 mt-1">
                See my full-stack MERN apps, AI travel planner, Python SQLite CLI suite, and RTL Verilog work.
              </p>
            </div>
            <Link href="/projects" className="studio-btn-primary shrink-0">
              Explore Projects <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}

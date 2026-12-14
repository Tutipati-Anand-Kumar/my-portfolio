import type { Metadata } from "next";
import DynamicScrollScene from "@/components/three/DynamicScrollScene";
import ProjectsSection from "@/components/sections/ProjectsSection";

export const metadata: Metadata = {
  title: "Projects — Tutipati Anand Kumar",
  description:
    "Explore full-stack MERN apps, Python SQLite CLI booking systems, and Verilog hardware benchmarks by Tutipati Anand Kumar.",
};

export default function ProjectsPage() {
  return (
    <>
      <DynamicScrollScene mode="projects" />
      <main className="relative z-10 pt-20 pb-12">
        <ProjectsSection standalone />
      </main>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Github,
  Search,
  X,
} from "lucide-react";
import { personalProjects, type PersonalProject } from "@/data/portfolioData";
import TiltCard3D from "@/components/ui/TiltCard3D";
import {
  CliTerminalPreview,
  ImageCarousel,
  VerilogBenchmarkPreview,
} from "@/components/ui/ProductMockupFrame";

const categories = ["All", "Full Stack", "Python & CLI", "Hardware"] as const;

export default function ProjectsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof categories)[number]>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeModalProject, setActiveModalProject] =
    useState<PersonalProject | null>(null);

  const visibleProjects = useMemo(() => {
    const base = standalone ? personalProjects : personalProjects.slice(0, 6);
    return base.filter((p) => {
      const catMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [selectedCategory, searchQuery, standalone]);

  return (
    <section
      id="projects"
      className="relative py-20 sm:py-28 bg-white/70 border-t border-black/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Header & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div className="space-y-3 max-w-2xl">
            <span className="section-eyebrow">ENGINEERING LAB &amp; BUILDS</span>
            <h2 className="section-heading">
              FEATURED <span className="text-[#C81E2B]">PROJECTS.</span>
            </h2>
            <p className="text-[#0B0D12]/70 text-base sm:text-lg">
              Full-stack MERN applications, AI-powered travel workflows, Python SQLite CLI tools, and Verilog hardware benchmarks.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {standalone && (
              <div className="relative">
                <Search
                  size={15}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#0B0D12]/45"
                />
                <input
                  id="projects-search"
                  name="search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search stack or project..."
                  className="pl-9 pr-4 py-2.5 rounded-full bg-white border border-black/15 text-xs font-medium text-[#0B0D12] placeholder:text-[#0B0D12]/40 outline-none focus:border-[#C81E2B] shadow-sm w-full sm:w-56"
                />
              </div>
            )}

            <div className="flex flex-nowrap overflow-x-auto gap-1.5 p-1 rounded-full bg-[#F7F7F5] border border-black/10 shrink-0">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                      active
                        ? "bg-[#C81E2B] text-white shadow-sm"
                        : "text-[#0B0D12]/70 hover:text-[#0B0D12] hover:bg-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
              >
                <TiltCard3D
                  maxTilt={5}
                  className="rounded-2xl bg-white border border-black/10 shadow-studio-card group hover:border-[#C81E2B]/45 flex flex-col"
                >
                  <div className="p-4 pb-0">
                    {project.previewKind === "image" && project.images && (
                      <ImageCarousel
                        images={project.images}
                        alt={project.title}
                      />
                    )}
                    {project.previewKind === "cli" && <CliTerminalPreview />}
                    {project.previewKind === "verilog" && (
                      <VerilogBenchmarkPreview />
                    )}
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between space-y-5">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#C81E2B] bg-[#C81E2B]/10 border border-[#C81E2B]/20 px-2.5 py-0.5 rounded-full">
                          {project.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="text-xs font-semibold text-[#0B0D12]/55 hover:text-[#C81E2B] transition-colors inline-flex items-center gap-1"
                        >
                          <Eye size={13} /> Details
                        </button>
                      </div>

                      <div>
                        <h3 className="font-display text-xl font-extrabold text-[#0B0D12] group-hover:text-[#C81E2B] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-semibold text-[#0B0D12]/55 mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>

                      <p className="text-sm text-[#0B0D12]/70 leading-relaxed line-clamp-3">
                        {project.summary}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 rounded-md bg-[#F7F7F5] border border-black/10 text-[11px] font-mono font-medium text-[#0B0D12]/75"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 pt-4 border-t border-black/[0.06]">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#F7F7F5] border border-black/10 text-xs font-bold text-[#0B0D12] hover:bg-black/5 transition-colors"
                        >
                          <Github size={14} /> Source
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#C81E2B] text-xs font-bold text-white hover:bg-[#a91622] transition-colors shadow-sm"
                        >
                          <ExternalLink size={14} /> Live Demo
                        </a>
                      )}
                      {!project.github && !project.live && (
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full bg-[#C81E2B]/10 border border-[#C81E2B]/25 text-xs font-bold text-[#C81E2B] hover:bg-[#C81E2B] hover:text-white transition-colors"
                        >
                          Inspect Architecture <ArrowUpRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {!standalone && (
          <div className="flex justify-center pt-2">
            <Link href="/projects" className="studio-btn-secondary">
              Open Full Projects Archive <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </div>

      {/* Interactive Case Study Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveModalProject(null)}
            className="fixed inset-0 z-[80] bg-black/50 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl bg-white border border-black/10 shadow-studio-lg p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#C81E2B]">
                    {activeModalProject.category}
                  </span>
                  <h3 className="font-poster text-3xl uppercase text-[#0B0D12] mt-0.5">
                    {activeModalProject.title}
                  </h3>
                  <p className="text-sm font-medium text-[#0B0D12]/60">
                    {activeModalProject.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close project details"
                  className="p-2 rounded-full bg-[#F7F7F5] text-[#0B0D12] hover:bg-[#C81E2B] hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              {activeModalProject.previewKind === "image" &&
                activeModalProject.images && (
                  <ImageCarousel
                    images={activeModalProject.images}
                    alt={activeModalProject.title}
                  />
                )}
              {activeModalProject.previewKind === "cli" && (
                <CliTerminalPreview />
              )}
              {activeModalProject.previewKind === "verilog" && (
                <VerilogBenchmarkPreview />
              )}

              <p className="text-sm sm:text-base text-[#0B0D12]/75 leading-relaxed">
                {activeModalProject.summary}
              </p>

              <div className="space-y-2.5">
                <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B0D12]/50">
                  Key Highlights
                </p>
                {activeModalProject.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-[#0B0D12]/80"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-[#C81E2B] shrink-0 mt-0.5"
                    />
                    <span>{h}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                {activeModalProject.tech.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-[#F7F7F5] border border-black/10 text-xs font-mono font-semibold text-[#0B0D12]"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(activeModalProject.github || activeModalProject.live) && (
                <div className="flex flex-wrap gap-3 pt-2 border-t border-black/10">
                  {activeModalProject.github && (
                    <a
                      href={activeModalProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-btn-secondary flex-1"
                    >
                      <Github size={16} /> View Source Code
                    </a>
                  )}
                  {activeModalProject.live && (
                    <a
                      href={activeModalProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="studio-btn-primary flex-1"
                    >
                      <ExternalLink size={16} /> Open Live Project
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Layers, Wrench, X } from "lucide-react";
import { marqueeSkills, personalInfo, skillGroups } from "@/data/portfolioData";

interface OrbitSpec {
  label: string;
  rx: number;
  ry: number;
  tiltDeg: number;
  phase: number;
  speed: number;
  yCenterOffset: number;
}

// 3 cleanly separated concentric 3D rings with fixed angular spacing per ring -> scattered, zero-collision orbit
const orbitSpecs: OrbitSpec[] = [
  // Ring 1 (Upper Crown Halo — lifted above chin/face, 120° apart)
  { label: "Git", rx: 170, ry: 40, tiltDeg: -7, phase: 0.2, speed: 0.24, yCenterOffset: -168 },
  { label: "Python", rx: 170, ry: 40, tiltDeg: -7, phase: 2.29, speed: 0.24, yCenterOffset: -168 },
  { label: "Next.js", rx: 170, ry: 40, tiltDeg: -7, phase: 4.39, speed: 0.24, yCenterOffset: -168 },
  // Ring 2 (Wide Mid Orbit — 4 pills, 90° apart, gentle counter-rotation)
  { label: "React.js", rx: 255, ry: 68, tiltDeg: 9, phase: 0.35, speed: -0.19, yCenterOffset: 8 },
  { label: "PostgreSQL", rx: 255, ry: 68, tiltDeg: 9, phase: 1.92, speed: -0.19, yCenterOffset: 8 },
  { label: "TypeScript", rx: 255, ry: 68, tiltDeg: 9, phase: 3.49, speed: -0.19, yCenterOffset: 8 },
  { label: "Node.js", rx: 255, ry: 68, tiltDeg: 9, phase: 5.06, speed: -0.19, yCenterOffset: 8 },
  // Ring 3 (Lower Wide Orbit — 4 pills, 90° apart)
  { label: "Django", rx: 230, ry: 64, tiltDeg: -10, phase: 0.95, speed: 0.16, yCenterOffset: 118 },
  { label: "MongoDB", rx: 230, ry: 64, tiltDeg: -10, phase: 2.52, speed: 0.16, yCenterOffset: 118 },
  { label: "React Native", rx: 230, ry: 64, tiltDeg: -10, phase: 4.09, speed: 0.16, yCenterOffset: 118 },
  { label: "GSAP", rx: 230, ry: 64, tiltDeg: -10, phase: 5.66, speed: 0.16, yCenterOffset: 118 },
];

export default function SkillsSection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const pillRefs = useRef<Array<HTMLDivElement | null>>([]);
  const badgeRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [matrixOpen, setMatrixOpen] = useState(false);

  // Smooth 60fps scattered 3D orbital motion matching Reference Video 00:10-00:11
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const start = performance.now();
    let rafId = 0;

    const updateOrbits = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - start) / 1000;
      const vw = window.innerWidth;
      const scaleX = vw < 640 ? 0.54 : vw < 1024 ? 0.78 : 1;
      const scaleY = vw < 640 ? 0.72 : vw < 1024 ? 0.85 : 1;

      orbitSpecs.forEach((spec, idx) => {
        const wrapper = pillRefs.current[idx];
        const badge = badgeRefs.current[idx];
        if (!wrapper || !badge) return;

        const theta = spec.phase + elapsed * spec.speed;
        const cosT = Math.cos(theta);
        const sinT = Math.sin(theta);

        const rawX = cosT * spec.rx * scaleX;
        const rawY = sinT * spec.ry * scaleY;
        const tiltRad = (spec.tiltDeg * Math.PI) / 180;
        const rotX = rawX * Math.cos(tiltRad) - rawY * Math.sin(tiltRad);
        const rotY =
          rawX * Math.sin(tiltRad) +
          rawY * Math.cos(tiltRad) +
          spec.yCenterOffset * scaleY;

        const depth = sinT; // +1 front, -1 back
        const isFront = depth >= 0;
        const scale = 0.82 + ((depth + 1) / 2) * 0.22;
        const opacity = isFront ? 0.94 + depth * 0.06 : 0.62 + (depth + 1) * 0.2;

        wrapper.style.transform = `translate(-50%, -50%) translate3d(${rotX.toFixed(
          1
        )}px, ${rotY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        wrapper.style.zIndex = isFront ? "25" : "5";
        wrapper.style.opacity = opacity.toFixed(2);

        if (isFront) {
          badge.className =
            "inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap shadow-crimson bg-[#DF1F26] text-white transition-colors duration-200";
        } else {
          badge.className =
            "inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap shadow-sm bg-white/95 text-[#DF1F26] border border-[#DF1F26]/30 transition-colors duration-200";
        }
      });

      if (!reducedMotion) {
        rafId = requestAnimationFrame(updateOrbits);
      }
    };

    rafId = requestAnimationFrame(updateOrbits);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Fade bottom marquee smoothly as section scrolls out so ribbon never slices across carried head
  useEffect(() => {
    if (standalone) return;
    let rafId = 0;

    const syncMarqueeFade = () => {
      const el = sectionRef.current;
      const bar = marqueeRef.current;
      if (!el || !bar) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const fadeRatio = Math.max(0, Math.min(1, (rect.bottom - vh * 0.36) / (vh * 0.26)));
      bar.style.opacity = fadeRatio.toFixed(3);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncMarqueeFade);
    };

    syncMarqueeFade();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [standalone]);

  // Modal Escape key & scroll lock
  useEffect(() => {
    if (!matrixOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMatrixOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [matrixOpen]);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="relative min-h-[100dvh] flex flex-col justify-between pt-16 lg:pt-24 pb-0 bg-[#F6F5F0] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex-1 flex items-center">
        <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-center w-full">
          {/* Left Open Editorial Typography (compact on mobile so Orbit Stage dominates) */}
          <div className="lg:col-span-5 relative z-[25] space-y-2.5 sm:space-y-4 lg:space-y-5">
            <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF1F26]">
              (04) — TOOLKIT
            </span>
            <h2 className="font-poster text-4xl sm:text-6xl xl:text-[4.8rem] uppercase leading-[0.95] text-[#0B0D12]">
              EVERYTHING <br />
              <span className="text-[#DF1F26]">IN ORBIT.</span>
            </h2>
            <p className="text-xs sm:text-base text-[#0B0D12]/70 max-w-sm leading-snug sm:leading-relaxed">
              Full-stack craft across React, TypeScript, Node.js, Python &amp; Django, relational/document databases, and AI engineering tools.
            </p>
            <button
              type="button"
              onClick={() => setMatrixOpen(true)}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white border border-black/15 text-[11px] sm:text-xs font-bold text-[#0B0D12] hover:border-[#DF1F26] hover:text-[#DF1F26] transition-colors shadow-sm"
            >
              <Layers size={12} /> Inspect Full 6-Group Matrix
            </button>
          </div>

          {/* Center-Right Stage: Scattered 3D Orbiting Pills around BIG portrait */}
          <div
            id="skills-orbit-hub"
            className="lg:col-span-7 relative min-h-[380px] sm:min-h-[450px] lg:min-h-[540px] flex items-end justify-center"
          >
            {/* Concentric Subtle Orbital Rings at z-[4] */}
            <div
              aria-hidden="true"
              className="absolute inset-0 top-[6%] z-[4] flex items-center justify-center pointer-events-none"
            >
              <div className="h-[200px] w-[200px] sm:h-[310px] sm:w-[310px] rounded-full border border-[#DF1F26]/20" />
              <div className="absolute h-[290px] w-[290px] sm:h-[440px] sm:w-[440px] rounded-full border border-black/[0.06]" />
              <div className="absolute h-[350px] w-[350px] sm:h-[550px] sm:w-[550px] rounded-full border border-dashed border-[#DF1F26]/15" />
            </div>

            {/* Inline portrait ONLY on standalone /about; homepage uses CarriedSubjectLayer across all screens */}
            {standalone && (
              <div
                className="relative z-[15] w-full max-w-[300px] sm:max-w-[340px] aspect-[3/4]"
                style={{
                  maskImage:
                    "linear-gradient(to bottom, black 82%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to bottom, black 82%, transparent 100%)",
                }}
              >
                <Image
                  src="/assets/keyframes/orbit-cutout.webp"
                  alt={`${personalInfo.name} toolkit orbit`}
                  fill
                  sizes="90vw"
                  className="object-contain object-bottom"
                />
              </div>
            )}

            {/* Dynamically Orbiting 3D Skill Pills */}
            {orbitSpecs.map((pill, idx) => (
              <div
                key={pill.label}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                className="absolute left-1/2 top-[52%] pointer-events-none will-change-transform"
              >
                <span
                  ref={(el) => {
                    badgeRefs.current[idx] = el;
                  }}
                  className="inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-bold whitespace-nowrap shadow-crimson bg-[#DF1F26] text-white"
                >
                  {pill.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Diagonal Crimson Marquee Strip */}
      <div
        ref={marqueeRef}
        className="relative z-[26] mt-2 lg:mt-4 -mx-4 -rotate-2 bg-[#DF1F26] py-3 sm:py-3.5 shadow-crimson border-y border-white/15 overflow-hidden transition-opacity duration-150"
      >
        <div className="flex gap-6 w-max animate-marquee text-white font-poster text-base sm:text-xl tracking-wider uppercase">
          {[...marqueeSkills, ...marqueeSkills, ...marqueeSkills].map((skill, idx) => (
            <span
              key={`${skill}-${idx}`}
              className="inline-flex items-center gap-6 whitespace-nowrap"
            >
              <span>{skill}</span>
              <span className="text-white/75 text-base font-sans">+</span>
            </span>
          ))}
        </div>
      </div>

      {/* Modal for Full 6-Group Skill Matrix */}
      <AnimatePresence>
        {matrixOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMatrixOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Full 6-Group Engineering Stack"
            className="fixed inset-0 z-[90] bg-black/55 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl max-h-[86vh] overflow-y-auto rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-studio-lg space-y-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#DF1F26]">
                    Full Engineering Stack
                  </p>
                  <h3 className="font-poster text-3xl uppercase text-[#0B0D12]">
                    6 Core Skill Groups
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setMatrixOpen(false)}
                  aria-label="Close skill matrix"
                  className="p-2 rounded-full bg-[#F6F5F0] text-[#0B0D12] hover:bg-[#DF1F26] hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="rounded-2xl bg-[#F6F5F0] border border-black/10 p-5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#DF1F26]/10 text-[#DF1F26]">
                        {group.id === "tools" ? <Wrench size={15} /> : <Code2 size={15} />}
                      </span>
                      <span className="font-mono text-[11px] font-bold text-[#0B0D12]/45">
                        {group.items.length}
                      </span>
                    </div>
                    <h4 className="font-display text-base font-extrabold text-[#0B0D12]">
                      {group.title}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-0.5 rounded-full bg-white border border-black/10 text-[11px] font-medium text-[#0B0D12]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

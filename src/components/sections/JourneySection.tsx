"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Award, BookOpen, GraduationCap, Trophy } from "lucide-react";
import {
  achievements,
  educationList,
  experienceSummary,
  hobbies,
  internships,
  personalInfo,
  type JourneyPhoto,
} from "@/data/portfolioData";
import { GsapDepthLayer } from "@/components/ui/GsapScrollParallax";
import DiagonalWipeSlash from "@/components/ui/DiagonalWipeSlash";
import {
  JourneyActivePhotoStage,
  JourneyLightboxModal,
} from "@/components/ui/JourneyPhotoModal";

interface TimelineMilestone {
  shortLabel: string;
  period: string;
  title: string;
  subtitle: string;
  active: boolean;
  photos: JourneyPhoto[];
}

const timelineMilestones: TimelineMilestone[] = [
  {
    shortLabel: "MS Tech Hive",
    period: experienceSummary.period,
    title: `${experienceSummary.role} — ${experienceSummary.company}`,
    subtitle: "Web · Mobile · Desktop Production Systems",
    active: true,
    photos: experienceSummary.photos,
  },
  ...internships.map((item) => ({
    shortLabel: item.organization,
    period: item.period,
    title: item.title,
    subtitle: `${item.organization} · ${item.stack.join(" · ")}`,
    active: false,
    photos: item.photos,
  })),
  {
    shortLabel: "RK College",
    period: educationList[0].period,
    title: educationList[0].degree,
    subtitle: `${educationList[0].institution} · ${educationList[0].score}`,
    active: false,
    photos: educationList[0].photos,
  },
];

function getLatestRegionalYear(): number {
  const utcPlus530Ms = Date.now() + 19800000;
  return Math.max(2025, new Date(utcPlus530Ms).getUTCFullYear());
}

export default function JourneySection({
  standalone = false,
}: {
  standalone?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetYear = getLatestRegionalYear();
  const total = timelineMilestones.length;

  const [displayYear, setDisplayYear] = useState(standalone ? targetYear : 2021);
  const [activeIdx, setActiveIdx] = useState(0);
  const [lightbox, setLightbox] = useState<{
    milestoneIdx: number;
    photoIdx: number;
  } | null>(null);

  const activeMilestone = timelineMilestones[activeIdx] ?? timelineMilestones[0];
  const activeLightboxMilestone =
    lightbox !== null ? timelineMilestones[lightbox.milestoneIdx] : undefined;

  // Scroll-scrubbed 2021 -> dynamic year + automatic scroll-driven milestone & photo progression
  useEffect(() => {
    if (standalone) {
      setDisplayYear(targetYear);
      return;
    }

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    const syncScroll = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      if (reducedMotion) {
        setDisplayYear(targetYear);
      } else {
        const start = vh * 0.65;
        const end = vh * 0.02;
        const yearProgress = Math.max(
          0,
          Math.min(1, (start - rect.top) / Math.max(1, start - end))
        );
        const nextYear = Math.round(2021 + (targetYear - 2021) * yearProgress);
        setDisplayYear((prev) => (prev !== nextYear ? nextYear : prev));
      }

      const maxTravel = Math.max(1, el.offsetHeight - vh);
      const scrollRatio = Math.max(0, Math.min(1, -rect.top / maxTravel));
      const nextIdx = Math.min(total - 1, Math.floor(scrollRatio * total * 0.999));
      setActiveIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncScroll);
    };

    syncScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [standalone, targetYear, total]);

  const jumpToMilestone = (idx: number) => {
    const clamped = (idx + total) % total;
    const el = sectionRef.current;
    if (!standalone && el) {
      const top = el.getBoundingClientRect().top + window.scrollY;
      const maxTravel = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = top + ((clamped + 0.32) / total) * maxTravel;
      window.scrollTo({ top: targetY, behavior: "smooth" });
      return;
    }
    setActiveIdx(clamped);
  };

  const timelineProgressPercent = ((activeIdx + 1) / total) * 100;

  return (
    <section
      ref={sectionRef}
      id="journey"
      className={`relative bg-[#F6F5F0] overflow-x-clip ${
        standalone
          ? "py-16 lg:py-20"
          : "h-[235vh] lg:h-[265vh]"
      }`}
    >
      {!standalone && <DiagonalWipeSlash />}

      <div
        className={`${
          standalone
            ? ""
            : "sticky top-0 z-[25] h-[100dvh] flex items-start lg:items-center pt-16 pb-[44vh] lg:py-0"
        } w-full`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full">
          <div className="grid lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            {/* Desktop Left Column: Giant Outlined 2021 -> Current Year behind CarriedSubjectLayer */}
            <div
              className={`${
                standalone
                  ? "lg:col-span-5 relative flex items-end justify-center min-h-[340px]"
                  : "hidden lg:flex lg:col-span-5 relative items-start justify-center min-h-[460px]"
              }`}
            >
              <GsapDepthLayer
                yOffset={20}
                className="absolute inset-x-0 -top-4 z-[5] flex items-start justify-center pointer-events-none select-none"
              >
                <span className="font-poster poster-stroke text-[11.5rem] xl:text-[15.5rem] leading-[0.86] tracking-[0.04em] tabular-nums">
                  {displayYear}
                </span>
              </GsapDepthLayer>

              {standalone && (
                <div
                  className="relative z-[15] w-full max-w-[340px] aspect-[3/4]"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 80%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/assets/keyframes/orbit-cutout.webp"
                    alt={`${personalInfo.name} standing`}
                    fill
                    sizes="90vw"
                    className="object-contain object-bottom"
                  />
                </div>
              )}
            </div>

            {/* Right (Desktop) / Top (Mobile): Scroll-Driven Journey + Large Pop-Up Glass Photos */}
            <div className="lg:col-span-7 relative z-[25] space-y-2.5 sm:space-y-4 lg:space-y-5 min-w-0">
              {/* Compact Header */}
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div className="space-y-0.5 sm:space-y-1.5">
                  <span className="font-mono text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.2em] text-[#DF1F26]">
                    (03) — THE JOURNEY SO FAR
                  </span>
                  <h2 className="font-poster text-[1.85rem] sm:text-5xl xl:text-[4rem] uppercase leading-[0.9] text-[#0B0D12]">
                    LEARNING{" "}
                    <span className="lg:block text-[#DF1F26]">OUT LOUD.</span>
                  </h2>
                </div>

                {!standalone && (
                  <Link
                    href="/about#resume"
                    className="hidden sm:inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#DF1F26] hover:underline"
                  >
                    Full Resume <ArrowUpRight size={13} />
                  </Link>
                )}
              </div>

              {/* MOBILE Showcase (< lg): Compact Upper Stage Keeping Bottom Half Clear for Anand */}
              <div className="lg:hidden space-y-2">
                {/* 4 Clickable Milestone Stepper Pills */}
                <div className="flex items-center justify-between gap-2">
                  <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto">
                    {timelineMilestones.map((m, idx) => (
                      <button
                        key={m.title}
                        type="button"
                        onClick={() => jumpToMilestone(idx)}
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold transition-all whitespace-nowrap shrink-0 ${
                          idx === activeIdx
                            ? "bg-[#DF1F26] text-white shadow-sm"
                            : "bg-white/80 text-[#0B0D12]/65 border border-black/10"
                        }`}
                      >
                        0{idx + 1} · {m.shortLabel}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Animated Active Milestone + Compact Frosted Photo Deck */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMilestone.title}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="space-y-2"
                  >
                    <div className="rounded-2xl bg-white/80 backdrop-blur-md border border-black/[0.08] px-3 py-2 shadow-sm">
                      <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#DF1F26]">
                        {activeMilestone.period}
                      </p>
                      <h3 className="font-poster text-base uppercase tracking-wide text-[#0B0D12] leading-tight truncate">
                        {activeMilestone.title}
                      </h3>
                      <p className="text-[10px] font-medium text-[#0B0D12]/65 leading-tight line-clamp-2">
                        {activeMilestone.subtitle}
                      </p>
                    </div>

                    <JourneyActivePhotoStage
                      compact
                      milestoneKey={activeMilestone.title}
                      title={activeMilestone.title}
                      period={activeMilestone.period}
                      subtitle={activeMilestone.subtitle}
                      photos={activeMilestone.photos}
                      onOpen={(photoIdx) =>
                        setLightbox({ milestoneIdx: activeIdx, photoIdx })
                      }
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* DESKTOP Split (lg+): Interactive Scroll-Active Timeline + Large Pop-Up Photo Stage */}
              <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-6 relative pl-7 space-y-4">
                  {/* Track & Animated Crimson Progress Line */}
                  <div className="absolute left-[5px] top-2 bottom-2 w-[2px] bg-black/10 rounded-full overflow-hidden">
                    <motion.div
                      className="w-full bg-[#DF1F26] rounded-full"
                      animate={{ height: `${timelineProgressPercent}%` }}
                      transition={{ duration: 0.35, ease: "easeOut" }}
                    />
                  </div>

                  {timelineMilestones.map((m, idx) => {
                    const isCurrent = idx === activeIdx;
                    const hasPhotos = m.photos.length > 0;

                    return (
                      <div
                        key={m.title}
                        role="button"
                        tabIndex={0}
                        onClick={() => {
                          if (!isCurrent) {
                            jumpToMilestone(idx);
                          } else if (hasPhotos) {
                            setLightbox({ milestoneIdx: idx, photoIdx: 0 });
                          }
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            jumpToMilestone(idx);
                          }
                        }}
                        className={`relative cursor-pointer transition-all duration-300 ${
                          isCurrent
                            ? "opacity-100 translate-x-1"
                            : "opacity-50 hover:opacity-85"
                        }`}
                      >
                        <span
                          className={`absolute -left-7 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#F6F5F0] transition-all duration-300 ${
                            isCurrent
                              ? "bg-[#DF1F26] ring-4 ring-[#DF1F26]/20 scale-110"
                              : idx < activeIdx
                              ? "bg-[#DF1F26]/70"
                              : "bg-[#0B0D12]/40"
                          }`}
                        />
                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#DF1F26]">
                          {m.period}
                        </p>
                        <h3 className="font-poster text-xl xl:text-[1.35rem] uppercase tracking-wide text-[#0B0D12] mt-0.5 leading-tight">
                          {m.title}
                        </h3>
                        <p className="text-xs font-medium text-[#0B0D12]/70 leading-snug mt-0.5">
                          {m.subtitle}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Desktop Large Scroll-Triggered Frosted Photo Showcase */}
                <div className="lg:col-span-6 flex items-center justify-center">
                  <div className="w-full max-w-[365px]">
                    <AnimatePresence mode="wait">
                      <JourneyActivePhotoStage
                        key={activeMilestone.title}
                        milestoneKey={activeMilestone.title}
                        title={activeMilestone.title}
                        period={activeMilestone.period}
                        subtitle={activeMilestone.subtitle}
                        photos={activeMilestone.photos}
                        onOpen={(photoIdx) =>
                          setLightbox({ milestoneIdx: activeIdx, photoIdx })
                        }
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Outlined 2021 -> Current Year behind CarriedSubjectLayer */}
            {!standalone && (
              <div
                aria-hidden="true"
                className="lg:hidden absolute inset-x-0 bottom-[18vh] z-[5] flex justify-center pointer-events-none select-none"
              >
                <span className="font-poster poster-stroke text-[8.5rem] sm:text-[11.5rem] leading-[0.85] tracking-[0.04em] tabular-nums">
                  {displayYear}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detailed Education/Awards/Hobbies Bento rendered ONLY on /about standalone */}
      {standalone && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 space-y-10 relative z-[25]">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {hobbies.map((hobby) => (
              <div
                key={hobby.title}
                className="rounded-2xl bg-white border border-black/10 px-4 py-4 text-center shadow-sm"
              >
                <span className="text-2xl block mb-1">{hobby.emoji}</span>
                <p className="font-display text-xs font-bold text-[#0B0D12]">
                  {hobby.title}
                </p>
                <p className="text-[11px] text-[#0B0D12]/55">{hobby.note}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-7">
            <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-studio-card space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#DF1F26]/10 text-[#DF1F26]">
                  <GraduationCap size={18} />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0B0D12]">
                  Education
                </h3>
              </div>
              <div className="space-y-3.5">
                {educationList.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-2xl bg-[#F6F5F0] border border-black/[0.07] p-4 space-y-1.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#0B0D12]/55">
                        {edu.period}
                      </span>
                      <span className="text-xs font-extrabold text-[#DF1F26]">
                        {edu.score}
                      </span>
                    </div>
                    <h4 className="font-display text-sm font-extrabold text-[#0B0D12]">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-semibold text-[#0B0D12]/70 flex items-center gap-1.5">
                      <BookOpen size={12} className="text-[#DF1F26] shrink-0" />
                      {edu.institution}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-black/10 p-6 sm:p-8 shadow-studio-card space-y-5">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#0B0D12] text-white">
                  <Trophy size={18} />
                </div>
                <h3 className="font-display text-lg font-extrabold text-[#0B0D12]">
                  Achievements &amp; Awards
                </h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {achievements.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl bg-[#F6F5F0] border border-black/[0.07] p-3.5 space-y-1"
                  >
                    <div className="flex items-center gap-1.5 text-[#DF1F26]">
                      <Award size={13} />
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                        {item.badge}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-[#0B0D12] leading-snug">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#0B0D12]/55">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <JourneyLightboxModal
        open={Boolean(activeLightboxMilestone && lightbox)}
        photos={activeLightboxMilestone?.photos ?? []}
        initialIndex={lightbox?.photoIdx ?? 0}
        onClose={() => setLightbox(null)}
      />
    </section>
  );
}

